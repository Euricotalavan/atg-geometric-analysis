# Closed optimizer shadows and a stronger Baire obstruction

This addendum strengthens the obstruction in the common infinite Hilbert optimizer host. Under a uniform positive directional deficit, the **actual transverse projection of the free set** in such a host is not even sigma-compact; it cannot be covered by countably many closed convex finite-covering-dimensional pieces either. It remains a structural necessary condition on common optimizer hosts, not a contradiction known for all CAT(0) transverse factors.

## 1. Closedness of a bounded convex shadow

Let \(F\) be a nonempty bounded closed convex subset of a complete CAT(0) product \(C\times_2 H\), with H a Hilbert space. Its H-shadow is norm-closed, even for infinite-dimensional H. Indeed suppose \(u_i\) in the shadow converges in norm to u. Choose \(z_i=(c_i,u_i)\in F\). This is a bounded sequence. Its unique whole-sequence asymptotic center exists in the complete CAT(0) product: the function \(\limsup_i d(x,z_i)^2\) is coercive and satisfies the squared-distance strong midpoint convexity inequality, so every minimizing sequence is Cauchy and the minimizer is unique. It is in F, since nearest-point projection to the nonempty closed convex F does not increase any distance to the \(z_i\) and therefore cannot improve a unique minimizer outside F. For \(x=(c,v)\) the squared limsup is exactly
\[
 \limsup_i d_C(c,c_i)^2+\|v-u\|^2
\]
by norm convergence in H. Thus the H-coordinate of that minimizer is u, which belongs to the actual shadow. This argument also gives closedness of the transverse projection when the converging component is the C-coordinate (fixed distances to that converging sequence converge in C). Both shadows are convex because product geodesics project to their factor geodesics. No local compactness or weak topology is needed. The standard CAT(0) nearest-point projection and squared-distance inequality are [Bridson–Haefliger II.2](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/bridsonhaefligerx.pdf#page=199).

In a common complete optimizer host of the prior note, the closed convex free set \(F_S\) is bounded: \(O\in S\) is free, and the wire between it and any other free point restricts from a diagonal of width \(w=W(S)\). Every finite subset of \(F_S\) has width \(\le w\) by intersecting submodularity over S. Therefore, if every axial radius-h target has deficiency \(\ge\beta>0\), the dense optimal support inequalities and separation give an **actual closed** Hilbert radius-\(\beta\) ball in its shadow, not just in its closure.

## 2. No sigma-compact transverse shadow

Suppose \(\operatorname{pr}_C F_S\subseteq\bigcup_{m\ge1}K_m\) with each \(K_m\subset C\) compact. The set
\[
 Q_m=\operatorname{pr}_H\bigl(F_S\cap(K_m\times H)\bigr)
\]
is closed: a convergent sequence of H labels in \(Q_m\) has lifts whose C-labels admit a convergent subsequence in \(K_m\), and \(F_S\) is closed. These \(Q_m\) cover the actual closed \(\beta\)-ball. By Baire on that complete ball, one closed \(Q_m\) has nonempty relative interior there. Every nonempty relatively open part of the closed positive-radius ball contains an actual positive-radius open Hilbert ball (move slightly toward its center and then shrink). Therefore for one m there is a ball of positive radius \(\gamma\) with lifts inside \(F_S\cap(K_m\times H)\).

Fix \(0<\gamma'<\gamma\), an integer k as large as desired, and \(\eta=1/k\). Cover \(K_m\) by finitely many \(\eta\)-balls about actual C sites. Lift sufficiently many points \(b+\gamma' e_i\) for distinct orthonormal directions in that inner ball. At least k lifts have C-coordinate in one cover ball; move just their binary diagonal slots to its common actual Euclidean fibre, keeping their H positions unchanged. The price displacement is at most \(k\eta=1\) by the old physical slot-transport inequality. Thus
\[
  w+1\;\ge\; \sqrt{2\pi}\,\gamma'\,\mathbb E\max_{1\le j\le k}G_j
\]
by the Euclidean mean-width law on that true fibre. The right-hand side diverges. Contradiction. In particular neither the actual transverse shadow nor the whole C can be sigma-compact (and proper C is certainly excluded).

## 3. Also no countable closed convex finite-dimensional cover

If instead the transverse shadow were covered by countably many closed convex subsets \(D_m\subset C\) of finite Lebesgue covering dimension (bounds allowed to vary with m), each \(F_S\cap(D_m\times H)\) would be a bounded closed convex set. Its H projection is closed by §1. Baire produces one of them projecting onto a Hilbert ball. Apply the genuine finite-dimensional transverse-image Tverberg estimate from the prior note to arbitrarily large finite orthogonal menus in that ball. The ordered transverse interpolation stays in the fixed \(D_m\), so its compact image has dimension bounded by this one m's finite dimension. Its genuine-fibre width lower again diverges, contradiction. No compactness of \(D_m\) is needed for this variant.

One can if desired make these obstructions in a **separable** transverse shadow: take the closed convex hull in the common product of the countably many optimizer labels and S. This hull lies in \(F_S\), is separable (successively take a countable collection of rational geodesic interpolation parameters and then close), and remains bounded and closed convex. Its Hilbert shadow still contains the actual ball by §1 and the same support argument. Its C projection is a closed convex separable subset, by §1 and continuity. If every point there had a relatively open finite-covering-dimensional neighborhood, one could cover by countably many smaller closed convex metric balls inside those neighborhoods (choose open smaller balls first and use separability/Lindelöf). They have finite covering dimension as closed subsets of those neighborhoods. This would contradict the preceding paragraph. The analogous observation applies to local compactness, which would yield a countable compact cover of the separable projection. None of these arguments asserts that the remaining non-sigma-compact, locally high-dimensional geometry is impossible for spectral spaces.
