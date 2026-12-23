# A single true annular span imposes an exact phase test on a native torus meridian

Let \(U\) be a genuine solid torus, with its real boundary divided into two complementary annuli \(T,J\). The annulus \(T\) carries its actual true fibre matching between its two boundary circles. The absolute winding of their common core \(c\) in \(U\) is \(m\ge2\). Fix a true spanning foreign arc \(\gamma\subset J\). This note concerns a proposed genuine meridian made of \(m\) true fibres of \(T\) and \(m\) genuine spanning arcs of \(J\), all missing \(\gamma\). The exact compatibility is stronger than having a path to one inner-cuff interval on the native base.

Use angular coordinate \(t\bmod1\) on both cuffs matched by the actual fibres of \(T\). Choose a product chart in \(J\) extending these boundary angular coordinates, and hence a torus basis \(c,z\), with \(z\) the positive transverse circuit (through \(T\) then \(J\)). Keep this chosen chart throughout the test. Up to reversal, the actual meridian slope is \(p c+m z\) for an integer \(p\) with \(\gcd(p,m)=1\). Denote by cuff \(1\) the exit of \(T\) and by cuff \(0\) its entry. Lift \(\gamma\) through the chosen \(J\) chart from a real phase \(a\) on cuff \(1\) to the corresponding real phase \(b\) on cuff \(0\), including its actual integer twist. Cutting \(J\) along this real arc gives a rectangle with phase intervals \((a,a+1)\) and \((b,b+1)\) on its two end sides.

For any selected distinct fibre phases \(t_1,\ldots,t_m\), use the unique representatives in \((a,a+1)\), none at the foreign endpoints. Let
\[
           \ell_i\in\mathbb Z\qquad\text{be determined by}\qquad
                         b<t_i+\ell_i<b+1 .
\]
Then the exact meridian condition for these phases is
\[
                              p=\sum_{i=1}^m\ell_i .
\]
In particular, all phases lying in any single regular interval between the two distinguished endpoints on the common fibre-phase circle have the same \(\ell_i\). Their longitude coefficient is then divisible by \(m\), so they can **never** realize the true meridian. This explains why one genuine base corridor from the old cuff to an inner-cuff interval does not by itself yield a native star disjoint from the foreign binding: its trace in the actual complementary annulus must also pass this test.

To prove the equality, in the cut rectangle the two sorted endpoint lists must pair in the same order if the arcs are disjoint, and that pairing can actually be drawn. The list at cuff \(1\) is \(t_i\) sorted in \((a,a+1)\); the list at cuff \(0\) is \(t_i+\ell_i\) sorted in \((b,b+1)\). The two orders differ by one cyclic shift (or no shift), since these are the same phases in two cut circle charts. Lift a component of the resulting circuit. Through \(T\) its longitude coordinate is unchanged. If a \(J\) step goes from phase \(t_i\) to phase \(t_j\) in the sorted pairing, its longitudinal increment is \(t_j+\ell_j-t_i\), since the step starts in the translated copy of the actual lifted cut rectangle. Summing over the whole proposed oriented circuit system cancels all the \(t_j-t_i\) terms, giving transverse coefficient \(m\) and longitudinal coefficient \(\sum\ell_i\). The pairing permutation's shift is congruent to \(\sum\ell_i\) modulo \(m\); this is also seen directly because the \(\ell_i\)'s take at most two consecutive values, and the phases moved to the other end of a list are precisely the subset taking one value. If \(p=\sum\ell_i\), the shift is prime to \(m\), so the displayed disjoint system is indeed one connected primitive meridian curve. Its genuine embedded disk exists in the actual solid torus. This proof uses the full integer equality, not merely a root class modulo \(m\).

When two intervals of phases may be used, the two available counts determine the two terms of the required integer sum. An available circle congruence alone is not sufficient for a given fixed foreign arc and a fixed true fibre matching. No claim is made about moving those actual phases while preserving additional specified markings on other pieces.


## Exact nonzero count and the one-hit alternative

For the same fixed actual fibre phases, the minimum number of intersections of the meridian's \(J\)-strands with the true foreign span is
\[
                              \bigl|p-\sum_i\ell_i\bigr| .
\]
To see this, extend the sorted phase list in the angular universal cover by \(t_{i+m}=t_i+1\). Any disjoint spanning meridian menu has increasing integer matching, so must pair \(t_i\) on cuff \(1\) to \(t_{i+s}\) on cuff \(0\) for one shift \(s\). Its total longitudinal coefficient is \(\sum_{i=1}^m(t_{i+s}-t_i)=s\); hence \(s=p\) exactly. Let \(I_a,I_b\) be the indices of the last listed phases below the two actual lifted foreign endpoints \(a,b\). A crossing is unavoidable precisely for each pair whose ends are on opposite sides of those two lifted endpoints. These are the indices strictly between \(I_a\) and \(I_b-p\) in the appropriate direction. Their number is \(|p+I_a-I_b|\). The bound is attained with straight connecting arcs in the strip after straightening the one actual foreign arc and all its translates by a homeomorphism of the strip fixing the end phases. Reindexing the true lifted phase lists as in the preceding proof gives \(I_b-I_a=\sum_i\ell_i\), establishing the formula.

In particular, if a genuine old-to-inner base corridor provides all phases in one regular sector \(I\), and its vertical pieces miss the true foreign trace outside \(J\), the best count for this packet is the exact integer \(|p-m\ell_I|\). If this is one, a genuine once-hit spot join yields a meridian avoiding the foreign core altogether. Thus in an actual residual where the opposite foreign binding is genuinely diskbusting, every such available corridor must have \(|p-m\ell_I|\ge2\). A unit congruence modulo \(m\) alone does not force equality to one.
