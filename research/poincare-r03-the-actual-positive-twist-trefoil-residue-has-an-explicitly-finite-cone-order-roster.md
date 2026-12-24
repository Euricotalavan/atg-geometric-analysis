# The actual positive-twist trefoil residue has an effective finite bound on cone order

In the [actual positive-twist chart](poincare-r03-the-actual-order-five-trefoil-opposite-cap-has-three-distinct-signed-orbifold-quotients.md), the true quotient after killing the opposite auxiliary's regular fiber is
\[
 G_+(k)=\langle x,b\mid x^5=b^3=1,\ (x b x^2 b)^2=1,\ (b x^3)^k=1\rangle .
\]
For \(f(Q)=Q^4-6Q^2+5Q-1\) and the integer polynomials \(S_0=1,\ S_1=Q,\ S_{j+1}=Q S_j-S_{j-1}\), every prime \(\ell\ne5\) dividing
\[
                         R_k=\operatorname{Res}(f,S_{k-1})
\]
gives a genuine nontrivial finite projective image of \(G_+(k)\) and hence of the original group. There is such a prime for every \(3\le k\le2000\) by the exact replay below, as well as for every \(k>e^{452}8^{67}\) by an explicit classical primitive-divisor bound. A witness for \(j\) remains valid for every multiple of \(j\). Thus the actual positive-twist simply connected residue, if any, has effectively bounded \(k\), is not divisible by four or by any odd prime at most \(2000\), and has no such resultant witness. The huge intermediate range has **not** been exhausted; the direct and negative-twist residues are not covered by this argument.

## 1. Construct the actual projective witness in every admissible characteristic

If \(\ell\mid R_k\), monicity and the defining resultant property give a common root \(q\) of the two reduced polynomials in \(\overline{\mathbb F}_\ell\). In any characteristic, \(2q-1\ne0\) at any root of \(f\): in characteristic two the expression is the nonzero constant \(-1\), and otherwise \(f(1/2)=1/16\ne0\). Put
\[
      u=\frac{q-q^2}{2q-1},\qquad s=1+\frac{q}{u}.
\]
The identity \(f(q)=(q-q^2)^2-(q-q^2)(2q-1)-(2q-1)^2\) shows \(u^2-u-1=0\), so \(u\ne0\). Choose \(\lambda\) with \(\lambda+\lambda^{-1}=u\). Then \(\lambda^5=-1\), by reducing powers with \(\lambda^2=u\lambda-1\) and \(u^2=u+1\). It has \(\lambda\ne\lambda^{-1}\) for \(\ell\ne5\): equality would give \(u=2\) or \(-2\); the polynomial \(u^2-u-1\) takes values \(1\) and \(5\) there. This also covers characteristic two, where the two values coincide. Hence \(X=\operatorname{diag}(\lambda,\lambda^{-1})\) has exact projective order five.

Let
\[
       a=\frac{s-\lambda^{-1}}{\lambda-\lambda^{-1}},\qquad
       B=\begin{pmatrix} a&1\\ a(1-a)-1&1-a\end{pmatrix}.
\]
Then \(B\in\mathrm{SL}_2\), \(\operatorname{tr}B=1\), \(\operatorname{tr}(XB)=s\). Cayley–Hamilton gives \(B^2=B-I\) and \(B^3=-I\), and \(X^3=u X-u I\). Thus \(\operatorname{tr}(B X^3)=u(s-1)=q\). Also \(X^2=uX-I\), so
\[
 \operatorname{tr}(X B X^2 B)
   =u\,\operatorname{tr}((X B)^2)-\operatorname{tr}(X B^2)
   =u(s^2-1)-s.
\]
The last scalar is zero: multiplied by \(u\) and using \(s=1+q/u\), it is \(q^2+(2u-1)q-u\), the defining equation for \(u\). Consequently \((X B X^2 B)^2=-I\). Finally \(S_{k-1}(q)=0\) gives \((BX^3)^k\) scalar by Cayley–Hamilton in the exact form \(C^k=S_{k-1}(\operatorname{tr}C)C-S_{k-2}(\operatorname{tr}C)I\) for determinant-one matrices \(C\). This does not require distinct eigenvalues of \(BX^3\). All entries are in one finite extension of the prime field and the matrices solve the genuine relators after projectivization. The image is nontrivial since \(X\) survives.

## 2. An effective large-index guarantee

Choose the real root \(q_*\in(-3,-2)\) of \(f\), which exists by the endpoint signs, and the solution \(L\) of \(L+L^{-1}=q_*\) with \(|L|>1\). Since \(q_*\) is an algebraic integer, both \(L\) and \(L^{-1}=q_*-L\) are algebraic integers. Thus \(A=L^2\) is an algebraic unit, not a root of unity, and \([\mathbb Q(A):\mathbb Q]\le8\). Apply [C. L. Stewart, *Primitive Divisors of Lucas and Lehmer Numbers*, Theorem 1, printed p. 79 / author PDF p. 1](https://uwaterloo.ca/pure-mathematics/sites/default/files/uploads/documents/trans-theory-adv-appl-1977_0.pdf#page=1) to \(A,1\) in \(\mathbb Q(L)\), whose principal ideals are coprime. For exponent \(k>\max\{2(2^8-1),e^{452}8^{67}\}=e^{452}8^{67}\), it yields a prime ideal dividing \(A^k-1\) but no earlier \(A^j-1\). In the residue field the genuine order of \(\overline L^2\) is exactly \(k\). If working first in \(\mathbb Q(A)\), take any prime above that ideal in \(\mathbb Q(L)\); the injection of residue fields leaves the order unchanged.

This prime does not lie over \(5\). Indeed \(f(Q)=(Q^2-3)^2\) modulo five, so at any reduced root \(\bar q_*\) one has \(\bar q_*^2=3\). Then \(T=\bar L^2\) satisfies \(T+T^{-1}=\bar q_*^2-2=1\); the two roots of \(T^2-T+1\) in characteristic five have exact order six. This contradicts \(k>6\) in the present prime-ideal application. At the prime actually found, \(\bar L\ne\bar L^{-1}\) since \(k>1\); therefore
\[
             S_{k-1}(\bar q_*)=
             \frac{\bar L^k-\bar L^{-k}}{\bar L-\bar L^{-1}}=0 .
\]
The reduced \(q_*\) is a common root, so the underlying rational prime divides \(R_k\) and supplies the exact witness of §1. The bound is explicit and enormous; it is not a claim of practical exhaustion. The same characteristic-five calculation shows \(5\mid R_k\) exactly when \(6\mid k\), since the displayed quotient is valid at these roots in characteristic five as well.

## 3. Exact reproducible small-index census

In the basis \(1,Q,Q^2,Q^3\) of the ring \(\mathbb Z[Q]/(f)\), multiplication by \(Q\) is the integer companion matrix used below. The determinant of \(S_{k-1}\) of that matrix is exactly \(R_k\). The first seven relevant values, for \(k=6,\ldots,12\), are \(-275,-139,-961,-209,-451,-659,-8525\). The following exact integer replay counts every \(k=3,\ldots,2000\), with no factoring needed: divide the absolute determinant by every factor \(5\) and test whether the residue exceeds one. An independent replay using multiplication modulo \(f\) and the Leibniz determinant gives the same empty failure list.

```js
const M = [[0n,0n,0n,1n],[1n,0n,0n,-5n],[0n,1n,0n,6n],[0n,0n,1n,0n]];
const id = x => Array.from({length:4}, (_,i) =>
  Array.from({length:4}, (_,j) => i===j ? x : 0n));
const step = (P,Q) => P.map((row,i) => row.map((_,j) =>
  M[i].reduce((sum,c,h) => sum+c*P[h][j], -Q[i][j])));
function det(V) {
  const A=V.map(r=>r.slice());
  let last=1n, sign=1n;
  for(let i=0;i<3;i++) {
    if(A[i][i]===0n) {
      let j=i+1;
      while(j<4 && A[j][i]===0n) j++;
      if(j===4) return 0n;
      [A[i],A[j]]=[A[j],A[i]];
      sign=-sign;
    }
    const pivot=A[i][i];
    for(let j=i+1;j<4;j++) for(let h=i+1;h<4;h++)
      A[j][h]=(pivot*A[j][h]-A[j][i]*A[i][h])/last;
    last=pivot;
  }
  return sign*A[3][3];
}
let P=id(1n), Q=id(0n);
const failure=[];
for(let k=1;k<=2000;k++) {
  const d=det(P);
  let r=d<0n?-d:d;
  while(r>0n && r%5n===0n) r/=5n;
  if(k>=3 && r<=1n) failure.push(k);
  [P,Q]=[step(P,Q),P];
}
if(failure.length) throw Error(String(failure));
```

A witness includes \((BX^3)^j\) scalar, hence also solves that relation for every multiple \(k\) of \(j\), with no change of the actual named sectors. This gives the stated exclusions of every \(k\) divisible by four or having an odd prime factor at most \(2000\). No conclusion is claimed for the remaining intermediate integers.
