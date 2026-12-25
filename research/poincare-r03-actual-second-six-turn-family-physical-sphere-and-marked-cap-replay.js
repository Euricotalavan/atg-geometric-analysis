"use strict";
const T="XXYxxyXYY",B="XyyxYY",SCAR="XXYYxxy";
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const inv=c=>c===c.toUpperCase()?c.toLowerCase():c.toUpperCase();
function red(w){const A=[];for(const c of w)if(A.at(-1)===inv(c))A.pop();else A.push(c);return A.join("");}
function make(k){
 const w=red(T+B.repeat(k)+"y"),n=6*k+8,t=2*n-12,E=[],R=[],pos=[];
 if(w.length!==n)throw Error("wrong expansion length");
 const up=a=>Array.from({length:k},(_,i)=>a+6*i),down=a=>up(a).reverse();
 const lists=[[0,4,...down(9),3,1,...up(12),6],[2,...up(10),...up(8),5,...down(13),7,...down(11)]];
 for(let j=0;j<n;j++){const i=(j+1)%n;E[2*j+1]=2*i;E[2*i]=2*j+1;pos[j]=2*j+Number(w[j]===w[j].toUpperCase());}
 for(const A of lists)for(let j=0;j<A.length;j++){
  const v=pos[A[j]],u=pos[A[(j+1)%A.length]];R[v]=u;R[v^1]=u^1;
 }
 const expected=[[1,25,14],[2,8],[3,21,5],[4,24],[6,20],
  [0,t-1,11],[7,t+3,17],[9,t+11],[10,t+2],[12,t+10],[13,t+7],[16,t+6]];
 for(let j=0;j<k-1;j++){const h=16+12*j;
  expected.push([h-1,h+12],[h+2,h+13],[h+3,h+16],[h+6,h+17],[h+7,h+20],[h+10,h+21]);}
 const F=[];
 for(let j=0;j<expected.length;j++){
  const a=expected[j];for(let i=0;i<a.length;i++){
   const v=a[i];if(F[v]!==undefined||R[E[v]]!==a[(i+1)%a.length])throw Error("wrong face register");
   F[v]=j;
  }
 }
 if(F.filter(x=>x!==undefined).length!==2*n||expected.length!==n-2)throw Error("wrong sphere");
 const path=[6,1,11,2,9,4,n-6],dir=[-1,-1,-1,-1,1,1,1],seen=new Set;
 let start=null,end=null,u="";
 for(let j=0;j<path.length;j++){
  const i=path[j],t=pos[i],r=dir[j],p=F[E[r>0?t:t^1]],q=F[E[r>0?t^1:t]];
  if(start===null)start=p;
  if(j&&end!==p||seen.has(p))throw Error("wrong physical circuit");
  seen.add(p);end=q;
  u+=r>0?w[i].toLowerCase():w[i].toUpperCase();
 }
 if(start!==end||u!==SCAR)throw Error("wrong marked Klein read");
 return {w,n,faces:expected.length,path,u};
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
  if(a==="x")--h;
  if(a==="X")++h;
  if(a==="y"){A[h]=(A[h]??0)+1;++h;}
  if(a==="Y"){--h;A[h]=(A[h]??0)-1;}
 }
 if(h)throw Error("wrong degree of rim");
 if(Object.keys(A).some(j=>Math.abs(+j)>1&&A[j]))throw Error("unexpected Alexander support");
 return [A[-1]??0,A[0]??0,A[1]??0];
}
function run(ks=[1,2,3,8,31]){
 const D=[];
 for(const k of ks){
  if(!Number.isInteger(k)||k<1)throw Error("use integer k>=1");
  const z=make(k),R=rows(z.w),F=fox(z.w);
  if(!same(R,[[-1,-1,0],[0,0,-1]])||!same(F,[1-k,-1,k-1]))throw Error("marked integral test");
  D.push({k,...z,rows:R,fox:F});
 }
 return D;
}
module.exports={run};
