function solveFirst(base,pos,optLimit=Infinity){
const E=base.E,word=base.rows[0].word,rotS=base.rows[0].rotation;let A=[],k=0;for(let i=0;i<8;i++){let d=i===0||i===7?3:4;A.push(word.slice(k,k+d).map(j=>E[j]));k+=d}
let R0={};for(let i=0;i<E.length;i++)R0[E[i]]=Number(rotS[i]);let Bwords=A.map(w=>w.map(x=>x.split(":").map(Number).map(z=>z+8).join(":"))),BR={};for(let [x,q] of Object.entries(R0))BR[x.split(":").map(Number).map(z=>z+8).join(":")]=q;let states=Array(9).fill(0),out=[],nodes=0,stop=false,t0=Date.now();
function build(P,Q,R,rim){
 let edges=[],at=new Map(),occ={};
 function add(u,v,s,p){let e=edges.length;edges.push({u,v,s,p});at.set(u,(at.get(u)||[]).concat(2*e));at.set(v,(at.get(v)||[]).concat(2*e+1));return e}
 for(let [W,pre,off] of [[P,"A",0],[Q,"B",8]])for(let i=0;i<W.length;i++){let seq=[pre+i,...W[i],pre+(i+1)],s=i+off;for(let p=0;p<seq.length-1;p++){let u=seq[p],v=seq[p+1],e=add(u,v,s,p);if(u.includes(":"))(occ[u]??={})[s]={...occ[u][s],o:2*e};if(v.includes(":"))(occ[v]??={})[s]={...occ[v][s],i:2*e+1}}}
 let rimE=[];for(let i=0;i<rim.length;i++)rimE.push(add(rim[i],rim[(i+1)%rim.length],-1,i));
 for(let [x,os] of Object.entries(occ)){let [a,b]=x.split(":").map(Number),ra=os[a],rb=os[b];let r=[ra.i,rb.i,ra.o,rb.o];if(R[x])r.reverse();at.set(x,r)}
 for(let i=0;i<rim.length;i++){let v=rim[i],rin=2*rimE[(i-1+rim.length)%rim.length]+1,rout=2*rimE[i],int=at.get(v).filter(d=>edges[d>>1].s!==-1);if(int.length>1)throw Error("rim");at.set(v,[rin,...int,rout])}
 let next=[],face=[],p=[],fs=[];for(let r of at.values())for(let i=0;i<r.length;i++)next[r[i]]=r[(i+1)%r.length];for(let d=0;d<2*edges.length;d++)if(face[d]===undefined){let L=[],q=d;while(face[q]===undefined){face[q]=fs.length;p[q]=L.length;L.push(q);q=next[q^1]}if(q!==d)throw Error("bad face");fs.push(L)}
 if(fs.length!==edges.length-at.size+2)throw Error("nonplanar");
 let outer=face[2*rimE[0]+1];if(!fs[outer].every(d=>edges[d>>1].s===-1))throw Error("outside wrong");return {edges,at,face,p,fs,rimE,outer}
}
function alt(a,b,c,d){if(new Set([a,b,c,d]).size<4)throw Error("coinc");let lo=Math.min(a,b),hi=Math.max(a,b);return (lo<c&&c<hi)!==(lo<d&&d<hi)}
function rec(P,Q,R,rim,mirror){if(stop)return;let k=Q.length;states[k]++;if(++nodes>optLimit){stop=true;return}if(k===8){out.push({P,Q,R,rim,mirror});return}
 let G=build(P,Q,R,rim),i=k+8;
 let must=[],optional=[];for(let j=0;j<i;j++){if((i+j)%2===0)continue;if(j>=8){if(k===7&&j===8)continue;must.push(j)}else if((k===0||k===7)&&(j===0||j===7)){if(k===0&&j===7&&pos===1||k===7&&j===0&&pos===3)optional.push(j)}else must.push(j)}
 let req=new Set(must),opt=new Set(optional),sel=[],ch=G.fs.map(()=>[]);
 let Bprior=Bwords[k].filter(x=>Number(x.split(":")[0])<i);let bseq=[];
 let startV="B"+k,ds=G.at.get(startV),sd=k===0?ds.at(-1):ds[0],sf=G.face[sd],sp=2*G.p[sd];if(sf===G.outer)throw Error("start outside");
 function end(rimEdge){let X=P.map(w=>w.slice()),Y=Q.map(w=>w.slice()),w=[],O={...R};for(let z of sel){let x=z.s+":"+i;(z.s<8?X[z.s]:Y[z.s-8]).splice(z.p,0,x);O[x]=z.bit;w.push(x)}Y.push(w);let rb=rim.slice();if(k===7)rb.splice(rimEdge+1,0,"B8");rec(X,Y,O,rb,mirror)}
 function route(f,p){if(!req.size&&bseq.length===Bprior.length){
   if(k!==7)end(-1);else for(let d of G.fs[f]){let e=G.edges[d>>1];if(e.s!==-1||d&1)continue;let p2=2*G.p[d]+1;if(ch[f].some(([a,b])=>alt(a,b,p,p2)))continue;end(e.p)}
 }
 for(let d of G.fs[f]){let e=G.edges[d>>1],z=e.s;if(!req.has(z)&&!opt.has(z))continue;
 let x=z+":"+i,bit=d&1;
 if(z>=8){if(Bprior[bseq.length]!==x||bit!==(BR[x]^mirror))continue;let j=z-8,baseW=Bwords[j],old=Q[j].slice(0,e.p).filter(t=>Number(t.split(":")[0])>=8);let want=baseW.slice(0,baseW.indexOf(x)).filter(t=>Number(t.split(":")[1])<i);if(old.join()!==want.join())continue}
 let p2=2*G.p[d]+1;if(ch[f].some(([a,b])=>alt(a,b,p,p2)))continue;
 let m=req.delete(z);if(!m)opt.delete(z);sel.push({s:z,p:e.p,bit});if(z>=8)bseq.push(x);ch[f].push([p,p2]);let d2=d^1;route(G.face[d2],2*G.p[d2]+1);ch[f].pop();if(z>=8)bseq.pop();sel.pop();(m?req:opt).add(z)
 }
 }
 route(sf,sp)
}
for(let mirror of [0,1])for(let start of [0,1]){let rim=["A0","A8"];rim.splice(start+1,0,"B0");rec(A,[],R0,rim,mirror);if(stop)break}
return{pos,states,nodes,stop,count:out.length,ms:Date.now()-t0,out}
}
function build(W,R,rim){
 let edges=[],at=new Map(),occ={};
 function add(u,v,s,p){let e=edges.length;edges.push({u,v,s,p});at.set(u,(at.get(u)||[]).concat(2*e));at.set(v,(at.get(v)||[]).concat(2*e+1));return e}
 for(let [V,pre,off] of [[W[0],"A",0],[W[1],"B",8],[W[2],"C",16],[W[3],"D",18]])for(let i=0;i<V.length;i++){let seq=[pre+i,...V[i],pre+(i+1)],s=i+off;for(let p=0;p<seq.length-1;p++){let u=seq[p],v=seq[p+1],e=add(u,v,s,p);if(u.includes(":"))(occ[u]??={})[s]={...occ[u][s],o:2*e};if(v.includes(":"))(occ[v]??={})[s]={...occ[v][s],i:2*e+1}}}
 let rimE=[];for(let i=0;i<rim.length;i++)rimE.push(add(rim[i],rim[(i+1)%rim.length],-1,i));
 for(let [x,os] of Object.entries(occ)){let [a,b]=x.split(":").map(Number),ra=os[a],rb=os[b];let r=[ra.i,rb.i,ra.o,rb.o];if(R[x])r.reverse();at.set(x,r)}
 for(let i=0;i<rim.length;i++){let v=rim[i],rin=2*rimE[(i-1+rim.length)%rim.length]+1,rout=2*rimE[i],int=at.get(v).filter(d=>edges[d>>1].s!==-1);if(int.length>1)throw Error("rim");at.set(v,[rin,...int,rout])}
 let next=[],face=[],p=[],fs=[];for(let r of at.values())for(let i=0;i<r.length;i++)next[r[i]]=r[(i+1)%r.length];for(let d=0;d<2*edges.length;d++)if(face[d]===undefined){let L=[],q=d;while(face[q]===undefined){face[q]=fs.length;p[q]=L.length;L.push(q);q=next[q^1]}if(q!==d)throw Error("bad face");fs.push(L)}
 if(fs.length!==edges.length-at.size+2)throw Error("nonplanar");
 let outer=face[2*rimE[0]+1];if(!fs[outer].every(d=>edges[d>>1].s===-1))throw Error("outside wrong");return {edges,at,face,p,fs,rimE,outer}
}
function alt(a,b,c,d){if(new Set([a,b,c,d]).size<4)throw Error("coinc");let lo=Math.min(a,b),hi=Math.max(a,b);return (lo<c&&c<hi)!==(lo<d&&d<hi)}
function solveSecond(rows,pos,limit=Infinity){let pos2=[1,2,3].filter(x=>x!==pos),place=[0,pos,...pos2],offset=[0,8,16,18],lens=[8,8,2,2];let states=Array(5).fill(0),out=[],nodes=0,t0=Date.now(),stop=false;function which(z){return z<8?0:z<16?1:z<18?2:3}function active(z){let t=which(z),q=z-offset[t];return q===0||q===lens[t]-1}
function rec(W,R,rim,k){if(stop)return;states[k]++;if(++nodes>limit){stop=true;return}if(k===4){out.push({W,R,rim});return}
 let t=2+(k>>1),j=k%2,i=offset[t]+j,pre=t===2?"C":"D";
 if(j===0){for(let z=0;z<rim.length;z++){let rb=rim.slice();rb.splice(z+1,0,pre+"0");piece(W,R,rb,k)}}
 else piece(W,R,rim,k)
}
function piece(W,R,rim,k){if(stop)return;let t=2+(k>>1),j=k%2,i=offset[t]+j,pre=t===2?"C":"D",G=build(W,R,rim);
 let req=new Set,opt=new Set;for(let z=0;z<i;z++)if((z+i)%2){let a=which(z);if(a===t)continue;if(!active(z))req.add(z);else {let good=j===0?(place[a]+1)%4===place[t]:(place[t]+1)%4===place[a];if(good)opt.add(z)}}
 let sel=[],ch=G.fs.map(()=>[]),ds=G.at.get(pre+j),sd=j===0?ds.at(-1):ds[0],sf=G.face[sd],sp=2*G.p[sd];if(sf===G.outer)throw Error("outside");
 function done(p){let X=W.map(K=>K.map(w=>w.slice())),O={...R},w=[];for(let z of sel){let x=z.s+":"+i,a=which(z.s);X[a][z.s-offset[a]].splice(z.p,0,x);O[x]=z.bit;w.push(x)}X[t].push(w);let rb=rim.slice();if(j===1)rb.splice(p+1,0,pre+"2");rec(X,O,rb,k+1)}
 function route(f,p){if(!req.size){if(j===0)done(-1);else for(let d of G.fs[f]){let e=G.edges[d>>1];if(e.s!==-1||d&1)continue;let q=2*G.p[d]+1;if(ch[f].some(([a,b])=>alt(a,b,p,q)))continue;done(e.p)}}
 for(let d of G.fs[f]){let e=G.edges[d>>1],z=e.s;if(!req.has(z)&&!opt.has(z))continue;let q=2*G.p[d]+1;if(ch[f].some(([a,b])=>alt(a,b,p,q)))continue;let m=req.delete(z);if(!m)opt.delete(z);sel.push({s:z,p:e.p,bit:d&1});ch[f].push([p,q]);let nd=d^1;route(G.face[nd],2*G.p[nd]+1);ch[f].pop();sel.pop();(m?req:opt).add(z)}
 }
 route(sf,sp)
}
for(let row of rows)rec([row.P,row.Q,[],[]],row.R,row.rim,0);return{pos,states,count:out.length,nodes,stop,ms:Date.now()-t0,out}}

function canon(row){let R=Object.fromEntries(Object.keys(row.R).sort((x,y)=>x.localeCompare(y)).map(x=>[x,row.R[x]]));return {W:row.W,R,rim:row.rim}}
function order(a,b){let x=JSON.stringify(a),y=JSON.stringify(b);return x<y?-1:x>y?1:0}
const out=[];let base=I.find(x=>x.n===8);for(let p of [1,2,3]){let a=solveFirst(base,p),b=solveSecond(a.out,p);if(a.stop||b.stop)throw Error("cutoff");let rows=b.out.map(canon).sort(order);if(new Set(rows.map(JSON.stringify)).size!==rows.length)throw Error("duplicate");out.push({pos:p,first:a.count,complete:b.count,rows})}return out