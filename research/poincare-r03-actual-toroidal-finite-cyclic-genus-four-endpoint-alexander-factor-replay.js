// Exact genus-five-six-seven staircase divisibility by the actual final Phi_15.
// All integer arithmetic; no approximate root computations in the table.
"use strict";
function assert(c,m){if(!c)throw Error(m);}
const divisor=[1,-1,0,1,-1,1,0,-1,1];
function divide(a,b){
  const v=a.slice(),q=Array(a.length-b.length+1).fill(0);
  assert(b[b.length-1]===1,"divisor monic");
  for(let i=v.length-1;i>=b.length-1;i--){
    const k=i-b.length+1; q[k]=v[i];
    for(let j=0;j<b.length;j++)v[k+j]-=q[k]*b[j];
  }
  return {q,zero:v.every(x=>x===0)};
}
const table=[];
for(let g=5;g<=7;g++){
  let n=0,rows=[];
  for(let mask=0;mask<3**g;mask++){
    let a=[],x=mask;
    for(let j=0;j<g;j++){a.push((x%3)-1);x=Math.floor(x/3);}
    const P=[1,...a,...a.slice(0,-1).reverse(),1];
    assert(P.length===2*g+1,"genuine reciprocal degree");
    if(P.filter(x=>x!==0).some((x,j)=>x!==(-1)**j))continue;
    n++;
    const {q,zero}=divide(P,divisor);
    if(zero)rows.push({P,q});
  }
  table.push({g,grid:3**g,stairs:n,rows});
}
assert(JSON.stringify(table.map(x=>x.stairs))===JSON.stringify([16,32,64]),"staircase counts");
assert(JSON.stringify(table.map(x=>x.rows.length))===JSON.stringify([0,0,1]),"divisibility roster");
const Q=table[2].rows[0].q;
assert(JSON.stringify(Q)===JSON.stringify([1,0,0,-1,0,0,1]),"actual quotient Phi_18");
// Compute det(I-A^14) for Q as exact independent arithmetic.
// A is the companion with characteristic t^6 Q(1/t)=Q(t).
const n=Q.length-1;
const A=Array.from({length:n},()=>Array(n).fill(0n));
for(let i=0;i<n-1;i++)A[i+1][i]=1n;
for(let i=0;i<n;i++)A[i][n-1]=-BigInt(Q[n-i]);
const I=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?1n:0n));
let M=I;for(let s=0;s<14;s++)M=M.map(r=>r.map((_,j)=>r.reduce((z,v,k)=>z+v*A[k][j],0n)));
// 6! signed permutations, no Bareiss implementation reuse.
let D=0n;
const B=I.map((r,i)=>r.map((v,j)=>v-M[i][j]));
function rec(p,left){
  if(left.length===0){let v=1n;for(let i=0;i<n;i++){v*=B[i][p[i]];for(let j=0;j<i;j++)if(p[j]>p[i])v=-v;}D+=v;return;}
  for(const x of left)rec([...p,x],left.filter(y=>y!==x));
}
rec([],Array.from({length:n},(_,i)=>i));assert(D===3n,"quotient's resultant is three");
console.log({table, p14QuotientResultant:String(D)});