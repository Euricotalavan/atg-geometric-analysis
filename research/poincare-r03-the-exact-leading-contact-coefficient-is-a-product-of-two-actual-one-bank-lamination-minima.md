# The exact leading contact coefficient is a product of two actual one-bank lamination minima

Use the [actual fixed-Casson deep-anchor two-twist family](poincare-r03-the-true-two-twist-stretch-factor-is-the-optimal-contact-growth-rate-of-an-actual-deep-anchor-family.md) with old banks \(A,B'=h(B)\), moving bank \(f^n(B')\), and stretch factor \(\Lambda>1\). Let \(L_+,L_-\) be any positive normalizations of its two actual invariant measured laminations, embedded in the old closed \(\Sigma\) from the genuine full cut of \(c\); \(fL_\pm=\Lambda^{\pm1}L_\pm\). If \(I_n\) is the true minimum geometric intersection of opposite actual disks, then
\[
  \lim_{n\to+\infty}\frac{I_n}{\Lambda^n}
   =\frac{
      \displaystyle\min_{a\in\mathcal D(A)}i(a,L_+)\,
      \displaystyle\min_{b\in\mathcal D(B')}i(b,L_-)}
     {i(L_+,L_-)}.
\]
Both one-bank minima are positive and attained by genuine old disks. The negative direction exchanges \(L_+\) and \(L_-\) and uses \(\Lambda^{|n|}\). For minimum total complete-diagram crossings there is the same formula with one-bank minima taken over actual complete disk systems and the corresponding sum over their meridians. In either direction, every sufficiently late contact-minimizing pair already uses disks minimizing the indicated one-bank lamination intersections, after pulling the moving bank back. This does not claim that every such pair is a contact minimizer.

## 1. True normalized laminations on the old closed level

Use a hyperbolic metric on \(\Sigma\) with \(c\) geodesic. Cutting at that geodesic has an embedded interior and two genuinely named geodesic boundaries. The two invariant laminations on the cut are the usual compactly supported measured geodesic laminations off the boundary; identifying the metrically cut surface with \(K_c\), then including that interior, gives genuine measured laminations on \(\Sigma\) disjoint from \(c\). This is the usual compact measured-lamination realization on a surface with geodesic boundary, compatible with puncturing it when no peripheral measure is added. See [Leininger–Reid, §§3.2 and 3.4, physical PDF pp. 6–8](https://arxiv.org/pdf/math/0410041#page=6) for the compact, full-support and cut conventions, and [§5.3, physical p. 11](https://arxiv.org/pdf/math/0410041#page=11) specifically for viewing invariant laminations on a reduced component as measured laminations on the original surface. They represent actual weighted laminations, with scaling and geometric intersection preserved under the marked inclusion. In particular \(s=i(L_+,L_-)>0\). By the same cut convention, a full-support measured geodesic lamination of the closed level with zero intersection with \(c\) decomposes as a weight on \(c\) plus measures on the actual cut interior. There are no additional positive-measure leaves isolated and spiraling onto \(c\). Equivalently this follows from the finite decomposition into measured minimal components and closed leaves, each nonclosed component missing the actual closed leaf \(c\).

For a fixed true old rim \(b\), put \(\nu_n=\Lambda^{-n}f^n(b)\) in the measured-lamination cone of the **closed** level, with \(n\ge0\). It lies in a compact set including zero: the [true twist recurrence](poincare-r03-the-true-two-twist-stretch-factor-is-the-optimal-contact-growth-rate-of-an-actual-deep-anchor-family.md#2-the-matching-true-upper-bound-with-fixed-complete-systems) bounds its intersection with each curve in any fixed finite filling system of \(\Sigma\), and their sum is a positive homogeneous norm on the compact projectivization. By equivariance of the actual closed-level intersection,
\[
    i(c,\nu_n)=\Lambda^{-n}i(c,b),\quad
    i(L_+,\nu_n)=\Lambda^{-2n}i(L_+,b),\quad
    i(L_-,\nu_n)=i(L_-,b).
\]
Thus each accumulation point has zero intersection with the first two and fixed intersection with the third. Using the genuine decomposition after cutting \(c\), a measure in \(K_c\) of zero intersection with \(L_+\) is a nonnegative scalar multiple of \(L_+\) by filling and unique ergodicity, as in the quoted two-twist proof. Hence every accumulation point has the form
\[
          \frac{i(L_-,b)}{s} L_+ + t c,\qquad t\ge0.
\]

There is no extra accumulation weight on \(c\). The entire nonempty compact accumulation set is carried onto itself by the continuous map \(T=\Lambda^{-1}f\). Indeed \(T\nu_n=\nu_{n+1}\); for a subsequence converging to any accumulation point with indices tending to infinity, compactness supplies a convergent subsequence of its immediate predecessors, giving surjectivity on the accumulation set. The coefficient of \(L_+\) stays fixed and \(T\) divides the coefficient of \(c\) by \(\Lambda\). Its compact set of coefficients has a maximum and must equal its own image under this strict contraction. Therefore its maximum is zero. This proves genuine convergence
\[
             \Lambda^{-n} f^n(b)\longrightarrow
                     \frac{i(L_-,b)}{s} L_+
                   \quad\text{in }\mathcal{ML}(\Sigma).
\]
Applying the same proof to the actual inverse gives the negative direction. In particular, for a fixed genuine opposite pair \(a,b\) the normalized intersection converges to the stated product. This argument does not assume that projective convergence on the cut automatically gives projective convergence on the closed level.

## 2. Pass to the actual minimum and identify all eventual candidates

Take the [finite actual eventual contact roster](poincare-r03-one-finite-actual-meridian-roster-contains-all-eventual-contact-minimizers-in-a-deep-anchor-family.md). The minimum for all sufficiently large positive \(n\) is exactly the minimum of finitely many true pairwise values \(i(a,f^nb)\) with the two old members in these rosters. For complete diagrams take the finitely many genuine complete systems in their respective rosters; simultaneous geometric minima across the systems equal the sum of pairwise minima. The finite minimum commutes with the limit just proved. Its limit is positive by the universal sharp-scale lower bound. Each fixed actual pair outside the roster also bounds the true minimum from above at every \(n\). Taking limits shows its normalized product cannot fall below the limiting minimum already attained inside the roster. The same argument holds for complete systems using their fixed sums.

Thus this limiting value is the minimum over all original genuine candidates, not only over the finite proof roster. Because the limit expression is a product of nonnegative independent bank terms and the joint positive minimum is attained, each separate factor attains its positive individual minimum. The two one-bank choices are independent, also for complete diagrams. Finally the finite roster separates any larger limiting coefficient from the minimum by a positive margin for all sufficiently large \(n\). Every eventual geometric minimizer therefore has the minimal product coefficient, and, by positivity, both of its old factors must individually minimize the indicated one-bank quantities. There is no claim that the minimizing label is eventually unique or that a tie in these leading coefficients persists at finite powers.
