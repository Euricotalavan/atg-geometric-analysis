# R144e: controlled sign extension for approximate positive-quadrant prices

This is a reduction of the cofinal construction problem, not a supply of positive-quadrant witnesses. Only one fixed field is used throughout. Use the one-site segment-copy theorem as in [R81b](https://github.com/Euricotalavan/atg-geometric-analysis/blob/main/research/R81b-planar-quadrant-proof.md): [Chessa, *Hidden permutations and free copies*, Theorem 1, Proposition 7, Lemma 11](https://hexagonmath.org/pdf/2612.04680v1#page=13), combined with [Zhou v3, Theorem 3.15(1)–(2)](https://arxiv.org/pdf/2611.38525v3#page=55). Precisely: given a finite priced host, endpoints $U,V$ of a positive-length actual geodesic interval in its complete priced enlargement, and an old $Z$, one may keep **all** prices on the finite host and add $Z'$, such that the full physical prices on $(U,V,Z')$ equal those on $(U,V,Z)$ and $d(Z,Z')=2d(Z,[U,V])$. The two priced closed convex hulls then agree under the canonical price isometry fixing $U,V$. Any intermediate points used as old labels can be included before selecting the copy. Distances to an interval mean its actual metric distances, not distances merely to the selected endpoints.

## Quantitative sign extension

Put $h(s,t)=\operatorname{arcosh}(\cosh s\,\cosh t)$. Suppose $A,B>0$, $U\subset[0,A]$, $V\subset[0,B]$ are finite meshes including both endpoints, with covering radii $\mu_X,\mu_Y$. Assume one finite spectral price realizes $X_s$ at exact arclength $s$ on the actual interval $[O,F]$, $F=X_A$, and $Y_t$ at arclength $t$ on the actual interval $[O,G]$, $G=Y_B$. Its simultaneous mixed errors satisfy
$$
 \big|d(X_s,Y_t)-h(s,t)\big|\le e\qquad(s\in U,\ t\in V).
$$
Let $\eta=e+\mu_Y$, $w=\sqrt{2A\eta}$, and suppose $\eta<A,\ e+\mu_X+w<B$. There is a single priced signed realization of the same finite signed mesh with center $M$, in which the X-axis, Y-axis, and cross-axis errors are bounded respectively by
$$
 2\eta,\qquad 2e+2\mu_X+6w,\qquad e+2w. \tag{1}
$$
Here every old price is retained on the originally included host; some **output** labels move to nearby new positions. They are not assumed to be a price-preserving extension of the old labels by signed values at the identical points. The common output center may move from $O$ to $M$.

**First copy.** Since $h(A,t)\ge A$ and a nearest mesh point is within $\mu_Y$, the true distance from $F$ to the entire $[O,G]$ is at least $A-\eta$ and at most $A$. Set $\delta_X=A-d(F,[O,G])\in[0,\eta]$. Apply the single-site copy to $F$ over $O,G$, retaining all original mesh labels. This gives $F'$ with $d(O,F')=A$ and $d(F,F')=2(A-\delta_X)>0$. The canonical old/new hull correspondence fixes every $Y_t\in[O,G]$ and matches $[O,F]$ to $[O,F']$. We can now label $P_s=X_s$ and $P_{-s}$ the transported point, using the same signed $s\in U$. Their mixed X–positive-Y errors are all $\le e$; there has been no selection on several moving slots.

Let $M$ be the actual midpoint of $[F,F']$. By the CAT(0) squared midpoint inequality,
$$
 d(M,O)^2\le A^2-(A-\delta_X)^2\le2A\eta=w^2.
$$
Define $Z_s$, for $s\in U\cup(-U)$, on the actual $[M,F]$ or $[M,F']$ at normalized fraction $|s|/A$; $Z_0=M$. CAT(0) convexity of distance between segments with the same terminal point gives $d(Z_s,P_s)\le(1-|s|/A)w$. These $Z_s$ lie on the single true $[F,F']$; their lengths equal the corresponding signed-axis lengths times $(A-\delta_X)/A$. The error is at most $2\delta_X$. Their covering radius along $[F,F']$ is at most $\mu_X$, since this factor is at most 1. This step does **not** suppose the approximately opposite $O$-rays form the control interval.

**Second copy.** Put $D=d(M,G)\in[B-w,B+w]$ and mark $W_t$ at normalized fraction $t/B$ on $[M,G]$. The distance $d(W_t,Y_t)\le(1-t/B)w$ follows from the same CAT(0) convexity. Consequently $d(Z_s,W_t)$ differs from $h(|s|,t)$ by at most $e+2w$. At the endpoint $G=Y_B$, where there is no Y displacement, the lower bound on each $d(G,Z_s)$ is $B-e-w$. The covering radius then gives
$$
 \beta=d(G,[F,F'])\ge B-e-w-\mu_X>0,\qquad
 0\le\delta_Y:=D-\beta\le e+\mu_X+2w.
$$
In this already selected geometric price **first include** the finitely many actual $M,Z_s,W_t$ in the retained host. Then copy $G$ over the true endpoints $F,F'$. The extension retains these labels and all their old prices. The new $G'$ is at distance $2\beta$ from $G$; the canonical correspondence fixes the complete old control interval pointwise. Take $W_{-t}$ on $[M,G']$ at the same normalized fraction. It follows that the cross-axis mixed errors of both signed Y halves are $\le e+2w$. No independent optimization was used for any mixed wire.

Within either Y sign, the distance is $|t-u|D/B$ and its error is at most $w$. For opposite signs, routes through $M$ give the upper bound and subtracting the end legs from $d(G,G')$ gives the lower bound:
$$
 (t+u)D/B-2\delta_Y\ \le d(W_t,W_{-u})\ \le (t+u)D/B.
$$
The error is at most $2w+2\delta_Y\le 2e+2\mu_X+6w$. This proves (1). The metric statements remain valid if any nondesignated mark accidentally coincides with another; sufficiently small errors on any fixed target finite set of distinct sites preclude coincident outputs there.

## Only positive-quadrant finite approximation is needed

If same-fixed-field simultaneous approximants can be obtained for every finite mesh of the **positive** hyperbolic cross, with arbitrarily small joint error, the full signed cross follows by the preceding sign extension and [R143b fixed-field completion](https://github.com/Euricotalavan/atg-geometric-analysis/blob/main/research/R143b-finite-approximation-to-spectral-completion.md). To remove the exact-germ condition in a positive input, suppose first that its whole positive mesh has pairwise error $\epsilon<\min(A,B)$. Replace each $X_s$ by the actual fraction $s/A$ on $[O,F]$ in a price-preserving complete CAT(0) enlargement. CN and $d(O,F)\ge A-\epsilon$ bound this move by
$$
 \sqrt{\epsilon^2+\tfrac32 A\epsilon}.
$$
Indeed the exact axial quadratic cancels, leaving at most $\epsilon^2+6A\epsilon(s/A)(1-s/A)$. The Y move uses the same bound with $B$. In the new labels use observed exact arclengths $s'=s\,d(O,F)/A,\ t'=t\,d(O,G)/B$. Their changes from the designated values are at most $\epsilon$, and the hyperbolic mixed target is 1-Lipschitz in each parameter. Thus the new mixed error is at most $3\epsilon+\sqrt{\epsilon^2+(3/2)A\epsilon}+\sqrt{\epsilon^2+(3/2)B\epsilon}$. Covering radii multiply by factors $d(O,F)/A,d(O,G)/B$, each bounded by $1+\epsilon/\min(A,B)$. The observed exact radial labels rather than their designated target values change final pair errors by at most $2\epsilon$. This only adds a vanishing error in any fixed window.

For each fixed finite signed target list, choose fixed $A,B$ beyond its outer radii. Include its absolute radii in the mesh, refine the auxiliary mesh, then make joint positive input errors arbitrarily small. Formula (1) tends to zero for fixed $A,B$. Thus no extra rate hypothesis is needed in the finite-window formulation. For a growing chosen exhaustion with windows $A_n,B_n$, a sufficient explicit test with exact incoming axes is $e_n+\mu_{X,n}\to0,\ A_n(e_n+\mu_{Y,n})\to0$, plus the displayed positive-denominator conditions eventually. One may alternatively reorder or truncate positive inputs to slower growing windows.

**Scope.** This is a genuine *simultaneous* two-selection reduction. It does not price additional radii in the published fixed one-radius character, rely on adding all signs as one family of independently selected wires, or change the impossibility of a single opposing same-bank controller. It shifts the constructive milestone to jointly priced positive-quadrant grids only, and gives an error budget for a new bank architecture.

The error estimates and the order of the two price-preserving selections were independently checked. This is not a formal Lean result.
