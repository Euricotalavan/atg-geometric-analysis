# Every actual odd-conjugate hidden row has an exact mod-eight Pin lifting register for its full commensurator

**R623 — conditional global central-extension test for all actual odd hidden conjugate indices.** Retain any genuine sufficiently long reciprocal hidden integral homology sphere \(W\) in the actual hidden-axis setting, with true group \(\Gamma=\pi_1(W)\), positive discrete commensurator \(C\), normalizer \(N\), and genuine conjugate permutation homomorphism \(\rho:C\to S_n\), where \(n=[C:N]\) is odd. Use the actual selected reflection lift \(s\) and real sign-double subgroup \(C_\sigma=\langle\Gamma,s\rangle=\Gamma\rtimes C_2\). Put \(G=\rho(C)\) in its actual permutation representation in \(O(n)\). For each real Clifford double \(\pi_\pm:\operatorname{Pin}^\pm(n)\to O(n)\) take the precise inverse image \(G^\pm=\pi_\pm^{-1}(G)\), where a unit vector squares to \(+1\), respectively \(-1\), in building the indicated double.

Then the genuine homomorphism \(\rho:C\to G\) lifts to \(G^\pm\) exactly according to this table:
\[
\begin{array}{c|cc}
 n\bmod8&\operatorname{Pin}^+&\operatorname{Pin}^-\\ \hline
1&\text{yes}&\text{yes}\\
3&\text{yes}&\text{no}\\
5&\text{no}&\text{no}\\
7&\text{no}&\text{yes}.
\end{array}
\]
Here a yes means existence of an actual homomorphic lift of the given \(\rho\); a no means exactly an obstruction to that specified central extension, **not** nonoccurrence of the actual hidden row. No surjectivity onto \(G^\pm\) is asserted for all odd \(n\) without a separate nonsplitting argument for the actual image. The marked true abelianization \(C_{\rm ab}\) has order at most two; if \(n\equiv3\pmod4\) it is exactly \(C_2\), generated in its character by the actual permutation sign. In the latter two odd-order residue classes for which a lift exists (namely \(n\equiv3,7\pmod8\)), there are exactly two actual lifts to the indicated available type, differing by this permutation sign valued in the central kernel. In the \(n\equiv1\pmod8\) row there are one or two lifts to each type according to this same actual \(C_2\)-character group.

## 1. True reflection involution and the concrete Pin square

By the actual regular-axis fixed-letter theorem, when \(n\) is odd the real \(\rho(s)\) fixes exactly one letter, namely the distinguished actual \(\Gamma\), and has \(j=(n-1)/2\) disjoint transposition pairs. In the literal real \(n\)-coordinate representation it is the product of the \(j\) orthogonal hyperplane reflections with mutually orthogonal unit normal vectors given by the coordinate differences for these pairs. Denote them by \(u_1,\ldots,u_j\), and choose either lift \(t_\pm\) of this true permutation under the indicated Pin double. Explicitly it is \(\pm u_1\cdots u_j\) in that Clifford algebra, the sign denoting the two antecedents in the central double, and the Pin projection uses the ordinary twisted adjoint on odd products.

With orthogonal Clifford generators anticommuting, the square of this product in the positive convention is
\[
                t_+^2=(-1)^{j(j-1)/2},
\]
whereas in the negative convention it is
\[
                t_-^2=(-1)^{j(j-1)/2}(-1)^j
                       =(-1)^{j(j+1)/2}.
\]
Replacing a lift by its negative leaves its square unchanged. Since the genuine \(s\) has order two, any group lift of \(\rho\) must send it to an antecedent of its permutation whose square is \(+1\). Thus in either convention whose displayed square is \(-1\) a lift is impossible, already on this actual \(C_\sigma\) subgroup. Reducing \(j=(n-1)/2\) modulo four gives exactly the four indicated yes/no candidates. This part does not assume a splitting of a general central extension.

## 2. The positive-square condition really gives an actual full lift

In each fixed Pin convention, pull back its central double to the actual even image \(\rho(\Gamma)\) in \(SO(n)\); in either convention the inverse image of the even orthogonal group is the corresponding Spin double. The actual \(\Gamma\) is the aspherical closed integral homology sphere group, so \(H^2(\Gamma;C_2)=H^1(\Gamma;C_2)=0\). Hence \(\rho|_\Gamma\) has a unique lift \(\widehat\varrho_\pm\) to that actual chosen even central double, by the central-cocycle and uniqueness argument of the [actual general Spin longitude theorem](poincare-r03-every-actual-long-hidden-axis-row-has-an-exact-spin-parity-register-for-its-marked-branch-longitude.md). We do not need its image to equal the whole inverse image of \(\rho(\Gamma)\).

Suppose the square in the chosen convention is \(+1\). Conjugation of \(\widehat\varrho_\pm\) by \(t_\pm\) and inverse precomposition by conjugation by \(s\) gives a lift of the same actual even representation, because \(t_\pm\) projects to \(\rho(s)\). Its uniqueness therefore gives
\[
 t_\pm\widehat\varrho_\pm(\gamma)t_\pm^{-1}
              =\widehat\varrho_\pm(s\gamma s^{-1})
                      \qquad(\gamma\in\Gamma).
\]
Together with \(t_\pm^2=1\), this is the actual required relation of the genuine semidirect product \(C_\sigma=\Gamma\rtimes\langle s\rangle\). Hence it defines a true group lift of the actual restricted representation on \(C_\sigma\). This is the very construction of the previous seven-conjugate Pin-minus lift, carried out here whenever the actual square condition allows it.

Next, pull back the chosen central extension \(G^\pm\to G\) along the actual full \(\rho:C\to G\). Its central extension class in \(H^2(C;C_2)\) restricts to zero on the genuine subgroup \(C_\sigma\), by the preceding group lift. Its genuine index is
\[
                       [C:C_\sigma]=n|T|,
\]
since the actual \(N/\Gamma\) has size \(2|T|\) with \(T\) odd and the actual \(C_\sigma/\Gamma\) has order two. Thus this index is odd in the stated odd-\(n\) setting. By the explicit ordinary classifying-space cochain transfer used in [the genuine seven-conjugate full lift theorem](poincare-r03-the-actual-seven-conjugate-minimal-commensurator-itself-admits-a-full-binary-s-seven-lift-by-odd-index-transfer.md), restriction followed by transfer on \(H^2(-;C_2)\) multiplies by the odd index and is the identity, whether or not \(C_\sigma\) is normal. Hence restriction is injective, the actual pulled-back central class is zero on \(C\), and it has a genuine group lift. This proves every yes in the table, for the actual possibly proper finite \(G\) and the specified real Pin double. It does not prove that every such lift is onto \(G^\pm\); that conclusion would require that its image contain the central sign, which follows in the special nonsplit \(A_6\) case but has not been asserted for arbitrary even representation images. In the no entries the actual restriction to the single true involution already supplies the obstruction, so no odd-index argument is needed there.

## 3. Actual number of compatible choices and the abelianization

The same genuine odd-index transfer in degree one makes \(H^1(C;C_2)\) inject into \(H^1(C_\sigma;C_2)\), which is \(C_2\) because the actual \(\Gamma\) is perfect and the reflection quotient has order two. By [the actual perfect-derived commensurator theorem](poincare-r03-the-actual-minimal-commensurator-of-every-sufficiently-long-reciprocal-axis-filling-has-a-perfect-second-derived-subgroup-and-simply-connected-underliers.md), the actual \(C_{\rm ab}\) is an elementary abelian two-group. The character rank bound therefore makes it trivial or \(C_2\). If \(n\equiv3\pmod4\), the actual \(j=(n-1)/2\) is odd, so the permutation sign of the true \(s\) is odd. Hence the actual sign character \(\operatorname{sign}\circ\rho\) is nontrivial and spans \(H^1(C;C_2)\); its value on the specified actual reflection identifies it with the nontrivial character on \(C_\sigma\). Thus \(C_{\rm ab}=C_2\) in these actual residues.

For a convention where one genuine full lift exists, any two lifts of the same \(\rho\) differ by a homomorphism to the central \(C_2\), and every such character gives another lift by multiplication. Hence the already computed rank of the true \(H^1(C;C_2)\) gives exactly the stated one-or-two alternatives. In the \(n\equiv3,7\pmod8\) available conventions this character rank is one and the two restrictions on \(C_\sigma\) differ by the sign of the actual chosen reflection, just as in the exact seven-conjugate theorem. In the \(n\equiv1\pmod8\) residues there is no assertion of which character rank occurs. The entire statement is conditional on the actual odd hidden row, and failure of a specified Pin lift in the \(n\equiv5\pmod8\) row is only this central extension obstruction, not a contradiction to the existence of that row or recognition of the original \(Q\). \(\square\)
