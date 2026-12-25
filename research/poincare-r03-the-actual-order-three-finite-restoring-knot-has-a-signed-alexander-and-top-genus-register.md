# The actual order-three finite restoring knot has a signed Alexander and top-genus register

Keep the actual \(S\)-injected exceptional \(P(3,2)\), genuine unit opposite charge, finite original \(Y\), and genuine three-product opposite \(X\) of the [signed correction-term comparison](poincare-r03-the-actual-finite-unit-charge-three-product-opposite-has-a-signed-reducible-surgery-correction-term-register.md). Orient the same comparison so the old restoring knot \(R_\rho\) in the known Poincaré sphere has actual \(+3\)-surgery \(L_3^+\# X\). This is **not** the different switched knot \(\gamma\). Use the [actual graded three-row register](poincare-r03-the-actual-finite-unit-three-product-restoration-has-an-exact-graded-three-row-floer-register.md) over \(\mathbb F_2\), with \(v=V_0=V_1\in\{0,1\}\), \(R=\dim HF_{\rm red}^+(X)>0\), and the actual table's relative grading \(\epsilon\in\{0,-1\}\). Put \(b_s=\dim A_s^{\rm red}(R_\rho)\), \(s\in\mathbb Z\).

Write the normalized Laurent Alexander polynomial of the actual restoring knot as \(\Delta(T)=\sum_j a_jT^j\), and define its symmetric integer torsion coefficients by
\[
 t_s=\sum_{j\ge1}j\,a_{s+j}\quad (s\ge0),\qquad t_{-s}=t_s.
\]
Then
\[
 t_s=V_s+(-1)^\epsilon b_s\ (s\ge0),\qquad
 \sum_{s\equiv i\pmod3} t_s=v+(-1)^\epsilon R\quad(i=0,1,2).
\]
In particular \(t_s\ge0\) throughout the \(\epsilon=0\) rows, and \(t_s\le0\) for \(s\ge2\) in the \(\epsilon=-1\) rows (for \(v=0\) also at \(s=0,1\)). The true polynomial satisfies \(\Delta(\zeta)=1\) for either primitive cube root, and the three residue sums recover its signed Casson coefficient. The actual genus \(g\) is at least two and equals the positive Laurent degree of \(\Delta\), except for just one possible type of row data: \(g=2,v=1,\epsilon=-1,R=1\), where \(\Delta=1\) and the top hat knot Floer group has dimension two. These are necessary Alexander/Floer constraints only; they are neither an existence result for those row data nor an exclusion of every finite original.

## 1. Absolute source parity and the actual finite corner

Use the canonical absolute source grading on \(C=CFK^\infty(Y,R_\rho)\), induced by forgetting the second filtration as in [Ozsváth–Szabó, §3.3 and Lemma 3.6, physical pp. 17–18](https://arxiv.org/pdf/math/0209056#page=18). Here \(Y\) is the genuine IHS L-space, with \(d(Y)=\pm2\). In the unshifted vertical grading the tower of \(H(A_s^+)\) thus has bottom degree \(d(Y)-2V_s\) and entirely even parity: its vertical map \(v_s\) to \(H(B^+)=\mathcal T_{d(Y)}^+\) preserves degree and acts on the tower by \(U^{V_s}\).

We must use the parity of the *actual reduced quotient*, not assume a decomposition of \(H(A_s^+)\) preserved by all cone maps. In the true \(+3\) cone its homogeneous grading shifts put every \(A_s\) tower in the \(i=s\bmod3\) row in the parity of that row's infinite tower at degree \(D_i=d(Y_3(R_\rho),i)\). Indeed the two neighbouring \(A\)-towers both project nontrivially in high degree to their intervening \(B\)-tower by homogeneous maps of the same fixed degree (and integer powers of \(U\)). Their shifted parities agree. Iterate over the row; the distinguished infinite tower in the true tower-only kernel has a nonzero projection to the central \(A\)-tower, so its bottom degree supplies that common parity. This reasoning only uses the actual adjacent vertical and horizontal maps. By the exact projection of the full kernel onto \(\bigoplus_{s\equiv i} A_s^{\rm red}\) from the graded three-row proof, all these shifted reduced quotients are in degree \(D_i+\epsilon\) (the further quotient by the infinite tower still surjects onto them, since that tower was in the tower-only kernel). Undoing the homogeneous shift on each \(A_s\), its own even tower makes its reduced quotient parity precisely \(\epsilon\bmod2\) in the absolute source grading.

For each \(s\ge0\) take the actual finite subquotient
\[
 K_s=C\{i<0,\ j\ge s\}.
\]
Its exact inclusion and vertical projection are \(0\to K_s\to A_s^+\to B^+\to0\). The vertical map is surjective on homology because its restriction to the actual tower is onto. Thus \(H(K_s)=\ker(v_s)_*\) as graded vector spaces. Inside the kernel the tower contributes a truncation of length \(V_s\), all even, and projection to \(A_s^{\rm red}\) is onto: choose a tower lift of the image of any representative to subtract it. The kernel of this projection is exactly that truncation. It follows that
\[
                         \chi(K_s)=V_s+(-1)^\epsilon b_s .
\]
This is a finite Euler calculation without assuming any module splitting.

For each slice of \(C\{i=0,j=a\}\), its Euler characteristic is \(a_a\), the corresponding Alexander coefficient of the actual knot in an IHS. For the arbitrary rational homology sphere source use [Lawrence Roberts, *On knot Floer homology for some fibered knots*, §2, physical pp. 2–3](https://users.math.msu.edu/users/lawrence/Fibered.pdf#page=2), the signed local determinant and Alexander normalization, rather than just the standard-sphere specialization. Over \(\mathbb F_2\) the same signed Euler calculation is made at the chain level. The sum at \(T=1\) is \(+1\) in this actual absolute parity, since the source hat Floer group has its unique generator at the even \(d(Y)\); this fixes the common sign, and the Alexander grading is the symmetric one. The translates of the \(a\)-slice lying in \(K_s\) are exactly \(i=-k,\ j=a-k\) for \(1\le k\le a-s\) when \(a>s\), each shifted in Maslov degree by \(-2k\). They have unchanged parity. Summing their Euler characteristics gives \(\chi(K_s)=\sum_{a>s}(a-s)a_a=t_s\). This proves the first exact formula including its signs.

## 2. The three actual residues, Casson consistency and the top genus

The usual conjugation symmetry already used in the grading proof gives \(b_{-s}=b_s\). Explicitly swapping the \(i,j\) filtration axes and then translating both by \(-s\) takes the defining \(A_s\) quotient to \(A_{-s}\), with its tower and finite quotient carried isomorphically (with a degree shift). Let \(T_i\) be the finite pure-tower rank of the actual \(+3\) cone on row \(i\), as in the three-row register:
\[
 T_0=2\sum_{n\ge1}V_{3n},\qquad
 T_1=T_2=\sum_{n\ge1}(V_{3n-1}+V_{3n+1}),\qquad
 \sum_{s\equiv i} b_s=R-T_i.
\]
The symmetric \(V_{|s|}\) sums on these rows are respectively \(v+T_i\), since \(V_0=V_1=v\). Therefore
\[
 \sum_{s\equiv i}t_s=v+(-1)^\epsilon R+(1-(-1)^\epsilon)T_i .
\]
For \(\epsilon=0\) the last term vanishes identically; for \(\epsilon=-1\) all the actual \(T_i\) vanish by the graded register, also when \(v=0\). Thus each residue sum is the asserted same integer. In the negative-parity rows \(V_s=0\) for \(s\ge2\), giving the claimed individual sign bound, and the nonnegative-parity rows have both terms nonnegative.

Let \(P(T)=\sum_{s\in\mathbb Z}t_sT^s\), a finite symmetric Laurent polynomial. The coefficient recurrence \(t_{s-1}-2t_s+t_{s+1}=a_s\) for \(s>0\), and the normalization \(\Delta(1)=1\), give the exact identity
\[
 \Delta(T)=1+(T+T^{-1}-2)P(T).
\]
The equal residue sums give \(P(\zeta)=0\) when \(\zeta\) is a primitive cube root. Moreover \(\Delta''(1)/2=P(1)=3(v+(-1)^\epsilon R)\), precisely the earlier true signed Casson register: inspect the six oriented rows, using \(R=u-1,v=0\) for right-positive and left-negative trefoil, and \(R=u,v=1\) for the remaining four. With their displayed \(\epsilon\), the result agrees in each row with \(3(r C_X+d(Y)/2)\), where \(r\) is the true signed reciprocal denominator. No independent reorientation of the comparator is used.

Finally the [actual interface-injected odd unit drill theorem](poincare-r03-every-actual-interface-injected-unit-exceptional-odd-opposite-lid-drill-is-hyperbolic.md) applies on the same old \(S\) and \(R,H\), using only the given unit charge and injection. Its genuine cusp is the exterior of this very \(R_\rho\), and is irreducible with incompressible boundary. In particular this actual knot has positive genus, since a spanning disk would give a disk with essential preferred-longitude boundary in that exterior. The general genus detection in [Yi Ni, *Link Floer homology detects the Thurston norm*, Theorem 3.1, physical p. 6](https://www.its.caltech.edu/~yini/Published/LinkNorm.pdf#page=6) and the \(\mathbb F_2\) identification in Proposition 5.2, physical pp. 13–14, apply to this actual IHS source. Use a reduced filtered model for \(C\) whose nonzero basis elements have \(-g\le j-i\le g\): algebraically cancel all pairs of equal bifiltration in the finite free \(\mathbb F_2[U,U^{-1}]\)-basis by Gaussian elimination in each slice and all its translates. The remaining slice ranks are those of hat knot Floer homology, since the cancellations preserve the full bifiltration and its chain homotopy type. In this model \(K_s=0\) for \(s\ge g\), and \(K_{g-1}\) consists solely of the slice \(i=-1,j=g-1\), which is the top \(g\) hat knot Floer group shifted by \(-2\) on homology. In particular \(H(K_{g-1})\ne0\). The exact finite-corner argument gives
\[
 \dim \widehat{HFK}(Y,R_\rho,g)=V_{g-1}+b_{g-1},\qquad
 a_g=t_{g-1}=V_{g-1}+(-1)^\epsilon b_{g-1}.
\]
If \(g=1\), we have \(V_s=b_s=0\) for every \(s\ge1\) from \(K_s=0\) and the kernel rank identity; symmetry gives \(b_s=0\) also for \(s\le-1\). Row \(i=1\) would then have \(R=T_1+\delta_1=0\), contrary to the actual non-L-space result. Thus \(g\ge2\).

If \(\epsilon=0\), the nonzero top group makes \(a_g>0\). If \(\epsilon=-1\) and either \(v=0\) or \(g\ge3\), then \(V_{g-1}=0\), so its nonzero top group makes \(a_g<0\). In these cases its dimension is exactly \(|a_g|\). In the only other case \(g=2,v=1,\epsilon=-1\), all \(V_s,b_s\) vanish for \(s\ge2\). The three rows therefore force \(b_0=b_1=b_{-1}=R\) and \(t_0=t_1=t_{-1}=1-R\). Its exact polynomial is
\[
          \Delta(T)=1+(1-R)(T^2+T^{-2}-T-T^{-1}).
\]
The top dimension is \(1+R\); its Euler coefficient is \(1-R\). This coefficient is zero exactly for \(R=1\), yielding precisely the stated possible exception. The argument derives only necessary conditions for the genuine old restoring knot; in particular no bound on its genus from that of the distinct switched comparator has been assumed.
