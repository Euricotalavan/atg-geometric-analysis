# A fixed original splitting has arbitrarily large null-disk hole counts in genuine slid charts

Fix any actual genus-\(g\) Heegaard splitting \(M=A\cup_\Sigma B\) of an integral homology sphere, with \(g\ge2\). There is a fixed actual essential simple curve \(\gamma\subset\Sigma\) bounding a disk in \(B\) and, for every \(n\ge0\), an actual complete \(B\)-disk chart for which **every** null-disk diagram of \(\gamma\) using those named disk attachments has at least \(n+1\) meridian holes. The \(M\), its original two disk sets and the actual \(\gamma\) do not change. In particular the assertion applies to any given simply connected original splitting without identifying it. It does not prohibit a uniform bound after allowing a different suitably chosen chart or on the minimum opposite-meridian intersection.

## 1. The actual hole lower bound is the coefficient norm in \(H_1(A)\)

Take a complete oriented meridian system of \(B\) with actual boundary rims \(\beta_1,\ldots,\beta_g\) on \(\Sigma\), including genuine regular-neighborhood attaching annuli. View \(M\) as the genuine \(A\) with those \(g\) two-handles and one final ball. In \(H_1(A;\mathbb Z)\cong\mathbb Z^g\), the vectors \(e_i=[\beta_i]_A\) form an integral basis: their span is the actual attachment image and its quotient is \(H_1(M;\mathbb Z)=0\). Give the \(i\)-th named true meridian hole its sign in the orientation of \(\beta_i\). After removing the true meridian holes, the oriented planar remainder is a map into \(A\) (or its product collar), and its oriented boundary gives the exact relation
\[
                       [\gamma]_A=\sum_i h_i e_i ,
 \qquad
 h_i=\#\{\text{positive \(i\)-holes}\}
          -\#\{\text{negative \(i\)-holes}\}.
\]
Equivalently, for a transverse null-disk map into the actual two-handle stage, take the signed intersections with the co-core arc of each actual \(D^2\times I\) attaching handle. Removing tiny disks around the intersections gives one such small boundary circle per intersection: the complement of the co-core arcs retracts over the punctured handle disks to the same true attaching annuli. A null disk can be taken in this stage because the final ball attaches by a 3-cell and does not alter the fundamental group. The same balance follows from the boundary loops of a van Kampen diagram on these actual attaching words. Thus in any of these definitions the count is at least \(\sum_i |h_i|\); changing base paths or allowing self-intersections and both signs cannot decrease this lower bound.

## 2. Genuine disk slides on the same side make the bound diverge

Fix \(\gamma=\beta_2\) with its original orientation and its original embedding on \(\Sigma\). Slide the second genuine disk \(n\) times over the first, choosing the actual directed band to add the first oriented boundary homology class at each step. Each is an ordinary disk slide in the *same* handlebody: the complementary cut sphere has the two indicated spots and an embedded joining arc avoiding all interiors of the other spots; the band connects the second disk to a parallel copy of the first in its product disk collar. On restoring the actual handles this band sum replaces the second disk and remains disjoint from the first and all the other disks. Cutting on the new system still gives a ball, equivalently running the slide backward across the same actual disk band gives the original complete cut. The chosen attached sides of the two spots realize the indicated plus sign with the new disk oriented by its second-disk part. The actual new meridian homology basis in \(A\) is therefore
\[
                  e_1,\quad e_2+n e_1,\quad e_3,\ldots,e_g.
\]
The loop \(\gamma\) has not moved and still has class \(e_2\). The signed hole vector in every diagram relative to the new true attachments is uniquely \((-n,1,0,\ldots,0)\). Its physical number of holes is at least \(n+1\). The unchanged \(\gamma\) still bounds its original disk in \(B\), so the diagrams whose size is bounded below exist. This shows why a genus-only bound on null-disk complexity of a fixed original loop in an **arbitrary supplied complete chart** cannot follow from simple connectivity. It neither changes the original distance and common kernel nor gives a lower bound on any optimization over chart choices.
