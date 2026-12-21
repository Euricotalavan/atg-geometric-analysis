// Certified interval checks for the a=1, T=2 centered-cone control.
const S=10n**30n, Q=10n**10n;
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
  [1n,1n,15133740065n,15133740067n],
  [1n,2n,24444289498n,24444289500n],
  [2n,2n,33419024481n,33419024483n]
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
const [L0,L1]=X[0].slice(2).map(v=>rat(v,Q));
const [J0,J1]=X[1].slice(2).map(v=>rat(v,Q));
const [H0,H1]=X[2].slice(2).map(v=>rat(v,Q));
const one=rat(1n),two=rat(2n),four=rat(4n);
const sq=x=>mul(x,x);
function check(e){
 const x0=add(L0,e),x1=add(L1,e);
 const t0=div(sub(sub(four,H1),e),sub(two,x0));
 const t1=div(sub(sub(four,H0),e),sub(two,x1));
 if(!(gt(t0,one)&&gt(two,t1)))throw Error("cap outside.");
 const a0=add(sq(sub(t0,one)),mul(t0,sq(x0)));
 const a1=add(sq(sub(t1,one)),mul(t1,sq(x1)));
 const d0=add(sub(sub(J0,e),two),t0),d1=add(sub(sub(J1,e),two),t1);
 if(!gt(d0,rat(0n)))throw Error("comparison side must be positive.");
 return gt(a0,sq(d1))?1:gt(sq(d0),a1)?-1:0;
}
const s1=check(rat(9627n,10n**7n)),s2=check(rat(9629n,10n**7n));
if(!(s1===-1&&s2===1))throw Error("error bracket not certified");
console.log('PASS: signed balance root in (0.0009627, 0.0009629)');
