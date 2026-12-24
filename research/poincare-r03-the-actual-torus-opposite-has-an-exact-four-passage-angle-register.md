# The actual torus opposite has an exact four-passage angle register

Keep the genuine order-three, unit-charge common orbifold presentation with actual torus opposite \(T(3,r)\) up to mirror, where \(r\ge7\) is odd and coprime to three, as in the [marked angle theorem](poincare-r03-the-actual-torus-opposite-auxiliary-has-an-effective-exact-marked-triangle-angle.md). Let \(k\) be the least number of passages of the true odd meridian \(t\) in a reduced relation between \(\langle t\rangle\) and the actual dihedral \(D=\langle E,F\rangle\). Then \(k\ge4\). The possibility \(k=4\) has an explicit exhaustive finite register in the **same** triangle representation and is an equality test, not just a necessary trace or length bound. If that register is empty, deciding \(k\ge6\) requires only the five-passage test; two of its sign patterns are also ruled out below. No assertion is made that the register or the remaining five-passage tests always vanish.

## 1. The same geometric projection and its genuine parity

Use the actual projection \(\widehat B\to\Delta(2,3,r)\) with central infinite kernel \(\langle h\rangle\). The actual \(t,E,F\) have order two and odd parity; the actual \(L=EF\), or its inverse, has even parity and infinite order. Their projected half-turn centres are distinct and noncollinear, by the two true intersecting passage axes in the [marked six-letter calculation](poincare-r03-the-actual-torus-opposite-auxiliary-has-no-marked-passage-relation-through-six-letters.md). Let \(A\) be the line joining the \(E,F\) centres. Its image under \(t\) is ultraparallel to \(A\): the perpendicular through the centre of \(t\) meets the two lines at equal opposite distances and is perpendicular to both. A nonidentity projective element of \(D\) either translates on \(A\) or is a half-turn with centre on \(A\). In particular \(D\cap tDt=1\), also in the true group, since its projection is injective on the genuine dihedral \(D\).

Put \(A\) on the imaginary axis in the upper half-plane. Use a horizontal reflection of coordinates if needed and a positive real rescaling so that the centre of \(t\) has positive real part and lies on the unit semicircle. Choose the direction of the true \(L\) so that its positive lift is \(\operatorname{diag}(\lambda,\lambda^{-1})\), \(\lambda>1\). Write
\[
 T=\begin{pmatrix}a&-s\\s&-a\end{pmatrix},\qquad a>0,\quad s>0,\quad s^2=1+a^2,\quad
 D(u)=\operatorname{diag}(u,u^{-1}),\qquad
 R(w)=\begin{pmatrix}0&-w\\w^{-1}&0\end{pmatrix}.
\]
These are real determinant-one lifts of the projected \(t\), an actual nonidentity translation of \(D\) (\(u=\lambda^m,\ m\ne0\)), and an actual reflection of \(D\) (\(w=w_0\lambda^j,\ j\in\mathbb Z,\ w_0>0\) fixed by the projected \(E\)), respectively. Here “reflection” is the abstract dihedral term; it is a plane half-turn, not a reversing plane isometry. These are exactly the \(D\) entries from the true normal form \(L^m E^e\). For a true \(k\)-pass relation \(t v_1\cdots t v_k=1\), the number of translation entries \(v_i\) is even by genuine parity.

The lifts of the two possible passage types may be taken as
\[
 C(u)=TD(u),\qquad P(w)=-TR(w)=
 \begin{pmatrix}s/w&aw\\a/w&sw\end{pmatrix}.
\]
Every entry of \(P(w)\) is strictly positive. The off-diagonal entries of \(C(u)C(v)\) are \(-as(u-u^{-1})/v\) and \(as(u-u^{-1})v\); they are nonzero and opposite in sign. Thus neither a cycle of only \(P\)'s nor a cycle consisting of a contiguous pair of \(C\)'s and one or more \(P\)'s can give the projective identity. The latter follows by comparing \(C(u)C(v)\) to the inverse of a strictly positive matrix, up to overall sign: both off-diagonal entries of that inverse have the same sign. One passage cannot give a relation since \(t\notin D\), and two are impossible by \(D\cap tDt=1\). At three passages, the only parity possibilities are no translations or two cyclically contiguous translations, both just excluded. These arguments also remove the all-reflection pattern and the two-contiguous-translation pattern at lengths four and five.

## 2. Exactly which four passages can close

The all-translation four-passage word is also impossible in the true group. With \(L'=tLt^{-1}\) it would give \(L'^i L^j L'^k L^\ell=1\) with all four exponents nonzero. The two axes are ultraparallel and share no endpoints. In an eigenbasis for one generator, each nonzero power of the other has both off-diagonal entries nonzero and their ratio is independent of that power: diagonalization gives each entry as a nonzero fixed multiple of \(\lambda^n-\lambda^{-n}\). Comparing the off-diagonal ratio in \(X^aY^bX^c=\pm Y^{-d}\) forces \(a=c\). Apply this first with \(X\) projecting \(L'\), then, after cyclic permutation, with \(X\) projecting \(L\). This gives \(i=k\) and \(j=\ell\). The actual word would then square the even element \(L'^iL^j\) to one. The true even subgroup has no nonidentity involutions: the projection has infinite cyclic kernel; every projected involution lies in a conjugate of the only order-two cone group, and above that cone the group is \(\langle t,h\rangle=C_2\times\mathbb Z\). The unique involution there is the odd \(t\). Thus \(L'^iL^j=1\) itself, impossible from the distinct projected axes of the nonzero powers. This step uses the true parity, not a claim that the projective quotient is torsion-free.

Only alternating reflection–translation at four passages remains. Write its projective lift as \(P(w)C(u)P(z)C(v)\), and put
\[
 J(w)=s^2/w+a^2w,\qquad H(w)=as(w+w^{-1}).
\]
Then \(P(w)C(u)=K(w)D(u)\) with
\[
 K(w)=\begin{pmatrix}H(w)&-J(w)\\J(w^{-1})&-H(w)\end{pmatrix}.
\]
Comparing the two diagonal entries in \(K(w)D(u)=\pm(K(z)D(v))^{-1}\) forces the minus sign, \(H(w)=H(z)\), and \(v=u^{-1}\). Thus \(z=w\) or \(z=w^{-1}\). The off-diagonal entries exclude \(z=w\), since it would force \(u=1\). In the other case both entries give the same exact condition
\[
                    u^2=\frac{J(w)}{J(w^{-1})}.                 \tag{1}
\]

In this last case the projective equality is sufficient for the actual relation. Indeed with \(V=tL^m t^{-1}\) and with \(e_w,e_z\) the true \(D\) involutions projecting to \(R(w),R(z)\), the original four-passage word is the conjugate by \(t\) of \(e_w V e_z V^{-1}\). The projected equality is exactly equality between the images of the two genuine involutions \(e_w\) and \(Ve_zV^{-1}\). Two actual involutions projecting to the same element differ by a power of the infinite central \(h\); squaring then shows that the power is zero. Hence the original word is the identity in \(\widehat B\).

Finally there are only finitely many candidates for (1), without bounding the original dihedral exponents by guesswork. Cyclically shift by two passages if needed to take \(w>1\). Because \(w\) and \(w^{-1}\) belong to the same actual centre register \(w_0\lambda^\mathbb Z\), one has \(w^2=\lambda^N\), \(N>0\) an integer. In fact \(N\) is odd: if even, \(L^{N/2}\) conjugates \(R(w^{-1})\) to \(R(w)\) projectively. Its conjugacy and that of \(V\) would differ by an element centralizing the projected \(R(w^{-1})\). This centralizer is the stabilizer of its centre in the orientation-preserving triangle group, whose order is exactly two (the other two cone orders are odd). It lies in the projected \(D\). It would follow that \(V\) belongs to the projected \(D\), impossible for its nonidentity translation along \(tA\). Moreover
\[
 \frac{a^2}{s^2}<\frac{J(w)}{J(w^{-1})}<1,\qquad
 w^{-2}<\frac{J(w)}{J(w^{-1})},
\]
so \(m<0\), \(0<|m|<\log(s/a)/\log\lambda\), and \(N>2|m|\). For each of those finitely many integers \(m\), equation (1) determines the only possible value
\[
                w^2=\frac{s^2-a^2\lambda^{2m}}{s^2\lambda^{2m}-a^2}.
\]
Check whether \(w\) and \(w^{-1}\) belong to the **actual** register and whether the displayed odd \(N\) condition holds. These tests and all equalities are exact. In standard triangle coordinates the matrices have real algebraic entries, since the triangle is determined by the three rational multiples of \(\pi\); its side normals can be constructed from their algebraic Gram matrix. Normalizing \(A,t\) above uses real algebraic eigenvectors and positive square roots. Thus the bound on \(|m|\) can be checked by successive exact powers of \(\lambda>1\), without approximating logs, and membership in \(w_0\lambda^\mathbb Z\) by exact comparison with the monotonically ordered powers until they bracket the candidate. The actual marked words are evaluated before making any of these tests.

This gives the complete four-passage decision. At five passages, the all-reflection pattern and the pattern with exactly two cyclically adjacent translations were removed in §1; two **nonadjacent** translations and four translations are left to the marked angle theorem's exact knapsack test. A surviving short relation is not a finite-original result.
