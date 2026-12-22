# Ordered native quadrilaterals cut some eight-edge rotation words

**Status:** independently reviewed within the stated hypotheses; no general Poincaré proof or Lean formalization is asserted.

This is a necessary geometric condition for eight-edge shortest common-kernel data, not a reduction for all such data. Keep the audited common-kernel cover, simple shortest loop \(c\) of length \(L\), and unique pairwise intersections with translates. The [eight-edge classification](R192-common-kernel-six-edge-conditional.md) gives actual positive labels
\[
 g_1=(a,b),\quad g_2=(c_0,d),\quad
 g_3=(a^{-1},d^{-1}),\quad g_4=(c_0^{-1},b^{-1}).
\]
Here \(c_0\) is a group coordinate, not the loop c. At the crossing i write \(p_i=g_i q_i\) for the actual positive and negative visits on c, so the ordered tangent pair \((c,g_i c)\) at \(p_i\) is positive.

For the finite rotation-order consequences below assume the eight marked visits are genuinely distinct along c. The graph classification and conditional six-edge theorem do not need this assumption, but one should not use a local perturbation of c in an argument that uses its exact length or geodesic angles. The native crossed polygons below continue to make sense for any tested 4-gon with distinct actual vertices, but no cyclic-word count is transferred here through tied visits.

## 1. Two actual ordered product relations

Direct multiplication in the two free groups, retaining order, gives
\[
 g_1g_4g_2g_3=1=g_1g_3g_2g_4 .
\]
For either ordered word \(w=(i_1,i_2,i_3,i_4)\), put \(k_j=g_{i_1}\cdots g_{i_j}\), \(k_0=k_4=1\). The four genuine translate sides lie on \(k_j c\), \(j=0,\dots,3\); at corner between \(k_{j-1}c\) and \(k_jc\), take \(k_{j-1}p_{i_j}=k_j q_{i_j}\). Every adjacent curve intersects once, at that corner. On \(k_jc\) the arc goes from the translate of \(q_{i_j}\) to the translate of \(p_{i_{j+1}}\), cyclically, and may follow either of the two oriented arcs of the original c.

The two opposite-curve relative labels for word \((1,4,2,3)\) are \(g_1g_4=(ac_0^{-1},1)\) and \(g_4g_2=(1,b^{-1}d)\). For \((1,3,2,4)\) they are \(g_1g_3=(1,bd^{-1})\) and \(g_3g_2=(a^{-1}c_0,1)\). All are nonidentity since both pairs of rectangle coordinates are distinct. If these pure labels are absent in the actual support, the four curves are distinct and opposite curves are disjoint; adjacent intersections are unique. Thus the chosen arcs form a simple closed geodesic-corner quadrilateral, with no other intersections and with four distinct corners. The absence condition is automatic for disjoint inverse rectangles and \(K_{2,4}\) or its transpose, which have no identity vertices on either side. If the rectangles share a left identity, the pure B labels can lie in support only if \(d=b^2\) or \(b=d^2\): solve \(b^{-1}d\) or \(bd^{-1}\) equal to one of \(b,b^{-1},d,d^{-1}\). Each such equality either forces an excluded identity or one of those two power relations. For a shared right identity the corresponding exceptional powers are \(a=c_0^2\) or \(c_0=a^2\). The current bound makes no assumption or conclusion about polygons with such a diagonal actually present.

## 2. The strict linear inequalities

At a corner let \(\varepsilon_{\rm in},\varepsilon_{\rm out}\in\{+1,-1\}\) record whether the chosen arcs agree with the positive c orientation. The sign of the ordered turn at that corner is \(\varepsilon_{\rm in}\varepsilon_{\rm out}\), since each adjacent curve pair in its passage order has positive intersection. Unless the cyclic arc-sign pattern is all equal or strictly alternating, exactly two turn signs are positive and two negative. Any simple closed contractible geodesic quadrilateral on \(X\) lifts to a simple closed geodesic quadrilateral in \(\mathbb H^2\); with those signs it would have two reflex angles, contradicting the strict hyperbolic interior angle sum \(<2\pi\). So such a chosen polygon is noncontractible. If its length were \(\le L\), a strict corner smoothing would give a shorter nontrivial loop in \(X\), contradicting the defining shortest loop. For each of the two words and twelve non-excepted sign patterns we therefore obtain the strict inequality \(\text{length}>L\).

This is a native geometric inequality, not an inequality for an abstract surface under a hypothetical CAT(0) quotient. It uses the actual lifted copies of the same geodesic and the simplest absence-of-diagonals hypothesis. No global transversality or regular-region assumption beyond the tested visits and that support is invoked.

## 3. Finite word screen and a surviving exact gap vector

Fix the first signed visit \(+1\), leaving \(7!=5040\) cyclic words. For each chord arc record eight integer coverages of the successive open gaps of the oriented original circle, using the complement profile for the backward arc. A four-arc choice has a coverage vector \(m=(m_j)\), and its length is \(\sum_j m_j\ell_j\) for actual positive gap lengths \(\sum_j\ell_j=L\). If a tested coverage has every \(m_j\le1\), its strict inequality is impossible. If two distinct tested coverages have componentwise sum \(\le2\), their **summed** inequality is impossible. These are exact integer-combinatorial certificates, without guessing gap lengths.

The [finite script](R194-inverse-rectangle-native-quadrilateral-cut.mjs) counts 144 orders with a single-pattern certificate and 224 with a two-pattern certificate, union 272. For example \(1,2,-3,3,-1,4,-2,-4\) has a single coverage \((0,1,0,1,0,1,0,1)\) from the second word. The order \(1,2,-3,3,-2,4,-1,-4\) has coverages \((2,1,0,1,0,1,0,1)\) and \((0,1,0,1,2,1,0,1)\); neither alone cuts and their sum does. One can add the independent [commuting-translate noninterlacement rule](R194-commuting-translate-square-and-guarded-reduction.md) in the \(K_{2,4}\) model: pairs \((g_1,g_4)\), \((g_2,g_3)\) commute, and both their product and inverse-product labels are pure nonidentity with identity rows/columns absent, so neither of the two pairs may have interlacing signed visit pairs. Exactly 2240 words survive the two noninterlacement rules, and 88 of those are then cut by the above length certificates. This last numerical count concerns the \(K_{2,4}\) architecture with genuine eight distinct visits, not an existence claim for the others.

The planar nested order \(1,2,3,4,-4,-3,-2,-1\) survives both word families and both noninterlacement tests. In fact equal positive gaps \(\ell_j=L/8\) make each of the two polygon words' four shortest choices have total length \(14L/8\), before even inspecting turn signs. This exhibits a definite limit of these particular geometric inequalities. It does not provide a globally realized shortest common-kernel geodesic, and does not imply the absence of disjoint compression loops for this abstract ribbon.