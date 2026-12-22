# exact ten-edge signed support classification and pure-chord tests

**Scope.** Work in \(G=F_g\times F_g\) with the actual signed intersection support of one common-kernel systole, exactly ten supported labels, and with row and column sums zero, values ±1, inverse sign change, and \((1,1)\) absent. The classification itself uses only these abstract graph conditions. The nonalternation conclusions use the [signed translate square](R194-commuting-translate-square-and-guarded-reduction.md) on actual visits. There is no assumption of no triple points; a strict alternation always means four distinct visit parameters.

## 1. The two exact forms

Let \(P\) be its five positive labels. Each coordinate multiset of \(P\) is invariant under inversion, by balance and because negatives are exactly \(P^{-1}\). The only inversion-fixed coordinate is \(1\), so its multiplicity is odd. If it were at least three, the at least three distinct positive labels having this coordinate \(1\) would have distinct, nonidentity other coordinates with no inverse pairs (otherwise a label is both positive and negative). Their inverse partners in the other-coordinate multiset must occur in the at most two remaining positions, impossible. Thus each identity coordinate occurs precisely once. In particular there is precisely one positive pure label on each side, and these are different.

In either part of the support graph the other four coordinate occurrences in \(P\) are either two different inverse pairs, giving vertex degrees \(2,2,2,2,2\), or one repeated inverse pair, giving degrees \(4,4,2\). Both sides cannot repeat: there would be at most \(3\cdot3-1=8\) usable edges. The graph is connected. Indeed each component has at least four edges (degrees are positive even), so disconnected means sizes four and six. Inversion then preserves each component separately. The four-edge one would be a balanced rectangle. If its vertex inversion swaps both row and column pairs, it preserves the alternating signs, a contradiction. It must swap both, since an inversion-invariant 2-element subset of a torsion-free group cannot contain a fixed identity and just one other fixed point. This rejects the disconnected case.

* **No repetition.** The graph is one directed ten-cycle when positives are oriented row→column and negatives column→row. On this directed cycle inversion reverses traversal, preserves the bipartition, and fixes exactly the identity row and identity column. They are opposite: a reflection of the cycle with two vertices fixed has them five edges apart. Read the five-edge path leaving the identity row along its positive edge to the identity column, with vertices \(1,b,a,d,c,1\) alternating between the two sides. The other path is the inverse image with all signs reversed. Thus
\[
 P=\{(1,b),(a,d),(c,1),(a^{-1},b^{-1}),(c^{-1},d^{-1})\},
\quad
 |\{a,a^{-1},c,c^{-1},1\}|=|\{b,b^{-1},d,d^{-1},1\}|=5 .
\tag{A}
\]
* **One repeated side.** Exchange the two free factors if necessary so the repeated side is the row side. Collapse each degree-two column into one directed edge from its positive row to its negative row. This gives a directed multigraph on \(1,a,a^{-1}\) with no loops. Inverse columns reverse the row order and invert both endpoints. Choose \(a\) to be the terminal vertex of the unique edge out of row \(1\); the inverse edge goes \(a^{-1}\to1\). Their columns are a nontrivial pair \(b,b^{-1}\), with \(b\) used first. The other three edges all connect \(a\) and \(a^{-1}\); balancing requires two \(a\to a^{-1}\) and one \(a^{-1}\to a\). Since inverse-column pairs between these rows preserve this direction, the lone reverse edge uses column \(1\). Assign \(c,c^{-1}\) to the two forward edges. Thus
\[
 P=\{(a^{-1},1),(1,b),(a^{-1},b^{-1}),(a,c),(a,c^{-1})\},
\quad
 a\ne1,\quad |\{b,b^{-1},c,c^{-1},1\}|=5 .
\tag{B}
\]
The two repeated row vertices lie in both even cycles in every decomposition into alternating simple cycles: all other vertices have degree two; the only possible cycle-length partition is \(4+6\) because there are eight vertices. They share no other vertices. This handles the shared-vertex version, not only a disjoint union of cycles.

Conversely, the two displayed forms (and the transpose of (B)) satisfy the abstract sign conditions for all indicated nonidentity/distinct choices. This converse is not a geometric realization.

## 2. Immediate additional nonalternation constraints

For commuting distinct positive supported labels \(p,q\), strict alternation forces \(I(pq)=-1\) by the exact signed square. In particular it is forbidden if \(pq\) is absent or has positive sign.

In (A) the two pure positive labels \(s=(c,1)\), \(t=(1,b)\) commute, but \(st=(c,b)\) is absent. Also \(s\) commutes with \((c^{-1},d^{-1})\), and \(t\) with \((a^{-1},b^{-1})\); their products \((1,d^{-1})\) and \((a^{-1},1)\) are absent. Thus all three such alternations are forbidden regardless of unlinked coincidences of projected sites.

In (B) the pure label \(s=(a^{-1},1)\) commutes with every other supported label, and its products with positives other than itself are absent: the four products are \((a^{-1},b),(a^{-2},b^{-1}),(1,c),(1,c^{-1})\). Its chord therefore cannot strictly interleave any other. The two positive labels \((1,b),(a^{-1},b^{-1})\) commute and multiply to the positive \(s\), so do not interleave. The pair \((a,c),(a,c^{-1})\) cannot interleave either because its product \((a^2,1)\) is absent. If \(b,c\) commute, every positive pair commutes. In the remaining four pairs their products are \((a,bc^{\pm1})\) and \((1,b^{-1}c^{\pm1})\); none belongs to the negative roster because \(c^{\pm1}\notin\{1,b,b^{-1}\}\). Thus in this subcase all five chords are noninterleaved.

This classifies exact 10-edge support and forbids alternating pure visits, not a weak reduction or a global obstruction to such support. Trivial three-manifold π₁ enters the original deck-cover identification and availability of a nontrivial common-kernel systole, not these finite label deductions after the cover hypotheses.
