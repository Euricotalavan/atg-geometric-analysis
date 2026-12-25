"use strict";
const v="XXYYxyyxYYXXyyyyy",U=["XXYYXyyxxyy","XXYYxxyyxYY"],S=[0,1,2,3,4];
const mulP=(a,b)=>b.map(i=>a[i]),invP=a=>S.map(i=>a.indexOf(i)),ex=(w,a)=>[...w].reduce((d,c)=>d+(c===a?1:c===a.toUpperCase()?-1:0),0);
const eq=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]),pos=a=>((a%7)+7)%7,sgn=a=>a.map(x=>pos(-x)),eye=[1,0,0,1];
const mulM=(a,b)=>[a[0]*b[0]+a[1]*b[2],a[0]*b[1]+a[1]*b[3],a[2]*b[0]+a[3]*b[2],a[2]*b[1]+a[3]*b[3]].map(pos);
const mv=(a,b)=>[a[0]*b[0]+a[1]*b[1],a[2]*b[0]+a[3]*b[1]].map(pos);
const invM=a=>[a[3],pos(-a[1]),pos(-a[2]),a[0]];
function run(){
 const p=[0,1,3,4,2],q=[1,2,0,3,4],a=[0,1,6,2],b=[1,0,2,1];
 const P={x:p,X:invP(p),y:q,Y:invP(q)},M={x:a,X:invM(a),y:b,Y:invM(b)};
 const pe=w=>[...w].reduce((z,c)=>mulP(z,P[c]),S),me=w=>[...w].reduce((z,c)=>mulM(z,M[c]),eye);
 const id=a=>eq(a,eye)||eq(a,sgn(eye));
 if(ex(v,"x")!==-2||ex(v,"y")!==3||!eq(pe(v),S)||!id(me(v)))throw Error("bad actual even relator");
 if(eq(pe("xyXY"),S)||id(me("xyXY")))throw Error("bad orientation-even commutator");
 if(eq(pe("xy"),S)||!eq(pe("xyxyxyxyxy"),S))throw Error("permutation power");
 if(!eq(mv(a,[1,1]),[1,1])||!eq(mv(b,[0,1]),[0,1])||id(a)||id(b))throw Error("unipotent line witness");
 if(pos(a[0]+a[3])!==2||pos(b[0]+b[3])!==2||pos(a[0]*a[3]-a[1]*a[2])!==1||pos(b[0]*b[3]-b[1]*b[2])!==1)throw Error("unipotent matrices");
 return U.map(u=>{
  const d=3*ex(u,"x")+2*ex(u,"y");
  if(Math.abs(d)!==1||!eq(pe(u+u),S)||!id(me(u+u)))throw Error("not an actual native meridian-square certificate");
  return {v,u,d,perm:{x:p,y:q,relator:pe(v),u:pe(u),comm:pe("xyXY")},psl:{x:a,y:b,relator:me(v),u:me(u),square:me(u+u),comm:me("xyXY")}};
 });
}
module.exports={run};