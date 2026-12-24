# A vertical Seifert opposite auxiliary always forces infinite original group at order five

Keep the actual exceptional odd \(P(5,4)\) chart, its own genuine smooth extended action, original integral homology sphere \(Y\), and opposite charge one. An actual infinite-group Seifert opposite auxiliary \(X_H\) forces \(\pi_1(Y)\) infinite, whether the action preserves or reverses the regular fibre direction. The new assertion is the complete fibre-preserving case. Its bounded exceptional arithmetic is excluded by one rigorously enclosed rational approximation, not by exhausting the enormous bound.

## 1. The actual remaining triangle cannot have unit resultant

The [genuine vertical marked theorem, §§1–3](poincare-r03-a-fibre-preserving-seifert-auxiliary-leaves-only-an-effective-marked-triangle-residue-at-order-five.md) already treats every such fibre-preserving \(X_H\) except a possibility with preserved first mark \(t_0\), normalized second generator \(v\), actual projected group
\(\langle t_0,v\mid t_0^2=v^m=(t_0v)^3=1\rangle\), and
\[
  m\ge7,\quad \gcd(m,6)=1,\quad m\le e^{452}4^{67},\qquad
  R_m=\operatorname{Res}(P,X^m-1)=\pm 16,\quad P=X^4+8X^3-2X^2+8X+1 .
\]
This is because any other case supplies a nontrivial image of the true even \(B\) in a quotient of the common physical two-slope extension, contradicting the necessary \(Q=1\) for finite original. We use exactly that physical reduction; the normalization of the second generator only preserves its original cyclic subgroup. The same theorem's exact integer replay excludes all eligible \(m\le1200\).

Write
\[
      P=X^2\bigl(S^2+8S-4\bigr),\qquad S=X+X^{-1}.
\]
Its four roots are \(\alpha,\alpha^{-1},\zeta,\overline\zeta\), with \(\alpha<-8\) corresponding to \(S=-4-2\sqrt5\) and
\[
                     \zeta=e^{2\pi i\theta},\qquad
                  \theta=\frac{\arccos(\sqrt5-2)}{2\pi}.
\]
The inequality on \(\alpha\) follows from \(8+1/8<4+2\sqrt5\) and strict increase of \(u+u^{-1}\) for \(u>1\). The root \(\zeta\) is not a root of unity: all algebraic conjugates of a root-of-unity sum \(\zeta+\zeta^{-1}\) lie in \([-2,2]\), whereas the other conjugate of \(-4+2\sqrt5\) is \(-4-2\sqrt5\). For odd \(m\), putting \(u=|\alpha|>8\), the exact factorization becomes
\[
      R_m=(u^m+1)(u^{-m}+1)\,|\zeta^m-1|^2>0 .
\]
Therefore \(R_m=\pm16\) means \(R_m=16\) and forces \(|\zeta^m-1|<4\cdot8^{-m/2}\). For distance \(\|\,\cdot\,\|_{\mathbb R/\mathbb Z}\) to the nearest integer, sine concavity on \([0,\pi/2]\) gives \(2\sin(\pi x)\ge4x\) for \(0\le x\le1/2\). Thus for \(m>1200\),
\[
          \|m\theta\|_{\mathbb R/\mathbb Z}< 8^{-m/2}<10^{-540};
\]
the latter follows from the elementary \(8^{10}>10^9\) and \(m/2>600\).

In the opposite direction, the exact certificate in §2 supplies one reduced rational \(p_*/q_*\) with
\[
             2\cdot10^{300}<q_*<10^{500},\qquad
             |\theta-p_*/q_*|<q_*^{-2}.
\]
The original Stewart bound is less than \(10^{300}\): \(e<3\), \(3^{452}<10^{226}\) (use \(3^2<10\)), and \(4^{67}<10^{67}\). In particular every positive \(m\) in the remaining range satisfies \(m<q_*/2\); because the certified fraction is reduced, \(mp_*/q_*\) has distance at least \(1/q_*\) to an integer. The exact triangle inequality gives
\[
        \|m\theta\|_{\mathbb R/\mathbb Z}>
           \frac1{q_*}-\frac{m}{q_*^2}>
           \frac1{2q_*}>10^{-501}.
\]
This contradicts the previous strict upper bound. No \(m\) remains, which proves the fibre-preserving case. The genuinely [fibre-reversing case](poincare-r03-a-fibre-reversing-seifert-opposite-auxiliary-rules-out-finite-actual-order-five-exceptional-caps.md) is already established separately, and these are the only two signs on the intrinsic regular-fibre group. This leaves no infinite Seifert opposite auxiliary in the prescribed finite-original chart. It says nothing by itself about unknown opposite auxiliaries not Seifert fibred.

## 2. Exact rational enclosure and replay

The independent rational computation is from the [exact angle certificate](poincare-r03-vertical-order-five-salems-angle-exact-rational-certificate.js), reproduced below. It encloses \(\theta\) strictly enough with only integer operations. At scale \(Q=10^{700}\), compute successive rational endpoint bounds for \(\sqrt5-2\), \(\sqrt{1-(\sqrt5-2)^2}\), and their quotient by integer square roots, floor divisions and addition of one at upper endpoints. The identity used is
\[
   \theta=\frac14-\frac{\arctan\bigl((\sqrt5-2)/\sqrt{1-(\sqrt5-2)^2}\bigr)}{2\pi},\qquad
      \pi=16\arctan(1/5)-4\arctan(1/239).
\]
All calls to the alternating arctangent series are at rational arguments \(x/Q\in[0,1/4]\). In its integer scaled-power recurrence the ratio is at most \(1/16\), so after every floor the total scaled power error is less than \(16/15<2\), by induction. Computing each term by floor division loses less than one additional scaled unit. At the first zero computed power the exact scaled remaining alternating tail has absolute value less than two. Hence a sum of \(j\) computed terms encloses the scaled arctangent within \(3j+2\) on both sides. Monotonicity and positive denominator bounds then give the two exact scaled integer endpoints \(L,H\) with \(L/Q\le\theta\le H/Q\). The Euclidean convergent step only *finds* a candidate. The final separate integer tests check the denominator bounds, reducedness, and \(|Lq_*-Qp_*|q_*<Q,\ |Hq_*-Qp_*|q_*<Q\), which prove the asserted strict accuracy for every value in that interval. Replay outputs a denominator of 302 digits and \(H-L=1171\); no floating-point operation is used.

```js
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

```
