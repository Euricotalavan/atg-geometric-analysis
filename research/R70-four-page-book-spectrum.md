# R70: A four-page book with compatible spectral prices

**Result.** Over every finite prime field, there is a spectral realization of the six outer marks of the four-page Euclidean book (two spine anchors and four tips), including the spine midpoint as a seventh mark. The compact four-page book inherits genuine prices from its canonical hull. The four inner arms of the hyperbolic cross can consequently be placed in one such book at the correct five-mark distances. No statement is made about the four outer hyperbolic marks.

## Four-page finite certificate

Use the same \(S=\{A,O,B\}\), folded upper point \(a=(0,1)\), physical Euclidean price \(J\), and field as in [R68](R68-three-page-spectral-realization.md). On the four tip labels let \(T_d\) be the product of rank-\(d\) wires along the six edges of \(K_4\). Color the edges by the three opposite-edge pairs
\[
 \{12,34\},\qquad \{13,24\},\qquad \{14,23\}.
\]
Orient each edge once. Each tip then has one incident leg of each color. Define the same twist as R68 with group \((\mathfrak S_n)^3\); its components permute the last three pages, and page 1 is fixed. The common group index is still recorded only at \(S\), with the same subtraction \(W(S)\log_2|\Lambda|\). All twist identities used in R68 continue to hold: translated lists are equivalent by a fixed tuple of permutations, relative elements reindex product lists, a page-supported tensor can be untwisted at \(S\) using that page's component, and coordinatewise block subgroups concatenate lane batches. In particular the limit \(t\) is restriction monotone, product subadditive and exactly additive with a page-supported factor. The upper bound \(t(T_d)\le12\log_2d\) comes from routing all six wires through \(O\).

For the lower bound let \(X_0=\sum_c e_c^{\otimes S}\otimes v_c\) be the same controlled-vector input with alphabet size \(m\), vector dimension \(d'\), and \(J(X_0)\ge W(S)\log_2m+(1-\epsilon)\log_2d'\). Use \(X=X_0^{\otimes 3}\), with each component assigned to one color. For a joint-type word of length \(\ell\), a tag \(c=(c_1,c_2,c_3)\) occurs \(\tau_c\) times. As before there is a type component \(X_\tau\) with
\[
 J(X_\tau)\ge \ell J(X)-W(S\cup\{a\})m^3\log_2(\ell+1).
\]
Let \(\mathcal M\) denote the \(d'\times d'\) matrices over the field, \(D=|\mathcal M|\), and \(b=\lceil\log_d(2d')\rceil\). On an oriented edge of color \(k\), with outgoing matrix parameter \(P_e\), demand the incoming parameter
\[
 \sigma_{c,k}(P_e)=v_{c_k}v_{c_k}^{\mathsf T}-P_e .
\]
With the fixed local matrices \([I,P_e,0]\) and \([\sigma_{c,k}(P_e)^{\mathsf T},I,0]\) acting on a rank-\(d^b\) wire, their output is exactly \(v_{c_k}\otimes v_{c_k}\); the subtraction defines a bijection of matrix parameters.

Fix one local tuple of three incident parameters at a particular page and one tag \(c\). Among abstract slots \((c,(P_e)_{e\in K_4},j)\), \(1\le j\le\tau_c\), the tuple fixes exactly the three incident \(P_e\), using the inverse bijection for incoming edges. Exactly three other \(P_e\) remain free, so there are \(D^3\tau_c\) slots. On each of the four pages allocate \(D^3\) words of type \(\tau\) for every one of its \(D^3\) local tuples. These \(D^6\) word groups per page have precisely the needed frequencies. For each joint choice of words, match the abstract slots to the physical blocks separately on each page, and reindex the slots by page 1. The other three page bijections give one tuple of permissible permutations; labels retained at \(S\) keep different joint word choices distinct even if the permutation tuple repeats.

The upper maps are fixed by the physical tuples before any words are chosen. By the edge identities and the proper coloring, the folded output is \(X_\tau^{\otimes4D^6}\), after splitting the retained common label into its word coordinates. The \(4D^6\) independent words each have at most \(m^{3\ell}\) choices. Divide the output price minus the common-label penalty by \(n=b\ell D^6\) to get
\[
 \frac{t_n(T_d)}n
 \ \ge\ \frac{12(1-\epsilon)\log_2d'}b
       -\frac{4W(S\cup\{a\})m^3\log_2(\ell+1)}{b\ell}.
\]
First let \(\ell\to\infty\), then let \(d'\to\infty\) through powers of the controlled-vector input, and then \(\epsilon\downarrow0\). This gives equality \(t(T_d)=12\log_2d\) for each \(d\ge2\), in particular the exact lower bound on every power of the *same six-wire product* \(T_2\).

## A single point for the seven marks

Apply the same finite simultaneous-bounds lemma and proportionality result as R68. Prescribe all page prices exactly and the single additional lower bound \(12\) on the integrated log value of \(T_2\). Positivity follows from the connected binary-wire star, and restriction comparisons on powers follow from the equality for \(T_{2^k}\) together with page additivity; any fixed direct-sum slack disappears after division by \(k\). The shared positive-width spine synchronizes the four proportionality factors to one \(\lambda\) with \(\int\lambda=1\). The triangle inequality through \(O\) bounds each of the six integrated-spectral coordinate values pointwise by \(2\lambda\). The sum must integrate to at least \(12\), so all six individual nonnegative deficits vanish almost everywhere. Select one point with \(\lambda>0\) and rescale as in R68. This produces all prescribed distances together, not six independently optimized wires.

The canonical CAT(0) hull contains the Euclidean square on \(A,B,C_i,C_j\) for each pair of tips, by the flat-square argument of [R58](R58-five-site-test-for-three-page-book.md). The copies of each triangular page agree by uniqueness of its geodesics to the spine. Their union is convex because every pair of its points belongs to one of the pair-page squares. Thus the compact four-page triangular book itself inherits compatible prices.

## Inner hyperbolic cross and scope

For inner radius \(u>0\) let \(L=\operatorname{arcosh}(\cosh^2u)\), and \(\kappa=L^2/(2u^2)-1\in(0,1)\). Use a sufficiently large scaled four-page hull. Place one axis's two inner marks at spine coordinate \(0\), vertical radius \(u\), on pages 1 and 2. Place the other axis's marks at opposite spine coordinates \(\pm u\sqrt{1-\kappa^2}\), vertical radius \(u\kappa\), on pages 3 and 4. Each axis is centered at \(O\) with opposite distance \(2u\), and the squared mixed distance is \(u^2[(1-\kappa^2)+(1+\kappa)^2]=L^2\). Restricting the one price system realizes all five inner marks.

The five inner distances also have an older point-glued spectral model: take a planar orthogonal cross of radius \((2u-L)/(2-\sqrt2)\), and attach four segments to reach radius \(u\). The new contribution is the **four-page book spectrum**, which provides a different common price geometry. No assumption is made about the price of a specified full tripod imposed beforehand, no conclusion on the outer four marks is claimed, and these new finite and analytic steps are not claimed as a Lean formalization.

**Finite check.** Run `node experiments/check-r70-four-page-slots.mjs`. In a scalar `F3` fixture with nonuniform tag multiplicities, the script checks 39,366 global slots, 236,196 edge coefficient instances, and 2,916 local tuple counts. This is a reproducible bookkeeping check, not a verification of the analytic extraction.
