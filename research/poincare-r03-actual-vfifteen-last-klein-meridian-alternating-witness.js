"use strict";
const x=[0,1,3,4,2],y=[2,3,1,4,0],I=[0,1,2,3,4];
const q="XXYXyxxyXYXXyyy",us=["YYYxxyx","YYxxyxY"];
const mul=(a,b)=>b.map(i=>a[i]);
const invert=a=>I.map(i=>a.indexOf(i));
const equals=(a,b)=>a.every((x,i)=>x===b[i]);
const even=a=>a.reduce((n,x,j)=>n+a.slice(j+1).filter(y=>x>y).length,0)%2===0;
const letters={x,X:invert(x),y,Y:invert(y)};
const ev=w=>[...w].reduce((p,c)=>mul(p,letters[c]),I);
const exp=(w,a)=>[...w].reduce((s,c)=>s+(c===a?1:c===a.toUpperCase()?-1:0),0);
function run(){
 if(!even(x)||!even(y)||!equals(ev(q),I))throw Error("not a genuine alternating-group relator");
 if(exp(q,"x")!==-4||exp(q,"y")!==3)throw Error("primitive degree row");
 const comm=ev("xyXY");
 if(equals(comm,I))throw Error("orientation-kernel commutator is trivial");
 return us.map(u=>{
  const d=3*exp(u,"x")+4*exp(u,"y"),c=ev(u);
  if(d!==1||!equals(mul(c,c),I)||equals(c,I))throw Error("bad meridian-square witness");
  return {q,u,d,x,y,c,comm};
 });
}
module.exports={run};