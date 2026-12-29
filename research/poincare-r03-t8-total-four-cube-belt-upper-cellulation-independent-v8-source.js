function run(surv){
const assert=(x,m)=>{if(!x)throw Error(m)};
const v=d=>d/18|0, i=d=>d%18/6|0,k=d=>d%6>>1,s=d=>d&1, P=(v,i,k,s)=>18*v+6*i+2*k+s;
const h=d=>6*v(d)+2*k(d)+s(d), lv=x=>x/6|0,lk=x=>x%6>>1,ls=x=>x&1;
const pop=x=>[0,1,2].reduce((n,j)=>n+(x>>j&1),0);
const eps=x=>pop(x)%2, bit=(x,j)=>x>>j&1;
const result=[];
function dsu(n){let a=Array.from({length:n},(_,i)=>i);return {r:function r(i){return a[i]===i?i:a[i]=r(a[i])},join(i,j){a[this.r(i)]=this.r(j)}}}
for(const R of surv){
 const nxt={},prv={},al={},mate={},tr={};
 for(let w=0;w<8;w++)for(let u=0;u<3;u++){
 let j=(u+1)%3,l=(u+2)%3;let r=[P(w,u,j,1),P(w,u,l,1),P(w,u,j,0),P(w,u,l,0)];if(eps(w))r.reverse();
 r.forEach((x,z)=>{nxt[x]=r[(z+1)%4];prv[x]=r[(z+3)%4]});
 }
 for(const f of R.physical)for(let t=0;t<f.length;t++){let x=f[t],y=f[(t+1)%f.length];assert(al[x]===undefined,'dup');al[x]=nxt[y];}
 for(const x of Object.keys(al).map(Number)){assert(al[al[x]]===x,'alpha');let a=h(x),b=h(al[x]);assert(mate[a]===undefined||mate[a]===b,'mate');mate[a]=b;(tr[a]??=[])[i(x)]=i(al[x]);tr[a][k(x)]=k(al[x]);}
 for(let a=0;a<48;a++){assert(mate[mate[a]]===a,'lower alpha');assert(new Set(tr[a]).size===3&&tr[a].every((j,I)=>tr[mate[a]][j]===I),'transport');}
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
 assert(lift.length===74,'face lifts');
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
 assert(rr.comps.every(m=>m.chi===2)&&ss.comps.every(m=>m.chi===2),'sphere');
 // full chamber graph edge orientation from negative to positive side.
 const edges=lift.map((l,e)=>[ss.label[2*e],ss.label[2*e+1]]);
 const rims=[];let es=[];
 for(let a=0;a<48;a++)if(a<mate[a])for(let u=0;u<3;u++){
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
 assert(rims.length===72,'rims');
 // component ID and exact local tile records preserved.
 let rec={P:R.P,ms:R.ms,lower:rr.comps.map(m=>({k:m.k,V:m.V,E:m.E,F:m.F,marks:m.marks,chi:m.chi})),upper:ss.comps.map(m=>({k:m.k,V:m.V,E:m.E,F:m.F,marks:m.marks,chi:m.chi})),lift,edges,rims,edgeMarks:es};
 result.push(rec)
}
return result
}
return run(surv)