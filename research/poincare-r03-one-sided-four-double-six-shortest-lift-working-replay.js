// Working companion; route classes in actual row8 corridor, not a global closure.
// Execute with the unchanged linked-axis source passed as axisSource.
const src=axisSource.split("const assert=(x,m)")[0]
 .replace("return C;\n}\nfunction cyclicEq","return {C,idx,EW};\n}\nfunction cyclicEq");
const run=new Function(src+String.raw`
const D=[2,3,-1,-2,-3,4,4,-1],J=[1,4,2,-3,1,4,2,-3,1,-4,3,2];
const g=marked([D],4),ev=axes(J,g.rho,g.t),{C,idx,EW}=contours(J,ev);
function data(c){let w=[],P={};for(const e of c.path){let t=EW[Math.abs(e)-1];
 if(e<0){w=red(w.concat(inv(t)));P[-e]=w;}else{P[e]=w;w=red(w.concat(t));}
}return {w,P};}
const all=C.map(data),O=3,P=(k,l)=>all[k].P[l], over=(u,v)=>Object.keys(all[u].P).filter(e=>e in all[v].P).map(Number);
const phi=w=>w.reduce((z,x)=>z^g.t[Math.abs(x)],0);
const prefix=i=>J.slice(0,mod(i,J.length));
const out=[];
for(const [U,V] of [[5,11],[4,5],[0,8],[0,10],[0,4],[0,2],[0,7],[0,11]]){
 const [e]=over(O,U),[f]=over(U,V),[k]=over(V,O);
 const p0=P(O,e),p1=red([...p0,...inv(P(U,e)),...P(U,f)]),p2=red([...p1,...inv(P(V,f)),...P(V,k)]);
 const w=red([...p2,...inv(P(O,k))]),B=[];
 for(const [z,a,b,t] of [[e,O,U,p0],[f,U,V,p1],[k,V,O,p2]]){
  const i=z-1, p=ev[i].projectedAnchor, jSheet=phi(prefix(p)),diff=phi(t)^jSheet;
  const left=idx[z+":"+(i>ev[i].mate?"R":"L")];
  if(left!==a&&left!==b)throw Error("inexact oriented door");
  // The sign is the oriented meridian boundary sign, so reverse the other sheet.
  const sgn=(left===a?1:-1)*(diff?-1:1);
  B.push({z,a,b,p,route:phi(t),jSheet,lift:diff,sgn,t});
 }
 const split=[0,1].map(c=>B.filter(x=>x.lift===c).length);
 let bands=[];
 if(split.includes(3))for(let i=0;i<2;i++){
  const z=B[i],y=B[i+1];
  const leave=z.sgn*(z.lift?-1:1)>0?"R":"L",enter=y.sgn*(y.lift?-1:1)>0?"L":"R";
  bands.push({type:leave+"→"+enter,word: red([...prefix(z.p),...inv(z.t),...y.t,...inv(prefix(y.p))])});
 }
 out.push({U,V,w,orientation:phi(w),B,split,signs:B.map(z=>z.sgn),bands});
}
return out;`);
console.log(JSON.stringify(run()));