# On an actual affine strip ray, the stitched endpoint count and every fixed finite tuple test are eventually periodic

Fix a genus-\(g\) cut ribbon template with \(2g\) genuine named scar contours, paired for the first bank's \(g\) meridians, as in the [actual strip reconstruction](poincare-r03-an-actual-bigon-free-genus-g-diagram-has-two-synchronized-bounded-rectangle-strip-templates.md). In every sufficiently large integer parameter \(n\), give each real bundle a positive integral affine weight \(a_e n+b_e\) and each scar pair an integral affine cyclic offset \(c_i n+d_i\) in the range of its actual contour length. Assume both contours of each paired scar have the same positive slot length. After the true oriented scar gluings this gives a real surface with a disjoint stitched system, not necessarily a complete opposite system. Assume the total input slot count is a nonconstant \(A n+B\), with \(A>0\). The parameter \(n\) is not required to be the original number of contacts.

There is an explicit column return permutation with an integer drift on each of its cycles. A zero-drift cycle gives an unbounded number of actual stitched circles along the whole ray, so the reconstructed opposite system is eventually not complete. If all cycle drifts are nonzero, the number of actual stitched circles is eventually periodic in \(n\); furthermore, for each prescribed tuple of elements of one fixed finite group on the genuine first-bank generators, the test that all true signed stitched words evaluate to the identity is eventually periodic. An eventual period is specified below from column drifts and the orders of actual column label products. The argument concerns endpoints: it neither certifies the other cut surface is connected nor forces strong irreducibility, simple connectivity, or the existence of a nontrivial finite quotient.

## 1. Actual endpoint successor and its regular columns

Order the slots of each real contour in the boundary direction induced by the oriented cut surface, starting from a fixed bundle occurrence of the template, and concatenate the contour blocks in a fixed order. Use integer slots \(0,\ldots,A n+B-1\). A bundle matches its two contour intervals with reverse order: along the opposite sides of the actual rectangle the induced boundary directions are opposite, whether or not the two occurrences are on the same contour. This gives the true cut-arc involution \(\iota_n\) on the slots. The scar involution \(\gamma_n\) is also a reversal in the two induced directions, modulo the paired contour length. In local coordinates each of its directed parts is \(k\mapsto u(n)-k\pmod{L(n)}\), where \(u(n)\) is the chosen offset and \(L(n)\) is the true length. Split at the wrap. Thus each original involution is piecewise \(u\mapsto -u+\alpha n+\beta\) on integer subintervals with affine endpoints. The inverse scar direction uses the same reversal and carries the inverse group element, as in the [fixed-tuple signed strip test](poincare-r03-an-actual-strip-template-tests-a-fixed-finite-quotient-by-one-compressed-orbit-count.md).

Let \(F_n=\gamma_n\circ\iota_n\), and label its steps by the element of the fixed finite group \(Q\) encountered in the scar crossing **after** the cut-arc step. Pulling scar intervals back across cut-arc pieces and intersecting them with their domains gives a fixed finite number of pieces with affine integer endpoints after increasing the lower threshold for \(n\). Indeed each new endpoint is a minimum or maximum of finitely many affine integers, and their order is eventually fixed. Empty pieces can then be discarded. On any such piece, \(F_n\) is an integer translation
\[
                    u\longmapsto u+\alpha n+\beta
\]
with one constant step label in \(Q\). This uses the two genuine reversals, not a choice that reverses a particular relator. The actual signed word on one \(F_n\)-cycle is the ordered product of its step labels, up to starting point. Each true stitched circle gives exactly two such cycles, one for each travel direction: alternating the two fixed-point-free matchings goes through its cut arcs and scar crossings in turn, and the two-step successor preserves the two parities on that circle. If the two matchings have a common edge, it is counted twice as different marked kinds; the resulting two \(F_n\)-cycles each have length one. The labels on the two directional cycles evaluate to inverse conjugacy classes. Thus no half-cycle or unsigned word is used in the identity test.

Choose an integer \(C>0\) larger than \(|B|\), all constant terms of the piece endpoints, and all \(|\beta|\) of its translations. Use half-open piece intervals, increasing \(C\) by one if taking successors of endpoints is needed. For \(n>2C+1\), the **regular** slots are precisely
\[
 u=i n+r,\qquad 0\le i<A,\quad C\le r\le n-C-1.
\]
All remaining slots form a finite set \(G_n\) of bounded cardinality, the boundary slots. It can be labelled by a fixed finite set of pairs \((i,s)\) representing \(i n+s\), with \(0\le i\le A\) and bounded \(s\), for all sufficiently large \(n\): use proximity to the adjacent column boundary, including the fixed possible excess or truncation \(B\) at the final end. These intervals around distinct boundaries are disjoint for large \(n\), so there is no ambiguous representation. The entire regular interval in each column \(i\) lies in one piece, since every division point is a bounded distance from an integer multiple of \(n\). Write its map and label as
\[
           (i,r)\longmapsto(\tau(i),r+\beta_i),\qquad q_i^\mathrm{col}\in Q.
\]
Here \(0\le r+\beta_i<n\), hence \(\tau(i)=i+\alpha_i\) is the actual target column even when the target is a boundary slot. Evaluating near the middle of the regular interval proves \(0\le \tau(i)<A\). Two different regular columns cannot have the same target column: their translated intervals there would have length \(n-2C\) and constant relative displacement, and so would overlap for large \(n\), contrary to injectivity of \(F_n\). Hence \(\tau\) is a permutation of the \(A\) regular columns. No claim is made that \(F_n\) maps the regular set to itself.

## 2. Zero drift and the exact finite boundary return

For a cycle of \(\tau\), let its length be \(k\), and, starting at a column \(i\) of that cycle, set
\[
 s_0=0,\qquad s_j=\sum_{a=0}^{j-1}\beta_{\tau^a(i)}\quad(1\le j\le k),\qquad D=s_k .
\]
The drift \(D\) is independent of the starting column. A full round starting at \((i,r)\) stays regular at **every** step, including the endpoint, precisely when
\[
 L_i=C-\min_{0\le j\le k}s_j\ \le r\le\
 U_i(n)=n-C-1-\max_{0\le j\le k}s_j . 
\]
If \(D=0\), every such remainder \(r\) returns to itself after \(k\) steps. Distinct \(r\)'s in this one chosen start column give distinct directed cycles (the next visit to column \(i\) is after \(k\) steps). There are \(n-O(1)\) of them. Since each genuine stitched circle has exactly two directed cycles, the number of circles is unbounded and eventually exceeds the fixed genus \(g\).

Now suppose all drifts are nonzero. No \(F_n\)-cycle can remain regular: on such a cycle there would be an arbitrary number of successive regular rounds, but repeated addition of its nonzero drift must leave the bounded regular remainder interval. Consequently the first-return map \(R_n\) of \(F_n\) to \(G_n\) is defined on every boundary slot, is a permutation, and has one cycle for each \(F_n\)-cycle. Keep the ordered product of the actual labels on each return path.

For one fixed boundary start, its first \(F_n\)-step has an eventually fixed translation piece and label, by affine comparisons. It is eventually either directly a boundary slot with a stable label \((i,s)\), or in a fixed regular column \(i\) with remainder \(r_0(n)=\epsilon n+t\), \(\epsilon\in\{0,1\}\), and constant \(t\). This follows because the start and its image lie a bounded distance from integer multiples of \(n\); a regular remainder is then at bounded distance from \(0\) or \(n\). In the regular case, take the maximum number \(m(n)\) of whole regular rounds from this point. It is zero if \(r_0\) is outside \([L_i,U_i(n)]\). Otherwise it is
\[
 m(n)=
 \begin{cases}
 1+\left\lfloor\bigl(U_i(n)-r_0(n)\bigr)/D\right\rfloor,& D>0,\\[2mm]
 1+\left\lfloor\bigl(r_0(n)-L_i\bigr)/(-D)\right\rfloor,& D<0 .
 \end{cases}
\]
The formula counts allowed starting remainders and includes the last safe round; its final remainder is still regular because the safety interval included \(s_k\). From that last regular slot, the next failed round hits a boundary slot in at most \(k\) more individual steps. The same holds with \(m=0\).

On each fixed residue modulo \(|D|\), the case of the formula is eventually fixed, \(m(n)\) is affine there, and \(r_0(n)+m(n)D\) is again at bounded distance from \(0\) or \(n\). For example a growing positive-drift run ends a bounded distance from \(U_i(n)\), and a growing negative-drift run from \(L_i\); a bounded run changes the starting remainder by a bounded constant. The last at most \(k\) steps therefore follow eventual fixed pieces on this residue, and hit an eventually fixed boundary label. Every step test here is a comparison of affine integer values on that residue. This proves eventual periodicity of the whole return permutation with period dividing the least common multiple of all \(|D|\).

Let \(p_i\) be the ordered group product on one full round starting in column \(i\). Products for the other starts on the same column cycle are conjugate and have the same order. The whole regular-round segment of the return has label product \(p_i^{m(n)}\), between the actual initial and final products, without commuting any factors. On each residue modulo \(|D|\), increasing \(n\) by \(|D|\) changes \(m(n)\) by \(0\) or \(1\) for all sufficiently large \(n\). Thus the return label is eventually periodic with period dividing \(|D|\operatorname{ord}(p_i)\). An eventual common period for all return targets and labels is
\[
                       \operatorname{lcm}_{\text{column cycles}}
                                \bigl(|D|\operatorname{ord}(p_i)\bigr).
\]
All thresholds can be obtained by the finitely many affine comparisons in the construction; no traversal linear in \(n\) is required. The cycle count of \(R_n\), divided by two, gives the actual stitched circle count. The ordered product of its return labels along each cycle gives the actual signed word up to conjugation or reversing its direction. These assertions follow by concatenating the real first-return paths, not by reading only the column permutation. They prove both eventual periodicity statements.

In particular, on any such ray of already verified actual complete diagrams, a tuple with a nonidentity entry that passes on a residue class proves nontriviality of the original group there for all sufficiently large parameters in that class. More than one tuple can be checked, but this does not assert the existence of any detecting tuple or that every large parameter is covered. Opposite-cut connectivity and arbitrary multiparameter families are not covered by this endpoint theorem.
