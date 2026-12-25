# The actual fixed-cover affine cycle matrix has exact polynomial-periodic Smith divisors

Keep a passing progression of one fixed transitive finite action on an actual complete affine-strip ray, with its integral cycle matrix \(B(u)=B_0+uB_1\), as in [the actual fixed-cover theorem](poincare-r03-a-fixed-finite-cover-of-an-actual-affine-strip-ray-has-an-exact-affine-integral-cycle-matrix.md). Write \(m\) for its number of rows, \(l\) for its number of columns, and let \(R\) be its rank over \(\mathbb Q(u)\). The actual connected cover at parameter \(u\ge0\) has \(H_1=\operatorname{coker}B(u)\), in the already specified integral basis of true lifted marked cycles.

There is an exact polynomial and periodic-factor description of all its integral Smith divisors outside a computable finite rank-exception candidate set. In particular the condition
\[
                   H_1(\widetilde Y_u;\mathbb Z)\cong A
\]
for **any one fixed finitely generated abelian target \(A\)** is exactly decidable on this progression by finitely many isolated integer exceptions and a finite residue test. More explicitly its set of passing nonnegative integers is finite or is a union of arithmetic progressions with finitely many individually checked changes. This includes the necessary \(C_2\) target for a genuine degree-\(60\) regular \(A_5\) cover of a finite-original integral homology sphere.

This is an arithmetic theorem of the actual marked affine cycle matrix. It does not show that the required finite action exists, determine every possible finite quotient, or recognize the actual original from agreement with a necessary cover-homology test.

## 1. Determinantal divisors by primitive polynomial gcd and an integral constant certificate

If \(R=0\), all entries are identically zero and the actual homology is \(\mathbb Z^m\) at every parameter. This handles the zero-rank case in full. Suppose \(R>0\). Choose any nonzero \(R\)-minor polynomial of \(B(u)\), and let \(E_0\) be its nonnegative integer root set. It is a computable finite set of cardinality at most \(R\). Outside \(E_0\) the matrix has rank exactly \(R\); inside \(E_0\) one checks its actual integer rank and Smith form. This keeps possible partial rank drops as well as candidate roots at which the rank in fact does not drop.

For \(1\le k\le R\), let \(f_{k,1},\ldots,f_{k,N_k}\in\mathbb Z[u]\) be all \(k\)-minor polynomials (zero polynomials may be included; the family is not identically zero). Choose \(g_k\) to be their primitive integral polynomial greatest common divisor over \(\mathbb Q[u]\), of positive leading coefficient. Thus it is unique, with constant primitive choice \(1\). By Gauss's lemma,
\[
                        f_{k,i}=g_k h_{k,i},
                \qquad h_{k,i}\in\mathbb Z[u].
\]
For detail, dividing by the primitive integral \(g_k\) in \(\mathbb Q[u]\) and clearing a denominator in the quotient, the content of a product of primitive polynomials is one; comparison of integer contents forces that denominator to divide the quotient numerator's content. Hence division really lies in \(\mathbb Z[u]\). By construction the \(h_{k,i}\) have polynomial gcd one over \(\mathbb Q[u]\). The Euclidean algorithm in that polynomial ring yields a polynomial Bezout identity; clearing its finitely many rational denominators gives explicit integral polynomials \(a_{k,i}\) and a positive integer \(D_k\) with
\[
                     \sum_i a_{k,i}(u)h_{k,i}(u)=D_k .
\]
No handling of infinitely many prime factors is needed. This finite integer certificate implies that at every integer \(u\) the positive gcd of the integers \(h_{k,i}(u)\) divides \(D_k\) (and is never zero). It is exactly
\[
                c_k(u)=\gcd\bigl(D_k,h_{k,1}(u),\ldots,h_{k,N_k}(u)\bigr).
\]
It depends only on \(u\pmod{D_k}\), because evaluation of an integral polynomial respects that congruence. Including zero minor polynomials does not change this identity.

Let \(\delta_k(u)\) be the genuine \(k\)-th determinantal divisor, the positive gcd of the integer \(k\)-minors of the evaluated matrix if some is nonzero, and \(0\) otherwise. Direct evaluation of the factorizations now gives the exact equality
\[
                        \delta_k(u)=|g_k(u)|\,c_k(u).
\]
It is in fact valid even when all evaluated \(k\)-minors vanish: the polynomial Bezout identity guarantees a nonzero evaluated \(h_{k,i}\), so all the \(f_{k,i}\) vanish exactly when \(g_k(u)=0\). Outside \(E_0\) every \(\delta_k\), \(1\le k\le R\), is positive. Set \(\delta_0=g_0=c_0=D_0=1\).

Every \(k\)-minor, for \(k\ge2\), expands along a row as a linear combination over \(\mathbb Z[u]\) of \((k-1)\)-minors. Hence \(g_{k-1}\) divides all \(k\)-minors in \(\mathbb Q[u]\), and divides their \(g_k\) as well. Since both are primitive integral polynomials, Gauss's lemma gives the integral polynomial quotient \(G_k=g_k/g_{k-1}\) (also for \(k=1\)). Thus for the actual nonzero Smith diagonal entries outside \(E_0\),
\[
            s_k(u)=\frac{\delta_k(u)}{\delta_{k-1}(u)}
                 =|G_k(u)|\,\frac{c_k(u)}{c_{k-1}(u)}
              \qquad(1\le k\le R).
\]
This follows from the usual integral Smith determinantal-divisor identity, applied to the actual evaluated cycle matrix; it does not require a Smith form over \(\mathbb Z[u]\). The latter ring need not have a Smith form for this argument.

Put \(D=\operatorname{lcm}_{1\le k\le R}D_k\). On each separate residue modulo \(D\) the \(c_k\) are fixed positive integers. Every nonzero real polynomial \(G_k\) has a fixed sign after a finite threshold. Consequently each actual Smith diagonal entry on such a residue is eventually a rational-coefficient polynomial in \(u\), integer-valued on its own progression. More precisely the displayed absolute polynomial formula is exact at every \(u\notin E_0\), without needing that sign threshold. The genuine homology is
\[
             \mathbb Z^{m-R}\ \oplus\
                  \bigoplus_{k=1}^{R}\mathbb Z/s_k(u)\mathbb Z
\]
there, suppressing unit entries. All individual candidate exceptions in \(E_0\) are given by the direct integer Smith computation at the finitely many specified parameters. In particular the integral torsion order away from \(E_0\) is precisely \(|g_R(u)| c_R(u)\). Neither this order nor the individual Smith values need be bounded or periodic if the leading polynomials grow.

## 2. A complete equality test against one fixed finitely generated abelian group

Write the prescribed \(A\) with its free rank \(a\), and torsion order \(H\ge1\) (order one for a trivial torsion subgroup), and its ordinary ordered nonunit invariant factors. First test separately every member of the finite set \(E_0\). This is an exact evaluation of the actual integer matrix, not a generic rank rule applied at an exceptional root.

If \(a\ne m-R\), there are no passing parameters outside \(E_0\), by the solved free rank. This includes the case where some of the exceptional ranks might allow \(a\); those parameters were checked separately. If the free ranks agree, and \(g_R\) is nonconstant, the actual order of the torsion subgroup outside \(E_0\) can equal \(H\) only when
\[
                         g_R(u)=\pm H/c_R(u).
\]
For each residue modulo \(D\) the positive integer \(c_R\) is known. If it fails to divide \(H\), there are no such parameters on that residue. Otherwise solve each of the two nonzero univariate integer polynomials \(g_R(u)\mp H/c_R\) for its nonnegative integer roots in the residue, excluding \(E_0\). Their degree is positive and finite; one may for example list integer roots by the constant term divisor test after removing any polynomial factor \(u\), including \(u=0\) if it is a root. There are at most \(2\deg g_R\) candidates for each residue. At these finitely many exact parameters also check the invariant factors, not just the torsion order. Together with the exceptional direct tests, this gives the complete finite passing set.

If the free ranks agree and \(g_R\) is constant, it is \(1\) by the chosen primitive sign convention. Since \(g_{k-1}\) divides \(g_k\), every \(g_k\) is then constant \(1\). All the actual Smith factors outside \(E_0\) are thus exactly the fixed rational ratios \(c_k/c_{k-1}\) on each residue modulo \(D\); these ratios are positive integers as actual Smith entries. Comparing the nonunit entries on each residue with the prescribed invariant factors of \(A\) decides equality throughout that residue apart from the finite set \(E_0\). Add or delete the previously individually evaluated exceptional parameters according to their actual results. This gives the exact arithmetic-progression description. For \(R=0\) the opening paragraph gives the entire test immediately, with no exceptional set.

For a small arithmetic illustration, not a claimed diagram or cover, take
\[
                  B(u)=\begin{pmatrix}u&2&0\\0&0&u+1\end{pmatrix}.
\]
The rank is two for all \(u\ge0\), \(g_1=1\), \(c_1=1\), and \(g_2=u+1\) with \(c_2=\gcd(u,2)\), using the two possible nonzero minors \(u(u+1),2(u+1)\). The actual Smith divisors of this integer matrix are \(1\) and \((u+1)\gcd(u,2)\). Its cokernel is \(C_2\) exactly at \(u=0,1\). This merely illustrates exact arithmetic with both periodic and polynomial factors; no measurement on a new actual Heegaard family is asserted.

## 3. Scope of the finite-original consequence

Take the genuine passing regular \(A_5\) action from the fixed-cover theorem, on a progression of actual integral homology spheres. The abstract finite group alternative there says that a finite original surjecting onto this \(A_5\) must be abstractly \(2I\), hence its actual kernel has order two and the cover has \(H_1=C_2\). The exact fixed-target equality test above therefore specifies a finite set or explicit arithmetic progression residues, with all exceptional parameters checked, containing **every finite original on the given passing progression**. Its complement consists of infinite originals. For instance, if the generic matrix has full row rank and \(g_R\) is nonconstant, there are only finitely many possible finite originals on that progression; if the generic free rank is positive, there are none outside the finite direct candidate set (indeed a rank drop cannot reduce that free rank). If the fixed-cover equality test passes, finiteness of the original still need not follow.

All of this uses the exact actual lifted cycle matrix of the fixed tuple on this genuine complete ray and the supplied integral homology-sphere condition in the illustration. No arbitrary topology or manifold recognition is inferred from an abstract family of polynomial matrices.
