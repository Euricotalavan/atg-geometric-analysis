"use strict";
// Synthetic slot matchings only. This checks the finite-state reduction, not AHT's runtime.
const S=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const id=0,key=x=>x.join(),find=x=>S.findIndex(y=>key(x)===key(y));
const mul=(a,b)=>find(S[b].map(x=>S[a][x]));
const inv=a=>S.findIndex((_,b)=>mul(a,b)===id);
const order=a=>{let n=1,g=a;while(g!==id){g=mul(g,a);n++;}return n;};
const insist=x=>{if(!x)throw Error("exact synthetic interval-orbit identity");};
function piece(a,b,c,d,r,q){
 a=BigInt(a);b=BigInt(b);c=BigInt(c);d=BigInt(d);
 insist(a<=b&&c<=d&&b-a===d-c&&(r===1||r===-1)&&q>=0&&q<S.length);
 return {a,b,c,d,r,q};
}
function lift(size,ps){
 const W=BigInt(size),out=[];
 for(const p of ps)for(let h=0;h<S.length;h++){
  const left=W*BigInt(h),right=W*BigInt(mul(h,p.q));
  out.push(piece(p.a+left,p.b+left,p.c+right,p.d+right,p.r,id));
 }
 return out;
}
function direct(size,ps){
 insist(size<=1000n);
 const k=Number(size),T=Array.from({length:k},(_,i)=>i);
 function get(i){while(T[i]!==i){T[i]=T[T[i]];i=T[i];}return i;}
 for(const p of ps)for(let u=p.a;u<=p.b;u++){
   const t=p.r===1?p.c+(u-p.a):p.d-(u-p.a);
   const i=Number(u-1n),j=Number(t-1n);insist(i>=0&&j>=0&&i<k&&j<k);
   T[get(i)]=get(j);
 }
 return new Set(T.map((_,i)=>get(i))).size;
}
const x=find([1,2,0]),y=find([1,0,2]),v=find([0,2,1]);
function signedControl(x,y){
 const I=[[3,5],[7,4],[2,8],[6,1]].map(([a,b])=>piece(a,a,b,b,1,id));
 return [piece(1,2,3,4,1,x),piece(5,6,7,8,1,y),...I];
}
function repeat(W){
 const out=[
   piece(1n,W,W+1n,2n*W,1,y),
   piece(2n*W+1n,3n*W,3n*W+1n,4n*W,1,v),
   piece(W+1n,2n*W,2n*W+1n,3n*W,-1,id),
   piece(3n*W+1n,3n*W+1n,1n,1n,1,id),
 ];
 if(W>1n)out.push(piece(3n*W+2n,4n*W,2n,W,-1,id));
 return out;
}
function run(){
 const comm=mul(mul(mul(x,y),inv(x)),inv(y)),wrong=mul(mul(mul(x,y),x),y);
 const liftC=direct(48n,lift(8n,signedControl(x,y)));
 const liftTriv=direct(48n,lift(8n,signedControl(x,id)));
 insist(direct(8n,signedControl(x,y))===1&&order(comm)===3&&wrong===id&&liftC===2&&liftTriv===6);
 const t=mul(y,v);insist(order(t)===3);
 const small=[1n,2n,3n,11n,12n].map(W=>{
   const p=repeat(W),n=4n*W,J=lift(n,p);
   insist(direct(n,p)===1);
   const L=direct(6n*n,J),expected=W%3n===0n?6:2;
   insist(L===expected&&J.length<=30);
   return {W:String(W),components:L};
 });
 const W=10n**40n+1n,n=4n*W,ps=repeat(W),J=lift(n,ps);
 insist(ps.length===5&&J.length===30&&J.every(p=>p.a>=1n&&p.c>=1n&&p.b<=6n*n&&p.d<=6n*n));
 return {signed:{base:1,commutatorOrder:order(comm),lifted:liftC,identityLift:liftTriv,wouldLoseIfReverseSignIgnored:order(wrong)},
    small,large:{W:String(W),points:String(6n*n),intervals:J.length,expectedByOrder:W%3n===0n?6:2,explicitOrbitRun:false}};
}
module.exports={run};
if(require.main===module)console.log(JSON.stringify(run(),null,2));