# The actual folded branch linking number modulo eight is determined by the closed monodromy

**Same-source folded branch register.** Retain the actual [hyperbolic closed longitude fold](poincare-r03-the-actual-hyperbolic-closed-longitude-bundle-recovers-its-simply-connected-source-as-two-genuine-handlebody-banks.md) with actual source \(Q=N_0\cup_F N_1\), branch knots \(K_0,K_1\) in the two genuine banks, and upper closed homological monodromy \(B\) in fibre genus \(g\). In the genuine symplectic coordinates of the [integral product-monodromy register](poincare-r03-the-two-actual-folded-handlebody-banks-have-disk-busting-two-contact-rims-and-an-exact-integral-product-monodromy-register.md), denote the two symmetric blocks by \(X,Y\) (its \(A,D\)). Let
\[
 R(x)=\det(xI-XY)\quad\text{over }\mathbb F_2.
\]
Equivalently, \(t^{-g}\det(tI-B)=R(t+t^{-1})\) modulo two. Then the actual branch linking satisfies
\[
 \operatorname{lk}_Q(K_0,K_1)\equiv 4[x]R(x)\pmod 8.
\]
In the actual genus-three fibred row this is \(4\bmod8\) when the trace of the lower homological monodromy is even, and \(0\bmod8\) when it is odd. No assertion of equality over the integers or of recognition of \(Q\) follows.

## 1. Actual divided homology classes of the branch knots

Use the genuine integral dual Lagrangian basis \(L_0\oplus L_1\) from the product register. The actual homology groups \(H_1(N_0)\) and \(H_1(N_1)\) are identified with the lower and upper coordinates, respectively. Write the true knot classes as \(2w_0,2w_1\) in their corresponding bases. These halves exist integrally: the boundary of the genuine compact spanning surface in each bank maps to zero if orientable, and with a choice of orientation maps to twice the sum of the oriented crosscap generators if nonorientable, as in the [actual linking theorem](poincare-r03-the-two-actual-folded-branch-boundaries-have-linking-divisible-by-four-and-zero-if-either-spanning-bank-is-orientable.md).

The actual oval \(c_0\subset F\) carries the actual \(K_0\) class under the bank retraction. The reflection \(j_0\) fixes \(c_0\) pointwise. In the product register its integral matrix is \(\left(\begin{smallmatrix}-I&X\\0&I\end{smallmatrix}\right)\), so the integral oval class must be \([c_0]=(Xw_0,2w_0)\), after compatible orientation. In the other bank the same argument with \(\left(\begin{smallmatrix}I&0\\Y&-I\end{smallmatrix}\right)\) gives \([c_1]=(2w_1,Yw_1)\). These conclusions also hold for a zero class.

The genuine mod-two oval identity in the product register gives
\[
 Xw_0=\operatorname{diag}X,\qquad
 Yw_1=\operatorname{diag}Y
              \quad\text{over }\mathbb F_2.
\]
Both blocks are invertible there. For any invertible symmetric matrix \(C\) over \(\mathbb F_2\), \(\operatorname{diag}(C^{-1})=C^{-1}\operatorname{diag}C\): evaluate \(x^TC^{-1}x=(C^{-1}x)^TC(C^{-1}x)\) on all \(x\). Thus \(w_0=\operatorname{diag}(X^{-1})\), \(w_1=\operatorname{diag}(Y^{-1})\) modulo two.

## 2. Genuine linking pairing and the genus-three evaluation

The cross-bank pairing on \(H_1(N_0)\times H_1(N_1)\) is, up to an overall orientation sign, the dot product in these genuine dual coordinates. Indeed a vector in \(H_1(N_1)\) has its unique lift in the actual \(L_0\) on \(F\). Push that lift into \(N_1\); any change to the original homologous cycle in \(N_1\) bounds there and misses the cycle interior to \(N_0\). To compute the linking, bound the lift by a relative integral 2-chain in \(N_0\), adding the short actual annular collar across \(F\). Its intersection with the cycle in \(N_0\) is the Poincaré–Lefschetz pairing; for a cycle represented by a boundary lift in \(L_1\) this is the actual oriented fibre intersection with the rim of that relative chain, up to the common choice of orientation sign. Duality of the genuine \(L_0,L_1\) bases gives the stated dot product. In particular the sign disappears from \(\operatorname{lk}/4\bmod2\). Since the off-diagonal pairs of a product of symmetric matrices cancel in its trace in characteristic two, we obtain
\[
 \frac{\operatorname{lk}_Q(K_0,K_1)}4
 \equiv \operatorname{diag}(X^{-1})\cdot\operatorname{diag}(Y^{-1})
 =\operatorname{tr}(X^{-1}Y^{-1})
 =\operatorname{tr}((XY)^{-1})\pmod2 .
\]
The last trace is precisely \([x]R(x)\), by expanding \(\det(xI-XY)\) near \(x=0\) over \(\mathbb F_2\), where its nonzero constant is one. The normalized monodromy identity follows directly by factoring \(t^g\) out of the determinant in the product register.

In the genuine genus-three fibred row the [capped arithmetic](poincare-r03-the-actual-genus-three-fibred-dihedral-axis-parent-has-only-a-three-leaf-reducible-closed-longitude-row.md) gives the actual lower characteristic polynomial
\[
 t^6-a t^5+a t^4-c t^3+a t^2-a t+1,\qquad c=1\text{ or }3,
\]
where \(a\) is its trace. Its actual upper matrix is the cube of the lower one. If \(a\) is even the lower polynomial mod two is \(\Phi_9=t^6+t^3+1\): its primitive ninth roots cube to the two primitive third roots, each with multiplicity three. The upper polynomial is therefore \(\Phi_3^3\), giving \(R(x)=(x+1)^3\). If \(a\) is odd the lower polynomial mod two is \(\Phi_7\): cubing permutes the primitive seventh roots, so the upper polynomial is still \(\Phi_7\). Normalizing gives \(R(x)=x^3+x^2+1\), using \(x=t+t^{-1}\). The coefficients of \(x\) are respectively one and zero. The [genuine paired figure-eight exchange](poincare-r03-the-actual-genus-three-fibred-dihedral-axis-closed-longitude-cap-is-hyperbolic-by-a-paired-figure-eight-ball-exchange.md) supplies the actual hyperbolic cap required for this fold in genus three. \(\square\)
