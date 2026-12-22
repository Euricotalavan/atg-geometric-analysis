# Disjoint inverse rectangles: two residual generic eight-visit ribbon types

This is a scoped reduction of the eight-edge common-kernel systole question, not universal weak reducibility. Assume the splitting homomorphism is onto, as in the common-kernel framework for a closed simply connected 3-manifold, and the eight-edge support consists of **disjoint** inverse checkerboard rectangles (no shared row or column), its eight actual signed visits are distinct along the shortest geodesic, and both row and column rosters are **ratio-free**: for distinct labels \(u,v\) in one factor's roster, \(u^{-1}v\) is not in that roster. Thus no assumed commutativity, and no assumption that every enumerated rotation order is actually realized. The result leaves exactly two representative orders after the verified tests below, up to reversing the geodesic and swapping the two factors; it does not prove either remaining type is realizable or irreducible.

Keep the positive deck labels
\[
 g_1=(a,b),\quad g_2=(c_0,d),\quad
 g_3=(a^{-1},d^{-1}),\quad g_4=(c_0^{-1},b^{-1}),
\]
where \(c_0\) is a coordinate, not the shortest loop c. See the [support classification and voltage proof](R192-common-kernel-six-edge-conditional.md). The [exact runner](R196-disjoint-inverse-rectangles-generic-eight-reduction.mjs) emits the 48 surviving labeled charts with actual reduced cuff words and smoothing witness masks on \(\texttt{--ledger}\).

## 1. Planar covers, including the exact power exceptions

The one-sided projections of c are simple because the identity row and column are empty. In the left planar cover the four degree-two compare translates intersect the base circle at the four pairs
\[
 (p_1,n_3),(p_2,n_4),(p_3,n_1),(p_4,n_2),
\]
in the right planar cover at
\[
 (p_1,n_4),(p_2,n_3),(p_3,n_2),(p_4,n_1).
\]
Here \(p_i,n_i\) are positive and negative visits. If two compare translates have a relative label absent from the factor roster, they are disjoint; their chords cannot alternate, by the [planar gate](R194-planar-factor-chords-and-native-quadrilaterals.md). With both rosters ratio-free, all six constraints in each family hold.

For completeness, in a disjoint rectangle a failure of ratio-freeness in the left factor is exactly a squared-power relation \(c_0=a^{\pm2}\) or \(a=c_0^{\pm2}\). Indeed the four distinct labels are \(a,c_0,a^{-1},c_0^{-1}\). The ratio for a pair of inverse labels is its square or inverse square, so if it hits the roster it is the other generator's power relation. For a mixed-label pair, \(a^{-\epsilon}c_0^\eta=a^\sigma\) or \(c_0^\sigma\), where \(\epsilon,\eta,\sigma\in\{-1,1\}\), isolates either generator as exponent \(0,\pm2\) of the other; exponent zero is excluded. Conversely each squared-power relation hits the roster (and no torsion gives distinct ordinary powers). The identical proof applies on the right. A ratio-free case can still have commuting a and \(c_0\); noncommutativity is a sufficient, not necessary, test. In a power exception use the nonzero common cyclic generator with roster exponents \(\pm1,\pm2\). A ratio is absent precisely when the exponent difference in absolute value exceeds 2. Global sign reversal permits choosing the positive exponent of a as 1 or 2; the relative sign of the exponent of \(c_0\) determines cases \(E_+\) (same sign) and \(E_-\) (opposite sign). Either placement of magnitudes is individually replayed, not assumed equivalent.

This table gives **matched planar-order survivors, then how many cut by the inverse-rectangle native quadrilateral coverage certificates**, for each left/right type. Every entry excludes shared identity and shared inverse-row patterns. The latter require separate tests.
\[
\begin{array}{c|ccc}
 &\text{ratio-free}&E_+&E_-\\\hline
\text{ratio-free}&(80,32)&(288,128)&(120,32)\\
E_+&(288,128)&(728,272)&(486,128)\\
E_-&(120,32)&(486,128)&(292,32)
\end{array}
\]
The length cuts are the [two actual ordered quadrilaterals](R194-inverse-rectangle-native-quadrilateral-cut.md); in every disjoint-rectangle case there are no identity row/column vertices, so their pure diagonals are absent even when power exceptions hold. The table tests one selected coverage of at most 1 per gap or sum of two distinct selected coverages of at most 2 per gap. It does not classify all feasible positive gap lengths or exclude all exceptional cases. If **both** factors have power exceptions, the full voltage image of the ribbon lies in a product of cyclic groups, so any positive-genus surviving ribbon independently has a common-kernel essential punctured-torus boundary, as in six edges.

## 2. Exact ordered loop results for the 48 doubly ratio-free survivors

For each of the 48 rotation orders, use the actual local rotation \((+\mathrm{out},-\mathrm{out},+\mathrm{in},-\mathrm{in})\) and two ordinary disjoint-pair smoothings at each of the four vertices. Each of the \(2^4\) states joins adjacent halfedges in embedded disjoint arcs inside the four vertex disks; its components, using the original ribbon edge strips, are embedded disjoint circles. The crossing offsets are \(\delta_{+i}=g_i,\ \delta_{-i}=1\). Each oriented edge word is \(\delta_{\rm start}^{-1}\delta_{\rm end}\), reversed when traversed in the other direction. Component words are multiplied in **traversal order**, freely reducing each factor separately. All cancellations shown by the runner hold in the actual groups, even if the two named letters in a factor satisfy additional relations.

There are 32 words (16 planar, 16 genus 1) with a state yielding an opposite pure curve on each side. The nonempty coordinate witnesses are always one generator times the other's inverse, or the inverses/reversals of such a word, so they are actually nontrivial because the rectangle's two labels are distinct. The two components are disjoint and each is essential in \(\Sigma\) by its nontrivial image. Dehn's lemma yields weak reduction. This conclusion does not rely on a nonzero formal free word whose actual value in a commuting factor could vanish.

Of the 16 orders without such a smoothing witness, 8 have genus-two ribbon \(P\). In all eight, \(P\) has two cuffs and both **ordered** cuff words are exactly identity in both factors. At least one cuff is essential in \(\Sigma\). Indeed if both were inessential, each would bound a disk outside \(P\) (a disk cannot contain a genus-two subsurface), and the two disks would be disjoint. Capping them gives the entire closed connected \(\Sigma\), so \(\pi_1(P)\to\pi_1(\Sigma)\) would be onto. Its voltage image up to overall conjugation lies in the subgroup generated by \(g_1,\ldots,g_4\). If this were the full \(F_g\times F_g\), each projection would be generated by its two labels, forcing \(g=2\). The two row labels would span the abelianization mod 2 and similarly the two column labels. There is therefore one nonzero character on the left sending \(a,c_0\) both to 1 and one on the right sending \(b,d\) both to 1. Every one of the four positive labels lies in the kernel of their difference, a proper subgroup; this remains true under conjugacy. This contradicts the assumed surjectivity of \(\Phi\). An essential cuff killed on both sides gives a common compression and settles these eight orders.

## 3. Exactly the remaining types for these tests

The last eight labeled orders form two classes under reversing the oriented circle (fixing the start \(+1\) by a cyclic shift) and swapping the two handlebody factors, the latter permuting labels 3 and 4. Representatives are
\[
 (1,-1,3,-3,2,-2,4,-4) \quad (P\text{ planar}),\qquad
 (1,-2,3,-4,2,-1,4,-3) \quad (\operatorname{genus}P=1).
\]
Both have two common-kernel cuff words. One of those cuffs follows four distinct original gap arcs, so has length \(<L\) in its geodesic-corner limit; the other follows each of the eight gap arcs exactly once, so has length \(L\). The runner checks these arc indices individually. Each iterated corner is transverse, since the distinct-visit \(4\)-valent rotation turns between the two genuine branches. Their voltage is identity; if either cuff were essential in \(\Sigma\), the geodesic-corner loop would lift to a nontrivial loop in \(X\), and rounding a corner would make a shorter one than the common-kernel systole. Thus those two actual cuffs are inessential and cap by disks outside \(P\). To see the outside location in both genera, note that \(P\) contains at least one other word nontrivial in \(\Phi\), so it cannot lie inside a disk. The two cap disks are disjoint because the connected \(P\) lies outside both. This leaves a genuine four-holed sphere in the first type and a twice-holed torus in the second, with the other cuffs bicolored (nontrivial in both factors).

The initial nested ordinary-smoothing failure \(1,2,3,4,-4,-3,-2,-1\) is already cut in this generic case by the planar matching condition, and is **not** one of these residuals. No weak reduction or nonrealizability is asserted for the two remaining types; both individually admit proportional gap assignments surviving the previously tested basic length inequalities. A complete proof would have to use additional native geometry, complementary-surface information, or a method not captured by these smoothing/cuff tests. Coincident visits, both shared-vertex support types, and one-sided squared-power exceptions remain separate.