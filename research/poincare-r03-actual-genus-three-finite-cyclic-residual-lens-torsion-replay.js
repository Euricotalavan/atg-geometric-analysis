// Exhaustive exact primitive cyclotomic torsion obstruction (R599).
// No numerical roots, division approximation, or implicit lens recognition.
const rows = [
  [7,[1,-1,0,1,0,-1,1], [1,1,1,1,1,1,1]],
  [7,[1,0,0,-1,0,0,1], [1,1,1,1,1,1,1]],
  [9,[1,-1,1,-1,1,-1,1], [1,0,0,1,0,0,1]],
];
function gcd(a,b) {return b ? gcd(b,a%b) : Math.abs(a);}
function rem(a, monic) {
  a = a.slice(); const d = monic.length-1;
  if(monic[d]!==1) throw Error("not monic");
  for(let i=a.length-1;i>=d;--i) {
    const z=a[i]; for(let k=0;k<=d;k++) a[i-d+k]-=z*monic[k];
  }
  return a.slice(0,d);
}
let tests=0, hits=0;
for(const [p,P,Phi] of rows) {
  const U=Array.from({length:p-1},(_,i)=>i+1).filter(i=>gcd(i,p)===1);
  let tests0=0,hits0=0;
  for(const a of U) for(const b of U) for(const s of [-1,1]) for(let j=0;j<p;j++){
    const c=Array(p).fill(0);
    for(let i=0;i<P.length;i++){
      c[(i+a+b)%p]+=P[i]; c[(i+a)%p]-=P[i]; c[(i+b)%p]-=P[i]; c[i%p]+=P[i];
    }
    c[(j+2)%p]-=s; c[(j+1)%p]+=2*s; c[j]-=s;
    tests0++; if(rem(c,Phi).every(x=>x===0)){hits0++; console.log("hit",p,P,a,b,s,j);}
  }
  console.log({p, P, tests:tests0, hits:hits0});
  if(tests0 !== (p===7?504:648)||hits0!==0) throw Error("unexpected row");
  tests+=tests0; hits+=hits0;
}
if(tests!==1656||hits!==0) throw Error("unexpected totals");
console.log({tests,hits});