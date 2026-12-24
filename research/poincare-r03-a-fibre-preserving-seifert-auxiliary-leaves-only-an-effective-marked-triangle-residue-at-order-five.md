# A fibre-preserving Seifert auxiliary leaves only an effective marked triangle residue at order five

Keep the supplied actual exceptional \(P(5,4)\), the native odd action genuinely and smoothly extended, an original integral homology sphere \(Y\), and opposite charge \(n=1\). Suppose the genuine opposite auxiliary \(X_H\) is Seifert fibred with infinite group \(B\), and its actual involution preserves the direction of the central regular fibre. There is only the following possible remaining finite-original case: the marked projected pair, after replacing its **second** element by a generator of the same cyclic subgroup, has the standard marked presentation
\[
          \langle t_0,v\mid t_0^2=v^m=(t_0v)^3=1\rangle,\qquad
           m\ge7,\quad (m,6)=1,
\]
and the explicit integer \(R_m=\operatorname{Res}(P,X^m-1)\) for \(P=X^4+8X^3-2X^2+8X+1\) is \(16\) or \(-16\). Necessarily \(m\le e^{452}4^{67}\). The replay below rules out all \(398\) eligible \(m\le1200\). These are **necessary** remaining conditions only; the very large bounded range is not exhaustively tested.

## 1. The actual vertical quotient and the two marked elliptic generators

The [fibre-reversing companion, §1](poincare-r03-a-fibre-reversing-seifert-opposite-auxiliary-rules-out-finite-actual-order-five-exceptional-caps.md) gives the common preliminary facts also in this fibre-preserving case. In detail the genuine orientable integral homology sphere \(X_H\) has orientable genus-zero Seifert base, since its perfect \(B\) surjects onto the base orbifold group. There are at least three cone points (with at most two cones the base cuts into two disks with at most one cone each, giving a genuine genus-one gluing). The abelianization of the base group forces pairwise coprime cone orders: it is the direct sum of the cyclic orders quotiented by their diagonal vector, whose order is their least common multiple. The Seifert Euler number is nonzero by rational first homology. The only pairwise-coprime nonnegative Euler-characteristic candidate with at least three cone points would be the spherical case \((2,3,5)\), giving finite \(B\), not this case. Thus the actual geometry is \(\widetilde{\mathrm{SL}}_2\), and \(B\) is torsion-free with regular-fibre group equal to its infinite cyclic centre. See [Scott, Theorem 5.3, physical pp. 77–78 and the canonical bundle in §4, pp. 62, 64–66](https://courses.mai.liu.se/GU/TA1022/Scott.pdf#page=77).

[Meeks–Scott, Theorem 2.1, physical p. 1](https://www.researchgate.net/profile/William-Meeks/publication/225871909_Finite_group_actions_on_3-manifolds/links/550c99710cf2752610966780/Finite-group-actions-on-3-manifolds.pdf#page=1) makes the supplied smooth order-two action isometric in that same geometry; the canonical bundle is preserved. On the underlying base sphere its action preserves orientation and fixes every cone point, since the orders are distinct. A periodic orientation-preserving map of the sphere fixing at least three points is the identity. The based lift of the actual involution to the universal metric model fixes the chosen lift of the physical branch point, has order two, and preserves orientation along the fibres. Its projection to \(\mathbb H^2\) is therefore a deck isometry of the actual base orbifold: over the regular base use the local uniqueness of a lift of the identity, hence agreement with a deck isometry on an open set. The projection cannot be the identity, since the only orientation-preserving geometric isometries covering the identity on \(\mathbb H^2\) are translations of the real fibres, and a nontrivial such translation cannot have order two. Thus the projection of this particular based involution is actual order-two isotropy in the Fuchsian base group.

Equivalently on the closed \(X_H\), subtract a deck lift of this base isometry to see that the native involution acts as the half-period fibre rotation. The full real fibre translations descend to a circle action because all deck transformations preserve their direction and commute with them. Near a cone of order \(\alpha\), the effective local fibre stabilizer is cyclic of order \(\alpha\); dividing the circle action by its order-two subgroup changes this order to \(\alpha/\gcd(\alpha,2)\). In particular the fixed branch is over an even cone; there is only one such cone by pairwise coprimality. The ordinary quotient of the actual \(X_H\) is the already known \(S^3\) by its genuine genus-one quotient in the [actual finite-auxiliary proof, §3](poincare-r03-a-finite-opposite-auxiliary-cannot-hide-an-injected-unit-order-five-exceptional-cap.md); that genus-one part does not use finiteness of \(B\). A genus-zero Seifert fibration on this known sphere cannot have three or more cone points, since its nontrivial good base orbifold group would be a quotient of the trivial sphere group. Hence the even cone has order two and there are exactly two other cones of coprime odd orders \(r,s\). The true base group is \(\Gamma=\Delta(2,r,s)\), a cocompact hyperbolic triangle group.

Use the very same genuine \(t,b,d\) of the [exceptional two-slope presentation, §1](poincare-r03-a-finite-opposite-auxiliary-cannot-hide-an-injected-unit-order-five-exceptional-cap.md), not independent unoriented representatives of their conjugacy classes. Its split extension \(\widehat B\) projects onto \(\Gamma\), with \(t\mapsto t_0\) the order-two isometry just identified. Since \(B=\langle b,d\rangle\), \(d=tb^{-1}t\), and \(U=tb\), the two images \(t_0,\overline U\) generate \(\Gamma\). If \(\overline U\) is loxodromic the [marked loxodromic theorem](poincare-r03-a-hyperbolic-opposite-auxiliary-rules-out-finite-actual-unit-order-five-exceptional-caps.md#1-the-exact-relative-triangle-is-non-spherical) applies to the original torsion-free \(B\) and proves the original group is infinite. There are no parabolics in \(\Gamma\). The remaining \(\overline U\) is elliptic of odd order \(m>1\): orders one and two would give a cyclic or dihedral generated group, and the only even-order torsion in this \(\Gamma\) has order two. Let \(v\) be a unit power of \(\overline U\) with normalized rotation angle \(2\pi/m\) up to sign. This change is allowed here because requiring the new involution \(a\) to commute with \(\overline U\) is exactly the same as requiring it to commute with \(v\), while **\(t_0\) is unchanged**. The genuine common orbifold quotient surjects onto
\[
             E=\langle \Gamma,a\mid a^2=[a,v]=(at_0)^5=1\rangle .
\]
The image of genuine even \(B\) in the base vertex is the whole \(\Gamma\); thus a nontrivial image of this vertex in any quotient of \(E\) contradicts the necessary \(Q=1\) for a finite original.

## 2. The local triangle and its sole remaining marked case

Apply [Knapp, Theorem 2.3 and Proposition 2.2, physical pp. 7–8, and Case IV, physical p. 11](https://www.math.stonybrook.edu/~aknapp/pdf-files/mich-jour-1968.pdf#page=8) to the normalized elliptics \(t_0,v\) with distinct fixed points. The trace of a lift \(T\) of \(t_0\) is zero. Only Cases I, II and IV allow one trace zero and the other nonzero at these odd orders. In Case I the marked pair has the standard stated triangle presentation with third order \(s_0\), and the absolute product trace is \(2\cos(\pi/s_0)\). Here \(s_0=2\) cannot occur because the generated group is the hyperbolic group \(\Gamma\), not the dihedral triangle group. Thus the absolute trace exceeds one unless \(s_0=3\). In Case II the absolute product trace is at least two. In Case IV the group is \(\Delta(2,3,m)\), necessarily hyperbolic so \(m\ge7\), and the absolute product trace is \(2\cos(2\pi/m)>1\). Consequently either \(|\operatorname{tr}(TV)|>1\) for the normalized lifts, or Case I gives exactly the marked presentation in the lead. Since the base orders are pairwise coprime, in the latter case \((m,6)=1\).

Whenever that trace is greater than one in absolute value, the genuine group \(E\) is the colimit of the triangle having vertices \(\Gamma,D_{10}=\langle t_0,a\mid t_0^2=a^2=(at_0)^5=1\rangle,\langle v\rangle\times C_2(a)\) and the three named cyclic edges \(C_2(t_0),C_2(a),\langle v\rangle\), with trivial face group. The edge inclusions are actual, and the second and third vertex angle contributions divided by \(\pi\) are \(1/5,1/2\) by the shortest alternating relations. In the \(\Gamma\) vertex no nontrivial reduced alternating cyclic kernel relation has length two or four: distinct nonzero powers of \(v\) are nontrivial rotations with the same fixed point, and any \(t_0\) conjugating one to another must fix that point, contrary to the distinct fixed points. For a possible length-six relation \(t_0v^i t_0v^j t_0v^k\), diagonalize a lift of \(v\) as \(D=\mathrm{diag}(\lambda,\lambda^{-1})\), with \(\lambda^2\) primitive of order \(m\). Write \(T=\left(\begin{smallmatrix}c&b\\d&-c\end{smallmatrix}\right)\) with both off-diagonals nonzero, since the two original elliptics generate the non-elementary \(\Gamma\). Comparing off-diagonals in \(TD^iT=\pm D^{-k}TD^{-j}\) gives \(\lambda^{j-k}=\lambda^{k-j}\), hence \(j=k\bmod m\). Cyclically starting at the other \(t_0\)'s gives \(i=j=k\bmod m\). But for \(i\ne0\bmod m\), the trace identity
\[
    |\operatorname{tr}(TD^i)|
    =|\operatorname{tr}(TD)|\,|\sin(i\pi/m)/\sin(\pi/m)|>1
\]
follows by taking the two diagonal entries and using a sign representative of the normalized lift. An order-three projective element would have absolute trace one, and \(t_0v^i\) is not the identity by the length-two test. This excludes length six. The first angle contribution is therefore at most \(1/4\). The sum is at most \(19/20<1\); [Corson's triangle injection, physical pp. 1–2](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/1CD06FBF6E6C43E21462D1D2CC6B26B0/S0013091500023300a.pdf#page=2) injects \(\Gamma\) into \(E\), proving the required contradiction.

## 3. The exact finite-field veto and the effective cutoff

In that remaining marked Case I write the presentation of \(\Gamma\) using the unchanged \(t_0\) and the normalized \(v\). If some finite field of characteristic different from two and five contains a root \(\zeta\ne1\) of \(P=X^4+8X^3-2X^2+8X+1\) with \(\zeta^m=1\), take a finite extension containing \(\lambda^2=\zeta\), and use the projective matrices
\[
       V=\begin{pmatrix}\lambda&0\\0&\lambda^{-1}\end{pmatrix},\quad
       T=\begin{pmatrix}c&1\\-1-c^2&-c\end{pmatrix},\quad
       A=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\qquad
           c=\frac{1}{\lambda-\lambda^{-1}} .
\]
The assigned \(T,A\) square to scalars, \(V^m\) is scalar, \(T,V\) each have determinant one and \(\operatorname{tr}(TV)=1\), so \((TV)^3=-I\) by its characteristic polynomial, including in characteristic three. Also \(A\) commutes with \(V\). Put \(S=\zeta+\zeta^{-1}\); since \(\zeta\ne1\) the square-trace ratio of \(AT\) is
\[
                 \frac{-4c^2}{1}=\frac4{2-S}.
\]
Here \(P(\zeta)=0\) means \(S^2+8S-4=0\), exactly the equation making the displayed ratio a root of \(z^2-3z+1=0\). As in the [finite auxiliary witness, §3](poincare-r03-a-finite-opposite-auxiliary-cannot-hide-an-injected-unit-order-five-exceptional-cap.md), the eigenvalue ratio has exact order five in this characteristic. Thus the actual relative quotient has an image in \(\mathrm{PGL}_2\) of a finite field with \(V\ne1\); it detects the genuine even \(B\) because \(B\) surjects onto the base vertex \(\Gamma\). This is not a representation of an unrelated marked pair.

For odd \(m\), factor \(X^m-1=(X-1)Q_m\) where \(Q_m=1+\cdots+X^{m-1}\). We have \(P(1)=16\) and \(\operatorname{Res}(P,Q_m)\) is odd, since in characteristic two \(P=(X+1)^4\) and \(Q_m(1)=1\). In characteristic five, \(P(\zeta)=0\) forces \(S=1\) because \(S^2+8S-4=(S-1)^2\bmod5\); then \(\zeta^2-\zeta+1=0\) has only elements of order six, incompatible with odd \(m\). Hence five never divides \(R_m\). If \(R_m\ne\pm16\), the odd cofactor has a prime divisor, and at that prime a common root exists in a finite extension. It is nonzero and not one because \(P(0)=1\) and \(P(1)=16\). This gives precisely the sufficient witness above.

To bound the genuinely untested range, take the real root \(\alpha<-1\) of \(P\) furnished by \(S=-4-2\sqrt5<-2\) and \(X^2-SX+1=0\). It is an algebraic unit of degree at most four, not a root of unity. Apply [Stewart, *Primitive Divisors of Lucas and Lehmer Numbers*, Theorem 1, physical p. 1 / printed p. 79](https://uwaterloo.ca/pure-mathematics/sites/default/files/uploads/documents/trans-theory-adv-appl-1977_0.pdf#page=1) to \(A=\alpha,B=1\) in the ring of integers of \(\mathbb{Q}(\alpha)\). They are coprime algebraic integers, and the bound \(\max\{2(2^d-1),e^{452}d^{67}\}\) is at most \(e^{452}4^{67}\). Above it there is a prime ideal whose reduction gives \(\alpha\) of **exact** order \(m\). Its residue characteristic is not two, since every root of \(P\) in characteristic two is one; it is not five by the order-six check. Its finite residue field gives the witness. This is an effective bound on a remaining marked residue, not practical exhaustion of that bound.

For the small exact range, multiplication by \(X\) on \(\mathbb{Z}[X]/(P)\) has the displayed companion matrix in the replay below. Thus \(R_m=\det(M^m-I)\) exactly (the degree is even, so also no determinant sign ambiguity). In the \(398\) rows \(7\le m\le1200\) with \((m,6)=1\), the odd cofactor is never \(1\) or \(-1\); for example at \(m=7\) it is \(707281\), and at \(m=11\) it is \(2582570761\).

```js
function replay(bound=1200) {
  const M=[[0n,0n,0n,-1n],[1n,0n,0n,-8n],[0n,1n,0n,2n],[0n,0n,1n,-8n]];
  const I=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>BigInt(i===j)));
  const times=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((s,a,i)=>s+a*B[i][j],0n)));
  const det=A=>{
    function go(rows, cols) {
      if (!rows.length) return 1n;
      return cols.reduce((s,c,k)=>s+BigInt(k%2?-1:1)*A[rows[0]][c]*go(rows.slice(1),cols.filter(x=>x!==c)),0n);
    }
    return go([0,1,2,3],[0,1,2,3]);
  };
  let power=I, count=0, residual=[], sample={};
  for(let m=1;m<=bound;m++){
    power=times(power,M);
    if (m<7||m%2===0||m%3===0) continue;
    const A=power.map((row,i)=>row.map((a,j)=>a-I[i][j])), R=det(A);
    if (R%16n!==0n||(R/16n)%2n===0n) throw Error("parity "+m);
    const eligible=R!==16n&&R!==-16n;
    if(!eligible)residual.push(m);
    if(m<=31)sample[m]=(R/16n).toString();
    ++count;
  }
  return {bound,count,residual,sample};
}
replay();
```
