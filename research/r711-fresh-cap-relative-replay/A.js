// R702 supplied D pants all three lower caps on one actual torus: local necessary scout, not exclusion.
// R702 exact necessary cyclic6 H(6,4,4) domain and local M2 T-component test. Version A.
function enumerateA(){
 const mats=[];
 for(let a=0;a<=3;a++)for(let b=0;b<=3-a;b++)for(let c=0;c<=3;c++)for(let d=0;d<=3-c;d++){
   const R0=[a,b,3-a-b],R1=[c,d,3-c-d],R2=R0.map((x,i)=>3-x-R1[i]);
   if(R2.some(x=>x<0))continue;
   const M=[R0,R1,R2],adj=Array.from({length:6},()=>[]);
   for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(M[i][j]){adj[i].push(j+3);adj[j+3].push(i)}
   const vis=new Set([0]),Q=[0];
   while(Q.length)for(const w of adj[Q.pop()])if(!vis.has(w)){vis.add(w);Q.push(w)}
   if(vis.size===6)mats.push(M);
 }
 const counts={matrices:mats.length,rotations:0,D:0,cyclicParity:0,candidates:0,pass:0};
const stats={},rows=[];
for(let mi=0;mi<mats.length;mi++){
 const M=mats[mi],stars=Array.from({length:6},()=>[]),ends=[];
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<M[i][j];k++){const e=ends.length;ends.push([i,j+3]);stars[i].push(2*e);stars[j+3].push(2*e+1)}
 for(let rot=0;rot<64;rot++){
 const sig=Array(18);counts.rotations++;
 for(let i=0;i<6;i++){const S=[...stars[i]];if(rot>>i&1)S.reverse();for(let j=0;j<3;j++)sig[S[j]]=S[(j+1)%3]}
 const seen=new Set(),faces=[];
 for(let d=0;d<18;d++)if(!seen.has(d)){const f=[];let z=d;do{seen.add(z);f.push(z);z=sig[z^1]}while(z!==d);faces.push(f)}
 if(faces.map(f=>f.length).sort((a,b)=>a-b).join()!=="4,4,10")continue;counts.D++;
 let parity=false;
 for(let bits=0;bits<8;bits++){const signs=Array(18);for(let j=0;j<3;j++)for(let k=0;k<faces[j].length;k++)signs[faces[j][k]]=(bits>>j&1)^(k&1);if(signs.every((x,k)=>x!==signs[k^1])){parity=true;break}}
 if(!parity)continue;counts.cyclicParity++;
 const F=faces.find(f=>f.length===10),sq=faces.filter(f=>f.length===4);
 const fo=[0,1,5,6,7,1,0,2,3,4],g=[0,2,3,4],h=[1,5,6,7];
 for(let sw=0;sw<2;sw++)for(let fd of [1,-1])for(let fp=0;fp<10;fp++)for(let gd of [1,-1])for(let gp=0;gp<4;gp++)for(let hd of [1,-1])for(let hp=0;hp<4;hp++){
 const T=Array(18),G=sq[sw],H=sq[1-sw];
 for(let i=0;i<10;i++)T[F[(fp+fd*i+10)%10]]=fo[i];
 for(let i=0;i<4;i++)T[G[(gp+gd*i+4)%4]]=g[i],T[H[(hp+hd*i+4)%4]]=h[i];
 const adj=Array.from({length:8},()=>[]);
 for(let d=0;d<18;d+=2){adj[T[d]].push(T[d^1]);adj[T[d^1]].push(T[d])}
 const done=new Set(),cs=[];
 for(let i=0;i<8;i++)if(!done.has(i)){const C=[],Q=[i];done.add(i);while(Q.length){const x=Q.pop();C.push(x);for(const y of adj[x])if(!done.has(y))done.add(y),Q.push(y)}cs.push(C.sort((a,b)=>a-b))}
 const ex=cs.find(c=>c.includes(0)),rest=cs.filter(c=>!c.includes(0));
 const opposite=ex.includes(1),norm=rest.every(c=>c.length===1||c.length===4);
 const db=opposite&&ex.length===2&&adj[0].filter(x=>x===0).length===2&&adj[1].filter(x=>x===1).length===2;
 const th=opposite&&ex.length===5&&adj[0].every(x=>x>=2)&&adj[1].every(x=>x>=2)&&new Set(adj[0]).size===3&&JSON.stringify([...adj[0]].sort())===JSON.stringify([...adj[1]].sort());
 const pairs=new Map();const P=[{face:F,labels:fo,p:fp,d:fd},{face:G,labels:g,p:gp,d:gd},{face:H,labels:h,p:hp,d:hd}];for(const {face,labels,p,d} of P){let L=face.length;for(let k=0;k<L;k++){const i=(p+d*k+L)%L,j=(p+d*(k+1)+L)%L, edge=[labels[k],labels[(k+1)%L]].sort((a,b)=>a-b).join(",");const v=ends[face[d===1?j:i]>>1][face[d===1?j:i]&1];if(!pairs.has(edge))pairs.set(edge,[]);pairs.get(edge).push(v)}}const aH=[...pairs.values()],nLoops=aH.filter(p=>p.length===2&&p[0]===p[1]).length;let phy="not";let H1Pairs=null, physical=null, LP=null;if(norm&&(db||th)&&aH.length===9&&aH.every(p=>p.length===2)&&nLoops===6){
 const starL=stars.map((st,v)=>{const z=[...st];if(rot>>v&1)z.reverse();return z.reverse()}),vv=d=>ends[d>>1][d&1],ray=d=>starL[vv(d)].indexOf(d);
 const hm=new Map();
 for(const {face,labels,p,d} of P){let L=face.length;for(let k=0;k<L;k++){const i=(p+d*k+L)%L,j=(p+d*(k+1)+L)%L, edge=[labels[k],labels[(k+1)%L]].sort((a,b)=>a-b).join(",");let cur=face[d===1?i:j],nxt=face[d===1?j:i],v=vv(nxt),r=3-ray(cur^1)-ray(nxt);if(r<0||r>2||vv(cur^1)!==v)throw Error("bad corner");if(!hm.has(edge))hm.set(edge,[]);hm.get(edge).push([v,r,1]);}}
 const lower=[];for(let d=0;d<18;d+=2)lower.push([[vv(d),ray(d),0],[vv(d^1),ray(d^1),0]]);for(const xs of hm.values()){if(xs.length!==2)throw Error("bad h1 pair");lower.push(xs)}
 const code=(v,i,k,b)=>(((3*v+i)*3+k)*2+b);
 const alpha=Array(108),rho=Array(108),allowed=[];
 for(let v=0;v<6;v++)for(let i=0;i<3;i++){const j=(i+1)%3,k=(i+2)%3,S=[[j,1],[k,1],[j,0],[k,0]].map(([r,b])=>code(v,i,r,b));for(let n=0;n<4;n++){allowed.push(S[n]);rho[S[n]]=S[(n+3)%4]}}
 for(const [[v,i,b],[w,l,c]] of lower){if(b!==c)throw Error("bad sign");const L=(i+2)%3,R=(i+1)%3,L2=(l+2)%3,R2=(l+1)%3;for(const [a,z] of [[code(v,L,i,b),code(w,R2,l,c)],[code(v,R,i,b),code(w,L2,l,c)]]){if(alpha[a]!==undefined||alpha[z]!==undefined)throw Error("repeat");alpha[a]=z;alpha[z]=a;}}
 const vis=new Set(),Fcyc=[],FC=[];for(const a of allowed){if(alpha[a]===undefined)throw Error("missing edge");if(!vis.has(a)){let d=a,L=0,cs=[];do{vis.add(d);L++;cs.push(d);d=rho[alpha[d]]}while(d!==a);Fcyc.push(L);FC.push(cs)}}
 // connectivity of graph on physical vertices through selected edges
 const pv=new Set([0]),qv=[0],gV=Array.from({length:18},()=>[]);for(const a of allowed)gV[a/6|0].push(alpha[a]/6|0);while(qv.length)for(const w of gV[qv.pop()])if(!pv.has(w)){pv.add(w);qv.push(w)}
 phy="V"+pv.size+"F"+Fcyc.length;H1Pairs=lower.slice(9);physical=FC;LP=lower;
 }
 const pass=phy==="V18F20";
 const typ=[opposite?ex.length:"split",db?"D":th?"T":"bad",rest.map(c=>c.length).sort().join(","),norm&&(db||th)?"loops"+nLoops+":"+phy:""].join(":");stats[typ]=(stats[typ]||0)+1;counts.candidates++;if(pass)counts.pass++,rows.push([mi,rot,sw,fd,fp,gd,gp,hd,hp,typ,adj,H1Pairs,physical,LP])
 }
 }
}
return {counts,stats,rows};}

function cellA(surv){
const assert=(x,m)=>{if(!x)throw Error(m)};
const v=d=>d/18|0, i=d=>d%18/6|0,k=d=>d%6>>1,s=d=>d&1, P=(v,i,k,s)=>18*v+6*i+2*k+s;
const h=d=>6*v(d)+2*k(d)+s(d), lv=x=>x/6|0,lk=x=>x%6>>1,ls=x=>x&1;
const pop=x=>[0,1,2].reduce((n,j)=>n+(x>>j&1),0);
const eps=x=>0, bit=(x,j)=>x>>j&1;
const result=[];
function dsu(n){let a=Array.from({length:n},(_,i)=>i);return {r:function r(i){return a[i]===i?i:a[i]=r(a[i])},join(i,j){a[this.r(i)]=this.r(j)}}}
for(const R of surv){
 const nxt={},prv={},al={},mate={},tr={};
 for(let w=0;w<6;w++)for(let u=0;u<3;u++){
 let j=(u+1)%3,l=(u+2)%3;let r=[P(w,u,j,1),P(w,u,l,1),P(w,u,j,0),P(w,u,l,0)];if(eps(w))r.reverse();
 r.forEach((x,z)=>{nxt[x]=r[(z+1)%4];prv[x]=r[(z+3)%4]});
 }
 for(const f of R.physical)for(let t=0;t<f.length;t++){let x=f[t],y=f[(t+1)%f.length];assert(al[x]===undefined,'dup');al[x]=nxt[y];}
 for(const x of Object.keys(al).map(Number)){assert(al[al[x]]===x,'alpha');let a=h(x),b=h(al[x]);assert(mate[a]===undefined||mate[a]===b,'mate');mate[a]=b;(tr[a]??=[])[i(x)]=i(al[x]);tr[a][k(x)]=k(al[x]);}
 for(let a=0;a<36;a++){assert(mate[mate[a]]===a,'lower alpha');assert(new Set(tr[a]).size===3&&tr[a].every((j,I)=>tr[mate[a]][j]===I),'transport');}
 const faces=R.physical.map((f,F)=>{
 let ds=f.map((x,t)=>s(x)+s(al[f[(t+f.length-1)%f.length]])); assert(ds.every(d=>d===ds[0]),'face occupancy');
 return {f,d:ds[0],F,marked:f.length===1};
 });
 const lift=[],baseSide=[],tile=[], lowerOcc={},upperOcc={};
 function push(O,key,obj){(O[key]??=[]).push(obj)}
 for(const {f,d,F,marked} of faces){
 let rem=new Set([0,1,2]);
 while(rem.size){
 let u=rem.values().next().value;let U=u,arcs=[];
 do{assert(rem.delete(U),'invalid lift orbit');for(const x of f){arcs.push([x,U]);U=tr[h(x)][U];}}while(U!==u);
 assert(arcs.length===f.length || marked && arcs.length===2*f.length,'branch continuation');
 lift.push({F,arcs,deg:arcs.length/f.length});
 }
 for(let side=0;side<2;side++)baseSide.push({F,side,k:d+side});
 }
 assert(lift.length===54,'face lifts');
 function occ(x,d,side,u){
 let a=h(x),b=mate[a],m=(s(x)<<k(x))|(side<<i(x))|((d-s(x))<<(3-i(x)-k(x)));
 assert(d-s(x)===0||d-s(x)===1,'real quadrant');
 let a0=Math.min(a,b);if(a>b){let M=0;for(let j=0;j<3;j++)M|=bit(m,j)<<tr[a][j];m=M;u=tr[a][u]}
 return {key:a0*8+m,m,a0,u,sign:a===a0?1:-1};
 }
 for(let b=0;b<baseSide.length;b++){
 let {F,side,k:level}=baseSide[b];const {f,d}=faces[F];
 for(const x of f){let o=occ(x,d,side,0);push(lowerOcc,o.key,{b,x,...o,sgn:o.sign*(2*side-1)});}
 }
 for(let e=0;e<lift.length;e++)for(let side=0;side<2;side++){
 let {F,arcs}=lift[e],{d}=faces[F];let T=tile.length;tile.push({e,side,k:d+side});
 for(const [x,u] of arcs){let o=occ(x,d,side,u);push(upperOcc,o.key*3+o.u,{T,x,u0:u,...o,sgn:o.sign*(2*side-1)});}
 }
 const low=dsu(baseSide.length),up=dsu(tile.length);
 for(const p of Object.values(lowerOcc)){assert(p.length===2&&p[0].sgn===-p[1].sgn,'lower face orientation');low.join(p[0].b,p[1].b);}
 for(const p of Object.values(upperOcc)){assert(p.length===2&&p[0].sgn===-p[1].sgn,'upper face orientation');up.join(p[0].T,p[1].T);}
 // true local corner masks, base and upper lifted keys; three incidence occurrences per local octant.
 const B={},U={};
 function cornerMask(x,back,d,side){assert(v(x)===v(back)&&i(x)===i(back)&&k(x)!==k(back),'corner');return (s(x)<<k(x))|(s(back)<<k(back))|(side<<i(x))}
 baseSide.forEach(({F,side},b)=>{let {f,d}=faces[F];f.forEach((x,z)=>push(B,8*v(x)+cornerMask(x,al[f[(z+f.length-1)%f.length]],d,side),b))})
 tile.forEach(({e,side},T)=>{let {F,arcs}=lift[e],{d}=faces[F];arcs.forEach(([x,u],z)=>{let [w,t]=arcs[(z+arcs.length-1)%arcs.length];assert(tr[h(w)][t]===u,'corner lift transport');push(U,24*v(x)+3*cornerMask(x,al[w],d,side)+u,T)})})
 for(const p of Object.values(B))assert(p.length===3&&p.every(b=>low.r(b)===low.r(p[0])),'base triple octant');
 for(const p of Object.values(U))assert(p.length===3&&p.every(T=>up.r(T)===up.r(p[0])),'upper triple octant');
 function regs(D,tiles,Occ,corner,Tname){
 const M=new Map;
 for(let j=0;j<tiles.length;j++){let q=D.r(j);if(!M.has(q))M.set(q,{k:tiles[j].k,F:[],E:[],V:[],marks:[]});let a=M.get(q);assert(a.k===tiles[j].k,'level consistency');a.F.push(j);}
 for(const [x,p] of Object.entries(Occ))M.get(D.r(p[0][Tname])).E.push(+x);
 for(const [x,p] of Object.entries(corner))M.get(D.r(p[0])).V.push(+x);
 for(const m of M.values()){
 m.chi=m.V.length-m.E.length+m.F.length;
 for(let j of m.F){if(Tname==='b'){let F=tiles[j].F;if(faces[F].marked)m.marks.push(F)}else{let e=tiles[j].e;if(faces[lift[e].F].marked)m.marks.push([lift[e].F,lift[e].deg])}}
 }
 let comps=Array.from(M.values());let label=Array(tiles.length);comps.forEach((m,j)=>m.F.forEach(t=>label[t]=j));return {comps,label};
 }
 const rr=regs(low,baseSide,lowerOcc,B,'b'),ss=regs(up,tile,upperOcc,U,'T');
 assert(rr.comps.every(m=>m.chi===(m.k===0?0:2))&&ss.comps.every(m=>m.chi===(m.k===0?0:2)),'boundary');assert(rr.comps.filter(m=>m.k===0).length===1,'one lower T');
 const upperT=ss.comps.filter(m=>m.k===0).length;
 const marks=rr.comps.flatMap((m,idx)=>m.marks.map(F=>[idx,F]));
 const kg={};for(const [idx,F] of marks)(kg[F]??=[]).push(idx);
 const kn=Object.keys(kg).map(Number),kt=dsu(rr.comps.length);
 for(const F of kn){assert(kg[F].length===2,'mark endpoints');kt.join(...kg[F]);}
 const Kcomponents=new Set(marks.map(([idx])=>kt.r(idx))).size;
 // full chamber graph edge orientation from negative to positive side.
 const edges=lift.map((l,e)=>[ss.label[2*e],ss.label[2*e+1]]);
 const rims=[];let es=[];
 for(let a=0;a<36;a++)if(a<mate[a])for(let u=0;u<3;u++){
 let j=(lk(a)+1)%3,l=(lk(a)+2)%3;
 let masks=[0,1<<j,(1<<j)|(1<<l),1<<l].map(m=>m|(ls(a)<<lk(a)));
 let ring=[];
 for(let t=0;t<4;t++){
 let m=masks[t],n=masks[(t+1)%4],delta=m^n;
 let p=upperOcc[(a*8+m)*3+u];assert(p&&p.length===2,'rim quadrant');
 // choose its face on coordinate toggled plane. Recover physical sheet at canonical endpoint from directed occurrence.
 let w=p.find(o=>delta===(1<<(h(o.x)===a?i(o.x):i(al[o.x]))));
 assert(w,'rim selected face');let {e,side}=tile[w.T],sgn=side===0?1:-1,newT=2*e+1-side;
 assert(upperOcc[(a*8+n)*3+u].some(o=>o.T===newT),'rim next actual side');
 assert(edges[e][side]===ss.label[w.T]&&edges[e][1-side]===ss.label[newT],'rim endpoints');
 ring.push(sgn*(e+1));
 }
 for(let t=0;t<4;t++){let g=ring[t],z=ring[(t+1)%4];assert(edges[Math.abs(g)-1][g>0?1:0]===edges[Math.abs(z)-1][z>0?0:1],'closed rim');}
 rims.push(ring);es.push([a,u]);
 }
 assert(rims.length===54,'rims');
 // component ID and exact local tile records preserved.
 let rec={P:R.P,ms:R.ms,upperT,Kcomponents,lower:rr.comps.map(m=>({k:m.k,V:m.V,E:m.E,F:m.F,marks:m.marks,chi:m.chi})),upper:ss.comps.map(m=>({k:m.k,V:m.V,E:m.E,F:m.F,marks:m.marks,chi:m.chi})),lift,edges,rims,edgeMarks:es};
 result.push(rec)
}
return result
}



function partialA(R){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const pid=R.upper.findIndex(m=>m.k===0);
 const side=R.upper.map(m=>{const b=new Set(m.V.map(x=>((x%24/3|0)>>(x%3))&1));assert(b.size===1,'in/out bank consistency');return [...b][0]});
 assert(side[pid]===0,'P outside');
 assert(side.filter(x=>x===1).length===12,'inside count');
 let vmap=new Map,edges=[],emap=new Map,nv=1;
 for(let i=0;i<side.length;i++)if(i!==pid)vmap.set(i,side[i]===1?0:nv++);
 assert(nv===7,'7 actual balls');
 R.edges.forEach(([a,b],e)=>{
   if(a===pid||b===pid||side[a]&&side[b])return;
   emap.set(e+1,edges.length+1);edges.push([vmap.get(a),vmap.get(b)]);
 });
 const rims=[];
 R.rims.forEach((w,j)=>{
  const [a,u]=R.edgeMarks[j]; if(a%2===0)return;
  // third unselected h1 point = actual inside, entire ring internal to fresh cap.
  let z=w.filter(x=>emap.has(Math.abs(x))).map(x=>Math.sign(x)*emap.get(Math.abs(x)));
  if(!z.length)return;
  assert(z.length===3,'selected h1 triangle rim');
  for(let k=0;k<z.length;k++){let a=z[k],b=z[(k+1)%z.length];assert(edges[Math.abs(a)-1][a>0?1:0]===edges[Math.abs(b)-1][b>0?0:1],'rim closed');}
  rims.push(z);
 });
 assert(edges.length===25&&rims.length===18,'actual trimmed count');
 const active=new Set(edges.map((_,i)=>i+1)), rels=rims.map((w,i)=>({w,i})),steps=[];
 while(true){
 const counts=new Map;for(const {w} of rels)for(const x of w)counts.set(Math.abs(x),(counts.get(Math.abs(x))||0)+1);
 const e=[...active].find(e=>counts.get(e)===1);
 if(!e)break;
 const j=rels.findIndex(({w})=>w.some(x=>Math.abs(x)===e));
 steps.push([e,rels[j].i]);rels.splice(j,1);active.delete(e);
 }
 const final=[...active];let nb=Array.from({length:nv},()=>[]);
 for(let e of final){let [a,b]=edges[e-1];nb[a].push(b);nb[b].push(a);}
 let vis=new Set([0]),Q=[0];while(Q.length)for(let v of nb[Q.pop()])if(!vis.has(v)){vis.add(v);Q.push(v)}
 return [R.P,side,edges,rims,steps,final,vis.size,rels.map(x=>x.w)];
}

const E=enumerateA(), C=cellA(E.rows.map(r=>({P:r.slice(0,9),physical:r[12]})));
const rows=C.map(partialA), stats={};
for(let r of rows){let k=[r[4].length,r[5].length,r[6],r[7].length].join("/");stats[k]=(stats[k]||0)+1;}
return {counts:E.counts,stats,rows};