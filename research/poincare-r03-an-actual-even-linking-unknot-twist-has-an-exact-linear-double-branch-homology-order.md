# An actual even-linking unknot twist has an exact linear double-branch homology order

**R571 — actual marked replacement.** Supply an actual knot \(K\) and an actual disk-framed unknot \(J\subset Q\setminus K\) in an oriented integral homology sphere, with \(\operatorname{lk}(J,K)\) even. Write \(W_q\) for the genuine double cyclic branched cover of the actual knot after \(1/q\) twist on \(J\), with \(W_0\) the original cap. Put \(D=|H_1(W_0;\mathbb Z)|\), a positive odd integer. There is a signed, actual integral coefficient \(A\) read from the framed lifted longitude such that
\[
                    |H_1(W_q;\mathbb Z)|=|D+2Aq|\qquad(q\in\mathbb Z).
\]
If \(A\ne0\), preservation of the actual whole branch group requires either \(q=0\) or the unique candidate \(q=-D/A\). Any such nonzero \(q\) is an odd divisor of \(D\). If \(D=p\ge13\) is prime, the actual original **whole** group is finite, and the actual two-lift drilled exterior is hyperbolic, the only possible nonzero row for \(A\ne0\) is \(q=-D/A=\pm1\), using [the actual two-cusp geometric window](poincare-r03-an-actual-even-linking-twist-over-a-hyperbolic-two-cusp-cover-has-at-most-twelve-finite-branch-rows.md). Without those extra hypotheses, only the algebraic divisor statement is made. When \(A=0\) every order is the same, with no inference that any nonzero \(q\) preserves the whole group.

## 1. The actual rational lattice and the integral signed coefficient

For any actual knot in an integral homology sphere its genuine double branch has no mod-two first homology. One way to see this is the ordinary infinite cyclic exterior computation: if \(M\) is its actual integral Alexander module and \(f=t^2-1\), the actual ordinary cover has \(M/fM\) plus its genuine meridian summand; the genuine branch meridional disk kills precisely the latter. This computation does not use a symmetry: the cyclic cover chain sequence gives \(0\to M/fM\to H_1(\text{ordinary cover})\to\mathbb Z\to0\), the last map being the winding divided by two, split by the true lifted meridian. The standard square Seifert presentation of the actual Alexander module is annihilated by its determinant \(\Delta\) with \(\Delta(1)=1\). Over \(\mathbb F_2[t^{\pm1}]/(f)\) we have \(f=(t-1)^2\), so \(\Delta\) is a unit and the actual branch quotient has zero mod-two homology in degree one. Its integral first homology is finitely generated, hence finite of odd order. In particular the true \(W_0\) is a rational homology sphere and \(H_2(W_0;\mathbb Z)=0\) by ordinary integral duality.

In the actual even-linking ordinary cover, the two genuine lifted \(J\) tubes have degree one and actual markings \((\mu_\pm,\lambda_\pm)\) pulled back from \((\mu_J,\lambda_J)\), as in [the actual twice-lifted filling proof, §1](poincare-r03-an-actual-even-linking-twist-over-a-hyperbolic-two-cusp-cover-has-at-most-twelve-finite-branch-rows.md#1-the-actual-lifts-and-their-common-marked-shape). This marked covering statement does not use hyperbolicity. Let \(E\) be their actual exterior in \(W_0\) and \(G=H_1(E;\mathbb Z)\). Excision in the genuine pair \((W_0,E)\) gives the two ordinary relative disk classes in degree two and zero in relative degree one. The pair sequence yields
\[
 0\longrightarrow\mathbb Z\langle\mu_+,\mu_-\rangle
       \longrightarrow G\longrightarrow H_1(W_0;\mathbb Z)\longrightarrow0 .
\]
Thus the two actual meridians are a rational basis. The true deck involution exchanges the two lifted oriented basis pairs **with no extra sign** when they are both pulled back from the same fixed oriented downstairs basis. Write the two longitude columns in the meridian basis as \((a,b)^t,(b,a)^t\). The actual continuous branched projection \(E\to Q\setminus\operatorname{int}N(J)\) sends both meridians to \(\mu_J\) and both longitudes to \(\lambda_J\). Downstairs the preferred disk-framed longitude has zero homology, while the true meridian generates infinite cyclic homology. Thus \(a+b=0\) and the longitude matrix is exactly
\[
                  S=\begin{pmatrix}a&-a\\-a&a\end{pmatrix}.
\]
The quotient in the actual exact sequence has order \(D\), so multiplying every element of \(G\) by \(D\) lands in the displayed meridian sublattice. In particular \(A=Da\in\mathbb Z\), with sign measured by the prescribed oriented basis and \(1/q\) convention. This is the promised signed coefficient.

## 2. Fill the two actual slopes and compare orders

The exact reciprocal filling upstairs kills the two actual columns \(\mu_\pm+q\lambda_\pm\). In the rational meridian basis their determinant is
\[
                       \det(I+qS)=1+2aq .
\]
Let \(T=\operatorname{Tor}G\). The initial meridian subgroup meets \(T\) trivially, so its image in the free lattice \(G/T\) has index \(D/|T|\), by the actual displayed exact sequence. The new determinant is nonzero, because \(D(1+2aq)=D+2Aq\) is odd. Therefore the new two columns also generate a subgroup meeting \(T\) trivially, and its projected index in \(G/T\) is the old index times \(|1+2aq|\), by the ordinary ratio of lattice covolumes in the same real vector space. The actual filled first homology quotient includes the same \(T\) as a subgroup, and has order
\[
                   |T|\frac D{|T|}\,|1+2aq|=|D+2Aq|.
\]
This accounts for the torsion of the genuine drilled exterior; no splitting of its integral meridian lattice was assumed.

If the whole group is preserved, its abelianization has the same order \(D\). The equation \(|D+2Aq|=D\) gives \(Aq=0\) or \(Aq=-D\). With \(A\ne0\) the latter supplies the only nonzero possibility, and any integral solution divides the odd \(D\), so is odd. For \(D=p\ge13\) the divisor options are \(|q|=1,p\). If the original whole group is finite and the two-cusp drilled exterior is hyperbolic, the actual geometric window bounds \(|q|\le11\) for any such finite recipient, leaving \(|q|=1\) only. In every case this remains a necessary, not sufficient, test for a genuine finite-group replacement. \(\square\)
