# A prescribed actual genus-three product cuff forces arbitrary ordinary instanton growth on its reciprocal line

Keep a genuine strongly irreducible genus-three splitting of an oriented integral homology sphere \(M\), with any supplied actual nonseparating near disk \(a\). Use the [true chosen-product construction with prescribed Alexander coefficient](poincare-r03-actual-old-disk-twists-realize-every-quadratic-alexander-coefficient-on-a-fixed-strong-genus-three-level.md) for an arbitrary prescribed \(d\in\mathbb Z\). Thus there is a genuine nonmeridional first cuff \(K_d\) with the same true old \(a\) as its carried disk, actual near product, true preferred framing, and normalized \(\Delta_{K_d}(T)=1+d(T+T^{-1}-2)\). Write \(Y^d_0\) for its actual preferred-zero filling; let \(M_n^d\) denote actual filling at the oriented reciprocal slope \(\mu+n\lambda\), with \(M^d_{n=0}=M\) and the true \((\mu,\lambda)\) reporting \(1/n\)-surgery. Let \(L=\lambda_{\mathrm{Casson}}(M)\).

Then the ordinary **admissible** instanton group of the actual \(Y^d_0\) has rational rank at least \(2|d|\), and the ordinary **unframed** instanton group of each reciprocal \(M_n^d\) has rational rank at least \(2|L+nd|\). In particular choosing \(|d|>|L|+1\) produces an actual reciprocal line on which every \(n\ne0\) has infinite fundamental group and an irreducible binary character, with rank growing at least linearly. If the original is \(SU(2)\)-cyclic, then \(L=0\); there are also linearly many actual dense characters for all sufficiently large \(|n|\) on each fixed chosen line. For every chosen \(d\) the true exterior is irreducible and boundary-incompressible, and the knot is on the given strong level with its chosen actual carried disk; the statement is not achieved by tying a local knot in a ball. The original remains a possible exceptional member: there is no recognition of \(M\), assumption that arbitrary knots share the Alexander coefficients, or uniform slope cutoff over all chosen \(d\).

## 1. Exact Euler characteristics and the finite obstruction

Use the existing real \(K_d\) marking; do not change its preferred longitude by a framing twist when retaking a slope. The original strong genus-three splitting excludes standard \(S^3\) by Waldhausen, and the already nonmeridional actual \(K_d\) on this level has an irreducible boundary-incompressible exterior by the [actual local strong-level theorem](poincare-r03-a-local-knot-on-an-actual-strong-level-outside-the-standard-sphere-is-a-meridian.md), regardless of cyclicity. The classical Casson surgery formula gives
\[
 \lambda_{\mathrm{Casson}}(M_n^d)
 =L+\frac{n}{2}\Delta_{K_d}''(1)=L+nd.
\]
Here the algebraic derivative is taken on the stated symmetric normalization, where the second derivative of \(T+T^{-1}-2\) at \(1\) equals two. The formula uses the genuine oriented \(1/n\) convention, not integer \(n\)-surgery, and is equivalently the iteration in \(n\) of the successive reciprocal formula in [Culler–Daemi–Xie, physical pp. 3–4, (1.1), (1.3)](https://www.math.wustl.edu/~adaemi/polygons.pdf#page=4). Every such reciprocal is an actual integral homology sphere because its actual meridional coefficient is one.

The Euler characteristic of the ordinary unframed \(SU(2)\) instanton group of an oriented integral homology sphere is twice its Casson invariant (Taubes/Floer, as recalled in the same primary source, physical p. 4). The ordinary admissible instanton group of the real zero for the determinant class \(\operatorname{PD}[J]\), with \(J\) its actual primitive inverse core, has Euler characteristic \(-\Delta_{K_d}''(1)\) in that source's grading, immediately after (1.3). Thus the absolute Euler characteristics are \(2|L+nd|\) and \(2|d|\), respectively, and total ranks over \(\mathbb Q\) are at least these numbers. Neither formula uses framed homology, a quotient by a determinant-gauge action, or a count of distinct unperturbed representations. In particular no regularity is assumed.

If \(|d|>|L|+1\), then for each \(n\ne0\),
\[
 |L+nd|\ge |n||d|-|L|>1 .
\]
The [actual finite-group homology-sphere Casson bound](poincare-r03-a-finite-original-has-casson-absolute-value-at-most-one-and-even-cable-reciprocals-separate.md) excludes a finite group, without elliptization or Poincaré recognition. Ordinary instanton nonvanishing also excludes \(SU(2)\)-cyclicity by [LPZ Proposition 2.1(3), physical p. 6](https://arxiv.org/pdf/2101.02621#page=6), so these true fillings have actual irreducible binary characters. This is a statement about all nonzero reciprocals of the chosen knot, not a claim of hyperbolicity of each filling.

## 2. The cyclic original provides an exact no-killer condition for dense nearby slopes

Suppose now \(M\) is cyclic. Its ordinary instanton group vanishes by the same proposition, hence \(L=0\). The actual true exterior hypotheses just proved are exactly the true hypotheses of the [odd-target nearby slope theorem](poincare-r03-a-nonvanishing-actual-odd-zero-target-forces-linearly-many-dense-nearby-slope-characters-without-regularity.md): LPZ gives a nonzero ordinary admissible group on this actual zero and no odd projective character can kill its genuine inverse core. The latter follows because a killer lifts on the exterior and, after correcting the central true meridian sign, descends to a nonabelian binary representation of the **same** actual cyclic original. No arbitrary adjustment of a shape or a boundary parameter is used.

Consequently, for this fixed \(K_d\) there is \(\eta_d>0\) such that for the genuine reciprocal \(1/n\) with \(|1/n|\le\eta_d/\pi\), at least \(\eta_d|n|/\pi-1\) distinct dense \(SU(2)\) characters exist. This counts actual characters with the genuine old longitude noncentral. It is a separate statement from the ordinary rank estimate and need not hold with \(\eta_d\) or the point of onset uniform in the chosen knot. The hypotheses do not imply that the original itself has an odd core killer or nontrivial binary character.

For completeness on this same true cyclic line, the indicated ordinary surgery exact triangles with one admissible \(Y^d_0\) term give
\[
 \mathrm{rk}\,I_*(M^d_{\pm1})=\mathrm{rk}\,I^w_*(Y^d_0),\qquad
 2|nd|\ \le\ \mathrm{rk}\,I_*(M^d_n)\
       \le |n|\,\mathrm{rk}\,I^w_*(Y^d_0)
\]
over \(\mathbb Q\). The first follows because the ordinary group of \(M\) is zero, and the upper bound by induction away from zero through the actual adjacent reciprocal triangles. No assertion of equal parity or minimal rank of the zero group is required.