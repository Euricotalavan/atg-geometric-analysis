function plot(Vsel){

"use strict";
const M=100000n;
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b,abs=x=>x<0n?-x:x;
const mod=(a,n)=>(a%n+n)%n;
const divFloor=(a,n)=>(a-mod(a,n))/n,divCeil=(a,n)=>-divFloor(-a,n);
const check=(a,b)=>{if(!a)throw Error(b);};
const add=(p,q)=>p.map((x,i)=>x+q[i]);
const neg=p=>p.map(x=>-x);
const sub=(p,q)=>add(p,neg(q));
const sm=(c,p)=>p.map(x=>c*x);
const det=(p,q)=>p[0]*q[1]-p[1]*q[0];
const per=p=>[-p[1],p[0]];
const dot=(p,q)=>p[0]*q[0]+p[1]*q[1];
const eq=(p,q)=>p.every((x,i)=>x===q[i]);
const str=m=>m.join(",");
const sgn=x=>x<0n?-1:x>0n?1:0;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}

const base={B:101n,A:103n,E:107n,D:109n};
const capOrient={B:-1n,A:1n,E:-1n,D:1n};
const face={A:[],B:[],J:[],X:[],Y:[]};
function put(k,a,b,n,h){
 check(!eq(a,b),"zero segment "+n);
 face[k].push({k,a,b,n,h,i:face[k].length});
}
const wire=[["A",[0n,0n]],["B",[0n,1n]]];
const U=[3n,1n],V=Vsel;
put('X',[17337n,39103n],add([17337n,39103n],sm(2n*M,[1n,2n])),'upper circle',5);
put('Y',[21100n,-40100n],add([21100n,-40100n],sm(2n*M,[1n,-2n])),'lower circle',1);
for(const [k,o] of wire){
 const p=sm(M,o),r=sm(M,add(o,U));
 put(k,p,r,"upper",6);
 put(k,r,sub(r,sm(M,V)),"lower",0);
}
const circle=[];
for(let x=-65n;x<=65n;x++)for(let y=-65n;y<=65n;y++)if(x*x+y*y===4225n)circle.push([x,y]);
const centers=[[1n,2n],[1n,1n],[0n,1n],[0n,0n],[0n,-1n],[1n,-1n],[1n,-2n],[1n,-3n]];
const names=["B","A","E","D","E","A","B","A"];
const box=["BA","AE","ED","ED","AE","BA"];
const wick={BA:-1n,AE:1n,ED:-1n};
function foot(n,d,sc){
 return sm(base[n],add(sm(63n,d),sm(-sc*16n,per(d))));
}
for(let i=0;i<6;i++){
 const n=names[i], t=names[i+1], dir=sub(centers[i+1],centers[i]);
 const root=sm(M,centers[i]), end=sm(M,centers[i+1]);
 const departure=foot(n,dir,capOrient[n]),arrival=foot(t,neg(dir),capOrient[n]);
 const next=sub(centers[i+2],centers[i+1]);
 const target=foot(t,next,capOrient[t]), co=capOrient[t];
 check(co*det(arrival,target)>0n,"registered cap sector is not its proper oriented arc");
 const nodes=circle.map(x=>sm(base[t],x)).filter(x=>co*det(arrival,x)>0n&&co*det(x,target)>0n);
 nodes.sort((a,b)=>sgn(-co*det(a,b)));
 const path=[arrival,...nodes,target].map(x=>add(end,x));
 put("J",add(root,departure),path[0],box[i],capOrient[n]===wick[box[i]]?4:3);
 for(let j=1;j<path.length;j++)put("J",path[j-1],path[j],"cap "+t,3);
}
function orbitPt(x,y,d){
 const u=mod(x,2n*M*d),v=mod(y,2n*M*d);
 const u1=mod(-u,2n*M*d),v1=mod(-v,2n*M*d);
 const [a,b]=u<u1||u===u1&&v<=v1?[u,v]:[u1,v1];
 const g=gcd(gcd(a,b),d);
 return str([a/g,b/g,d/g]);
}
const segs=Object.values(face).flat(),crossings=[],seen=new Set(), endpoint=[];
for(let i=0;i<segs.length;i++)for(let j=i;j<segs.length;j++){
 const P=segs[i],Q=segs[j],Pdir=sub(P.b,P.a),Qdir=sub(Q.b,Q.a);
 for(const k of [-1n,1n]){
  const qa=sm(k,Q.a),qb=sm(k,Q.b),v=sm(k,Qdir);
  let d=det(Pdir,v),s=sgn(d);
  const lo=P.a.map((_,r)=>divCeil(min(P.a[r],P.b[r])-max(qa[r],qb[r]),2n*M));
  const hi=P.a.map((_,r)=>divFloor(max(P.a[r],P.b[r])-min(qa[r],qb[r]),2n*M));
  for(let x=lo[0];x<=hi[0];x++)for(let y=lo[1];y<=hi[1];y++){
   if(i===j&&k===1n&&x===0n&&y===0n)continue;
   const delta=sub(add(qa,sm(2n*M,[x,y])),P.a);
   let a=det(delta,v),b=det(delta,Pdir);
   if(!s){
    if(b===0n){
     const q0=dot(delta,Pdir),q1=q0+dot(v,Pdir),d0=dot(Pdir,Pdir);
     const r=min(d0,max(q0,q1))-max(0n,min(q0,q1));
     check(r<=0n,"positive collinear overlap "+[P.k,P.i,Q.k,Q.i,s,x,y]);
     if(r===0n){
       const genuine=P.k===Q.k&&((Q.i===P.i&&(((P.k==="A"||P.k==="B")&&k===-1n||(P.k==='X'||P.k==='Y')&&k===1n)))||Q.i===P.i+1||P.i===0&&Q.i===face[P.k].length-1);
       check(genuine,"false collinear endpoint "+[P.k,P.i,Q.k,Q.i,k,x,y]);
     }
    }
    continue;
   }
   const dd=d*BigInt(s); a*=BigInt(s); b*=BigInt(s);
   if(a<0n||a>dd||b<0n||b>dd)continue;
   if(a===0n||b===0n||a===dd||b===dd){
     const cyclicEdges=P.k===Q.k&&(Q.i===P.i+1||P.i===0&&Q.i===face[P.k].length-1);
     check(cyclicEdges&&(a===0n||a===dd)&&(b===0n||b===dd),"false endpoint crossing "+[P.k,P.i,Q.k,Q.i,a,b,dd,s,x,y]);
     endpoint.push([P.k,P.i,Q.k,Q.i]);
     continue;
   }
   const orb=orbitPt(P.a[0]*dd+Pdir[0]*a,P.a[1]*dd+Pdir[1]*a,dd);
   check(!seen.has(orb),"repeated or triple crossing "+orb);seen.add(orb);
   const selfBand=P.k==="J"&&Q.k==="J";
   check(P.h!==Q.h,"crossing within same height");
   if(selfBand)check(P.n===Q.n&&P.n in wick,"unexpected old knot crossing");
   const e0={k:P.k,i:P.i,pos:a,den:dd},e1={k:Q.k,i:Q.i,pos:b,den:dd};
   const first=P.h>Q.h;
   crossings.push({above:first?e0:e1,below:first?e1:e0,sign:first?s:-s});
  }
 }
}
const compare=(a,b)=>a.i-b.i||sgn(a.pos*b.den-b.pos*a.den);
const event={A:[],B:[],J:[],X:[],Y:[]};const signed={},counts={};
for(let i=0;i<crossings.length;i++){
 const q=crossings[i],co=[q.above.k,q.below.k].sort().join("");
 counts[co]=(counts[co]||0)+1; signed[co]=(signed[co]||0)+q.sign;
 event[q.above.k].push({...q.above,u:false,id:i,s:q.sign});
 event[q.below.k].push({...q.below,u:true,id:i,s:q.sign});
}
for(const ev of Object.values(event))ev.sort(compare);


return {n:crossings.length,counts,signed,event:Object.fromEntries(Object.entries(event).map(([k,x])=>[k,x.map(y=>[y.i,y.u,y.id,y.s])]))};}

function test5(order,P,r,s,ab,raw){
 const norm=n=>(n%P+P)%P;
 function pm(m){
  const a=m.map(norm),k=a.find(x=>x);if(!k)throw Error("invalid matrix");
  return k>P/2?a.map(x=>norm(-x)):a;
 }
 const unit=[1,0,0,1];
 const mul=([a,b,c,d],[e,f,g,h])=>pm([a*e+b*g,a*f+b*h,c*e+d*g,c*f+d*h]);
 const inv=([a,b,c,d])=>pm([d,-b,-c,a]);
 function pow(a,n){if(n<0){a=inv(a);n=-n;}let b=unit;for(;n;n>>=1,a=mul(a,a))if(n&1)b=mul(b,a);return b;}
 function ord(a){let n=1,b=a;while(b.join()!==unit.join()){b=mul(b,a);n++;}return n;}
 const mer=Object.fromEntries(Object.entries(raw).map(([k,m])=>[k,pm(m)]));
 const cur={...mer},W={A:unit,B:unit,J:unit,X:unit,Y:unit},above=[];
 const E=order.event;
 const stage=[["A",E.A.filter(g=>g[0]===0)],["B",E.B.filter(g=>g[0]===0)],
 ["X",E.X],["J",E.J],["Y",E.Y],["A",E.A.filter(g=>g[0]===1)],["B",E.B.filter(g=>g[0]===1)]];
 let total=0;
 for(const [k,ev] of stage){
  if(k==="X"||k==="Y"){
   let w=unit;for(const [i,u,id,t] of ev)if(u){
    if(!above[id])throw Error("missing first " + [k,id]);w=mul(w,t===1?above[id]:inv(above[id]));
   }
   mer[k]=cur[k]=pow(w,k==="X"?r:s);
  }
  for(const [i,u,id,t] of ev){
   if(!u){if(above[id])throw Error("double above");above[id]=cur[k];continue;}
   if(!above[id])throw Error("missing above "+[k,id]);
   const h=t===1?above[id]:inv(above[id]);
   cur[k]=mul(mul(inv(h),cur[k]),h);W[k]=mul(W[k],h);total++;
  }
 }
 const close=Object.keys(mer).every(k=>cur[k].join()===mer[k].join());
 const ell={};for(const k of Object.keys(mer))ell[k]=mul(W[k],pow(mer[k],-(order.signed[k+k]||0)));
 const valid=(a,b)=>{
   const filled={A:mul(pow(mer.A,a-r-s),ell.A),B:mul(pow(mer.B,b-r-s),ell.B),J:mul(mer.J,pow(ell.J,-2)),X:mul(mer.X,pow(ell.X,-r)),Y:mul(mer.Y,pow(ell.Y,-s))};
   return Object.values(filled).every(x=>x.join()===unit.join());
 };
 return {P,r,s,close,total,mer,ell,orders:{merA:ord(mer.A),merB:ord(mer.B),ellX:ord(ell.X),ellY:ord(ell.Y)},test:ab.map(([a,b])=>[a,b,valid(a,b)])};
}

const ref7=plot([7n,-9n]),ref3=plot([3n,-1n]);
const cases=[
 [ref7,11,0,24,[[12,44]],{A:[0,1,10,1],B:[0,2,5,10],J:[2,1,1,1]}],
 [ref7,11,0,24,[[44,12]],{A:[0,1,10,1],B:[0,2,5,10],J:[5,0,7,9]}],
 [ref3,5,-6,1,[[-3,-21],[-21,-3]],{A:[0,1,4,0],B:[0,1,4,1],J:[2,2,2,0]}]
];
function expect(a,b){if(!a)throw Error(b);}
const audit=cases.map(xs=>test5(...xs));
expect(ref7.n===229&&ref3.n===109,"actual counts");
expect(JSON.stringify(ref7.signed)==='{"AA":0,"AB":2,"AJ":0,"AX":-2,"AY":-2,"BB":0,"BJ":0,"BX":2,"BY":2,"JJ":-1,"JX":0,"JY":0,"XY":0}',"signed reference7");
expect(JSON.stringify(ref3.signed)==='{"AA":-2,"AB":6,"AJ":0,"AX":-2,"AY":-2,"BB":-2,"BJ":0,"BX":2,"BY":2,"JJ":-1,"JX":0,"JY":0,"XY":0}',"signed reference3");
expect(audit.every((a,i)=>a.close&&a.total===cases[i][0].n&&a.test.every(([, , b])=>b)&&a.mer.A.join()!=="1,0,0,1"),"all actual slopes and nontrivial image");
expect(audit.slice(0,2).every(a=>Object.values(a.orders).join()==="3,3,6,6")&&Object.values(audit[2].orders).join()==="2,3,2,3","exact peripheral orders");
const out=JSON.stringify(audit,null,2);
if(typeof console!=="undefined")console.log(out);else text(out);