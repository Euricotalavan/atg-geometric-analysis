# The actual genus-two cap line is the preferred longitude of its residual link core

Use any original genus-two integral homology sphere splitting \(M=A\cup_\Sigma B\) and true nonseparating opposite meridian rims \(a,b\). Cutting on their actual disks leaves a real solid torus in each bank. Shrink these tori into the interior and let \(K_A,K_B\) be their genuine cores. In the actual two-component exterior \(W=M\setminus\operatorname{int}N(K_A\cup K_B)\), the two boundary tori are the true caps of the original \(a\)- and \(b\)-cut levels, with their real residual meridians. On the first torus the [primitive capped line from \(L_B\cap a^\perp\)](poincare-r03-an-actual-genus-two-cap-gap-cannot-escape-in-a-fixed-meridian-preserving-homology-sphere-family.md) is precisely the actual preferred longitude of \(K_A\) in the given \(M\). The symmetric statement holds on the second cusp. In particular, for any actual essential opposite cap probe, its distance to the actual preferred longitude differs by at most one from the true meridional cap gap. This result is about the same marked exteriors and does not assume or conclude simple connectivity or hyperbolicity.

## 1. Two genuine core tubes and their signed filling basis

Orient \(\Sigma\) as \(\partial A\), so the positive boundary of \(B\) carries the opposite level orientation. Complete the two true disk systems to \((a,s)\) in the actual \(A\) and \((b,t)\) in the actual \(B\), retaining physical disks disjoint in each bank. Thus \(s,t\) are the true residual meridians with those oriented rim classes, after capping the two actual cut spots on their sides. Orient each core so its prescribed meridian is the boundary of a positively oriented transverse disk: use the oriented product \(D^2\times S^1\) in which the meridian follows \(\partial D^2\) and the core follows the \(S^1\) direction. The prescribed meridian then links its oriented core with sign \(+1\); on the tube boundary, oriented as the boundary of the solid torus, the meridian followed by its oriented longitude is a positive basis.

The actual complement of the shrunk solid torus in \(A\) is obtained from its boundary product by restoring the one genuine handle with cocore the old \(a\)-disk. This is seen by shaving a collar off the solid torus cut at that actual disk, then restoring its two real spots. The same holds in \(B\). Hence \(W\) is also the original \(\Sigma\)-product with the two physical two-handle compressions at the opposite ends and their remaining torus collars, seen from the level; no closed sphere component arises. In particular the actual inclusion gives
\[
           H_1(W;\mathbb Z)
                     =H_1(\Sigma;\mathbb Z)/\langle[a],[b]\rangle
                     =\mathbb Z[s]\oplus\mathbb Z[t].
\]
The final basis follows from the original integral homology sphere decomposition \(H_1(\Sigma)=L_A\oplus L_B\). In this quotient, \(s\) and \(t\) are the positive actual link meridians determined above, not just homology directions left unspecified by compression.

## 2. The genuine preferred longitudes and the signed linking

Write the original oriented cross matrix as
\[
     \begin{pmatrix}p&q\\ r&w\end{pmatrix}
         =\begin{pmatrix}
            a\cdot b&a\cdot t\\ s\cdot b&s\cdot t
           \end{pmatrix},
                         \qquad \epsilon=pw-qr=\pm1.
\]
In particular each row and column is primitive. The primitive vector \(v_A=-q[b]+p[t]\) generates \(L_B\cap a^\perp\). Its image in the true cap \(a^\perp/\mathbb Z[a]\) pairs with \([s]\) by \(\epsilon\), so it is integral primitive in that torus, and \(\epsilon v_A\) there has positive intersection \(+1\) with the actual oriented meridian \(s\). In the actual \(H_1(W)\) this oriented slope has image \(\epsilon p[t]\). Filling just the other true meridian \(t\) restores \(K_B\)'s old tube and gives exactly the exterior of \(K_A\) in \(M\); the slope in question maps to zero there. In an actual knot exterior in an integral homology sphere the positive primitive slope with intersection one with the meridian and zero such image is the unique preferred longitude: the true meridian gives the generator of \(H_1\) and its coefficient determines the kernel. Thus the actual orientation and primitive torus class, not merely its nonzero multiple, agree with the signed preferred longitude of \(K_A\).

On the \(B\)-side use \(v_B=-r[a]+p[s]\), the genuine primitive kernel of pairing with \(b\) on \(L_A\). On the originally oriented level \(t\cdot v_B=-\epsilon\), but the orientation of the actual \(B\)-tube boundary is opposite to that original level orientation on its real cap. Thus \(\epsilon v_B\) is again the true positively oriented longitude, with actual image \(\epsilon p[s]\) in the same exterior. In particular
\[
                          \operatorname{lk}_{M}(K_A,K_B)
                                    =\epsilon\,(a\cdot b).
\]
Indeed the image of the first preferred longitude measures its linking with the second core, with coefficient in the actual positive second meridian; the other direction agrees. This includes \(p=0\), where the slope itself remains primitive and nonzero on its true torus despite zero image in \(H_1(W)\). Both preferred longitudes are one Farey edge from their respective true meridians, establishing the stated distance comparison for the actual probes.