# Mixed Busemann shadow capacity: quadratic thin-tube scale

Fix a finite nonempty controller \(S\) and target a in one actual compatible priced product \(B\times_2\mathbb R\), over a fixed field admitted by the relative fibre theorem; \(B\) is any complete CAT(0) base with an actual unit-speed ray \(\gamma\). Let \(\beta\) be its Busemann function, with any common normalization, and use the mixed two-dimensional coordinates
\[
 \Psi(b,t)=(\beta(b),t),\qquad K=\operatorname{conv}_{\mathbb R^2}\Psi(S),
 \qquad w=W(S),\quad \delta_W=w-\operatorname{mw}_{\mathbb R^2}(K).
\]
Then \(\delta_W\ge0\), and in the given old price
\[
 M_S(a)\ \ge\
       \max\left\{0,\ d_{\mathbb R^2}(\Psi(a),K)-2\sqrt{w\delta_W}\right\}.
                                                               \tag{1}
\]
No isotropy is required. The first coordinate can detect a genuine base component of the normal. When \(w=\operatorname{mw}(K)\), the exact mixed support lower holds. For an actual larger Hilbert factor this applies to any chosen one-dimensional direction, treating its orthogonal factor as part of the base; taking a B ray with that orthogonal coordinate fixed recovers the same original Busemann function on the old B coordinates.

## 1. Mixed shadow width in one preserving realization

Use the same-price parallel localization of an exact optimal free point z to align it in an actual \(C\times_2\mathbb R\) containing the original relevant product chart. Restrict to a separable old chart if desired: the bases of finitely many controller/target points and the ray are contained in a separable closed convex hull. The old ray is still a genuine ray. Its Busemann function \(\beta_C\) has precisely the old values on the old base because all old distances to all its actual points have been preserved. For every finite list A in this chosen product the R186 arbitrary-base radial comparison gives
\[
 W(A)\ge\operatorname{mw}_{\mathbb R^2}
 \{(d_C(c_i,\gamma(T))-T,t_i):(c_i,t_i)\in A\}.
\]
Subtracting T in the horizontal coordinate does not affect width. Taking \(T\to\infty\) and continuity of Euclidean width for a finite list proves the mixed-shadow comparison with \(\beta_C\). Apply it to A=S and to \(A=S\cup\{z\}\). The latter has width w by freeness. No claim that this shadow is an actual free copying or testable relocation in the same ambient is made.

## 2. Quantifying distance outside a planar hull by its width increment

Translate one controller shadow to zero. Every other controller shadow, and the free shadow x of z, lies in the Euclidean disk of radius w: the shadow map is 1-Lipschitz by the product metric and the Busemann bound, and the binary wire to the chosen anchor restricts from their actual joint free diagonal. The case \(w=0\) is immediate (the finite controller and every free lift coalesce metrically).

If \(\delta=d(x,K)>0\), choose an outward unit direction \(n\) with \(\langle x,n\rangle-h_K(n)=\delta\). Both the point support and the support of K are w-Lipschitz under angular parametrization. Thus the added support advantage is at least \(\delta-2w|\theta|\) for angles \(|\theta|\le\delta/(2w)\) around n. The normalized planar width is one half the angular support integral. Integrating this triangular lower gives
\[
 \operatorname{mw}(K\cup\{x\})-\operatorname{mw}(K)\ge \delta^2/(4w).
\]
(The bound \(\delta\le w\) ensures the angular interval is valid without wraparound issues.) The mixed shadow comparison and freeness bound the left side by \(\delta_W\). Therefore all these localized free shadows lie within \(2\sqrt{w\delta_W}\) of K. The product shadow map is 1-Lipschitz, so the actual distance from a to z is at least the projected distance to K minus that error. This is (1).

## 3. Explicit improvement to the old hyperbolic vertical-tube estimate

Use the R183 setup in the genuine old \(\mathbb H^2\times\mathbb R\), with segment \(I=\{b_0\}\times[u_-,u_+]\) of length \(L>0\) inside the desired closed convex controller domain, and a finite S anywhere in the horizontal \(\varepsilon\)-tube over I, with \(0<\varepsilon\le\min(1/4,L/16)\). Add both endpoints of I to S for the lower estimate; the original capacity is at least the enlarged capacity. The actual Klein coordinate eight-vertex prism enclosure from R183 gives
\[
 L\le w\le L+16\varepsilon
\]
with no roster cardinality dependence. Concretely, the centered Klein disk of radius \(\tanh\varepsilon\) is contained in its coordinate square with vertices at old base distance at most \(2\varepsilon\). Its product prism with \([u_-,u_+]\) is the actual convex hull of the eight vertices; each adds at most \(2\varepsilon\) width relative to the corresponding old endpoint by submodularity/slot transport.

For the given target a choose the complete old Busemann direction along the base geodesic from \(b_0\) to \(a_B\), so that \(|\beta(a_B)-\beta(b_0)|=d_B(a_B,b_0)\) (arbitrary direction if the bases coincide). The shadow of I is the true vertical segment of length L, and its shadow distance to a equals \(d_Y(a,I)\). All S shadows lie within horizontal \(\varepsilon\) of that same segment and their vertical coordinates stay in its interval. Thus \(\operatorname{mw}(K)\ge L\), \(\delta_W\le16\varepsilon\), and \(d(\Psi(a),K)\ge d_Y(a,I)-\varepsilon\). If a is the actual outward normal of length \(\eta\) from a smooth contact of the old convex domain, then \(d_Y(a,I)\ge\eta\) by the usual CAT(0) projection property. We obtain
\[
 M_S(a)\ge
 \max\bigl\{0,\ \eta-\varepsilon-
                        8\sqrt{(L+16\varepsilon)\varepsilon}\bigr\}.
\]
When the actual contact is in S, the pure leg supplies the converse upper \(\eta\). For fixed \(L>0\), the optimal leading capacity therefore holds whenever \(\varepsilon=o(\eta^2/L)\), improving the older quartic-scale sufficient regime of its copositive method. The result uses full old prices and one exact free-copy localization; it is not an approximation by moving each actual controller separately.

This relative gain does not cover a fixed-width epigraph or a macroscopic family of contacts on substantially different base rays. A large shadow-width surplus leaves (1) ineffective. The bound is a mixed projection lower for suitable physical normals, not a global hyperbolic graph gluing theorem.
