# An actual fibred knot with next-to-top knot Floer rank one and finite meridional cap has a marked all-finite-slope bound

## 1. Actual marked degree and finite-slope theorem, including integer slopes (R561)

Supply a genuine positive-genus fibred knot \(J\) in an actual oriented integral homology three-sphere \(Y\), with true hyperbolic exterior and genuine meridian–preferred longitude basis \((\mu,\lambda)\). Require that the actual meridian cap \(Y\) have finite fundamental group and that
\[
 \widehat{HFK}(Y,J,[F],g(F)-1;\mathbb Z)\cong\mathbb Z
\]
in the genuine next-to-top Alexander grade of its true once-bordered fibre. No particular sign of surgery, ambient recognition, or actual existence of a Heegaard Floer L-space cap is required here.

There is one true signed integer \(d\) with
\[
                   2\le |d|\le4g-2
\]
such that **every actual nonmeridional finite-group filling** \(p\mu+q\lambda\), \(q>0\), satisfies \(|p-dq|\le1\). Thus
\[
                   |p|\le(4g-2)q+1
\]
also for all actual integer finite slopes (\(q=1\)). For \(q>1\), primitivity forces \(|p-dq|=1\). Moreover if the actual Alexander polynomial has no real root of absolute value greater than one, then
\[
                   2\le|d|\le4g-4,\qquad
                   |p|\le(4g-4)q+1.
\tag{1}
\]
Both bounds derive from the actual veering, stable foliation and finite cap, not from a known-\(S^3\) knot theorem.

## 2. Actual fractional Dehn twist and the marked slope identity

From the supplied actual integral next-to-top group, the universal coefficient theorem gives rank one over \(\mathbb Q\) and \(\mathbb F_2\). Apply Ni's [actual arbitrary-source veering theorem, *Exceptional surgeries on hyperbolic fibered knots*, Appendix Theorem A.1, physical p.9](https://arxiv.org/pdf/2007.11774#page=9), which explicitly assumes a genuine fibred knot in a closed oriented three-manifold and proves that this next-to-top rank condition makes its true monodromy right-veering or left-veering. For a genuine pseudo-Anosov mapping class [Honda–Kazez–Matić, *Right-veering diffeomorphisms of compact surfaces with boundary I*, Proposition 3.1, physical p.6](https://arxiv.org/pdf/math/0510639#page=6) then gives a nonzero fractional Dehn twist coefficient \(c\) on the actual single boundary, positive in the right-veering case and negative in the left-veering case. This is a theorem at the level of the actual boundary-relative homeomorphism.

To see how this actual number uses the required marking, take the boundary-fixed monodromy in the genuine open book of \(J\) in its actual meridional cap. The binding's meridian is the circle parameter of the actual pages and the preferred longitude is their actual boundary. Honda–Kazez–Matić's definition on [physical p.5](https://arxiv.org/pdf/math/0510639#page=5) uses the boundary trace in the actual isotopy from the boundary-fixed map to its freely isotopic pseudo-Anosov representative: one base traversal carries an ideal boundary direction to its shifted successor, with mean twist \(c\) measured in full circuits of that actual boundary. If the orbit of a direction has length \(a\), its genuine degeneracy suspension closes after \(a\) base traversals and accumulates \(a c\) signed full boundary turns (up to a simultaneous choice of sign for the boundary orientation). This is precisely the computation of the actual degeneracy slope \(\delta=a\mu+b\lambda\) of the [actual stable-lamination slope theorem](poincare-r03-a-genuine-hyperbolic-fibred-knot-with-finite-meridional-cap-has-a-genus-bound-on-all-nonintegral-finite-slopes.md): the base degree \(a\) is positive and its longitude coefficient is the boundary winding. Thus \(|c|=|b|/a\). The real boundary-relative isotopy, including its integral twist, is essential here; a puncture mapping class alone would not specify the actual \(b\). In the known-sphere marks this same reciprocal slope/FDTC relation is explicitly noted in Ni's article, just before [Proposition 2.3, physical p.5](https://arxiv.org/pdf/2007.11774#page=5); the local prong-trace argument gives it in the present actual open-book marks.

Since \(c\ne0\), we have \(b\ne0\). Actual meridional finite-group cap and genuine stable-lamination persistence force \(|b|\le1\), as in the linked theorem; hence \(b=\pm1\). In fact \(|c|<1\): if \(c\ge1\), [Honda–Kazez–Matić, *Right-veering diffeomorphisms of compact surfaces with boundary II*, Theorem 1.2, physical p.2](https://arxiv.org/pdf/math/0603626#page=2) gives a taut foliation on the genuine closed open-book manifold, which is impossible on a closed three-manifold with finite fundamental group by the classical taut-foliation obstruction. If \(c\le-1\), use the genuine mirror open book (monodromy inverse, with the opposite orientation of the closed \(Y\)); its coefficient is \(-c\ge1\), and its group is the same finite group, giving the identical contradiction. Since \(|c|=1/a\), this shows \(a\ge2\).

The genuine prong index budget gives \(a\le4g-2\) as in the linked theorem. Put \(d=a/b\). For any actual finite-group filling, stable-lamination persistence at distance at least two gives
\[
           1\ge\Delta(\delta,p\mu+q\lambda)=|aq-bp|=|p-dq|.
\]
This applies also to \(q=1\) since the genuine degeneration cannot be meridional. This proves the first bound and the asserted single signed integer row. No second independent choice of degeneration is made across slopes.

Finally [Ni, *A Note on Knot Floer Homology and Fixed Points of Monodromy*, Theorem 1.1, physical p.2](https://www.its.caltech.edu/~yini/Published/FPfree.pdf#page=2), again for genuine hyperbolic fibred knots in arbitrary closed oriented three-manifolds, gives a pseudo-Anosov representative with no interior fixed points, from the actual mod-two next-to-top rank one. For the extra spectral hypothesis the [actual odd-prong theorem](poincare-r03-a-genuine-hyperbolic-fibre-with-no-real-expanding-alexander-root-has-odd-prongs-and-a-sharper-finite-slope-bound.md) then bounds its actual boundary prongs by \(4g-4\): the only larger nonorientable boundary register has a unique interior three-pronged singularity, which must be fixed. Its actual degeneracy orbit length \(a\) has this same upper bound. Inserting it in the distance inequality just proved yields (1), even for actual integer finite fillings. ∎

This portable theorem only constrains genuine existing marked knots whose next-to-top group is supplied or independently proved rank one. In particular it does not assume that a finite meridional cap is the known sphere.
