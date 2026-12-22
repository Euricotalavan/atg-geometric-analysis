# one-identity \(5\times6\) support, exact crossing packets and partial weak reduction

Use the [twelve-edge classification](R205-twelve-edge-signed-support-classification.md), and suppose the positive roster is its one-identity \(5\times6\) type:
\[
\begin{aligned}
 t_1&=(1,b), & v_1&=(a^{-1},b^{-1}), & u_1&=(a,e),\\
 t_2&=(1,d), & v_2&=(c^{-1},d^{-1}), & u_2&=(c,e^{-1}).
\end{aligned}
\tag{1}
\]
The named nontrivial coordinates on each side are distinct up to inverse. Call the two pairs \((v_i,u_i)\) *packets*. With the three-component pure smoothing defined below, the following are sufficient for weak reduction in any genus:

1. At least one outer component has disjoint projected image from the other two.
2. The central component has disjoint projected image from both outer components, and one packet connects the two outer components while the other packet either connects them or is internal to an outer component.
3. The central component has disjoint projected image from both outer components, a packet is internal to the central component, and \(b,d\) commute.

These do not cover every packet distribution. In particular, connected intercomponent packet cases remain open in this note.

## 1. A same-side nonalternation principle and three true closed loops

The only ordinary self-intersection pairs of the lift of the original curve to the one-sided \(\alpha\)-cover \(Y_\alpha\) are \(t_1,t_2\), since these are precisely the \(\alpha\)-zero support labels. They cannot share a visit parameter: a triple in \(Y_\alpha\) would give a third pure pair, absent. The two pairs do not alternate on the reference circle. Otherwise smooth the first pair in the actual one-sided cover, using the adjacent ray sectors closing the two contiguous parameter arcs. The resulting oriented compact loops would intersect transversely at exactly the other double point, contrary to zero algebraic intersection in a planar oriented surface. This argument is independent of commutation of \(b,d\) and does not require the base projected pure sites to be distinct before a perturbation.

If necessary locally separate any base multiple point into the original transverse pairs in small evenly covered charts, preserving their signs and actual deck displacements by carrying the lift sheets along the small deformation. The four pure visit parameters are distinct, so choose the displacements small enough to preserve their cyclic order. Such a genericization needs no preservation of geodesicity. Now use the compatible local smoothing of the two pure sites to obtain three closed curves: the outer loops \(L_1,L_2\) follow the disjoint pure parameter arcs containing no visits of the other pure label, and the central loop \(L_0\) uses the remaining two intervals and closes by the complementary smoothings. In \(Y_\alpha\) these are actual disjoint simple closed lifts, because every other crossing has nontrivial \(\alpha\) label. Their registration there uses the corresponding arcs of the original closed reference lift; the switches at the two pure sites have identity \(\alpha\)-displacement. In \(\Sigma\) their projected crossings are precisely the original four mixed pairs, distributed within and between these three loops.

All three projected loops are essential and trivial in \(A\). For the outer loops this follows from the actual pure labels \(t_1^{\pm1},t_2^{\pm1}\). For \(L_0\), start a reference lift in \(X\) on a central arc before the two skipped outer intervals. The end of skipped outer arc \(i\) is \(t_i^{\epsilon_i}\) times its start, \(\epsilon_i=\pm1\), as both endpoints project to the pure site. The short closing corner in the central loop changes the registered reference lift after the skip by \(t_i^{-\epsilon_i}\). With both skips the central loop therefore has displacement the ordered product of \(t_1^{-\epsilon_1},t_2^{-\epsilon_2}\), up to global conjugacy and order of the two skips. The corner computation may use degenerate corners at the original projected sites and then round by homotopies in the small charts. Its nontrivial \(\beta\)-coordinate follows from \(b\ne d^{\pm1}\).

## 2. The two mixed crossings in each packet have the same component incidence

For chosen components \(L_j,L_k\), the algebraic intersection of their registered compact \(Y_\alpha\)-lifts with any relative deck translate is zero. All contributions come from original mixed visit pairs joining these components, since the smoothings removed only the two pure crossings and added none. A positive visit in \(L_j\) and negative visit in \(L_k\) of a label \(g\) contributes \(+1\) at \(\alpha(g)\); the other placement contributes \(-1\) at \(\alpha(g)^{-1}\). If \(j=k\) an internal crossing contributes at both inverse relative translates. This is the actual covering-lift sign count, not a count of absolute intersections.

In (1) the inverse-coordinate orbit of \(a\) has only the two crossings \(v_1,u_1\); similarly that of \(c\) only \(v_2,u_2\). Thus for either packet, if one is internal to some component the other is internal to that same component. If one crosses from one component to another, the other joins the same pair of components (its positive and negative visit assignments are reversed). No conclusion about the order of these pairs along a component is asserted.

## 3. Isolated outer component

Suppose \(L_j\) is projectively disjoint from the other components. Its outer pure lobe and the complementary pure lobe based at the same \(t_j\) site may be taken disjoint after the local smoothing. The complementary lobe is obtained by combining the other two components through the other pure site (no further smoothing at that site is needed). This combination remains disjoint from the isolated \(L_j\), including at its corners by using the opposite local smoothing sectors at \(t_j\).

If some \(v_i\) is internal to that complementary lobe, the latter's projected footprint carries a pure essential loop for \(B\). To see the exact group elements with a common base lift, choose the initial lift of this contiguous reference lobe. For a complete internal visit pair \(g\), following the forward prefix from that base to the positive visit and the \(g\)-translate of the reversed negative prefix leads to the \(g\)-translate of the same base. Thus the graph of this lobe carries the literal deck displacement \(g\); the same statement holds for a complete crossing at the other pure site. The closing pure site itself gives \(t_j\) up to inversion and, with the chosen common lift, no further conjugation. Consequently its footprint carries \(t_i\) and \(v_i\) with the same common registration. Their product \(t_i v_i\) is nontrivial and \(\beta\)-zero. The isolated outer \(L_j\) carries its nontrivial \(\alpha\)-zero class, so the two disjoint footprints give opposite disks by the [normal-subgroup relative Loop Theorem](R194-short-opposite-comparators-and-ribbon-footprints.md).

If no \(v_i\) is outside the isolated \(L_j\), both \(v_i\) and by §2 both entire packets are internal to \(L_j\). The other outer component is then also isolated and its complementary lobe contains both \(v_i\). Apply the preceding argument to this other outer component. This proves case 1.

## 4. Central isolation with outer bridge(s), or commuting central packet

Suppose the actual projected central loop is disjoint from both other loops and one packet \(j\) connects the two outers. Let \(P\) be the footprint of the union of these outer loops; it is connected. Choose basepoints at the beginnings of their respective original contiguous reference arcs, and operate with their original lifts in \(X\); the corner smoothing does not change any displacement. The mixed crossing \(v_j\) gives a path \(\sigma_j\) from the first basepoint to the second: go along the first component's prefix to that crossing and backward along the second component's corresponding prefix. Its deck registration at the second basepoint is \(g_j=v_j^{\pm1}\). The sign depends on the placement of the positive visit.

Based at the first point the pure outer loop there gives \((1,b)\) up to inversion, and conjugating the second outer loop along \(\sigma_j\) gives \((1,\beta(g_j)d\beta(g_j)^{-1})\), again up to inversion. Since \(\beta(g_j)\) is \(b^{\pm1}\) or \(d^{\pm1}\), these give \((1,b)\) and \((1,d)\) in the same footprint group.

* If packet \(i\ne j\) also connects both outers, define \(\sigma_i\) similarly through \(v_i\). The closed contrasting path has displacement \(g_jg_i^{-1}\), with nontrivial first coordinate (the two values are \(a^{\pm1},c^{\pm1}\)) and second coordinate in \(\langle b,d\rangle\). Multiply by a word in the just-established pure elements to kill its second coordinate.
* If instead \(v_i\) is internal to an outer component, the prefix loop at \(v_i\) within that component gives \(v_i^{\pm1}\) by the same lift computation as §3. Transport it to the base on the first outer by \(\sigma_j\) if needed. Its first coordinate is again nontrivial, and its second coordinate lies in \(\langle b,d\rangle\) even after transport. Kill that coordinate by the same available pure elements.

In either case this gives a genuine \(\beta\)-null essential loop in \(P\) disjoint from the central \(\alpha\)-null loop. Relative Loop yields the disks. This proves case 2.

For case 3, the central footprint carries its entire \(\alpha\)-null nontrivial loop \(g_0\), with \(\beta(g_0)=b^{\pm1}d^{\pm1}\) up to order, and a nonzero-first-coordinate loop from an internal \(v_i\) with \(\beta\)-coordinate in \(\langle b,d\rangle\). The exact latter assertion needs the closing-corner transports: an actual central prefix in \(X\) can differ from the original reference prefix by a product of the skipped \(t_1,t_2\) or their inverses. These are first-coordinate zero and second-coordinate in \(\langle b,d\rangle\), so the internal prefix switch retains nontrivial first coordinate \(a^{\pm1}\) or \(c^{\pm1}\) and has second coordinate in that subgroup. If \(b,d\) commute, \(\langle b,d\rangle\) is cyclic; nonzero powers of the latter prefix loop's second coordinate and of \(\beta(g_0)\) can match (if the former is already trivial, no matching is needed). Subtract the matching pure power to obtain an essential \(\beta\)-null loop in the central footprint. Either outer \(\alpha\)-null loop is disjoint from it, by central isolation, so the relative Loop Theorem applies.

These results use the planar one-sided covers and exact signed labels but not a special metric inequality on these smoothed loops, nor any unstated simple-curve property downstairs.
