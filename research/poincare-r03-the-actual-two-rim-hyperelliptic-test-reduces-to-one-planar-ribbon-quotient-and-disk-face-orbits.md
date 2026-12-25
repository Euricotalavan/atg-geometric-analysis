# The actual two-rim hyperelliptic test reduces to one planar ribbon quotient and disk face orbits

Keep the genuine two nonseparating curves in positive minimum position and their marked complementary contour lists from the [actual two-rim occurrence test](poincare-r03-the-actual-two-rim-contour-list-decides-whether-a-hyperelliptic-involution-preserves-the-prescribed-pair.md). For a candidate orientation-preserving dart involution reversing both curves, assume that its permutation respects the actual complementary component lists and genera. Then the candidate extends to an actual hyperelliptic involution of the entire surface **if and only if** the following conditions hold:

1. Its genuine connected ribbon neighborhood quotient is planar.
2. Exchanged complementary components are actual disks.
3. Each invariant complementary component has either one individually invariant contour and no others, or two contours which the involution exchanges.

There is no genus restriction on an invariant component meeting (3). If \(n\) is the actual number of crossings, \(r_N\) the number of fixed vertices plus reversed invariant edges, and \(b_0\) the number of actual ribbon boundary contour orbits, condition (1) is precisely
\[
                           \frac{-n+r_N}{2}=2-b_0 .
\]
This is a direct finite criterion for the prescribed pair, not occurrence of a favorable pair on an arbitrary splitting.

## 1. Physical star gluing of the actual quotient

In the actual ribbon neighborhood \(N\), the genuine vertex-and-edge count is \(n\) vertices and \(2n\) edges, so \(\chi(N)=-n\). The actual orientation-preserving involution on \(N\) has exactly the stated interior \(r_N\) fixed points and none on its real boundary, by the vertex and edge-strip model of the two-rim test. Its ordinary quotient surface is connected and oriented with \(b_0\) contours, and the double Euler formula gives \(\chi(N/j)=(-n+r_N)/2\). For a connected orientable surface of boundary size \(b_0\), the displayed equality is exactly genus zero.

For an extension, the whole closed oriented quotient is obtained by joining this connected central quotient to one connected genuine piece per orbit of complementary components. A quotient piece obtained from two exchanged components has the genus of either one and exactly its old number of boundaries. A quotient piece from an invariant component has one boundary per actual contour orbit in that component. All gluing circles are between the central region and a complementary orbit; none identifies boundaries directly within a region. If \(m\) is the number of piece orbits and \(b_0\) is the total gluing-circle count, Euler characteristic gives the whole genus as the central genus plus the sum of the orbit-piece genera plus \(b_0-m\). The last term is nonnegative, because each complementary orbit has at least one real contour. Thus the quotient is a sphere exactly when the centre and every quotient piece are planar and every piece orbit has exactly one actual attaching contour. The exchanged case then comprises two actual disks; the invariant case has precisely the two alternatives in (3).

## 2. Each permitted invariant component admits exactly the needed disk quotient

In the one-contour invariant case of genus \(h\), take an actual disk quotient with \(2h+1\) real interior branch points. Map each branch meridian to the nontrivial element of \(C_2\), so the connected double cover has one bounding contour with its real half-turn boundary action. In the exchanged two-contour case take \(2h+2\) actual interior branch points of a disk; then its true boundary cover is disconnected and the two bounding contours exchange. The covers are connected since the branch monodromies are nontrivial, and the double Euler formula gives genus exactly \(h\) in each case. Fill the actual branch punctures with the disk-power models, then match the boundary collars pointwise and extend the identification over the actual components as in the two-rim occurrence proof. The chosen candidate therefore extends over every real complementary component with disk quotient. The first section gives whole quotient sphere, so the actual extension is hyperelliptic.

This leaves no quotient-genus or branch-count search after the check of the true contour orbits. In genus three, the original sphere-recognition corollary still uses the supplied actual opposite meridians and the independently established one-rim bank extension.