
const F=[[8,3,15,0],[16,18,10,1],[9,19,17,2],[14,4,11,7],[20,22,13,5],[12,23,21,6]],C=[[4,6,2,0],[1,3,7,5],[1,5,4,0],[2,6,7,3],[2,3,1,0],[4,5,7,6]];
const sf=[],sp=[];for(let j=0;j<6;j++)for(let k=0;k<4;k++){sf[F[j][k]]=j;sp[F[j][k]]=k}
const norm=x=>(x%4+4)%4,corner=(f,k)=>8*Math.floor(f/6)+C[f%6][norm(k)],side=(f,k)=>[corner(f,k),corner(f,k+1)];
const other=[];for(let f=0;f<6;f++)for(let k=0;k<4;k++){let [a,b]=side(f,k);for(let g=0;g<6;g++)if(g!==f)for(let t=0;t<4;t++)if(side(g,t).join()===b+','+a)other[4*f+k]=[g,t]}
function reverse(q){let [f,k]=q,[g,t]=other[4*(f%6)+k];return [6*Math.floor(f/6)+g,t]}
const succ=(i,blocks)=>{let n=0;for(let k of blocks){if(i<n+k)return n+(i-n+1)%k;n+=k}throw Error('slot')};
let rhoS=Array.from({length:24},(_,i)=>succ(i,[8,3,3,2,2,2,2,2])),rhoT=Array.from({length:12},(_,i)=>succ(i,[8,2,2])),rhoV=Array.from({length:12},(_,i)=>succ(i,[3,3,2,2,2]));
const equal=(a,b)=>a.join()===b.join(),raw=[],stat={rows:0,places:0,tests:0,slot:0,normal:0,upper:0,physical:0,forced:0};
function partition(items,edges){let p=new Map(items.map(i=>[i,i]));function root(i){while(p.get(i)!==i)i=p.get(i);return i}for(let[a,b]of edges)p.set(root(a),root(b));let g=new Map;for(let i of items){let r=root(i);if(!g.has(r))g.set(r,[]);g.get(r).push(i)}return [...g.values()]}
const pairKey=(a,b)=>a<b?a+'|'+b:b+'|'+a,sortRow=(a,b)=>JSON.stringify([a.m,a.vm,a.P,a.W]).localeCompare(JSON.stringify([b.m,b.vm,b.P,b.W]));
for(let row of R.raw){if(!row.pair||row.choices.some(x=>x.seq.length))continue;stat.rows++;
 const P=Array(6).fill(null),constraints=row.E.map(([i,j,a,b])=>[i,j,a,b]),done=new Set;
 function rec(nc){if(P.every(q=>q)){stat.places++;complete(P.map(q=>q.slice()));return}
 let f=-1;for(let j=0;j<6;j++)if(!P[j]&&constraints.some(([i,k,a,b])=>a===j&&P[b]||b===j&&P[a])){f=j;break}
 let neighbor=f>=0;if(f<0)f=P.findIndex(q=>q===null);
 for(let c=0;c<=nc;c++){if(c===nc&&neighbor)continue;for(let g=0;g<(c===nc?1:6);g++)for(let t=0;t<(c===nc?1:4);t++){
 let face=6*c+g;if(done.has(face))continue;P[f]=[c,g,t];let valid=true;
 for(let[i,j,a,b]of constraints)if(P[a]&&P[b]){let x=P[a],y=P[b];if(!equal(reverse([6*x[0]+x[1],norm(x[2]+sp[i])]),[6*y[0]+y[1],norm(y[2]+sp[j])])){valid=false;break}}
 if(valid){done.add(face);rec(nc+(c===nc));done.delete(face)}P[f]=null;
 }}
 }
 function complete(P){let S=Array.from({length:24},(_,i)=>{let[c,f,k]=P[sf[i]];return[6*c+f,norm(k+sp[i])]});
 let inv=new Map;for(let i=0;i<24;i++)inv.set(S[i].join(),i);
 for(let k=0;k<3;k++){let vm=Array(12),V=S.slice(8,14);for(let i=0;i<3;i++){let j=3+(k-i+3)%3,a=6+2*i,b=a+1;vm[i]=a;vm[a]=i;vm[j]=b;vm[b]=j;V[a]=reverse(V[i]);V[b]=reverse(V[j])}
 let W=S.slice(0,8),missing=[];for(let i=8;i<12;i++){if(row.m[i]<8)W[i]=reverse(W[row.m[i]]);else missing.push(i)}
 if(!missing.length)check(P,S,W,V,vm,inv);else{if(missing.length!==2||row.m[missing[0]]!==missing[1])throw Error('unresolved');let nc=1+Math.max(...P.map(q=>q[0]));for(let c=0;c<=nc;c++)for(let f=0;f<(c===nc?1:6);f++)for(let t=0;t<(c===nc?1:4);t++){let W2=W.slice();W2[missing[0]]=[6*c+f,t];W2[missing[1]]=reverse(W2[missing[0]]);check(P,S,W2,V,vm,inv)}}
 }}
 function check(P,S,W,V,vm,inv){stat.tests++;
 let ext=[],used=new Set(Array.from({length:14},(_,i)=>i)),overlap=[];
 for(let[Q,start]of [[W,8],[V,6]])for(let i=start;i<12;i+=2){let x=Q[i],y=Q[i+1],a=inv.get(x.join()),b=inv.get(y.join());if(a!==undefined||b!==undefined){if(a===undefined||b===undefined||a<14||b<14||(a^1)!==b||used.has(a)||used.has(b))return;used.add(a);used.add(b);overlap.push(a>>1);}else{if(x[0]===y[0])return;ext.push([x,y])}}
 stat.slot++;
 let belts=new Map,slots=new Set;
 for(let[[f,k],[g,l]]of ext){if(slots.has(f*4+k)||slots.has(g*4+l))return;slots.add(f*4+k);slots.add(g*4+l);
 let p=Array.from({length:4},(_,i)=>corner(g,k+l+1-i)),q=Array.from({length:4},(_,i)=>corner(f,k+l+1-i));
 if(belts.has(f)&&!equal(belts.get(f),[g,...p])||belts.has(g)&&!equal(belts.get(g),[f,...q]))return;belts.set(f,[g,...p]);belts.set(g,[f,...q]);}
 let external=[...belts].filter(([f,e])=>f<e[0]).sort((a,b)=>a[0]-b[0]).map(([f,e])=>[f,e[0],e.slice(1)]);
 stat.normal++;let rr={m:row.m,vm,P,W,V,overlap,external,upperGraph:false,upperCap:false,planar:false};raw.push(rr);
 let h1=[],rays=[];
 for(let i=0;i<24;i++)h1.push([S[i],true,S[rhoS[i]],false]);
 for(let[f,g,p]of external)for(let k=0;k<4;k++){let l=Array.from({length:4},(_,i)=>corner(g,i)).indexOf(p[k]);h1.push([[f,k],false,[g,norm(l-1)],true]);}
 for(let [a,ea,b,eb]of h1)rays.push([a[0]+':'+corner(a[0],a[1]+Number(ea)),b[0]+':'+corner(b[0],b[1]+Number(eb))]);
 let graph=[],rmap=new Map,uv=new Map;
 for(let [a,b]of rays){if(a===b||rmap.has(a)&&rmap.get(a)!==b||rmap.has(b)&&rmap.get(b)!==a)return;rmap.set(a,b);rmap.set(b,a);let u=Number(a.split(':')[1]),v=Number(b.split(':')[1]),key=pairKey(u,v),rkey=pairKey(a,b);if(uv.has(key)&&uv.get(key)!==rkey)return;if(!uv.has(key)){uv.set(key,rkey);graph.push([u,v])}}
 let verts=[...new Set(graph.flat())],parts=partition(verts,graph),adj=new Map(verts.map(v=>[v,[]]));for(let[u,v]of graph){adj.get(u).push(v);if(u!==v)adj.get(v).push(u)}
 for(let g of parts){let loop=g.some(v=>adj.get(v).includes(v));if(g.length>(loop?2:8)||g.some(v=>adj.get(v).length+Number(adj.get(v).includes(v))>3))return;
 let n=loop?2:8,assign=new Map;
 function fit(i,used){if(i===g.length)return true;let u=g[i];for(let k=0;k<n;k++){if(i===0&&k!==0||used&(1<<k))continue;if(adj.get(u).some(v=>v===u?!loop:assign.has(v)&&(!loop&&![1,2,4].includes(k^assign.get(v)))))continue;assign.set(u,k);if(fit(i+1,used|(1<<k)))return true;assign.delete(u)}return false}
 if(!fit(0,0))return;}
 rr.upperGraph=true;stat.upper++;
 let caps=[];
 for(let[Q,m,rho]of [[W,row.m,rhoT],[V,vm,rhoV]]){let seen=new Set;for(let i=0;i<12;i++)if(!seen.has(i)){let j=i,VV=[],EE=[];do{seen.add(j);VV.push(corner(Q[j][0],Q[j][1]));let a=Q[m[j]],k=rho[m[j]],b=Q[k],x=a[0]+':'+corner(a[0],a[1]+1),y=b[0]+':'+corner(b[0],b[1]);EE.push(pairKey(x,y));j=k}while(j!==i);caps.push([VV,EE])}}
 for(let [v,e]of caps){if(new Set(v).size===4)continue;if(new Set(v).size!==2)return;let trans=e.filter((_,i)=>v[i]!==v[(i+1)%4]);if(trans.length!==2||trans[0]!==trans[1])return}
 for(let i=0;i<caps.length;i++)for(let j=0;j<i;j++){let[v,e]=caps[i],[w,f]=caps[j],z=[...new Set(v.filter(x=>w.includes(x)))];if(z.length&&(new Set(v).size!==4||new Set(w).size!==4||z.length!==2||!e.some(x=>f.includes(x))))return}
 rr.upperCap=true;stat.physical++;
 function liftPos(q,e,otherSheet){let f=q[0],v=corner(f,q[1]+Number(e)),a=(f%6)>>1,b=(reverse(q)[0]%6)>>1;if(otherSheet)b=3-a-b;let g=6*Math.floor(f/6)+2*b+((v>>b)&1),i=Array.from({length:4},(_,k)=>corner(g,k)).indexOf(v),prev=reverse([g,norm(i-1)])[0],next=reverse([g,i])[0];if(prev!==f&&next!==f)throw Error('corner');return 8*g+2*i+Number(next===f)}
 let pe=[];for(let i=0;i<24;i++)for(let s=0;s<2;s++)pe.push([liftPos(S[i],true,s),liftPos(S[rhoS[i]],false,s)]);
 for(let[f,g,p]of external)for(let i=0;i<4;i++){let j=Array.from({length:4},(_,k)=>corner(g,k)).indexOf(p[i]);for(let s=0;s<2;s++){pe.push([liftPos([f,i],false,s),liftPos([g,norm(j-1)],true,s)]);pe.push([liftPos([f,i],true,s),liftPos([g,norm(j-1)],false,s)])}}
 let mate=new Map,disk=new Map;for(let[a,b]of pe){if(a===b||mate.has(a)&&mate.get(a)!==b||mate.has(b)&&mate.get(b)!==a)return;mate.set(a,b);mate.set(b,a)}
 for(let a of mate.keys()){let f=a>>3;if(!disk.has(f))disk.set(f,[]);disk.get(f).push(a%8)}
 let pg=partition([...disk.keys()],[...mate].map(([a,b])=>[a>>3,b>>3])),rot=new Map;for(let [f,L]of disk){L.sort((a,b)=>a-b);for(let i=0;i<L.length;i++)rot.set(8*f+L[i],8*f+L[(i+1)%L.length]);}
 let seen=new Set,n=0;for(let a of mate.keys())if(!seen.has(a)){n++;let b=a;do{seen.add(b);b=mate.get(rot.get(b))}while(b!==a)}
 rr.planar=2*pg.length-disk.size+mate.size/2-n===0;if(rr.planar)stat.forced++;
 }
 rec(0);
}
raw.sort(sortRow);return{stat,raw};
