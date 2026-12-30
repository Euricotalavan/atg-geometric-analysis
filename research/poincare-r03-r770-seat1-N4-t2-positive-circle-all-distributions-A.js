return (()=>{const P=[[0,1],[0,2],[1,2]], configs=[];
for(const circ of [[2],[4],[6],[2,2],[2,4],[2,2,2]]){const rem=6-circ.reduce((a,b)=>a+b,0);for(let k=0;k<=rem;k++)configs.push([k,rem-k,...circ]);}
const perms=[[6,7,8,9],[6,7,9,8],[6,8,7,9],[6,8,9,7],[6,9,7,8],[6,9,8,7]], out=[];
for(const lens of configs){
 const totals={rot:0,componentOK:0,planar:0,pureOK:0,signedOK:0,connectedPlanar:0,disconnectedPlanar:0,connectedPure:0,disconnectedPure:0}, raw=[];
 for(let sr=0;sr<2;sr++)for(let sc=0;sc<2;sc++){
 // all circles start X by cyclic gauge. No further X/Y gauge for simplicity.
 const starts=[sr,sc,...lens.slice(2).map(()=>0)], seqs=lens.map((k,i)=>Array.from({length:k},(_,j)=>(starts[i]+j)%2));
 if(seqs.flat().filter(z=>z===0).length!==3)continue;
 const bits=[1-sr,lens[0]?1-seqs[0].at(-1):sr,1-sc,lens[1]?1-seqs[1].at(-1):sc];
 const orders=perms.filter(p=>p.every((q,i)=>bits[q-6]!==bits[p[(i+1)%4]-6]));
 for(let assign=0;assign<64;assign++){
 const cnt=[0,0], paths=[], own=[];
 let occurrence=0;
 for(let ci=0;ci<lens.length;ci++){const p0=[],p1=[];
 for(const z of seqs[ci]){let pair=P[cnt[z]++];if(assign>>occurrence++&1)pair=[pair[1],pair[0]];
 p0.push(pair[0]+3*z);p1.push(pair[1]+3*z);}
 if(ci===0){p0.unshift(6);p0.push(7);p1.unshift(10);p1.push(11)}
 if(ci===1){p0.unshift(8);p0.push(12);p1.unshift(13);p1.push(9)}
 paths.push(p0,p1);own.push(ci,ci);}
 // edges and internal visit records, unique darts tagged source
 const from=[],to=[],rotEntries=Array.from({length:14},()=>[]), visits=Array.from({length:6},()=>[]), trEdges=[];
 const add=(u,v)=>{let d=from.length;from.push(u,v);to.push(v,u);return d;};
 for(let i=0;i<paths.length;i++){
 const a=paths[i], cyclic=i>=4, e=[];
 for(let j=0;j<a.length-(cyclic?0:1);j++)e.push(add(a[j],a[(j+1)%a.length]));
 for(let j=0;j<a.length;j++){let v=a[j];
 let incoming=(j||cyclic)?(e[(j+e.length-1)%e.length]^1):null;
 let outgoing=(j<a.length-1||cyclic)?e[j]:null;
 if(v>=6){rotEntries[v].push(incoming??outgoing);continue;}
 let other=paths[i^1][j]; // endpoint offsets identical for the two lifts
 visits[v].push([incoming,outgoing,own[i],i%2? -1:1,other]);}
 }
 if(visits.some(x=>x.length!==2))throw Error("bad visits");
 for(const ord of orders){
 const F=from.slice(),T=to.slice(),N=F.length;
 for(let j=0;j<4;j++){let u=ord[j],v=ord[(j+1)%4];F.push(u,v);T.push(v,u);}
 const neigh=Array.from({length:14},()=>[]);F.forEach((u,d)=>neigh[u].push(T[d]));
 const comp=Array(14).fill(-1);let cc=0;
 for(let v=0;v<14;v++)if(comp[v]<0){let st=[v];comp[v]=cc;while(st.length){let a=st.pop();for(let z of neigh[a])if(comp[z]<0){comp[z]=cc;st.push(z)}}cc++}
 const root=comp[6], bc=comp[10], componentOK=cc===1||(cc===2&&bc!==root&&comp[11]===bc);
 for(let rr=0;rr<64;rr++){
 totals.rot++;if(!componentOK)continue;totals.componentOK++;
 const rot=rotEntries.map(a=>a.slice());
 for(let v=0;v<6;v++){const [a,b]=visits[v];rot[v]=(rr>>v&1)?[a[0],b[1],a[1],b[0]]:[a[0],b[0],a[1],b[1]];}
 for(let j=0;j<4;j++){let v=ord[j];rot[v]=[N+2*((j+3)%4)+1,N+2*j,rotEntries[v][0]];}
 const nxt=Array(F.length);for(let v=0;v<14;v++)for(let j=0;j<rot[v].length;j++)nxt[rot[v][j]]=rot[v][(j+1)%rot[v].length];
 const seen=Array(F.length).fill(false), faces=Array.from({length:cc},()=>[]);
 for(let d=0;d<F.length;d++)if(!seen[d]){let a=[],x=d;do{seen[x]=true;a.push(x);x=nxt[x^1];}while(x!==d);faces[comp[F[d]]].push(a);}
 const chi=Array(cc).fill(0);for(let v=0;v<14;v++)chi[comp[v]]++;for(let d=0;d<F.length;d+=2)chi[comp[F[d]]]--;for(let i=0;i<cc;i++)chi[i]+=faces[i].length;
 if(chi.some(n=>n!==2))continue;
 const outer=faces[root].findIndex(a=>a.length===4&&a.every(d=>d>=N&&!(d%2)));
 // with chosen rotation outside orbit follows reverse? ensure find actual R cycle either orientation
 const o=outer>=0?outer:faces[root].findIndex(a=>a.length===4&&a.every(d=>d>=N&&d%2));
 if(o<0)throw Error("no outer");
 totals.planar++;totals[cc===1?"connectedPlanar":"disconnectedPlanar"]++;
 const pure=a=>a.length===2 && (a.every(d=>F[d]<6)||a.every(d=>F[d]>=6&&F[d]<10));
 const pcounts=faces.map((ff,i)=>ff.filter((a,j)=>!(i===root&&j===o)&&pure(a)).length);
 // actual clean ribbon face with two R corners means 2-edge face in augmented graph (one R edge+ordinary graph edge)
 if(cc===1?pcounts[root]>0: pcounts[root]>1||pcounts[bc]>1)continue;
 totals.pureOK++;totals[cc===1?"connectedPure":"disconnectedPure"]++;
 function permSign(a){let inv=0;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(a[i]>a[j])inv++;return inv%2?-1:1;}
 let pass=[];
 for(let ss=0;ss<(1<<(lens.length-1));ss++){
 let sig=(i)=>i===lens.length-1?1:(ss>>i&1)?-1:1;
 let D=visits.map(([a,b],i)=>((rr>>i&1)?-1:1)*sig(a[2])*sig(b[2])*a[3]*b[3]*permSign([i,a[4],b[4]]));
 if(D[0]===D[1]&&D[1]===D[2]&&D[3]===D[4]&&D[4]===D[5])pass.push({ss,D});
 }
 if(pass.length){totals.signedOK++;raw.push({sr,sc,assign,ord,rr,paths,cc,root,bc,pcounts,faces:faces.map(ff=>ff.map(a=>a.map(d=>F[d]))),pass});}
 }
 }
 }}
 out.push({lens,totals,raw});
}
return out;
})()