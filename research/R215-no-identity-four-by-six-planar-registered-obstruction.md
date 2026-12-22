# No-identity \(4\times6\) twelve support: a two-side planar obstruction

Use the common-kernel systolic setup and the [twelve-edge classification](R205-twelve-edge-signed-support-classification.md). Write the six positive labels of the \(4\times6\) roster as
\[
 g=(a,p),\quad h=(a,p^{-1}),\quad j=(a^{-1},q),\quad
 k=(a^{-1},r),\quad l=(c^{-1},q^{-1}),\quad m=(c,r^{-1}).
\]
The listed values in distinct inverse classes on their respective sides are nonidentity. This note excludes an actual systolic realization of this roster under two explicit coordinate separation conditions, or of its transpose with factors exchanged. It says nothing unrestricted about the exceptional ratios.

Let \(S_A=\{a,a^{-1},c,c^{-1}\}\) and \(S_B=\{p,p^{-1},q,q^{-1},r,r^{-1}\}\). The conditions are
\[
\begin{aligned}
 &\eta^{-1}\zeta\notin S_A
       &&(\eta,\zeta\in S_A,\ \eta\ne\zeta),\\
 &\eta^{-1}\zeta\notin S_B
       &&(\eta\in\{p,p^{-1}\},\ \zeta\in S_B\setminus\{\eta\}).
\end{aligned}
\tag{1}
\]
The first condition is precisely the absence of both square relations \(a^2=c^{\pm1}\) and \(c^2=a^{\pm1}\): direct checking of each possible product reduces any violation to one of these, identities or equality of inverse classes, and either square yields a violation. In particular it holds if \(a,c\) are noncommuting. The second condition holds, for example, if \(p,q,r\) freely generate a rank-three subgroup. No separation between two columns both outside \(\{p,p^{-1}\}\) is needed.

## 1. Two exact planar matchings, with true side registration

Since there is no identity row or column, the reference curve embeds in both planar one-factor covers. Its projection to \(\Sigma\) has no triple visits under the first condition of (1). Indeed normalize the first lift visit to \(P\). Two other visits would have relative first-coordinate letters \(\eta,\zeta\in S_A\). If equal their ratio gives a forbidden pure label; if distinct the relative ratio is not in the row roster. This checks both orders because the roster is inverse-closed. All visit parameters below are therefore distinct.

In the \(\alpha\)-cover, the four nontrivial translates of the reference lifted circle by \(a^{\pm1},c^{\pm1}\) are pairwise disjoint by (1). Each of these translated oriented simple circles crosses the reference circle transversely. At a positive visit its tangent points toward the left side of the oriented reference curve; at a negative visit it points toward the right side. Consequently its visit signs in **translated parameter order** alternate, and the successive positive-to-negative pairs lie on the left side, negative-to-positive pairs on the right. Translated parameter order is the order of the *inverse visits on the reference parameter circle*, because at the measured crossing the translated circle is the deck image of the inverse visit. This gives two simultaneous noncrossing perfect matchings of the twelve reference positions, one on each side. To justify noncrossing in a possibly noncompact planar cover, take a compact genus-zero subsurface containing the finitely many curves, cut along the embedded reference circle, and cap the old side boundaries. Each side is then a disk, so disjoint proper arcs cannot have alternating endpoints. The result uses disjoint arcs of a single translated circle as well as disjointness between different translates.

In the \(\beta\)-cover each supported column has two visits and gives just one chord on either side. By the second condition of (1), the chords at \(p,p^{-1}\) do not cross each other or any other column chord. We use only these comparisons, not pairwise disjointness of all other translates.

The two original crossing chords of \(g,h\) do not alternate by the [commuting square theorem](R194-commuting-translate-square-and-guarded-reduction.md), since \(g,h\) commute and the two diagonal products are nontrivial pure elements, absent here. On their four visits the \(p,p^{-1}\) column chords are \((g^+,h^-)\) and \((h^+,g^-)\). Noncrossing of these two and nonalternation of the original two chords forces the four anchors to alternate signs: if the two positive positions were consecutive in the restricted circular order, one of the two positive-to-negative matchings would cross.

## 2. The eight high-row marks are determined up to short gaps

Call row \(a\) the \(X\) row, and row \(a^{-1}\) the \(Y\) row. The four anchors from §1 are the two \(X^+\) visits and two \(Y^-\) visits. The four other marks in those rows consist of two \(X^-\) and two \(Y^+\). Inverse sends \(X^+\) to \(Y^-\) and \(X^-\) to \(Y^+\). The signs alternate also in the **own** cyclic order of each of \(X,Y\): inversion takes its order to the opposite row's translated order and reverses signs. Thus one \(X^-\) lies in each of the two intervals cut by the \(X^+\)'s, and one \(Y^+\) in each cut by the \(Y^-\)'s.

No anchor gap can contain both an \(X^-\) mark \(x\) and a \(Y^+\) mark \(y\). Here is the exact side check. By rotation and, if needed, reading the circle backward and interchanging the two side names, take the gap to run from \(X^+\) mark \(x_0\) to \(Y^-\) mark \(y_L\). Denote the other anchors by \(x_2,y_R\), so the restricted orders in the two rows are
\[
 (x_0,x,x_2,x') \quad\text{and}\quad (y,y_L,y',y_R).
\]
Put \(K=[y_L=\operatorname{inv}(x_0)]\) and \(S=[y=\operatorname{inv}(x)]\). An edge joining a positive mark to a negative one is a left edge exactly when the inverse of the negative mark succeeds the inverse of the positive mark in the other row's cyclic order.
* If \(x\) precedes \(y\) in this anchor gap, the edges \(x\!-\!x_2\) and \(y\!-\!y_R\) cross. Each is left exactly when \(K=S\).
* If \(y\) precedes \(x\), the edges \(x_0\!-\!x\) and \(y\!-\!y_L\) cross. Each is left exactly when \(K\ne S\).

These predicates follow by checking the indicated successor in the two displayed four-cycles. Thus the crossing would be on one actual side in either case, which is impossible. Each group of two extra marks occupies separate anchor gaps by row alternation, and now the two groups use disjoint gaps: all four anchor gaps have exactly one extra mark. The \(X^-\) distribution must use opposite gaps, for if it used the two gaps around the same \(Y^-\) anchor, it would already violate its own row alternation, and if it used the two gaps around the same \(X^+\) anchor, both \(Y^+\)'s would be in a single interval of \(Y^-\)'s. Equivalently the high restricted order, up to reversal, beginning at an \(X^+\), is
\[
          X^+,\ Y^+,\ Y^-,\ X^-,\
          X^+,\ Y^+,\ Y^-,\ X^- .
\tag{2}
\]
A reversal exchanges the two actual side systems and is only a convention for reading the cyclic order.

## 3. The two low-row pairs give the contradiction

Each low-row chord (\((m^+,l^-)\) or \((l^+,m^-)\)) belongs to **both** side matchings in the \(\alpha\)-cover. For either high row, its two different side pairings together contain every edge of the cycle of four consecutive high-row marks (the signs there alternate). Therefore a low-row chord cannot split any high row's four marks between its two open sides: if split, one consecutive edge of the high-row cycle would cross it on the side containing that edge. In order (2) neither of the two four-mark high rows occupies one block of consecutive high marks. Therefore the two low endpoints of each low-row chord must lie within one and the same gap between consecutive high marks. Otherwise each side of this low chord would contain at least one high mark, and no splitting would put the entire \(X\) row on one side and the entire \(Y\) row on the other, requiring two contiguous blocks.

Now draw just the two \(p,p^{-1}\) column chords on either capped \(\beta\)-side disk. They connect the \(X^+\) anchors to the \(Y^-\) anchors, along one of the two noncrossing anchor matchings. In (2), the two \(Y^+\) positions lie in the anchor gaps going from \(X^+\) to the subsequent \(Y^-\), while the \(X^-\)'s lie in the two complementary anchor gaps. For either anchor matching, each \(Y^+\) and each \(X^-\) are separated by at least one of the \(p,p^{-1}\) chords: the two gaps adjacent to the chord arcs' end pockets are exactly the two \(Y^+\) gaps, or exactly the two \(X^-\) gaps (depending on the selected matching). But the two ends of each low-row chord attach by their own column chords to **one \(Y^+\) and one \(X^-\)**. For example \((m^+,l^-)\) attaches to \((k^-,j^+)\). Ends within the same high gap lie on the same side of every \(p,p^{-1}\) chord, so their two column chords cannot both avoid crossing the separating \(p\)-chord. This contradicts the exact \(\beta\) comparison in §1.

This is a geometric support exclusion, using the actual circles and their two-sided planar registrations. It does not exclude the roster when (1) fails, or establish weak reduction by abstract ribbon realizability alone.