# A finite positive hyperbolic distance gap for arbitrary real-tree products

There is a fixed finite subset of the signed perpendicular axes in curvature −1 \(\mathbb H^2\) that cannot be approximated arbitrarily well (even on that finite distance table) in any \(\ell^2\)-product of real trees and a Hilbert factor. The number of factors can vary. This is a limitation of that product category, not a limitation on compatible spectral realizations: the given hyperbolic surface is admitted by the surface theorem. It also implies the same finite gap in every \(\mathbb H^d\) containing the two axes.

## 1. A signed divided-difference inequality in every tree product

Let \(O\) and the signed marks \(X(\pm r),Y(\pm s)\) lie on two actual geodesic segments through the same center \(O\), and fix finite sets of positive radii in each axis. For a metric on these marks define
\[
 D(r,s)=\frac12\left(\frac14\sum_{\epsilon,\eta=\pm1}
 d(X(\epsilon r),Y(\eta s))^2-r^2-s^2\right).
\]
In an \(\ell^2\)-product of trees with a Hilbert factor, projecting a true parameterized geodesic gives a geodesic in each factor at constant (possibly zero) speed. This follows at any interior point by equality in the component triangle inequalities and in the Hilbert norm triangle inequality on the nonnegative component distance vectors. Thus on one tree factor let the two axis speeds be \(A,B\ge0\). The two projected signs of each axis run from the projected center in opposite branches, unless its speed is zero.

At full available radii the shared prefixes of the four pairs of signed rays form a partial matching: no branch on one axis can share a positive prefix with both opposite rays of the other. Complete that partial matching to a two-pair matching by adding zero prefix lengths, and call the two lengths \(\ell_1,\ell_2\). If one axis is constant the same formulas hold with zero speed and zero overlaps. At radii r,s a matched pair has distance \(Ar+Bs-2\min(Ar,Bs,\ell_j)\); both unmatched rows have distance \(Ar+Bs\). Hence the tree's contribution to D, after subtracting its own radial squares \(A^2r^2+B^2s^2\), is
\[
 \frac12\sum_{j=1}^2(Ar-\ell_j)_+(Bs-\ell_j)_+ .
\tag{1}
\]
Indeed with \(u=Ar,v=Bs\) the shared correction to the averaged square is \(-m_j(u+v-m_j)\); \(uv-m_j(u+v-m_j)=(u-m_j)(v-m_j)\), which equals the corresponding product of positive parts. The Hilbert factor contributes zero because its four signed cross inner products cancel. Additivity of squared metric allows sum over any number of factors, finite or infinite; only a countable set contributes nonzero speeds for a finite collection of marked endpoints and all sums converge, by the squared radial bounds and \(AB\le(A^2+B^2)/2\).

Write \(\Delta_a^2 f(t)=f(t-a)-2f(t)+f(t+a)\). Each positive-part factor in (1) is convex in its own variable. Therefore
\[
 \Delta_a^{2,r}\Delta_b^{2,s}D(r,s)\ge0
\tag{2}
\]
for any two equally spaced triples of available positive radii, with steps \(a,b>0\). This is a four-sign statement: the radial hypotheses are exact in this derivation, and individual signs need not satisfy it.

## 2. Hyperbolic violation for one fixed finite cross

On perpendicular hyperbolic axes put \(h=\operatorname{arcosh}(\cosh r\cosh s)\), so all four cross-sign values are \(h\) and \(D=(h^2-r^2-s^2)/2\). With \(\sigma=\operatorname{sech}^2r\), direct implicit differentiation gives
\[
 D_{rr}(r,s)=\sigma\,\tanh^2s\frac{h-\tanh h}{\tanh^3h}.
\]
For verification, \(h_r=A/B\), \(h_{rr}=(B^2-A^2)/B^3\) with \(A=\tanh r,B=\tanh h\); \(B^2-A^2=\sigma\tanh^2s\).

Uniformly for \(r\in[0.9,1.1]\), write \(c=\log\cosh r\) and \(u=e^{-2s}\). Standard Taylor expansions near \(u=0\) give
\[
 h=s+c+(1-\sigma)u+O(u^2),\quad
 \tanh h=1-2\sigma u+O(u^2),\quad \tanh^2s=1-4u+O(u^2).
\]
For the first formula use \(\operatorname{arcosh}z=\log(2z)-1/(4z^2)+O(z^{-4})\) with \(z=\cosh r\cosh s\). Substitution gives the uniform expansion
\[
 D_{rr}=\sigma(s+c-1)+
 \sigma\big[(6\sigma-4)(s+c-1)+1+\sigma\big]e^{-2s}
 +O((1+s)e^{-4s}).
\tag{3}
\]
Here \(6\sigma-4<0\) throughout the chosen interval, since \(\cosh(0.9)\ge 1+0.9^2/2>\sqrt{3/2}\). Use the exact tent integral identity for the centered r second difference, with \(a=0.1\) around \(r=1\). Integrating (3) against \((a-|r-1|)_+\) gives a function of s of the form
\[
 F(s)=A_0s+B_0+(C_0s+D_0)e^{-2s}+O((1+s)e^{-4s}),\qquad C_0<0.
\]
Its centered s second difference of unit step is
\[
 \Delta_1^2 F(s)=e^{-2s}\{(e^2+e^{-2}-2)C_0s+O(1)\}<0
\]
for all sufficiently large \(s\). Thus choosing one fixed such \(s_*\) and using the signed radius triples \(0.9,1,1.1\) and \(s_*-1,s_*,s_*+1\) violates (2), yielding a fixed thirteen-mark table (center plus six signed marks per axis) which has no exact realization in this product class. No derivatives of a nonuniform remainder were used.

## 3. Repair of approximately correct axial traces gives a positive floor

The limiting claim must also rule out approximate radial rows. Suppose a product placement has every wire on our fixed table within \(\varepsilon\le1\) of the target. Let \(R_*\) be the maximum available radius. In each axis take the genuine geodesic segment from its two approximate extreme endpoints. Snap each mark to the proportional point along that segment at its prescribed signed coordinate fraction; snap the center separately to each segment midpoint. The CAT(0) squared distance inequality applied to the approximate distances to the two extremes gives a uniform displacement
\[
 \eta_\varepsilon\le \sqrt{\tfrac54(4R_*+1)\varepsilon}.
\]
The ideal identity is zero in this inequality, since axial target lengths are linear. To check the bound, each squared-distance error is at most \((4R_*+1)\varepsilon\); the convex endpoint coefficients sum to one and the multiplicative term on the squared extreme distance has coefficient at most \(1/4\). The two corrected midpoints have distance at most \(2\eta_\varepsilon\).

In each real-tree factor collapse the closed interval between the two projected midpoints to one root. This is again a real tree. A pair distance loses exactly the length of the intersection of its connecting arc with the interval (zero if disjoint), hence at most that interval's length \(\ell_i\). The induced loss in any product distance is at most \((\sum_i\ell_i^2)^{1/2}\). On either axis its ordered segment survives in the quotient with some interval collapsed; on either sign, the distance from the new root for an existing mark decreases by at most \(\ell_i\). Restore its precise former linear speed coordinate by moving it outward by that deficit along its remaining marked segment, extending its end by a fresh tree segment if necessary. Any completely collapsed nontrivial signed half can instead use a new independent branch starting at the root. The two halves of a given axis remain opposite, and no new edge shortens any already existing quotient distance. One is free to extend separate axes at a common terminal point by separate branches. In the Hilbert factor translate the second snapped segment by the difference of the projected midpoints. The combined movement of each point in this outward-and-translation step is at most the original distance between the two snapped product midpoints, i.e. \(2\eta_\varepsilon\).

Now both axes are true geodesic segments sharing one center and linearly spaced at a constant radial rescaling in each axis. The new total radius corresponding to an ideal extreme radius \(R\) is half of the former placement's extreme-endpoint distance, hence differs from \(R\) by at most \(\varepsilon/2\). Correct each axis's signed radial scale by moving each point along its signed geodesic a further at most \(\varepsilon/2\); append fresh end continuations in the tree factors if a longer segment is needed. Hilbert directions just continue along their pure lines. The coordinate speeds can be scaled independently between the two axes because the proof of (2) allows arbitrary \(A,B\) in each factor. Thus the final placements, now with exact radial traces and common center, still have distance table errors \(O(\sqrt\varepsilon)\), uniformly in the number of factors (all estimates used actual \(\ell^2\) norms). For example the combined error of snap, collapse, outward/translation, final rescale, and originally given error is bounded by \(8\eta_\varepsilon+2\varepsilon\).

If no positive approximation floor existed, a sequence of these repaired exact-axial placements would converge on the entire fixed distance table. The signed squared divided difference is a continuous polynomial in these distances and would satisfy (2) in the limit, contradicting the strict hyperbolic sign. Thus a positive finite distance gap holds, even for varying product dimension and varying trees. The conclusion only concerns this product architecture and says nothing negative about the actual spectral points of hyperbolic spaces.

## 4. Explicit table and rational certificate

An exact rational checker, ../experiments/check-r187-signed-cross-tree-products-explicit-gap.mjs, gives a concrete smaller-radius witness: signed radius triples \(X:\{1.8,2,2.2\}\), \(Y:\{1,2,3\}\). It brackets each of the nine hyperbolic cross distances between rational endpoints by evaluating a 16-term cosh partial sum with an exact geometric upper tail and testing monotonicity against \(\cosh(r)\cosh(s)\). Interval arithmetic proves the divided difference of \(D\) on these triples lies in \((-0.000581,-0.000579)\). The display precision of the central bracket values is not trusted without these rational inequalities.

A conservative explicit metric floor is \(10^{-14}\) in absolute distance error. Indeed \(R_*=3\), so at \(\varepsilon\le10^{-14}\) the repair bound in §3 gives every final distance error \(<3.3\cdot10^{-6}\). All target distances are at most six, so error \(\delta<1\) in each repaired distance changes one \(D\)-entry by at most \(13\delta/2\), since the repaired radial coordinates are exact and the four squared errors are averaged and divided by two. The nine divided-difference coefficients have total absolute weight 16; the sign error is therefore less than \(104(3.3\cdot10^{-6})<0.000579\). The negative sign persists after the repair, contradicting (2). This deliberately coarse floor applies uniformly to every number of tree factors and any additional Hilbert factor.
