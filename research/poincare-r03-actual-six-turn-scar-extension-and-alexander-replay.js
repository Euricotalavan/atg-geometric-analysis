"use strict";
const A="XXYxxyXXYxyy",C="XYYxyy",U="XXYxxyy";
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const mate=i=>i^1;
function make(k){
 const n=12+6*k,t=2*n-12,w=A+C.repeat(k),E=[],R=[],pos=[];
 const up=a=>Array.from({length:k},(_,i)=>a+6*i),down=a=>up(a).reverse();
 const lists=[[0,6,4,...down(15),9,3,7,1,...up(12)],[2,8,...up(14),10,...up(16),5,...down(17),11,...down(13)]];
 for(let j=0;j<n;j++){const i=(j+1)%n;E[2*j+1]=2*i;E[2*i]=2*j+1;pos[j]=2*j+Number(w[j]===w[j].toUpperCase());}
 for(const A of lists)for(let j=0;j<A.length;j++){
  const v=pos[A[j]],u=pos[A[(j+1)%A.length]];R[v]=u;R[mate(v)]=mate(u);
 }
 const expected=[[2,13],[3,16],[4,25],[5,15,28],[6,17],[8,14],[18,29],[19,32],[22,33],
  [0,t-1],[1,24,t+2],[7,t+6,20],[9,t+10,11],[10,t+7],[12,t+11],[21,t+3]];
 for(let j=0;j<k-1;j++){const T=24+12*j;
  expected.push([T-1,T+12],[T+2,T+13],[T+3,T+16],[T+6,T+17],[T+7,T+20],[T+10,T+21]);}
 const seen=new Set;
 for(const a of expected)for(let i=0;i<a.length;i++){
  const j=a[i];if(seen.has(j)||R[E[j]]!==a[(i+1)%a.length])throw Error("literal symbolic face register");
  seen.add(j);
 }
 if(seen.size!==2*n||expected.length!==n-2)throw Error("wrong sphere surface");
 const I=[];for(let i=0;i<2*n;i++)I[R[i]]=i;
 const F=[];let f=0;
 for(let i=0;i<2*n;i++)if(F[i]===undefined){let j=i;while(F[j]===undefined){F[j]=f;j=I[E[j]];}++f;}
 const path=[6,1,8,3,n-3,5,n-1],direction=[-1,-1,-1,1,1,1,1],visited=new Set;
 let a=null,b=null,word="";
 for(let j=0;j<path.length;j++){
  const i=path[j],t=pos[i],r=direction[j],p=F[E[r>0?t:mate(t)]],q=F[E[r>0?mate(t):t]];
  if(a===null)a=p;
  if(j&&b!==p||visited.has(p))throw Error("nonembedded marked scar circuit");
  visited.add(p);b=q;
  word+=r>0?w[i].toLowerCase():w[i].toUpperCase();
 }
 if(a!==b||word!==U)throw Error("wrong actual Klein loop");
 return {k,n,w,faces:f,path,u:word};
}
function rows(w){
 const T=[];
 for(let j=0;j<2;j++){const a=[0,0,0];let s=j;for(const k of w){
  if(k==="x"&&s)a[0]++;
  if(k==="X"&&!s)a[0]--;
  if(k==="y")a[1+s]++;
  if(k==="Y")a[2-s]--;
  s^=1;
 }if(s!==j)throw Error("orientation-odd Schreier path");T.push(a);}
 return T;
}
function fox(w){
 let h=0, A={};
 for(const a of w){
  if(a==="x")++h;
  if(a==="X")--h;
  if(a==="y"){A[h]=(A[h]??0)+1;++h;}
  if(a==="Y"){--h;A[h]=(A[h]??0)-1;}
 }
 if(h)throw Error("wrong degree of rim");
 return [A[-3]??0,A[-2]??0,A[-1]??0];
}
const IdP=[0,1,2,3,4],IdM=[1,0,0,1];
const score=(w,x)=>[...w].reduce((a,y)=>a+(x===y)-(x.toUpperCase()===y),0);
const mulP=(a,b)=>b.map(x=>a[x]);
const invP=a=>IdP.map(x=>a.indexOf(x));
const parity=a=>a.reduce((n,x,i)=>n+a.slice(i+1).filter(y=>x>y).length,0)&1;
const keyP=a=>a.join(",");
function matrices(p){
 const mod=x=>((x%p)+p)%p;
 return {
  guard:([a,b,c,d])=>mod(a*d-b*c)===1,
  inv:([a,b,c,d])=>[d,mod(-b),mod(-c),a],
  mul:([a,b,c,d],[f,g,h,i])=>[mod(a*f+b*h),mod(a*g+b*i),mod(c*f+d*h),mod(c*g+d*i)],
  key:a=>(a.find(x=>x)<=(p-1)/2?a:a.map(x=>mod(-x))).join(",")
 };
}
function read(w,x,y,mul,inv,I){const D={x,y,X:inv(x),Y:inv(y)};return [...w].reduce((a,c)=>mul(a,D[c]),I);}
function order(S,mul,key,I){
 const Q=[I],V=new Set([key(I)]);
 for(let i=0;i<Q.length;i++)for(const s of S){
  const z=mul(Q[i],s),k=key(z);
  if(!V.has(k)){V.add(k);Q.push(z);}
 }
 return Q.length;
}
function test(v,U,x,y,mul,inv,key,I,size,guard){
 if(!guard(x)||!guard(y))throw Error("incorrect range");
 const p=score(v,"y"),q=-score(v,"x"),e=q&1;
 if(!(p&1))throw Error("x not orientation-odd");
 const value=w=>read(w,x,y,mul,inv,I);
 if(key(value(v))!==key(I))throw Error("v relation");
 const full=order([x,y],mul,key,I);
 // Real cover generators after contracting the lift of x joining the two sheets.
 const H=["xx",e?"yX":"y",e?"xy":"xyX"].map(value);
 const cover=order(H,mul,key,I);
 if(full!==size||cover!==size)throw Error("image not onto: "+JSON.stringify({v,full,cover,size}));
 return U.map(([u,d])=>{
  if(score(u,"x")*p+score(u,"y")*q!==d||Math.abs(d)!==1)throw Error("native degree");
  const a=value(u);
  if(key(mul(a,a))!==key(I)||key(a)===key(I))throw Error("native square relation");
  return {u,d,value:a,full,cover};
 });
}

const targets=[
 {k:1,p:7,x:[0,1,3,4,2],y:[1,2,0,3,4],X:[0,1,6,3],Y:[0,2,3,3],period:3},
 {k:2,p:11,x:[0,1,3,4,2],y:[1,2,3,4,0],X:[0,1,10,5],Y:[0,2,5,4],period:5}
];
function run(ks=[1,2,3,17]){
 const a=rows(A),c=rows(C),f=fox(A),h=fox(C);
 if(!same(a,[[0,1,0],[-1,0,1]])||!same(c,[[0,0,0],[0,0,0]])||!same(f,[-2,1,2])||!same(h,[-1,0,1]))throw Error("marked integral calculation");
 const param=ks.map(k=>{if(!Number.isInteger(k)||k<1)throw Error("use integer k>=1");return {...make(k),rows:rows(A+C.repeat(k)),fox:fox(A+C.repeat(k))};});
 const images=targets.map(({k,p,x,y,X,Y,period})=>{
  const {mul,inv,key,guard}=matrices(p);
  if(keyP(read(C.repeat(period),x,y,mulP,invP,IdP))!==keyP(IdP))throw Error("A5 block power");
  if(key(read(C.repeat(period),X,Y,mul,inv,IdM))!==key(IdM))throw Error("projective block power");
  return {k,period,p,
   A5:test(A+C.repeat(k),[[U,1]],x,y,mulP,invP,keyP,IdP,60,a=>a.length===5&&new Set(a).size===5&&!parity(a)),
   PSL:test(A+C.repeat(k),[[U,1]],X,Y,mul,inv,key,IdM,p*(p*p-1)/2,guard)};
 });
 return {a,c,f,h,param,images};
}
module.exports={run};
