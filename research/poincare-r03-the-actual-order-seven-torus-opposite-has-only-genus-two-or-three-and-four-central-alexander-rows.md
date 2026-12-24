# The actual order-seven torus opposite has only genus two or three and four central Alexander rows

Keep the two possible marked systolic phases of the [actual action-free, interface-injected \(P(3,2)\) unit-charge finite branch with torus opposite](poincare-r03-the-actual-order-three-torus-opposite-finite-residual-is-two-marked-systolic-phases.md). Orient the known original \(Y\) by \(d(Y)=2\). The actual opposite is \(X=\pm\Sigma(2,3,7)\), with the positive name denoting the complex orientation. Then the genuine restoring knot has only \(g=2,3\), and the actual \(C\)-attachment to the handlebody has the four following necessary registers. Here \(C_j(z)=z^j+z^{-j}\), \(s=z^3\), and \(\doteq\) denotes association by an integral Laurent unit.
\[
\begin{array}{c|c|l|l|l}
 X&g&\Delta_K(z)&c(s)\ \text{up to a unit}&d(s)/c(s)\\ \hline
 +&2&1&1&0\\
 -&2&1-2C_1+2C_2&1&2(s-1)\\
 +&3&3-3C_1+3C_2-C_3&s+s^{-1}-3&\dfrac{3(1-s)}{s+s^{-1}-3}\\
 -&3&-1+C_1-C_2+C_3&s+s^{-1}-1&\dfrac{1-s}{s+s^{-1}-1}
\end{array}
\]
The indicated \(c(s)\) presents the integral Alexander module of the true central \(H[C]\) (one generator, one relation \(c(s)\)); it has module zero in the first two rows and the same module as the ordinary figure-eight or trefoil exterior respectively in the two genus-three rows. The restoring exterior is nonfibred for \(g=2\) and fibred for \(g=3\). No row is asserted to occur, and the central stage need not itself be fibred from its Alexander module alone.

## 1. Match the two actual polynomials without an extra L-space hypothesis

Keep the same physical based interface cycles \(C=[x,y]\), \(D=x^{-1}b_{\mathrm{foot}}\) from the old product sides. [The genuine exceptional marked Laurent calculation, §1 only](poincare-r03-the-actual-exceptional-odd-unit-charge-l-space-cap-has-a-four-choice-laurent-register.md#1-the-actual-exceptional-foot-has-the-same-based-fox-register-with-a-new-lowest-degree) gives
\[
                  \Delta_K(z)\doteq(1-z)d(z^3)-z^2c(z^3).
\]
Although the linked theorem as a whole treats two L-space ends, that section uses only the actual two feet \((1,0),(2,3)\), a real integral-homology-sphere original, and true charge one. Concretely \(x,y\) have weights \(-3,1\); the zero-weight edge in \(H\) is the primitive signed difference of its actual foot classes by the integral Mayer–Vietoris map for \(Y\), and a complementary edge can be chosen at weight \(3\). On the actual product bank the sole surviving \(x\)-step of \(D\) follows two \(y\)-steps, with \(J_q=1\), so its coefficient is \(z^2\). The actual common interface-\(C\) coefficient in that bank is \(1-z\) and the three sheet indices are \(1,3,3\); their incidence graph is a tree. The integral cyclic Mayer–Vietoris determinant therefore has exactly the displayed two terms. This recalls the physical calculation, without using any genus bound, cap involution, or Floer input from §2 of that earlier theorem.

Write the Laurent-unit ambiguity as
\[
 \Delta_K(z)=\eta z^{\ell}\bigl[(1-z)d(z^3)-z^2c(z^3)\bigr],
 \qquad \eta\in\{\pm1\},\ \ell\in\mathbb Z .
\]
If \(A_j=[z^j]\Delta_K(z)\), then in the first two residue classes supplied by the \(d\)-term there is a literal paired cancellation \(A_j+A_{j+1}=0\) for every \(j\equiv\ell\bmod3\). The \(c\)-term is in the third class and does not affect this equality. Thus at least one phase \(r\in\{0,1,2\}\) has every such pair zero. Because the actual polynomial is symmetric, a valid phase \(r\) makes the phase \(-1-r\) valid as well: negate the two degrees and reverse their order. In particular either both \(0,2\) are valid or both fail.

The [actual rank-one Floer and genus calculation](poincare-r03-the-actual-order-seven-torus-opposite-leaves-a-rank-one-floer-genus-and-alexander-register.md) gives \(a=g-1\ge1\), \(3\nmid a\), and
\[
 \Delta_K(z)=1+(z+z^{-1}-2)\bigl[1+\epsilon+C_1(z)+\epsilon C_a(z)\bigr],
 \qquad\epsilon=-1\text{ for }X=+,\quad \epsilon=+1\text{ for }X=-.
\]
For \(a\ge4\), the outer triples from \(\epsilon C_a\) are disjoint from the old central degrees \(-2,\ldots,2\). The central pair at \(0,1\) sums to \(+1\) if \(\epsilon=-1\) and to \(-1\) if \(\epsilon=+1\), so neither phase \(0\) nor \(2\) works. For phase \(1\), use the pair at \(a,a+1\) if \(a\equiv1\) and at \(a-1,a\) if \(a\equiv2\). Its sum is \(-\epsilon\) in both cases, from the isolated triple \((\epsilon,-2\epsilon,\epsilon)\); hence phase \(1\) also fails. Values \(a=0,3\) were excluded by the genuine Floer result and its spin residue zero. It follows that \(a=1\) or \(a=2\), as asserted.

## 2. Recover the actual \(c,d\) lines, not just their degrees

At \(a=1\) or \(2\), the four \(\Delta_K\) in the table follow by direct multiplication. Phase \(1\) is valid in all four; this is seen by reading the pairs \((-2,-1)\), \((1,2)\), and the zero pairs outside them. In genus two phase \(0\) fails at \(0,1\); in genus three it fails at \(3,4\), where the coefficient at \(3\) is \(\epsilon\ne0\) and that at \(4\) is zero. Phase \(2\) fails by reflection. Therefore the actual \(\ell\) must satisfy \(\ell\equiv1\bmod3\), also when \(\Delta_K=1\). Replace both \(c,d\) together by the unit multiple \(\eta s^{(\ell-1)/3}\) to work in the exact equality
\[
              \Delta_K(z)=z(1-z)d(s)-s c(s).
\]
This common change does not affect \(d/c\) and does not change the \(c\)-presentation up to association. The degree-zero residual class gives \(c(s)=-s^{-1}\sum_k A_{3k}s^k\), and the class of degree one gives \(d(s)=\sum_k A_{3k+1}s^k\). These two literal rows give the four entries of the table; no independent phase correction of one row has been made.

Finally, \(C_H\) has zero cyclic weight and primitive integral homology in \(H\). In its actual infinite cyclic cover the \(H\)-graph has one zero-weight cycle and a complementary edge running between neighboring sheets. The actual 2-handle on \(C\) attaches one translated disk per sheet, with the signed boundary coefficient exactly the old \(c(s)\), the \(E\)-Fox coefficient of \(C_H\). Thus \(H_1\) of this actual central infinite cyclic cover is \(\mathbb Z[s^{\pm1}]/(c(s))\). In the table the nonunit lines are the usual single-generator Laurent presentations for those two genus-one knot modules (equivalently, their standard fibre monodromies have trace \(3\) and \(1\) and determinant one). The genus and fibredness column refers only to the actual restoring \(K\), as proved in the Floer result, not to a new classification of \(H[C]\).