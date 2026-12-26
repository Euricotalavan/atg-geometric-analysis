# The actual shifted projective two-tower has the same exact linear lift threshold at infinitely many prime fields

**R566 — one genuine finite marked tower and one specified projective point.** Let \(Z\), \(p\), \(s=v_2(p)\ge1\), and the genuine covers \(Z_k\to Z\), \(0\le k\le s\), be those in the [actual two-primary tower theorem](poincare-r03-the-actual-shifted-dense-projective-point-first-lifts-at-the-full-cyclic-two-primary-cover.md). There is an infinite set of odd primes \(\ell\) and, for each of them, an epimorphism
\[
                 f_\ell:\pi_1(Z)\twoheadrightarrow\mathrm{PSL}_2(\mathbb F_\ell)
\]
such that every restriction to the actual covering subgroup \(\pi_1(Z_k)\) is still onto. Each of these projective restrictions has the very same central lift obstruction as the pullback of the specified dense compact point on that actual subgroup. Thus the finite-field restriction lifts to \(\mathrm{SL}_2(\mathbb F_\ell)\) exactly for \(k=s\), and every such lift is onto. This is the same infinite set of primes at all stages of the stated tower; it does not exclude different epimorphisms or different projective points on any stage.

## 1. Equality of the actual central obstruction classes

Write \(\Gamma=\pi_1(Z)\) and fix one finite presentation \(\langle g_1,\ldots,g_a\mid R_1,\ldots,R_b\rangle\). The [signed specialization theorem, §§1–2](poincare-r03-an-actual-dense-projective-character-has-infinitely-many-prime-field-simple-quotients-with-the-same-central-lift-obstruction.md) provides infinitely many \(f_\ell\) with determinant-one matrices \(B_i\) over \(\mathbb F_\ell\) lifting their marked generator images, such that \(B(R_j)=(-I)^{c_j}\) for the **same** \(c_j\in\mathbb F_2\) as the chosen compact lifts \(U_i\in\mathrm{SU}(2)\) of the specified point. Use only these selected primes, and only characteristic greater than five.

For each \(g\in\Gamma\) choose a word \(w_g\) in the fixed presentation generators, with \(w_1\) empty. The two chosen word evaluations \(U(w_g)\) and \(B(w_g)\) are set-theoretic lift sections of the two actual projective maps. For all \(g,h\), the word \(w_gw_hw_{gh}^{-1}\) is trivial in \(\Gamma\); in the free group it is a finite product of conjugates of the marked \(R_j\) and their inverses. Evaluating it in either lift tuple gives the same central sign, namely the sum modulo two of the \(c_j\) over its factors. Indeed those factors are central after evaluation, and their inverses have the same sign. Hence
\[
 U(w_g)U(w_h)U(w_{gh})^{-1}
   \quad\text{and}\quad
 B(w_g)B(w_h)B(w_{gh})^{-1}
\]
represent exactly the same \(\mathbb F_2\)-valued defect, not just defects vanishing simultaneously on the base presentation.

These defects are normalized two-cocycles with trivial central coefficients: multiply any triple of section values and compare the two associations. Changing the sign of each section value by a function on the group changes the defect by the coboundary of that function. On a covering subgroup the projective point admits a homomorphic lift precisely when its restricted defect is a coboundary, because a signed modification of the section is then multiplicative, and conversely any homomorphic lift differs by such signs. Thus the two obstruction classes agree on \(\Gamma\) and on each of the actual subgroups \(\Gamma_k=\pi_1(Z_k)\) using the **same** primes and generator choices. The actual compact tower calculation supplies vanishing exactly at \(k=s\). This identifies the matrix lift threshold on all these finite-field restrictions.

## 2. Onto on every stage and onto after a linear lift

Each subgroup \(\Gamma_k\) is a genuine normal kernel and \(\Gamma/\Gamma_k\) is cyclic. Accordingly \(f_\ell(\Gamma_k)\) is normal in \(\mathrm{PSL}_2(\mathbb F_\ell)\) with cyclic quotient. The latter projective group is perfect: the elementary transvections generate \(\mathrm{SL}_2(\mathbb F_\ell)\) by elementary row operations, and each transvection is a commutator with a diagonal matrix \(\operatorname{diag}(a,a^{-1})\) by choosing \(a\) with \(a^2\ne1\), since conjugation multiplies its parameter by \(a^{\pm2}\). This passes to the projective quotient. Consequently \(f_\ell(\Gamma_k)\) is the full projective group.

Where the signed linear lift exists, its image subgroup of \(\mathrm{SL}_2(\mathbb F_\ell)\) projects onto that projective group. In particular it contains a lift of the nonidentity projective involution represented by \(\bigl(\begin{smallmatrix}0&-1\\1&0\end{smallmatrix}\bigr)\). Both determinant-one lifts of that element square to \(-I\), so the image contains the center and maps onto the full projective quotient; it is therefore the full determinant-one group. This proves all the simultaneously marked assertions, without specializing separately at different stages or asserting nonliftability for unrelated points. \(\square\)