// Fixed-point interval certificate for θ = arccos(√5−2)/(2π).
// isqrt (Newton above the root) returns floor. Inputs to atan are
// exact x/Q. With scaled-power recurrence p←floor(p*x²/Q²), the error
// in p from the true Q*(x/Q)^(2j+1) is <1/(1−1/16)<2, by induction.
// Integer term division costs <1 more, and at the first zero p the
// alternating tail is <2 scaled units. Thus ±(3j+2) encloses atan.
// Apply monotonicity at the bounded rational endpoint arguments and
// Machin's π identity. Final cross-multiplications certify both ends;
// convergents are used only to FIND the candidate, not as trusted bounds.
// Typical exact output q has 302 digits, and scaled angle width 1171.
function certifyTheta(){
  const Q=10n**700n, B=10n**300n, abs=x=>x<0n?-x:x;
  const sqrt=n=>{if(n===0n)return 0n;let x=1n<<BigInt((n.toString(2).length+1)>>1),y=(x+n/x)>>1n;while(y<x){x=y;y=(x+n/x)>>1n;}return x;};
  function atan(x){
    if(x<0n||4n*x>Q)throw Error("atan range");
    let p=x,s=0n,j=0n,d=x*x,D=Q*Q;
    for(;p>0n;j++){ const z=p/(2n*j+1n);s+=j%2n?-z:z;p=p*d/D; }
    const e=3n*j+2n;
    return [s-e,s+e];
  }
  const x0=sqrt(5n*Q*Q)-2n*Q,x1=x0+1n;
  const y0=sqrt(Q*Q-x1*x1),y1=sqrt(Q*Q-x0*x0)+1n;
  const r0=x0*Q/y1,r1=x1*Q/y0+1n;
  const b0=atan(r0)[0],b1=atan(r1)[1],c0=atan(Q/5n),d0=atan(Q/239n)[0],d1=atan(Q/239n+1n)[1];
  const pi0=16n*c0[0]-4n*d1,pi1=16n*c0[1]-4n*d0;
  const lo=Q/4n-(Q*b1/(2n*pi0)+1n), hi=Q/4n-Q*b0/(2n*pi1);
  let a=lo+hi,z=2n*Q,pm=0n,p=1n,qm=1n,q=0n;
  while(z&&q<=2n*B){
    const j=a/z;[a,z]=[z,a-j*z]; [pm,p]=[p,j*p+pm];[qm,q]=[q,j*q+qm];
  }
  const gcd=(x,y)=>{while(y)[x,y]=[y,x%y];return x;};
  if(q<=2n*B||q>=10n**500n||gcd(p,q)!==1n)throw Error("denom/gcd");
  if(abs(lo*q-Q*p)*q>=Q||abs(hi*q-Q*p)*q>=Q)throw Error("accuracy");
  return {p:String(p),q:String(q),digits:String(q).length,atanWidth:String(hi-lo)};
}
certifyTheta();
