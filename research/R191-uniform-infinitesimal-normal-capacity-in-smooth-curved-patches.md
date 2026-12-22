# Uniform infinitesimal normal capacity in a smooth curved patch

**Theorem.** Fix a field in the admitted native controlled-vector fitting and Euclidean meanwidth scope. Let \(B\) be a finite-dimensional smooth Hadamard manifold, let \(K_0\subset B\) be compact, and let \(R,L>0\). There is a function \(\omega(\delta)\to0\) as \(\delta\downarrow0\), depending only on this native geometric data and the fixed admitted field, such that the following holds for **every** actual compatible full old price \(J\) on \(B\) over this field, every \(q\in K_0\), every unit \(n\in T_qB\), every finite \(S\) containing \(q\) and satisfying
\[
 d_B(q,s)\le R\delta,\qquad
                 \langle n,\log_q s\rangle\le0
                                  \quad(s\in S),
\tag{1}
\]
and every \(0\le\ell\le L\). For the actual old probe \(a=\exp_q(\delta\ell n)\), its native controlled capacity in that same full price obeys
\[
                  \delta(\ell-\omega(\delta))
                           \ \le M_{S,J}(a)\le\delta\ell .
\tag{2}
\]
The error is uniform in the entire old price, the gate, the normal, and **the number of controller sites**. Geodesically convex native \(K\) with a genuine supporting normal at \(q\) satisfies the second constraint in (1) for all its sites, by the meaning of supporting tangent normal. This is an infinitesimal result on controllers of shrinking diameter; it is not an exact capacity in the original curved chart and does not cover fixed macro-spanning epigraph controllers.

## 1. Fitting and one finite supporting pad per controller

The native upper bound in (2) comes from the literal site \(q\in S\). We use the **full old-price** optimizer fitting lemma, not a finite restriction with independently chosen marks: as recorded in [R181 §1](R181-dimension-free-controlled-vector-and-convex-attachment-proof.md) and the native use in [R187 §1](R187-orthogonal-orbits-force-full-factor-support-of-free-copies.md), for a genuine full old compatible \(J\) one can find, in an actual complete CAT(0) price-preserving extension, a point \(o\) free over S with \(d(o,a)\le M_{S,J}(a)\). Its controlled-vector contraction proof is applied to cofinal finite menus of the entire old \(B\), and the positive-share component plus scale correction gives the full old price, not a changed price on untested old sites. A singleton controller is trivial because freeness over it forces \(o=q\). The argument below only uses genuine chosen optimizers; the same conclusion follows from arbitrarily close fitted optimizers with \(o(\delta)\) extra error.

Fix \(\eta>0\), identify the tangent coordinates at q by an orthonormal frame with last vector \(n\), and put
\[
             Q_\eta=[-R-\eta,R+\eta]^{d-1}\times[-R-\eta,\eta].
\tag{3}
\]
Use the \(2^d\) true native vertices \(T_\delta=\{\exp_q(\delta v):v\text{ vertex of }Q_\eta\}\). For all sufficiently small \(\delta\) depending on the fixed pad and geometric compact data, the **entire** native image of \([-R,R]^{d-1}\times[-R,0]\) under \(\exp_q(\delta\cdot)\) is in the genuine geodesic convex hull of \(T_\delta\). To see this, use the multi-affine cube interpolation with ordinary line-segment interpolation replaced at each coordinate by the actual native geodesic interpolation between the two previously constructed faces. This defines a continuous map from \(Q_\eta\) into the convex hull of its actual native vertices. In the scaled normal chart \(x\mapsto\delta^{-1}\log_q x\) its composition \(G_\delta\) tends uniformly to the identity on \(Q_\eta\), uniformly in all q and frames under consideration. Indeed the scaled native metrics on bounded normal-coordinate regions converge uniformly to the Euclidean metric on bounded sets, by smoothness and compactness of the frame bundle over \(K_0\). All interpolating segments stay in a common scaled ball about q by CAT(0) convexity of distance to q. Uniform relative distance comparison then gives uniform convergence of their affinely parametrized normal-coordinate paths to the Euclidean interpolants: for an intermediate point \(z\) each Euclidean distance to the two endpoint coordinates differs from its correct scaled length fraction by \(o(1)\), and the Euclidean squared midpoint identity bounds the squared distance of z to that exact affine interpolant by \(o(1)\). Iterate over the fixed number \(d\) of coordinates.

For a desired \(s_0\) in the smaller box, if \(\|G_\delta-\operatorname{id}\|_\infty<\eta\), the continuous self-map \(v\mapsto s_0+v-G_\delta(v)\) takes \(Q_\eta\) into itself. By Brouwer it has a fixed point, so the desired coordinate is in the image of \(G_\delta\). This proves the actual convex-hull inclusion, with no assumption that normal coordinates preserve geodesic convexity. In particular (1) gives \(S\subset\operatorname{conv}_B T_\delta\) regardless of \(|S|\).

In the genuine fitted actual extension, geodesic convex copying gives \(W(T_\delta\cup S)=W(T_\delta)\): each native interpolant is a free copy over its bounding sets, and monotonicity and joint convexity give the standard finite convex-hull property. Then intersecting submodularity yields
\[
  W(T_\delta\cup S\cup\{o\})-W(T_\delta\cup S)
                            \le W(S\cup\{o\})-W(S)=0.
\]
By monotonicity \(o\) is free also over \(T_\delta\). This passes *freeness to a true finite native super-hull*, not to a projection or tangent proxy.

## 2. Same-field tangent limit gives the uniform answer

Suppose the uniform assertion fails. Then for some \(c>0\) choose \(\delta_j\downarrow0\), admissible full native prices \(J_j\) and geometry in (1), with
\[
                   M_{S_j,J_j}(a_j) \le \delta_j(\ell_j-c).
\tag{4}
\]
One can choose \(\ell_j\to\ell_*\ge c\) after a subsequence. Fix a single \(0<\eta<c/2\) in (3), and use the actual fitted points \(o_j\) above. They are in the scaled bounded region \(d(q_j,o_j)\le d(q_j,a_j)+d(a_j,o_j)\le2L\delta_j\). Take the pointed same-field spectral limit with all physical prices multiplied by \(1/\delta_j\), based at \(q_j\). The native charts place all finite bounded Euclidean tangent menus (in the frames with \(n_j\) last), so they give a literal entire Euclidean flat in the resulting CAT(0) metric. Their scaled distances converge uniformly on bounded menus by the local smooth metric comparison. The actual finite \(T_{\delta_j}\) converge to the true vertex table \(T\) of (3), the actual \(a_j\) converge to the point \(\ell_*e_d\) of this flat, and the bounded actual free sites \(o_j\) yield one actual \(o_\infty\) free over T. Freeness follows by physical width continuity at a fixed finite tuple; in particular no data from the arbitrarily large \(S_j\) need survive the limit. This uses only genuine compatible price limits, not a metric-only optimizer argument.

The Euclidean controlled-vector support theorem gives
\[
                   d(o_\infty,\ell_*e_d)
                            \ge d_{\mathbb R^d}(\ell_*e_d,Q_\eta)
                            =\ell_*-\eta .
\tag{5}
\]
Equivalently, apply R181's geometric nonapproach proof to its actual free point, adding \(\eta e_d\) freely inside the old convex hull and using the genuine supporting halfspace. But (4) yields \(d(o_\infty,\ell_*e_d)\le\ell_*-c\), contradicting (5). Thus deficits tend to zero uniformly as stated. The proof selects law-compatible prices over each original prescribed \(J_j\) without changing it; the limiting Euclidean price need not equal a prescribed canonical value, since (5) holds for every genuine compatible old flat price. This avoids an assumption of convergence of normalized old prices on any fixed native curved chart.

No quantitative rate in \(\omega\) is extracted. In particular the result does not say a controller of large physical diameter has small deficit merely because its normal probe is short. It also does not, by itself, control a multi-stage path-sum or imply a curved epigraph attachment theorem.
