# A genuine hyperbolic genus-four knot with finite SU(2)-cyclic surgery has denominator at most three

Supply a genuine genus-four knot with actual hyperbolic exterior in an oriented SU(2)-cyclic integral homology sphere. If an actual reduced nonzero preferred filling \(p/q\), \(q>0\), has finite group and is SU(2)-cyclic, then \(q\le3\). No converse or lens recognition for these remaining denominators is asserted.

## Proof

Mirror the whole real pair to take \(p/q>0\). The [genus-independent actual finite rank-minimality argument](poincare-r03-an-actual-knot-of-genus-at-most-five-with-a-finite-su-two-cyclic-filling-has-atoroidal-exterior.md) and [arbitrary-IHS rank-minimal surgery theorem](poincare-r03-a-nonzero-rational-instanton-l-space-surgery-over-rank-one-determines-the-entire-signed-rank-ray-and-alexander-threshold.md) give the true fibre, Alexander degree four, alternating nonzero coefficients of unit magnitude and the genuine consecutive leading pair. Thus the positive support consists of \(4,3\) and some subset of \(2,1\). The actual signed normalized Alexander polynomial is symmetric under \(t\mapsto t^{-1}\), and its augmentation is one, so these four supports determine exactly the four possibilities below. Write \(y=t+t^{-1}\), \(D=\Delta''(1)/2\), and in the cyclotomic rows list the ordinary monic polynomial \(t^4\Delta\):
\[
\begin{array}{c|c|r}
\text{positive support}&\text{actual polynomial register}&D\\\hline
4,3&\Phi_{10}\Phi_{12}&7\\
4,3,2&\Delta=y(y-1)(y^2-3)-1&11\\
4,3,1&\Phi_{15}&8\\
4,3,2,1&\Phi_6\Phi_{18}&10 .
\end{array}
\tag{1}
\]
Each entry results by expanding \(t^j+t^{-j}\) and evaluating the half derivative at 1, or by the alternating signed square sum. The second row has at most two upper unit-circle roots, counted with multiplicity: for \(0\le y\le1\), \(y(1-y)(3-y^2)\le3/4\) so its displayed polynomial is negative; for \(1\le y\le\sqrt3\) it is likewise negative. For \(y>\sqrt3\), all three positive factors \(y,y-1,y^2-3\) strictly increase and yield a single simple root. At \(y=-x\le0\) it becomes \(x(x+1)(x^2-3)-1\), negative for \(x\le\sqrt3\) and strictly increasing for \(x>\sqrt3\), again yielding a single simple root. Only real \(y\in(-2,2)\) could give one upper unit root each.

The true hyperbolic fibre finite surgery bound from the [actual finite prong theorem](poincare-r03-an-actual-hyperbolic-rank-minimal-fibre-over-su-two-cyclic-has-a-genus-bound-on-every-finite-surgery-slope.md) gives \(p\le14q+1\). Both the actual surgery and its old integral homology sphere are genuinely SU(2)-cyclic. The genuine ordinary cyclic cover of degree \(p\) is finite-group and hence rational homology, so no \(p\)-th root is an actual Alexander root: the actual lifted \(H^p\) bundle is capped along \(\widetilde\mu+q\widetilde\lambda\), killing its stable free coordinate and leaving rational homology \(\operatorname{coker}(I-H^p)\). Write \(b=\gcd(p,2)\), \(N=p/b\). The old Casson invariant vanishes; the actual [signed root-regular surgery equation](poincare-r03-a-genuine-knot-of-alternating-alexander-degree-at-most-five-in-any-casson-zero-integral-homology-sphere-has-an-exact-compact-representation-slope-screen.md#1-degree-controls-the-signature-envelope-even-when-genus-is-larger) gives \(qD=-(b/8)\sum_{\zeta^N=1}\sigma_K(\zeta)\).

For each simple upper angular root \(x\) its signed half-jump contributes its sign times \(C_N(x)=N-1-2\lfloor Nx\rfloor\) to the half-signature sum. The genuine regularity ensures there are no endpoint terms. Always \(C_N(x)\le N(1-2x)+1\), and for \(x_1<x_2\),
\[
         |C_N(x_1)-C_N(x_2)|\le 2N(x_2-x_1)+2 .
\]
In the first row of (1), the actual \(\Phi_{12}\) is integrally Bézout-isolated: modulo \(\Phi_{12}\) the factor \(\Phi_{10}\) is \(-t(t-1)^2\), a unit because \(t\) is a root of unity and \(\Phi_{12}(1)=1\) gives an integral inverse for \(t-1\). Hence the [actual integral symplectic \(\Phi_{12}\) theorem, §1](poincare-r03-an-actual-integral-symplectic-phi-twelve-block-forces-opposite-signature-jumps-and-resolves-the-two-short-icosahedral-sign-rows.md) gives opposite true upper half-jumps at \(1/12,5/12\). Their combined contribution to the absolute half-signature sum is at most \(2N/3+2\); the two other true angles \(1/10,3/10\) contribute at most \(6N/5+2\). Thus \(D\le (7/15)(p/q)+b/q\) in this row, rather than the all-same-sign bound.

In the \(\Phi_{15}\) row the four upper angles are \(1/15,2/15,4/15,7/15\), with total interval weight \(32/15\). This gives \(D\le (8/15)(p/q)+b/q\). In the \(\Phi_6\Phi_{18}\) row the four are \(1/18,3/18,5/18,7/18\), with total interval weight \(20/9\), giving \(D\le (5/9)(p/q)+b/q\). For the two-unit-root \(D=11\) row, the standard absolute signature envelope from the same surgery note gives \(D\le p/(2q)\).

Suppose \(q\ge4\). If \(p\) is odd, then \(p/q\le57/4\) and \(b/q\le1/4\). The respective three cyclotomic upper bounds just proved are therefore at most \(69/10,157/20,49/6\), strictly below their required \(D=7,8,10\). If \(p\) is even, the genuine pair is reduced so \(q\) is odd and at least five. The integer \(14q+1\) is odd, so the actual finite inequality strengthens to \(p\le14q\), and \(b/q\le2/5\). The three corresponding upper bounds are \(104/15,118/15,368/45\), again strictly smaller than their \(D\)'s. The \(D=11\) bound is at most \(57/8\) in either parity. Thus none of the four actual polynomials permits \(q\ge4\), as claimed. ∎