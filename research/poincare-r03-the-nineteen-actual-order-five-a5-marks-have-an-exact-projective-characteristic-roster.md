# The nineteen actual order-five A5 marks have an exact projective characteristic roster

Keep the actual order-five alternating quotient with a prescribed old \(A_5\) pair \(b_0,d_0\):
\[
                   Q_A=(C_5*A_5)/\langle\!\langle xb_0x^2d_0\rangle\!\rangle.
\]
Over algebraically closed fields the nineteen marked pairs have the exact characteristic roster below. Equivalently the indicated characteristics are those in which a projective degree-two witness can be realized after a finite algebraic extension of the given base field. In positive characteristic the explicit constructions therefore give a finite-field witness after an appropriate extension of the prime field. This is not an existence test over every particular unextended field, nor does it decide the original group.

## 1. Sufficiency as well as necessity when the cyclic matrix is unipotent

Use the canonical marked \(A_5\) lifts and the four integral values \(\Phi\in \mathbb Z[u]\) for each row of the [exact projective table](poincare-r03-sixteen-actual-order-five-alternating-opposite-marks-have-finite-projective-witnesses.md), indexed by \(U=u\) or \(1-u\), and \(\eta=\pm1\). The [all-characteristic necessity proof](poincare-r03-the-actual-order-five-icosahedral-residue-has-an-exact-all-characteristic-projective-obstruction.md#1-a-necessary-marked-trace-equation-without-semisimplicity-at-five) shows that any nontrivial projective representation preserves the old faithful \(A_5\), uses \(x\) of exact projective order five, and forces one of these values to vanish over the chosen field. Its use of Cayley–Hamilton and the lift signs is valid at five as well.

In characteristic other than five (including characteristic zero), the earlier explicit matrix construction realizes any such vanishing: choose the diagonal \(X=\operatorname{diag}(\xi,\xi^{-1})\) for the given \(U\), and use the determinant-one \(B'\) having \(\operatorname{tr}B'=\alpha\) and \(\operatorname{tr}(XB')=s=\alpha+\eta\delta/U\). The diagonal eigenvalue difference is nonzero in these characteristics, even when \(B'\) itself happens to be Jordan.

In characteristic five \(U=-2\). Take instead
\[
                       X=\begin{pmatrix}-1&1\\0&-1\end{pmatrix}.
\]
It is normalized by \(X^5=-I\) and has exact projective order five. For a determinant-one \(B'=\left(\begin{smallmatrix}h&j\\c&\alpha-h\end{smallmatrix}\right)\) the equation \(\operatorname{tr}(XB')=s\) becomes \(c=s+\alpha\). If \(c\ne0\), choose any \(h\) and set \(j=(h(\alpha-h)-1)/c\). If \(c=0\), a root of \(h(\alpha-h)=1\) gives such a matrix with \(j=0\). This supplies the required determinant-one matrix over an algebraic closure with no division by an eigenvalue difference. Define \(D'=\eta(XB'X^2)^{-1}\) as before. The same Cayley–Hamilton trace calculation makes the ordered trace triple \((\alpha,\delta,e)\) exactly that of the true canonical old \(A_5\) pair because \(\Phi=0\). That pair is faithful in characteristic five, as its canonical \(AC\) is a genuine noncentral unipotent projective element of order five. The irreducible trace-triple conjugacy proof of the earlier screen transfers the whole actual \(A_5\) to \(B',D'\), so the prescribed marked word is realized. In particular the triangular \(c=0\) alternative cannot in fact occur under \(\Phi=0\) for a faithful pair: it would put the old \(B',D'\) in a line stabilizer. This confirms sufficiency, including the only formerly excluded eigenvalue degeneracy. Every scalar chosen is algebraic over the starting field (indeed over its prime field when embedded in an algebraic closure), so finitely many choices generate a finite algebraic extension.

## 2. Exact characteristics from the four norms

A zero norm in the old table means the integral element itself is zero, and hence supplies a witness in every characteristic. For a nonzero element in characteristic zero its algebraic image cannot vanish. In characteristic \(\ell>0\), at least one of its reductions at the two available quadratic roots vanishes precisely if \(\ell\) divides its integral norm; the norm is the product of those two evaluations, counting the coincident root twice at five. The root and sign choices for \(U\) and the transported old \(A_5\) lifts are all the ones in the earlier table. Thus the complete roster is:

| Old \(b_0\) | Old \(d_0\) | Supported characteristics |
|---|---|---|
| 01342 | 12034 | 11 |
| 01342 | 12340 | 3, 11 |
| 01342 | 12403 | All |
| 01342 | 23014 | None |
| 01342 | 23140 | 11 |
| 01342 | 23401 | All |
| 02143 | 12340 | 11 |
| 02143 | 13204 | None |
| 02143 | 13420 | 3 |
| 12340 | 01342 | 3, 11 |
| 12340 | 01423 | All |
| 12340 | 02143 | 11 |
| 12340 | 02431 | 11 |
| 12340 | 03412 | 3 |
| 12340 | 04132 | All |
| 12340 | 12403 | None |
| 12340 | 13042 | 11 |
| 12340 | 14023 | 3 |
| 12340 | 20413 | All |

There are 13 supported rows in characteristic \(11\), ten in characteristic \(3\), and five in every other characteristic, including zero and five. “None” means no degree-two projective witness in any characteristic; one such row is the actual [\(M_{11}\) witness](poincare-r03-the-actual-last-positive-a5-sector-witness-has-image-exactly-the-mathieu-group-m11.md) into a different finite target. The roster does not promote any vanishing rank-one test into a triviality claim.
