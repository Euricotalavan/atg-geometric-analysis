# Every genuine hyperbolic knot in a nonstandard simply connected source has a uniformly short normalized meridian

**R567 — actual one-cusp obstruction, with no fibred-knot premise.** Let \(Y\) be a genuine closed oriented integral homology sphere with only cyclic \(SU(2)\) images, and suppose \(Y\) is not the standard sphere. Let \(K\subset Y\) be an actual knot with complete finite-volume hyperbolic exterior \(X\), with its genuine old meridian \(\mu\). Then
\[
 g_H(X)\ge3,\qquad \operatorname{vol}(C_{\max})>131/50,\qquad
 \operatorname{area}(\partial C_{\max})>131/25.
\]
For **every** actual finite-group filling slope \(\alpha\) of \(X\), its normalized length satisfies
\[
 L_X(\alpha)<\frac{30}{\sqrt{131}}.
\]
In particular this is a bound on the true old meridian if the original fundamental group is finite, and hence for a hypothetical nonstandard simply connected source. No rank, genus, or fibration assumption on the knot is imposed.

## 1. The old cap and the true horocusp

Any relative Heegaard splitting of the actual compact one-torus-boundary \(X\) of genus at most two gives a genuine splitting of its actual meridian cap \(Y\) of genus at most two. Indeed the compression body incident to the boundary torus is built by adding one-handles to \(T^2\times I\). The real filling solid torus converts its product collar to a solid torus; adding the very same one-handles gives a handlebody of the same positive-boundary genus. The other side is unchanged.

The [genuine genus-at-most-two \(SU(2)\)-cyclic recognition theorem](poincare-r03-a-genuine-heegaard-genus-at-most-two-su2-cyclic-integral-homology-sphere-is-the-standard-sphere.md) would make that actual old cap the standard sphere, a contradiction. This recognition uses the Birman–Hilden double branched quotient over a sphere independently built from two balls, and the Kronheimer–Mrowka theorem for a knot in that known sphere; no arbitrary recognition from the fundamental group occurs. Thus the true compact genus of \(X\) is at least three. By [Gabai–Haraway–Meyerhoff–Thurston–Yarmola, *Hyperbolic 3-manifolds of low cusp volume*, Corollary 1.9 with its preceding definition, physical p. 9](https://arxiv.org/pdf/2109.14570#page=9), a maximal horocusp of volume at most \(2.62\) would give tunnel number one. Their tunnel number is one less than this actual relative Heegaard genus, not the rank of an abstract group. There is only one torus boundary, so the cusp partition in their definition matches this splitting. The geometric bounds follow: on a Euclidean horotorus of area \(\mathcal A\), the associated hyperbolic horocusp has volume \(\mathcal A\int_0^\infty e^{-2t}\,dt=\mathcal A/2\).

For a true slope \(\alpha\) with finite filled fundamental group, its ordinary length on the maximal cusp is at most \(6\). Otherwise a slightly smaller genuine embedded horocusp still has \(\ell(\alpha)>6\). Apply [Agol, *Bounds on exceptional Dehn filling*, Theorem 6.2, physical p. 10](https://arxiv.org/pdf/math/9906183#page=10) to the actual one-cusped hyperbolic interior: that filling would have infinite word-hyperbolic fundamental group. This argument also applies to the actual old \(\mu\) cap when its group is finite, including trivial. Euclidean rescaling multiplies \(\ell\) by the scale and area by its square, so \(L_X(\alpha)=\ell(\alpha)/\sqrt{\mathcal A}\) is the same on every horotorus. Thus \(L_X(\alpha)^2\le36/\mathcal A<900/131\). No inference that a finite filling is a geometric lens, spherical, or simply connected was used. ∎

For a supplied actual pared Heegaard level, this (L_X(mu)) is exactly the normalized length of the standard meridian used in [Feller–Sisto–Viaggi, Definition 2.2 and Theorems 2.7 and 2.9](https://arxiv.org/pdf/2408.06998#page=5), since both fill along the genuine knot meridian and the ratio is independent of horotorus. This gives a direct numerical input for their projection estimates. It does not assert the existence of such a level curve or a global genus-lowering step.