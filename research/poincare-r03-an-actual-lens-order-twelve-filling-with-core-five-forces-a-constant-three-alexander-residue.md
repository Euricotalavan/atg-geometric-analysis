# An actual lens-order-twelve filling with core five forces a constant-three Alexander residue

Let \(K\) be an actual oriented knot in an integral homology sphere \(Y\). Suppose that its true preferred \(\pm12\) surgery is supplied with a genuine homeomorphism to one of the two known-sphere \(\pm12\) fillings on the unknot, carrying the genuine surgery dual class to \(\pm5\) times the actual reference generator of the filled lens (the image of the reference unknot meridian). Orientations of either comparison may be reversed. Then the actual normalized symmetric Alexander polynomial \(D(t)=D(t^{-1})\), \(D(1)=1\) has exact residue
\[
\begin{split}
D(t)\equiv{}&3-2(t+t^{-1})+(t^2+t^{-2})-(t^4+t^{-4})\\
 &\qquad\quad+2(t^5+t^{-5})-(t^6+t^{-6})
                         \pmod{t^{12}-1}.
\end{split}
\]
In particular the coefficient of \(t^0\) in its length-twelve cyclic coefficient register is \(3\). If the actual \(D\) is supported on \([-6,6]\), its actual constant coefficient is \(3\), since no other exponent in this interval contributes to residue zero. This is a marked torsion theorem; it neither bounds the degree without an additional assumption nor identifies a closed original.

## 1. Compare the same actual cyclic characters

Let \(\zeta\ne1\) be any twelfth root of unity. Use the real character of the filled manifold taking the image of the old knot meridian to \(\zeta\). In this integer surgery that image is, up to sign, the actual surgery dual class, because its slope has distance one from the filling meridian. Since \(5^{-1}=5\bmod12\), the value of the **same** character on the reference unknot meridian under the marked lens homeomorphism is \(\zeta^{\pm5}\). The [Turaev--Sakai surgery formula, Kadokami--Yamada Theorem 2.2, printed p. 79](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/EFA1B82DDC1DE6C5E2052CF17768F745/S0004972700038995a.pdf/div-class-title-a-deformation-of-the-alexander-polynomials-of-knots-yielding-lens-spaces-div.pdf#page=5) applies to this actual surgery in an integral homology sphere and to every nontrivial divisor order of the filled cyclic order. Its denominator has absolute value \(|\zeta-1|^2\) when computed from the actual \(\pm12\) framing (the denominator slope coefficient is \(1\) up to sign). On the known unknot side its value is \(|\zeta^5-1|^2\) and the Alexander numerator is \(1\). The ambiguity in torsion has unit absolute value. Hence
\[
                    |D(\zeta)|=\left|\frac{\zeta-1}{\zeta^5-1}\right|^2 .
\]
No orientation or sign of the homeomorphism was used in this absolute comparison.

Put \(G(t)=1+t^5+t^{10}+t^{15}+t^{20}\), and \(B(t)=G(t)G(t^{-1})\). At a nontrivial twelfth root, \(G(\zeta)=(\zeta-1)/(\zeta^5-1)\), since \(25\equiv1\bmod12\). Thus \(B(\zeta)\) is real and strictly positive. The actual symmetric \(D(\zeta)\) is real, so \(D(\zeta)=\pm B(\zeta)\). For primitive roots of any particular divisor order \(d\), that sign is the same for all of them: the ratio is rational and is unchanged by applying the field automorphism between those roots. Let \(e_d\in\{0,1\}\) denote a negative sign for \(d=2,3,4,6,12\).

The integral symmetric comparison polynomial
\[
              D_0(t)=B(t)-2\sum_{i=0}^{11}t^i
                       \quad\text{in }\mathbb Z[t,t^{-1}]/(t^{12}-1)
\]
has the positive signs at all nontrivial roots and value \(25-24=1\) at \(1\). Its cyclic coefficient vector, in order \(0,\ldots,11\), is
\[
             (3,-2,1,0,-1,2,-2,2,-1,0,1,-2).
\]
Indeed the coefficient of residue \(i\) in \(B\) counts pairs \(0\le j,k<5\) with \(5(j-k)\equiv i\bmod12\). This gives the stated vector on subtracting two in every residue.

## 2. Integrality and the true half-turn residue force all signs

For \(d\mid12\) let \(C_d(u)=\sum_{\operatorname{ord}(\xi)=d}\xi^u\) be the Ramanujan sum. If \(b_j\) are the length-twelve coefficients of \(B\), finite Fourier inversion gives
\[
 (D-D_0)_i=-\tfrac16\sum_{d=2,3,4,6,12} e_d V_d(i),
               \qquad V_d(i)=\sum_{j=0}^{11} b_j C_d(j-i).
\]
Here both \(D,D_0\) take the value \(1\) at \(1\), so there is no \(d=1\) term. The factor \(-1/6\) comes from changing a positive value \(B\) to its negative and using the actual cyclic degree twelve. The four needed rows are
\[
\begin{array}{c|rrrrr}
 i&2&3&4&6&12\\\hline
0&1&2&2&2&28\\
1&-1&-1&0&1&-24\\
2&1&-1&-2&-1&14\\
6&1&2&-2&2&-28 .
\end{array}
\]
For a check without floating point, \(C_d(u)=\sum_{\ell\mid\gcd(d,u)}\ell\,\mu(d/\ell)\) by inclusion-exclusion on the exact order; use \(b=(5,0,3,2,1,4,0,4,1,2,3,0)\) in that integer formula.

Write \((a,b,c,d,e)=(e_2,e_3,e_4,e_6,e_{12})\) in the ensuing congruences. The first three rows must sum to zero modulo \(6\) with those multipliers, because the actual polynomial has integral coefficients. The fourth must sum to zero modulo \(12\): the residue at \(6\) of either integral symmetric Laurent polynomial is even. In fact each actual exponent \(6\bmod12\) is nonzero and has a distinct opposite exponent in the same residue, with an equal coefficient. This half-turn parity is a restriction on actual symmetric Laurent representatives, not just on an arbitrary palindromic array modulo twelve.

The \(i=1\) row gives \(d=a+b\), since \(-a-b+d\in[-2,1]\) and vanishes modulo \(6\). The first row then gives \(a=0\) modulo two and hence \(a=0\). Using \(d=b\), the third row gives \(b+c=e\) modulo three, thus exactly by the ranges. The first row divided by two then becomes \(2b+c+14e\equiv0\bmod3\), which with \(e=b+c\) forces \(b=0\); therefore \(d=0,e=c\). The fourth row becomes \(-30c\equiv0\bmod12\), giving \(c=e=0\). All signs are positive. Finite Fourier inversion now proves \(D\equiv D_0\) as asserted.

The separate [Lean arithmetic source](R554DodecicTorsion.lean) checks the sign and constant-coefficient implications of these four literal congruences only. The proof of the marked character equality, the integral Ramanujan table, and the half-turn coefficient interpretation are as above, not assertions about what the arithmetic kernel formalizes.