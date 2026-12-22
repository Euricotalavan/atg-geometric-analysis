# Universal shared-width tests using true convex hulls and forced flat witnesses

This is a necessary test for **any** compatible full price on a complete CAT(0) metric space; it does not assume book pages, a chosen optical chart, or a construction of the metric by gluing. No CAT(0) counterexample to spectral realization is established below.

## 1. A convex-body shared-width functional on every priced CAT(0) space

Let \(X\) be a genuinely compatibly priced complete CAT(0) metric space. Write \(d\) for its actual binary-wire metric and \(W(S)\) for the physical price of the full binary diagonal on a finite nonempty \(S\subset X\). Define \(\mathcal W(K)=\sup_{S\subset K,\ S\ {\rm finite}}W(S)\) for nonempty \(K\), allowing \(+\infty\). The following exact input facts use the same compatible price:
* \(W(\{x,y\})=d(x,y)\), and deleting sites does not increase \(W\).
* [EGT joint geodesic price convexity, Proposition 3.3 and Corollary 3.4, pp. 15–17](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=15) applies to the whole binary diagonal jointly in its physical placements, also when some slots coincide. Grouping coincident slots leaves the physical shared label price unchanged.
* [EGT Proposition 5.2, pp. 25–26](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=25), the copied-label rule, gives \(W(A\cup B)+W(A\cap B)\le W(A)+W(B)\) for finite sets with **nonempty** intersection. There is no disjoint-set submodularity assertion.
* [EGT Theorem 5.3, p. 26](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=26) forces \(W(S)=w(S)\) for finite \(S\) inside a genuine complete Euclidean flat \(F\). Here \(w(S)=\sqrt{2\pi}\mathbb E\sup_{x\in S}\langle G,x\rangle\) in finite Euclidean dimension, with standard Gaussian \(G\), normalized to give a segment its length. This is a statement about every actual compatible price on the flat, not selection of a convenient flat price.
* [Grenfell, *Shared-label prices*, §1 Eq. (1.1)–(1.2), from Zhou's mass inequality](https://hexagonmath.org/pdf/2612.03435v1#page=1) gives \(W(S)\ge C_d(S)=\max_{\mu\in\Delta(S)}2\sum_{x,y\in S}\mu_x\mu_y d(x,y)\), the sum being over **ordered** pairs. It also gives the half-tour upper bound \(W(S)\le L_d(S)\).

Fix finite \(S\). The function \(z\mapsto W(S\cup\{z\})\) is continuous (finite physical-price transport), geodesically convex, and equal to \(W(S)\) at each retained site. Monotonicity makes its \(\le W(S)\) sublevel exactly the free set, a closed convex set containing \(S\). Thus adding **any finite list** from \(\overline{\operatorname{conv}}S\) costs zero: add one at a time, and at every step the old hull still belongs to the enlarged hull. For arbitrary \(K\) this gives
\[
                     \mathcal W(\overline{\operatorname{conv}} K)=\mathcal W(K).
\tag{1}
\]
Indeed every finite list in the algebraic geodesic hull uses finitely many source sites, and approximation by this hull handles its closure using transport. For arbitrary nonempty-intersection sets \(K,L\) one also has
\[
 \mathcal W(\overline{\operatorname{conv}}(K\cup L))+\mathcal W(K\cap L)
                     \le \mathcal W(K)+\mathcal W(L).
\tag{2}
\]
To see this with no exchange of ill-defined differences, take arbitrary finite \(A\subset K,\ B\subset L,\ S\subset K\cap L\) with \(S\ne\varnothing\), apply the true intersecting-set inequality to \(A\cup S,B\cup S\), and use monotonicity to bound \(W(A\cup B)+W(S)\). Take the two independent suprema and (1). On a compact convex body in a finite-dimensional complete flat, \(\mathcal W\) is its forced Gaussian mean width by finite dense subsets and bounded support convergence.

There is also a joint interpolation form. If \(R\subset K_0\times K_1\) is a nonempty relation and \(K_t=\overline{\operatorname{conv}}\{[p,q]_t:(p,q)\in R\}\), then for \(0<t<1\)
\[
               \mathcal W(K_t)\le(1-t)\mathcal W(K_0)+t\mathcal W(K_1).
\tag{3}
\]
Apply the actual joint tensor convexity to any finite chosen list of pairs in \(R\), keeping repeated slots before grouping; then take the supremum and use (1). In particular, if \(K_0,K_1,K_t\) all lie in genuine complete Euclidean flats, (3) compares their three **forced** mean widths even when the flats are different and no chamber architecture has been specified.

## 2. A metric-only obstruction using intersecting convex hull covers

Let \(K_1,\ldots,K_m\) be compact convex bodies, each in some actual complete finite-dimensional Euclidean flat \(F_i\) of a proposed complete CAT(0) target \(X\). Let \(\mathcal T\) be any spanning tree on their indices with \(K_i\cap K_j\ne\varnothing\) on every tree edge. Put \(K_*=\overline{\operatorname{conv}}\bigcup_i K_i\). Then a necessary condition for \(X\) to have any compatible full price is
\[
 \boxed{\quad
 \max\left\{\sup_{S\subset K_*,\;S\ {\rm finite}} C_d(S),\
                  \sup_{\substack{U\subset K_* \ {\rm compact}\\
                           U\ {\rm contained\ in\ a\ complete\ Euclidean\ flat}}}w(U)\right\}
       \ \le\ \sum_{i=1}^m w(K_i)-\sum_{\{i,j\}\in E(\mathcal T)} w(K_i\cap K_j).
       \quad}
\tag{4}
\]
Visit a root before its descendants. At the visit of \(K_i\), its actual convex hull intersection with the already accumulated union contains its parent overlap \(K_i\cap K_j\), so (2) and monotonicity give the stated subtraction. The final \(\mathcal W(K_*)\) bounds every Zhou test and every forced Euclidean witness. All widths on the right have genuine Euclidean support formulas, since the intersection is an actual subset of either entire ambient flat. In particular one may use a maximum-weight spanning tree of the intersection graph to sharpen the right side. The flat witness \(U\) may be in a **different** flat and need not itself be covered by the bodies; its inclusion in the true closed convex hull suffices. No prices on the overlaps are independently selected.

Nonempty intersections matter. If two compact flat bodies do not intersect, the same proof permits an additional known-width body given by a literal connecting segment, with its exact length as width by hull invariance and the binary wire. The segment need not itself lie in a complete Euclidean flat. One must not subtract a putative empty-overlap price using submodularity.

**Limit of the simplest mass-only search.** The mass-only version with \(S\subset\bigcup_i K_i\), not the full hull and not the forced-width branch, cannot alone distinguish this CAT(0) target class. Indeed form the abstract free Euclidean-page tree with the genuine convex edge contacts \(K_i\cap K_j\) and its intrinsic metric. This is genuinely priceable by the audited flat-tree/height-separated theorem (R183). It has a natural 1-Lipschitz map into \(X\) given by the original isometric chart maps on the pages: each native leg preserves length and infima only shrink in \(X\). Every finite \(S\) in that union has a preimage roster in the free tree. Its mass lower bound in \(X\) is no greater than the corresponding lower bound on that roster in the tree, which is bounded by the same right side of (4) using intersecting-set submodularity and the actual pure Euclidean widths. That reasoning does not transfer forced flat Gaussian widths of **other** flat witnesses, or recover all auxiliary geodesic positions in the target convex hull. Thus the latter branches and their simultaneous compatibility, not just the simplest Zhou lower bound, are needed to seek a genuine global negative. A small diagnostic on eight-ray CAT(0) orthant-cone candidates with only forced square-flat tips found no witness; this is not an exhaustion or positive realizability criterion.

## 3. Finite certificate formulation and quantitative scope

The same facts give a finite necessary linear feasibility test on any finite marked CAT(0) diagram with actual selected flat and intrinsic-geodesic relations. Introduce variables \(w_A\) for the finite subsets explicitly used in the test. Impose deletion monotonicity, intersecting-set submodularity (not disjoint), one inequality for every chosen rational Zhou mass record, and the half-tour bound. Set \(w_A\) to its known Euclidean width when a complete-flat witness is available. Add \(w_{A\cup\{z\}}=w_A\) for every certified geodesic hull insertion and inequality (3) for every named synchronized geodesic list (using grouping of repeated positions). These are linear constraints on a **single** common width profile. Any strict infeasibility is an obstruction for the metric space carrying the diagram regardless of how one attempts to realize it. It is not sufficient for a price; it omits higher tensors and arbitrary compatibility between untested configurations.

A strict violation with entire-flat widths or closed-hull inclusions also gives a finite approximation obstruction if the necessary auxiliary geometry is allowed in the witness. Include finite dense scaffolds on the finitely many relevant complete flats and the finitely iterated geodesic combinations approximating the desired convex-hull marks; every such combination may be included with its parent marks and its exact arclength fraction. If every finite enlarged diagram were approximately priceable over one given field at one joint physical scale, directed fixed-field finite-menu transport would give one actual compatible price on the union of all this geometry. Complete as needed in an actual CAT(0) spectral extension; flat dense scaffolds produce full isometric flats there, and the exact arclength fractions identify the auxiliary combinations by geodesic uniqueness. Inequality (4) or the finite certificate then gives the contradiction. Merely giving a finite Euclidean-looking distance list without the required actual flat witness need not force its mean width. No explicit violating CAT(0) diagram or numerical obstruction radius is asserted here.

### Additional mixed-fraction coupling test

The aforementioned EGT Proposition 3.3 is stronger than synchronized convexity: each listed \(z_i\) can have its own exact fraction \(t_i\) along \([a_i,b_i]\), and **any joint** law \(\mu\) on their endpoint choices with the given marginals \(\mathbb P(b_i)=t_i\) is valid. Thus
\[
                  W(\{z_i\})\le
                    \sum_{\sigma\in\{0,1\}^n}\mu_\sigma W(\{a_i^{\sigma_i}\}),
            \qquad a_i^0=a_i,\ a_i^1=b_i . \tag{5}
\]
Repeated placements are grouped only after interpreting the one tensor across all slots. Whenever the target list \(\{z_i\}\) lies in a genuine complete flat, the left side is its exact \(w\). On the right use exact flat widths when known, or architecture-independent upper bounds from (4) and the half tour. Optimizing over the endpoint-choice probabilities with these marginals is a finite linear program. For a valid witness only the endpoint configurations with positive probability need their asserted auxiliary geometry. This is a genuinely multi-site necessary test (it does not follow just by replacing every pair with its own unrelated coupling). It remains a **criterion**, not an exhibited counterexample.

### Stronger ordered hull growth, including multiple earlier overlaps

There is a stronger necessary upper bound than the spanning-tree right side of (4). Order the same actual compact flat bodies and set \(H_i=\overline{\operatorname{conv}}\bigcup_{j\le i}K_j\). If \(R_i=K_i\cap H_{i-1}\) is nonempty for \(i>1\), this is a compact convex subset **in the actual flat \(F_i\)**, whether or not the accumulated hull is flat. Therefore all terms subtracted below are forced Euclidean widths:
\[
       \mathcal W(H_m)
          \ \le\ w(K_1)+\sum_{i=2}^m\bigl(w(K_i)-w(R_i)\bigr).
\tag{6}
\]
At each step use (1)–(2) directly on \(H_{i-1}\) and \(K_i\). This subtracts the width of the actual convex hull of **all** earlier overlap regions and can include intersections created only after taking previous geodesic hulls. For a finite certificate one may replace each \(R_i\) by any finitely generated Euclidean subbody of that verified intersection. Every chosen lower obstruction (Zhou mass, or a forced genuine flat body in \(H_m\)) still applies. Optimizing the ordering is separate from choosing a spanning tree. In contrast to the simpler mass-only union version of (4), a free comparison tree cannot automatically reproduce these simultaneous cyclic or convex-hull overlaps, so it does not by itself explain away the stronger test. This is a sourced necessary inequality, with no claimed violating CAT(0) example.
