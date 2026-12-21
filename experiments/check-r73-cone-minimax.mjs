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
const xl=X[0][2]+X[2][2], xu=X[0][3]+X[2][3]; // denominator 3Q
const den=3n*Q;
if(!(2n*den*den<xl*xl && xu*xu<4n*den*den))throw Error("kappa");
const ml=2497717n,mh=2497721n;
if(!(9n*ml*ml<2n*xl*xl+9n*Q*Q && 2n*xu*xu+9n*Q*Q<9n*mh*mh))throw Error("bad mixed bracket");
const aLower=ml-X[1][3],aUpper=mh-X[1][2];
const eLowerNumerator=X[2][2]-2n*X[0][3];
if(!(aLower>0n&&3n*aUpper<eLowerNumerator))throw Error("not minimax");
console.log("PASS: three wire brackets, 0<κ<1 and 0<mixed error<minimax error");
