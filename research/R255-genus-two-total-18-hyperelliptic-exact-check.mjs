// Exact genus-two total-18 equality charts; no numerical geometry.

const sh=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){let a=Array(4).fill(1);a[i]=a[j]=0;sh.push(a);}
const R=new Int8Array(40), F=new Int8Array(40),fr=new Int8Array(40),bk=new Int8Array(40),pa=new Int8Array(8);
function root(a){while(pa[a]!==a)a=pa[a];return a;}
let all=0,spheres=0,filling=0,surv=[],signCaps=0;
function fills(a,b){
 for(let i=0;i<8;i++)pa[i]=i;
 for(let j=0;j<4;j++)if(j!==a&&j!==b)for(let e=0;e<10;e+=2){
  const x=root(F[10*j+e]),y=root(F[10*j+e+1]);pa[x]=y;
 }
 if(a===b-2){const i=1-a;const q=[root(F[10*i]),root(F[10*i+9]),root(F[10*(i+2)+9])];
 return q[0]!==q[1]&&q[0]!==q[2]&&q[1]!==q[2];}
 return root(F[10*(1-a)+9])!==root(F[10*(5-b)+9]);
}
function one(A,sw){
 const ros=[];
 for(let i=0;i<2;i++){
 let cnt=[0,0];for(let k=0;k<4;k++){let b=A[i][k],p=2*i+b,j=2*p+cnt[b]++;fr[j]=10*i+2*(k+1);bk[j]=fr[j]-1;}
 }
 for(let b=0;b<2;b++){
 let cnt=[0,0];for(let k=0;k<4;k++){let a=A[b+2][k],p=2*a+b,j=2*p+(cnt[a]++ ^ ((sw>>p)&1));fr[j+8]=10*(b+2)+2*(k+1);bk[j+8]=fr[j+8]-1;}
 }
 R[0]=20;R[20]=0;R[10]=30;R[30]=10;
 for(let a=0;a<4;a++)R[10*a+9]=10*a+9;
 for(let sig=0;sig<256;sig+=2){
  all++;
  for(let j=0;j<8;j++){
   const a=fr[j],b=fr[j+8],c=bk[j],d=bk[j+8];
   if((sig>>j)&1){R[a]=b;R[d]=a;R[c]=d;R[b]=c;}
   else{R[a]=d;R[b]=a;R[c]=b;R[d]=c;}
  }
  F.fill(-1);let f=0;
  for(let i=0;i<40;i++)if(F[i]<0){for(let j=i;F[j]<0;j=R[j^1])F[j]=f;f++;}
  if(f!==8)continue;spheres++;
  if([0,1].every(a=>[2,3].every(b=>fills(a,b)))){filling++; surv.push({A:A.map(x=>x.join("")),sw,sig,F:[...F],prev:[...R]});}
 }
}
for(const a of sh)for(const b of sh)for(const c of sh)for(const d of sh)for(let sw=0;sw<16;sw++)one([a,b,c,d],sw);

if(all!==2654208||spheres!==8752||filling!==14) throw Error("unexpected exact ribbon counts");

function lift(z){
 const {A,sw,sig,F,prev}=z, branchFirst=new Set([0,10,9,19,29,39]),rows=Array(8).fill(0);
 for(let d=0;d<40;d++){
   rows[F[d]]^=1<<(d>>1);
   if(branchFirst.has(d^1))rows[F[d]]^=1<<20;
 }
 let r=0,piv=[];
 for(let j=0;j<20;j++){
   let k=rows.findIndex((b,i)=>i>=r&&((b>>j)&1));
   if(k<0)continue;
   [rows[r],rows[k]]=[rows[k],rows[r]];
   for(let i=0;i<8;i++)if(i!==r&&((rows[i]>>j)&1))rows[i]^=rows[r];
   piv.push(j);r++;
 }
 if(rows.includes(1<<20))throw Error("inconsistent lift");
 let t=0;for(let i=0;i<r;i++)if((rows[i]>>20)&1)t|=1<<piv[i];
 const F2=Array(80).fill(-1);
 let f2=0;
 const next=d0=>{
   const d=d0>>1,s=d0&1,e=d^1;
   return 2*prev[e]+(s^((t>>(d>>1))&1)^+branchFirst.has(e));
 };
 for(let i=0;i<80;i++)if(F2[i]<0){
   for(let j=i;F2[j]<0;j=next(j))F2[j]=f2;
   f2++;
 }
 if(f2!==16)throw Error("wrong cover face count");
 const st=[[],[]],order=[[],[]];
 for(let a=0;a<4;a++){
   let s=0,cnt=[0,0];
   for(let pos=0;pos<4;pos++){
     s^=(t>>(5*a+pos))&1;
     const v=+A[a][pos],p=a<2?2*a+v:2*v+a-2;
     const j=2*p+(cnt[v]++^(a<2?0:(sw>>p)&1));
     st[+(a>=2)][j]=s;
     if(a>=2)order[a-2].push(j);
   }
 }
 const sign=Array.from({length:8},(_,j)=>(((sig>>j)&1)^st[0][j]^st[1][j]?-1:1));
 const C=[1,0,0,1];
 for(let j=0;j<8;j++)C[j>>1]+=2*sign[j];
 const words=order.map((ar,i)=>{
   const w=ar.map(j=>(j<4?1:2)*sign[j]);
   return [i+1,...w,...w.toReversed()];
 });
 return {A,sw,sig,t,C,det:C[0]*C[3]-C[1]*C[2],words};
}
const allLifts=surv.map(lift), unimod=allLifts.filter(z=>Math.abs(z.det)===1);
if(unimod.length!==2)throw Error("wrong unimodular count");
const receipts=[
 {A:["0101","1010","1010","0101"],sw:6,sig:60,a:[0,6,1,4],b:[4,5,6,6]},
 {A:["1010","0101","0101","1010"],sw:6,sig:60,a:[0,1,6,2],b:[0,2,3,5]},
];
const red7=x=>(x%7+7)%7;
const mul7=([a,b,c,d],[e,f,g,h])=>[a*e+b*g,a*f+b*h,c*e+d*g,c*f+d*h].map(red7);
const inv7=([a,b,c,d])=>[d,-b,-c,a].map(red7);
const isScalar=([a,b,c,d])=>b===0&&c===0&&a===d&&(a===1||a===6);
const data=[];
for(const z of unimod){
  const w=receipts.find(q=>q.A.join()===z.A.join()&&q.sw===z.sw&&q.sig===z.sig);
  if(!w)throw Error("missing exact group receipt");
  if([w.a,w.b].some(([a,b,c,d])=>red7(a*d-b*c)!==1)||isScalar(w.a)||isScalar(w.b))throw Error("invalid matrices");
  const evaluate=word=>word.reduce((m,x)=>{
    const n=Math.abs(x)===1?w.a:w.b;return mul7(m,x>0?n:inv7(n));
  },[1,0,0,1]);
  const checks=z.words.map(evaluate);
  if(checks.some(m=>!isScalar(m)))throw Error("relative word does not vanish in PSL(2,7)");
  const key=m=>[m,m.map(x=>red7(-x))].map(q=>q.join(",")).sort()[0];
  const q=[[1,0,0,1]],seen=new Set([key(q[0])]);
  for(let i=0;i<q.length;i++)for(const g of [w.a,w.b]){
    const p=mul7(q[i],g),k=key(p);
    if(!seen.has(k)){seen.add(k);q.push(p);}
  }
  if(seen.size!==168)throw Error("the matrices did not generate PSL(2,7)");
  data.push({...z,a:w.a,b:w.b,checks,quotientOrder:seen.size});
}
console.log(JSON.stringify({all,spheres,filling,determinants:allLifts.map(z=>z.det),unimodular:data}));
