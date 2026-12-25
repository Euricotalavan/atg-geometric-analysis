# A genuine hyperbolic fibred knot with finite meridional cap has a genus bound on all nonintegral finite slopes

## 1. Exact portable statement (R560, finite-slope geometry, no closed recognition)

Let \(J\) be a supplied knot in a closed oriented integral homology three-sphere \(Y\), with actual exterior \(E=Y\setminus\operatorname{int}N(J)\) and its actual meridian–preferred longitude basis \((\mu,\lambda)\). Assume that \(E\) is hyperbolic and is a genuine surface bundle over \(S^1\) with connected oriented fibre of genus \(g\ge1\) and one boundary component in slope \(\lambda\). Suppose \(\pi_1(Y)=\pi_1(E(\mu))\) is finite, in particular possibly trivial. For any primitive actual nonintegral filling slope \(p\mu+q\lambda\), \(q\ge2\), with finite fundamental group after filling,
\[
 |p|\le (4g-2)q+1.
\]
More precisely there is one actual integer \(d\) with \(1\le |d|\le4g-2\), independent of the finite slopes, such that all nonintegral finite slopes satisfy \(|p-dq|\le1\). Since \((p,q)=1\) and \(q\ge2\), equality \(|p-dq|=1\) holds. If the stable-degeneracy slope is meridional, there are no nonintegral finite slopes at all.

No Floer group, link presentation, geometric recognition of \(Y\), or identification of a finite filled prime as a specified spherical model is assumed. The known-sphere degeneration bounds and persistence are recorded in Ni, *Exceptional surgeries on hyperbolic fibered knots*, [Theorems 2.4–2.5, physical p.5](https://arxiv.org/pdf/2007.11774#page=5). Here the proof applies directly to the genuine arbitrary finite meridional cap, by the general cusped-manifold persistence cited below, rather than assuming that cap is the known sphere.

## 2. Proof with the actual boundary slope

Hyperbolicity and the surface-bundle structure force the monodromy to be pseudo-Anosov after treating the single boundary as a marked puncture (the periodic case gives a Seifert bundle and a genuine reduction curve gives a suspended essential torus). Use the stable foliation and split its singular leaves to obtain the suspended stable lamination. The general torus-boundary persistence assertion is explicitly formulated for hyperbolic manifolds, not just knots in the standard sphere, by Calegari–Dunfield, *Laminations and groups of homeomorphisms of the circle*, §10 [arXiv physical p.46](https://arxiv.org/pdf/math/0203192#page=46): for a surface bundle the laminations are the stable/unstable suspensions, and filling at distance \(>1\) from their degeneracy slope retains an essential lamination. For the local definition of the degeneracy slope and the filling argument, see Calegari, *Foliations and the Geometry of 3-Manifolds*, §6.6 [Def. 6.42 and surrounding discussion, physical p.237](https://math.uchicago.edu/~dannyc/books/foliations/oupbook.pdf#page=237) and [Theorem 6.48 and proof, physical pp.238–239](https://math.uchicago.edu/~dannyc/books/foliations/oupbook.pdf#page=239). The boundary region is a once-punctured ideal-polygon bundle. The suspension of any ideal vertex gives the same primitive boundary slope \(\delta\), and filling at distance at least two retains the essential lamination (the complementary polygon has at least two vertices). Both sources explicitly use the pre-Poincaré fact that a closed manifold with finite fundamental group has no essential lamination, a consequence of Gabai–Oertel's theorem on the universal cover of a closed essentially laminated manifold. See [Gabai–Oertel, Ann. Math. 130 (1989), 41–73](https://annals.math.princeton.edu/1989/130-1/p02).

Determine the actual meridional coefficient of \(\delta\). Collapse the fibre boundary to the marked point and let \(n\ge1\) denote the number of prongs of the stable foliation there. If the marked point is regular, put \(n=2\). The interior singularities have prong numbers \(n_i\ge3\). The Euler–Poincaré formula, which follows by summing the local foliation indices \(1-n_i/2\) on the capped orientable surface, gives
\[
(n-2)+\sum_i(n_i-2)=4g-4,\qquad 1\le n\le4g-2.
\]
See also Hironaka, *Small dilatation mapping classes coming from the simplest hyperbolic braid*, [equation (5), physical p.14, printed p.2054](https://msp.org/agt/2010/10-4/agt-v10-n4-p06-s.pdf#page=14), stated for a compact pseudo-Anosov surface with its actual interior and boundary prong data.

In the real blown-up puncture torus, the \(n\) ideal directions of the punctured polygon are permuted by the return map (equivalently use the corresponding boundary prong directions). Their cyclic-order-preserving suspension gives disjoint simple closed degeneracy curves. If one chosen direction has an orbit of length \(a\), its suspension makes exactly \(a\) circuits of the actual base circle before closing. All these curves represent the same slope, and the chosen curve has primitive slope \(\delta=a\mu+b\lambda\), oriented by positive bundle projection. Indeed the projection is zero on the preferred longitude (the boundary of a page) and sends the meridian to \(1\) after orienting the base appropriately. Therefore
\[
 1\le a=\Delta(\delta,\lambda)\le n\le4g-2.
\]
Equivalently the orbit is a connected component of the suspension of a finite set of \(n\) marked directions over the base; the projection degree cannot exceed \(n\). The calculation is independent of the boundary lift of the punctured-surface mapping class: a boundary twist can change \(b\), but it does not change this projection degree. The actual marked exterior is the mapping torus of the surface homeomorphism, so the slope is computed on its actual boundary rather than on a different meridionally filled manifold.

Apply persistence first to the actual finite meridional cap. Necessarily
\[
 \Delta(\delta,\mu)=|b|\le1.
\]
If \(b=0\), primitivity forces \(a=1\), and any nonintegral slope has distance \(q\ge2\) from \(\delta\), hence infinite group after filling. Otherwise \(b=\pm1\); set \(d=a/b\in\mathbb Z\), so \(1\le |d|\le4g-2\). Apply persistence to every actual finite slope \(p/q\):
\[
 1\ge\Delta(\delta,p\mu+q\lambda)=|aq-bp|=|dq-p|.
\]
The zero case is impossible by primitivity for \(q\ge2\). This proves the stated simultaneous finite-slope constraint and the bound on \(|p|\). It neither identifies the source \(Y\) nor presupposes that its finite group is a spherical quotient; the actual finite cap simply precludes persistence of the lamination. ∎
