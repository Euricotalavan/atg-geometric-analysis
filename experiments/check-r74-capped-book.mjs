// Certified interval checks for the a=1, T=2 centered-cone control.
const S=10n**30n, Q=10n**6n;
function coshBounds(m){
  let lo=0n, p=1n, q=1n, factorial=1n;
  for(let k=0;k<=20;k++){
    if(k){p*=m*m;q*=Q*Q;factorial*=BigInt(2*k-1)*BigInt(2*k);}
    lo+=(S*p)/(q*factorial);
  }
  p*=m*m;q*=Q*Q;factorial*=41n*42n;
  const den=q*factorial;
  const firstTail=(S*p+den-1n)/den;
  // All x are in [0,4], and ratios after the first omitted term are <1/100.
  return [lo,lo+21n+2n*firstTail];
}
function product([l,u],[v,w]) {return [(l*v)/S,(u*w+S-1n)/S];}
const X=[
  [1n,1n,1513374n,1513375n],
  [1n,2n,2444428n,2444429n],
  [2n,2n,3341902n,3341903n]
];
for(const [s,t,lo,hi] of X){
  const [l,u]=product(coshBounds(s*Q),coshBounds(t*Q));
  if(!(coshBounds(lo)[1]<l&&u<coshBounds(hi)[0]))throw Error("bad H bracket");
}

// Fraction arithmetic with a positive denominator, no floating point.
const rat=(n,d=1n)=>[n,d];
const add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const neg=a=>rat(-a[0],a[1]);
const sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]);
const div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]);
const gt=(a,b)=>a[0]*b[1]>b[0]*a[1];
const [l0,l1]=X[0].slice(2).map(t=>rat(t,Q));
const [j0,j1]=X[1].slice(2).map(t=>rat(t,Q));
const [h0,h1]=X[2].slice(2).map(t=>rat(t,Q));
const c0=sub(div(mul(l0,l0),rat(2n)),rat(1n)),c1=sub(div(mul(l1,l1),rat(2n)),rat(1n));
const q0=sub(j0,rat(2n)),q1=sub(j1,rat(2n));
const den0=mul(rat(2n),sub(q0,c1)),den1=mul(rat(2n),sub(q1,c0));
if(!gt(den0,rat(0n)))throw Error("nonpositive denominator");
const v0=div(sub(rat(1n),mul(q1,q1)),den1),v1=div(sub(rat(1n),mul(q0,q0)),den0);
const pred0=sub(rat(4n),mul(sub(rat(2n),l0),v1));
const pred1=sub(rat(4n),mul(sub(rat(2n),l1),v0));
if(!gt(pred0,h1))throw Error("outer mismatch not proved");
const report=q=>Number(q[0])/Number(q[1]);
console.log({v:[report(v0),report(v1)],predictedH:[report(pred0),report(pred1)],gap:[report(sub(pred0,h1)),report(sub(pred1,h0))]});
