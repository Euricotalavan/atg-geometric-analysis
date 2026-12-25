# An actual cyclic mixed-root book cap cannot have two contacts with each old suture

Let \(C\) be an [actual nonconjugate mixed-root pant book](poincare-r03-an-actual-mixed-root-distance-two-pant-gives-a-bounded-genus-two-complementary-compression-or-one-conjugate-row.md), with genuine pages \(P_+,P_-\) and positive pocket windings greater than one. Suppose \(\gamma\) is a simple genuine attaching rim and \(C[\gamma]\) has infinite cyclic fundamental group. Put \(\gamma\) in minimal geometric position with the three actual complementary pocket sutures. The geometric contact vector cannot be \((2,2,2)\). In particular the result applies to the genuine nonseparating compression of the finite outside branch at minimum genus at least four, for which the [actual cap is a solid torus](poincare-r03-the-unique-actual-nonseparating-mixed-root-compression-gives-a-solid-torus-cap-at-minimum-genus-four.md). It does not assert that either of the other distributions of six contacts occurs.

## 1. The two actual pant seam paths and their based word

In either page all arcs are essential by minimality and each cuff has exactly two ends. If there were an essential returning arc at one cuff, its cut would separate the two other cuffs into different annuli. Their ends would have to pair within those annuli because the first cuff already used both its ends. A returning arc from the untouched boundary of an annulus to itself is boundary-parallel there, hence in the original page, a contradiction. Thus each page carries exactly one seam of each of the three pair types.

At each cuff label its two ends by the other endpoint cuff of their seams. Each literal pocket collar either preserves or interchanges these two labels between the pages. With no interchanges there are three components, each a seam and its mate. With just one interchange at a cuff only the two components adjacent to that cuff merge; the seam between the other two cuffs and its mate remain a separate component. If all three interchanges occur, tracing from cuff \(i\) across to a seam ending at \(j\) gives the full collar sequence \(i,j,k,i,j,k\), with alternating page directions. Each cuff then has signed passage count zero, contrary to the two unit residues in the [actual whole-factor cyclic-cap theorem](poincare-r03-a-genuine-cyclic-mixed-root-cap-preserves-exactly-one-whole-old-cyclic-pocket-factor.md).

The only connected possibility left has two interchanges at \(j,k\), with \(i\) preserving its labels. Start across \(i\) toward the seam ending at \(j\). The two successive interchanges lead from \(j\) to \(k\) and then back to \(i\); the preserving return leads from \(i\) to \(k\), thence \(j\), thence the original end at \(i\). The literal sequence is \(i,j,k,i,k,j\). Its signed counts are \(0,\pm2,\pm2\), respectively. By the same whole-factor theorem, \(i\) is the exceptional genuine pocket with winding \(B>1\); the other winding orders \(q,r>1\) are odd.

Use the actual marked quotient obtained by killing all three pocket powers \(x^B,y^q,z^r\), with \(x,y,z\) the old cores at \(i,j,k\) respectively. In this quotient the old pant group has trivial image: with based paths given by the actual product, its boundary generators are the three killed pocket powers, up to conjugacy and orientation. Consequently, relative paths along the pages can be compared with any fixed access paths from a common product basepoint to the collar ends without adding letters in the quotient. To close a collar passage, take the two page accesses through the actual attaching annulus. Its signed transverse intersection with the primitive attaching strip is one; the solid-torus meridian/longitude determinant gives a fixed unit core exponent modulo the old winding, with reversed sign in the reverse page direction. Moving the endpoints in the collar or the page changes that comparison only by old full cuff turns and closed page paths. Thus the listed sequence, with its alternating page directions, gives the actual added relator up to conjugacy
\[
                    x^u P Q x^{-u} Q P,\qquad P=y^v,\quad Q=z^w ,
\]
where \(u,v,w\) are units modulo \(B,q,r\), respectively. The two visits to \(i\) are opposite and the two visits to either other collar have the same direction. The actual quotient with this single relator on \(C_B*C_q*C_r\) must be \(C_B\) with both \(y,z\) trivial.

## 2. A projective rotation witness

Represent \(P,Q\) by unit quaternions \(a+\mathbf p\), \(b+\mathbf q\) with perpendicular vector axes and respective quaternion angles
\[
 \alpha=\pi\lfloor q/2\rfloor/q,\qquad
 \beta=\pi\lfloor r/2\rfloor/r.
\]
Under the unit-quaternion map to \(\mathrm{SO}(3)\), these have exact orders \(q,r\) because \(q,r\) are odd. They have \(0\le a,b\le1/2\) and \(|\mathbf p|^2,|\mathbf q|^2\ge3/4\). The unit quaternions \(PQ\) and \((QP)^{-1}\) have common scalar \(ab\) and vectors
\[
 \mathbf U+\mathbf V,\ -\mathbf U+\mathbf V,\qquad
 \mathbf U=a\mathbf q+b\mathbf p,\quad
 \mathbf V=\mathbf p\times\mathbf q .
\]
Here \(\mathbf U\perp\mathbf V\), \(|\mathbf U|^2\le1/2<9/16\le|\mathbf V|^2\). In particular the two vectors have the same positive length and enclose an angle \(\delta<\pi/2\).

There is a rotation of each prescribed angle \(\theta\in[\delta,\pi]\) taking the first vector to the second. Start with their shortest rotator of angle \(\delta\) and compose on the left by rotations about the target vector, with angles \(s\in[0,\pi]\). The shortest axis is perpendicular to that vector; in the degenerate case \(\delta=0\) use the identity. The scalar of the composed unit quaternion is \(\cos(\delta/2)\cos(s/2)\), spanning all required scalar values.

Take such a rotator \(X\) of angle \(\pi\) when \(B\) is even and \(2\pi\lfloor B/2\rfloor/B\) when \(B\) is odd; the latter is at least \(2\pi/3\). Its projective order divides \(B\), and conjugation by it sends the displayed quaternion \(PQ\) exactly to \((QP)^{-1}\), not merely to a quaternion of equal trace. The rotation \(x\) can be chosen as a power of \(X\) with \(x^u=X\). Likewise choose \(y,z\) as powers of the indicated projective rotations with \(y^v=P,z^w=Q\). This realizes the actual pocket-power relations and \(x^u P Q x^{-u} Q P=1\) in \(\mathrm{SO}(3)\), with \(y,z\) both nontrivial. It contradicts the actual marked quotient from Section 1.