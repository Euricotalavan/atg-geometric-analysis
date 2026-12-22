# Original-scale large radial rosters in finite products of actual real trees

**Theorem.** In curvature \(-1\) \(\mathbb H^d\) fix a center \(O\) and any finite roster of distinct genuine unit tangent directions \(\omega_1,\ldots,\omega_m\). Antipodal pairs are allowed. Place \(X_i=\exp_O(r_i\omega_i)\) at arbitrary positive radii \(r_i\). For \(i\ne j\) put
\[
 v_{ij}=\frac{1-\langle\omega_i,\omega_j\rangle}{2}\in(0,1],\qquad
 a_{ij}=-\log v_{ij}\ge0 .
\]
If \(\min_i r_i\ge\sum_{i<j}a_{ij}\), the entire **original-scale** metric of \(O,X_1,\ldots,X_m\) is exactly a submetric of one finite \(\ell^2\) product of real trees, and has one compatible price over a fixed admitted field by the [R187 actual real-tree product theorem](R187-registered-stabilized-hilbert-page-trees-and-real-tree-products.md). There is no upper radius bound or need for equal radii, and the size \(m\) and direction roster are arbitrary. The threshold may grow with the roster, and the statement supplies no fixed bounded-window cofinal result for H³. If \(m\le1\) no angular constraint is needed.

More precisely the sufficient finite budget is
\[
 q_{ij}=\frac{(r_i+r_j)^2-d_{\mathbb H^d}(X_i,X_j)^2}{4r_i r_j},\qquad
                         \sum_{i<j}q_{ij}\le1 .             \tag{1}
\]
This implies the theorem and may hold at smaller radii. Equation (1) is a sufficient condition, not a necessary condition for tree products or compatible prices.

## 1. Exact realization from the budget

By triangle inequalities from the common center, \(0\le q_{ij}\le1\). In a single rooted real-tree star, fixing all \(r_i\), two marks have distance \(r_i+r_j\) on distinct rays and distance \(|r_i-r_j|\) on the same ray. For every \(q_{ij}>0\), take one actual star factor of weight \(q_{ij}\): put **only** the pair \(i,j\) on a common ray, and every other label on its own different ray. Take an all-separate star factor of weight \(1-\sum q_{ij}\) if this is positive. Scale each factor's entire arclength metric by the square root of its weight, and in their product send \(O\) to the common root tuple. These are complete separable real trees, so the already audited R187 theorem supplies a **single** fixed-field compatible price for their finite metric product. No two component prices are averaged or independently pasted.

All center rows in the product are exactly \(r_i\), since the weights sum to one. For a pair \(i,j\), its squared product distance is
\[
 (r_i+r_j)^2-q_{ij}\big((r_i+r_j)^2-(r_i-r_j)^2\big)
     =d_{\mathbb H^d}(X_i,X_j)^2 .
\]
Thus the actual product prices all original distances simultaneously. For an antipodal pair \(v_{ij}=1\), \(a_{ij}=0\) and \(q_{ij}=0\) exactly; that pair remains separated in every factor. A whole roster with all \(a_{ij}=0\) uses the all-separate tree only.

One can also adjoin a **synthetic complete hyperbolic axis** through \(O\) with the correct enlarged-ambient distances: extend the target H^d into H^{d+1}, and take the complete axis perpendicular to the old H^d at \(O\). All tips then have the same Fermi foot \(O\). Replace the star factors in the preceding construction by the corresponding genuine hyperbolic books with the same partitions. Their opposite/same sheet rows at one common foot are the same two radial sums/differences, and every factor has the same correct hyperbolic Fermi axis-to-tip distances before scaling. The separate audited R188 actual book-product theorem therefore prices this enlarged table too. It is not an assumption about an existing perpendicular axis inside the original target dimension.

## 2. Uniform large-radius control for fixed directions

Write \(L=r_i+r_j\), \(h=r_i-r_j\), \(v=v_{ij}>0\), \(a=-\log v\), and \(D=d(X_i,X_j)\). The actual hyperbolic cosine law reads
\[
                \cosh D=v\cosh L+(1-v)\cosh h.
\]
If \(L<a\) then \(D\ge L-a\) is automatic. Otherwise \(e^{-L}\le v\) and, exactly,
\[
 \cosh D-\cosh(L-a)
 =(1-v)\cosh h-\tfrac12(v^{-1}-v)e^{-L}
 \ge (1-v)\left(1-\tfrac{1+v}{2}\right)\ge0 .
\]
Both distances compared are now nonnegative, giving \(D\ge L-a\) in all cases. Since \(D\le L\),
\[
 0\le q_{ij}
 =\frac{(L-D)(L+D)}{4r_i r_j}
 \le\frac{a}{2}\left(\frac1{r_i}+\frac1{r_j}\right)
 \le\frac{a}{\min_k r_k}.
\]
Summing yields (1) at the displayed threshold. The only excluded angular case for this estimate is coincident directions, where \(v=0\) and possibly different labeled radii; no claim is made about arbitrarily many marks on the same ray. Merely coincident points can of course be deduplicated.

For H³ this includes unscaled genuinely three-dimensional six-site open examples with \(O\) strictly inside the hyperbolic convex hull of a tetrahedral subset of the outer directions, plus a fifth distinct outer direction. Take the radius inequality strict. Since positive level sets of PSD Lorentz quadrics cannot contain an interior hyperbolic convex-hull point of other level labels, these examples need not pass the separate quadric certificate. They are nonetheless priced by the single real-tree product just constructed. The statement never claims all unscaled six-site tables or arbitrary fixed-radius dense menus.


## 3. Sharper local angular budgets by a finite matching schedule

The global budget (1) suffices by single-pair merges only. In fact it is sufficient that for every edge with \(q_{ij}>0\) the **union of the two incident weight lists**, including this edge once, has total at most one:
\[
 \sum_{k\ne i}q_{ik}+\sum_{k\ne j}q_{jk}-q_{ij}\le1.             \tag{2}
\]
To prove this, schedule the positive edges in an arbitrary order, assigning to edge \(ij\) a finite union of half-open intervals in \([0,1)\) of total length \(q_{ij}\), disjoint from every already assigned interval set for any edge sharing \(i\) or \(j\). At its turn, the union of forbidden times has length at most the total of those already assigned incident weights, bounded by the left side of (2) minus \(q_{ij}\). This leaves at least \(q_{ij}\) of free time. The free set consists of finitely many intervals up to endpoints, so take their successive lengths, using a final partial interval if necessary. At every time the active edges are a matching. The common finite subdivision at all endpoints gives a finite distribution of actual matching partitions. The weighted probability that pair \(ij\) is in one merged block is exactly \(q_{ij}\): none of the other pairs merge it, since entire matching blocks have size at most two. In each factor use the true star tree with one ray per matching block and its original radial placement, scaled by the square root of that interval's length. Their real-tree product is admitted by the same fixed-field R187 result. The exact squared distance calculation in §1 is unchanged. This is not a claim that (2) is necessary for a matching distribution.

Using the termwise estimate \(q_{ij}\le a_{ij}/\min r_k\), a sufficient explicit radius is therefore
\[
 \min_k r_k\ \ge\
  \max_{\substack{i<j\\a_{ij}>0}}
       \left(\sum_{k\ne i}a_{ik}+\sum_{k\ne j}a_{jk}-a_{ij}\right).
\]
If there are no positive edges the all-separate source already suffices. This threshold is never larger than \(\sum_{i<j}a_{ij}\), since each parenthesized expression sums a subset of the nonnegative weights once. In particular the simpler \(2\max_i\sum_{j\ne i}a_{ij}\) is a sufficient radius, linear in roster size under a fixed pairwise angular separation bound (to the extent such a separation roster is feasible in the chosen dimension). All antipodal edges remain unscheduled and separated in every factor. Only the finite exact selection scope is asserted.


**Review status.** Independent analytic review passed; the root also checked the updated argument and its scope. Not Lean-formalized.
