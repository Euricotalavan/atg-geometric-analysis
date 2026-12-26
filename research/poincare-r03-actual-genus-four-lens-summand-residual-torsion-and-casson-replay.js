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

function gcd(a,b){return b?gcd(b,a%b):Math.abs(a);}
function polyRemainder(a,monic){a=a.slice();const d=monic.length-1;for(let i=a.length-1;i>=d;i--){const z=a[i];for(let j=0;j<=d;j++)a[i-d+j]-=z*monic[j];}return a.slice(0,d);}
const Phi={8:[1,0,0,0,1],9:[1,0,0,1,0,0,1],10:[1,-1,1,-1,1],11:Array(11).fill(1),12:[1,0,-1,0,1],13:Array(13).fill(1),14:[1,-1,1,-1,1,-1,1],15:[1,-1,0,1,-1,1,0,-1,1]};
const out=[], unitRows=[], primitiveRows=[], lensRows=[];
let nTest=0;
for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(let c=-1;c<=1;c++)for(let d=-1;d<=1;d++){
  const cs=[1,a,b,c,d,c,b,a,1]; if(cs.filter(x=>x!==0).some((x,j)=>x!==(-1)**j))continue;
  const A=companion(cs), I=eye(8);let power=I,RR={};const row={cs,RR};out.push(row);
  const rIndex=out.length;
  for(let p=1;p<=15;p++){
    power=mul(power,A);const R=determinant(I.map((row,i)=>row.map((v,j)=>v-power[i][j])));
    if(p===1)assert(R===1n,"det(I-A)=1");
    if(p<8)continue;RR[p]=String(R);if(R!==1n&&R!==-1n)continue;
    unitRows.push({rIndex,p});
    const U=Array.from({length:p-1},(_,i)=>i+1).filter(x=>gcd(x,p)===1);
    let primitive=0, lens=0;
    for(const u of U)for(const v of U)for(const s of [-1,1])for(let j=0;j<p;j++){
      const cs0=Array(p).fill(0);for(let i=0;i<cs.length;i++){
        cs0[(i+u+v)%p]+=cs[i];cs0[(i+u)%p]-=cs[i];cs0[(i+v)%p]-=cs[i];cs0[i%p]+=cs[i];
      }
      cs0[(j+2)%p]-=s;cs0[(j+1)%p]+=2*s;cs0[j]-=s;nTest++;
      if(polyRemainder(cs0,Phi[p]).every(x=>x===0))primitive++;
      if(cs0.every(x=>x===0)){lens++;lensRows.push({rIndex,p,u,v,s,j});}
    }
    if(primitive)primitiveRows.push({rIndex,p,hits:primitive,lens});
  }
}
assert(out.length===8,"eight staircase rows");
assert(unitRows.length===18,"eighteen unit-resultant rows");
assert(nTest===39912,"exact primitive character test count");
assert(JSON.stringify(primitiveRows)===JSON.stringify([{rIndex:2,p:8,hits:8,lens:4},{rIndex:2,p:14,hits:16,lens:8}]),"exact primitive character torsion rows");
const cs=out[1].cs;
const a2=cs.reduce((sum,v,i)=>sum+v*(i-4)*(i-5)/2,0);
assert(a2===8,"normalized Alexander second derivative / 2");
function cwNum(p,q){let S=0;for(let r=1;r<p;r++)S+=(2*r-p)*(2*((q*r)%p)-p);return -S;}
// Denominator 8p^2: Casson-Walker for +p/q surgery on unknot.
const cw=[];
for(const p of [8,14]){
  const expectedNum=cwNum(p,1)+a2*8*p;
  const vals=[];
  for(let q=1;q<p;q++)if(gcd(p,q)===1) vals.push([q,cwNum(p,q)]);
  const equal=vals.filter(([q,n])=>n===expectedNum).map(([q,n])=>q);
  cw.push({p,den:8*p*p,expectedNum,vals,equal});
}
assert(JSON.stringify(cw.map(r=>r.equal))===JSON.stringify([[],[9,11]]),"exact Casson-Walker residues");
console.log({out,unitRows,primitiveRows,lensRows,nTest,a2,cw});
