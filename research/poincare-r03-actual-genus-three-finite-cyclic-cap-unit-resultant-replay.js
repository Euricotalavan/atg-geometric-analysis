// Exact enumeration of monic reciprocal genus-three staircase polynomials.
"use strict";
function assert(ok,msg){ if(!ok) throw new Error(msg); }
function eye(n){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?1n:0n));}
function mul(A,B){return A.map(r=>r.map((_,j)=>r.reduce((s,a,k)=>s+a*B[k][j],0n)));}
function companion(c){
  const n=c.length-1, A=Array.from({length:n},()=>Array(n).fill(0n));
  for(let i=0;i<n-1;i++) A[i+1][i]=1n;
  for(let i=0;i<n;i++) A[i][n-1]=-BigInt(c[n-i]);
  return A;
}
function determinant(M){
  const A=M.map(r=>r.slice()), n=A.length; let prev=1n, sign=1n;
  for(let k=0;k<n-1;k++){
    let pivotRow=k; while(pivotRow<n&&A[pivotRow][k]===0n) pivotRow++;
    if(pivotRow===n) return 0n;
    if(pivotRow!==k){[A[pivotRow],A[k]]=[A[k],A[pivotRow]]; sign=-sign;}
    const pivot=A[k][k];
    for(let i=k+1;i<n;i++){
      for(let j=k+1;j<n;j++){
        const q=A[i][j]*pivot-A[i][k]*A[k][j];
        assert(q%prev===0n,"Bareiss exact division");
        A[i][j]=q/prev;
      }
      A[i][k]=0n;
    }
    prev=pivot;
  }
  return sign*A[n-1][n-1];
}
const out=[];
for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(let d=-1;d<=1;d++){
  const c=[1,a,b,d,b,a,1];
  if(c.filter(x=>x!==0).some((x,j)=>x!==(-1)**j)) continue;
  const A=companion(c), I=eye(6);
  let power=I, R={};
  for(let p=1;p<=11;p++){
    power=mul(power,A);
    const det=determinant(I.map((r,i)=>r.map((v,j)=>v-power[i][j])));
    if(p===1) assert(det===1n,"det(I-A)=1");
    if(p>=6)R[p]=String(det);
  }
  out.push({c,R});
}
const surviving=out.flatMap(({c,R},i)=>Object.entries(R).filter(([p,v])=>Number(p)<=10&&(v==="1"||v==="-1")).map(([p])=>({row:i+1,p:Number(p)})));
assert(out.length===4,"four reciprocal staircase polynomials");
assert(JSON.stringify(surviving)===JSON.stringify([{row:1,p:7},{row:2,p:9},{row:4,p:7}]),"exact unit-resultant roster");
console.log(JSON.stringify({out,surviving},null,2));