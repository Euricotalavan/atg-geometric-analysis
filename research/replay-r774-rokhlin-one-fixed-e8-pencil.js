// Exact arithmetic replay for the fixed E8 block in the Rokhlin-one graph module.
function verify() {
  const n=8, I=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?1n:0n));
  const E=I.map(row=>row.map(v=>2n*v));
  for(const [i,j] of [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[2,7]]) E[i][j]=E[j][i]=-1n;
  const D=I.map((row,i)=>row.map((_,j)=>(i^1)===j?1n:0n));
  const U=[
    [1,1,0,0,1,2,1,0],[0,1,0,0,1,2,1,0],
    [-1,-2,-1,-1,-1,-1,1,-2],[-1,-2,-1,0,-1,-2,-1,-2],
    [0,0,-1,-2,0,3,4,-2],[0,0,-1,-2,1,3,4,-2],
    [0,0,-1,-2,2,6,8,-1],[0,0,-1,-2,2,6,8,0]
  ].map(row=>row.map(BigInt));
  const T=A=>A[0].map((_,j)=>A.map(row=>row[j]));
  const mul=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((s,v,k)=>s+v*B[k][j],0n)));
  const trace=A=>A.reduce((s,row,i)=>s+row[i],0n);
  function det(A){
    A=A.map(r=>r.slice()); let prev=1n,sign=1n;
    for(let k=0;k<A.length-1;k++){
      if(A[k][k]===0n){const i=A.findIndex((r,i)=>i>k&&r[k]!==0n);if(i<0)return 0n;[A[i],A[k]]=[A[k],A[i]];sign=-sign;}
      const p=A[k][k];for(let i=k+1;i<A.length;i++)for(let j=k+1;j<A.length;j++){const v=A[i][j]*p-A[i][k]*A[k][j];if(v%prev!==0n)throw Error("Bareiss exact division");A[i][j]=v/prev;}for(let i=k+1;i<A.length;i++)A[i][k]=0n;prev=p;
    }
    return sign*A[A.length-1][A.length-1];
  }
  const eq=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
  if(det(E)!==1n||det(U)!==-1n)throw Error("determinant");
  const minors=Array.from({length:n},(_,j)=>det(E.slice(0,j+1).map(r=>r.slice(0,j+1))));
  if(minors.some(m=>m<=0n))throw Error("E8 not positive");
  const D1=mul(T(U),mul(D,U)),ED1=mul(E,D1);
  const C=ED1.map((r,i)=>r.map((v,j)=>{const s=v+I[i][j];if(s%3n!==0n)throw Error("mod 3");return s/3n;}));
  const expectedC=[[0,0,0,0,0,0,0,0],[2,4,0,-2,4,10,9,1],[-2,-4,-3,-4,-1,2,7,-6],[-1,-2,5,11,-9,-29,-36,5],[0,0,0,0,0,0,0,0],[2,4,-1,-4,6,16,16,0],[-1,-2,-11,-20,14,48,66,-12],[2,4,4,5,1,-3,-8,8]].map(r=>r.map(BigInt));
  if(!C.every((r,i)=>eq(r,expectedC[i])))throw Error("C mismatch");
  const traces=[];let Cj=I;for(let j=1;j<=n;j++){Cj=mul(Cj,C);traces.push(trace(Cj));}
  const c=[1n];for(let k=1;k<=n;k++){let v=0n;for(let j=1;j<=k;j++)v-=c[k-j]*traces[j-1];if(v%BigInt(k)!==0n)throw Error("Newton exact division");c.push(v/BigInt(k));}
  if(!eq(c,[1n,-102n,1159n,-3390n,2865n,-944n,108n,0n,0n]))throw Error("coefficient mismatch");
  if(c.reduce((s,v,i)=>s+v*3n**BigInt(i),0n)!==1n)throw Error("F(1), F(3)");
  return {detE:"1",detU:"-1",leadingPrincipalMinors:minors.map(String),traces:traces.map(String),coefficients:c.map(String),status:"PASS"};
}
if (typeof console !== "undefined") console.log(JSON.stringify(verify(),null,2));
