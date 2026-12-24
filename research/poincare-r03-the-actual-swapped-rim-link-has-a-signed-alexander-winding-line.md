# The actual swapped-rim link has a signed Alexander winding line

Keep the fixed supplied marked one-cusp exterior \(L^-=E(J\cup\gamma)(\lambda_\gamma)\) of the actual nonunit swapped chart from [the genuine drilled cycle](poincare-r03-the-actual-swapped-rim-link-has-a-one-cusp-zero-filling-with-a-marked-pants-circle-vertex.md). Use its actual remaining directed pair \((a,\lambda_\rho)\), with \(a=\pm\mu_J\) the true circle-fibre slope, and the signs for which the reciprocal phase is \(a+j\lambda_\rho\). For a genuine primitive \(p a+q\lambda_\rho\), write \(L^-_{p,q}\) for its actual filling. Let \(\chi\) be the genuine integral cycle character dual to the capped swapped torus; it remains onto in all these fillings. There is one integer \(A\), with \(|A|=d_0d_1\) for the two actual page-piece incidence determinants specified below, such that the first homology of its infinite cyclic cover has a square integral Laurent presentation of determinant
\[
                   p+qA(T+T^{-1}-2)
\]
up to the usual Laurent unit. This is the order of the marked torsion module when nonzero, and means the module has positive Laurent rank if the determinant vanishes. In particular, for the actual opposite \(X_j\) and its true \(\gamma\) knot the normalized Alexander polynomial is exactly
\[
                \Delta_{\gamma\subset X_j}(T)=1+jA(T+T^{-1}-2).
\]
For every \(j\ne0\) the same actual \(\gamma\) has genus one. In particular it is not fibred at any \(|j|>1\); at \(|j|=1\) fibredness would require \(d_0=d_1=1\), with no converse asserted. There is no claim that either \(d_i\) is nonzero, that a continued original is finite, or that an original splitting simplifies.

## 1. Build the marked integral presentation

Use the actual graph with vertices \(M_0,M_1,W^-=P_{0,3}\times S^1\) and three torus seams. Write \(T_*\) for the actual \(M_0\)-to-\(M_1\) capped \(F_*\) torus, and \(O_i\) for the actual outer torus between \(M_i\) and \(W^-\). Travel once along the actual cycle so as to cross \(T_*\) positively. Its character kills all three piece groups; in particular it kills the actual remaining peripheral pair and extends across every filling. This is also the actual \(\gamma\) meridional character when \(p=1\): its old true \(\mu_\gamma\) is distance one from the meridian of the \(\gamma\)-zero filling torus and is represented there by a curve following its actual dual core once. That core crosses the real disk capping \(F_*\) once, so sees the integral dual of \(T_*\), up to the direction fixed above.

Each \(M_i=G_i[\gamma]\) has integral \(H_1=\mathbb Z^2\) because its actual handle relator is the commutator of the two old punctured-torus generators; \(H_1(W^-)=\mathbb Z^3\). Choose integral bases and let \(A_i\) be the \(2\times2\) inclusion matrix of \(T_*\) into \(M_i\); let \(B_i,C_i\) be the two endpoint matrices of \(O_i\) into \(M_i,W^-\), respectively, taking their columns in the same actual \(O_i\) basis. Thus \(B_i\) has size \(2\times2\) and \(C_i\) has size \(3\times2\). The two absolute determinants for \(M_i\) agree:
\[
                             d_i=|\det A_i|=|\det B_i|.
\]
Indeed for an integral basis of \(H^1(M_i)\) the signed degree of its cup product restricted to one oriented torus is the corresponding determinant, with signs determined by the chosen bases. The evaluations on the two outward boundary tori add to zero, since their homology classes sum to zero in \(M_i\) as the boundary of its relative fundamental class. This is an equality of actual torus maps and permits \(d_i=0\).

Let \(h,\ell\) be the column vectors of the true cusp classes \(a,\lambda_\rho\) in \(H_1(W^-)\). The remaining cusp fibre is exactly \(h\). Its \(\ell\) projects to a generator of that boundary circle of the actual pants base because the two slopes have distance one. Each \(C_i\) consists, after a unimodular change of its two columns, of the same fibre up to sign and one vector projecting to its own distinct base boundary generator. Two distinct oriented boundary classes in \(H_1(P_{0,3};\mathbb Z)\) are an integral basis. Consequently
\[
                     \big|\det[C_i,\ p h+q\ell]\big|=|q|
\]
for either actual \(O_i\), including when \(q=0\). There is no need to assume any chosen section of \(W^-\) preserves the full old torus framing.

Put \(\Lambda=\mathbb Z[T,T^{-1}]\). The actual cycle covering has one copy of each vertex and edge per sheet; all three vertex and edge characters are zero. Choose the sheet access so the two \(O_i\) edges have no shift and the \(T_*\) gluing alone advances by \(T\). On \(H_0\) the incidence map of this actual lifted graph has zero kernel over \(\Lambda\): the two zero-shift edges identify the three vertex coordinates and the remaining incidence gives \(T-1\), a non-zero-divisor. Hence the degree-one Mayer–Vietoris map presents \(H_1\) of the actual unfilled cover. Filling its true remaining cusp adds an ordinary 2-handle on \(p a+q\lambda_\rho\) in every sheet and then 3-handles, killing precisely its column in \(H_1\). This uses that the corresponding cusp groups have zero \(\chi\), so each component of the lifted filling cap is ordinary. Sorting the vertex rows as \(M_0,M_1,W^-\), the resulting square presentation is
\[
 \begin{pmatrix}
 T A_0&B_0&0&0\\
 -A_1&0&B_1&0\\
 0&-C_0&-C_1&p h+q\ell
 \end{pmatrix}.
\]
Choosing opposite true gluings merely changes bases or inverts the fixed \(T\); no varying deck choices are made across fillings.

## 2. Normalize with the actual meridional fill and read the obstruction

Call the determinant \(D_{p,q}(T)\). It is homogeneous linear in \(p,q\) and polynomial of degree at most two in \(T\). Its constant and quadratic coefficients, in absolute value, are both \(|q|d_0d_1\): for the constant term the first edge is entirely on the \(M_1\) rows, then \(B_0\) must supply the whole \(M_0\) rows, leaving \(C_1\) and the fill column. For the quadratic term the entire first edge supplies the \(M_0\) rows, leaving \(B_1\) and \(C_0\) with the fill column. These are actual block determinants even if either vanishes. At the true meridional fill \((p,q)=(1,0)\), both extremes vanish and the actual \(S^1\times S^2\) has trivial \(H_1\) in its generator cover. The determinant is therefore \(\pm T\). Choose one common sign of the presentation to make \(D_{1,0}=T\).

For every integer \(j\), \(L^-_{1,j}\) is the actual zero surgery on \(\gamma\) in the integral homology sphere \(X_j\). Its \(H_1=\mathbb Z\) and the marked cycle is its primitive generator, as just checked. Evaluating the presentation at \(T=1\) now presents the quotient by the ordinary graph \(\mathbb Z\) summand, by the degree-zero part of the same Mayer–Vietoris sequence; this quotient is zero. Thus \(D_{1,j}(1)=\pm1\) for all \(j\). Since \(D_{1,j}(1)=1+jD_{0,1}(1)\), one has \(D_{0,1}(1)=0\). The module of the \(\gamma\)-zero surgery in this genuine \(\mathbb Z\)-cover is the knot's ordinary Alexander module: the attached preferred longitude lifts to the boundary of a lift of its true oriented Seifert surface. Hence the usual reciprocity for the Alexander polynomial of a knot in an integral homology sphere applies to \(D_{1,1}\). If \(d_0d_1=0\), both extremal coefficients are zero and \(D_{0,1}=0\). Otherwise the extremal coefficients of \(D_{1,1}\) are nonzero, and reciprocity centered at degree one gives equality including sign of its constant and quadratic coefficients. It follows that \(D_{0,1}=A(T-1)^2\) with \(|A|=d_0d_1\), and \(T^{-1}D_{p,q}=p+qA(T+T^{-1}-2)\) exactly. For arbitrary \(p,q\) this is an order in the fixed cycle direction, not a claim that every filling is a zero surgery on a knot in a homology sphere.

The same actual embedded \(F_*\) persists through every inner modification because its genuine collar and augmentation avoid the deep \(\rho\) tube. Hence each genuine \(\gamma\subset X_j\) has genus at most one. For \(j\ne0\) its actual zero filling is irreducible by the all-slope graph theorem. A disk-bounding \(\gamma\) would be an unknot in a genuine ball and its preferred zero would introduce a nonseparating sphere from \(S^1\times S^2\), impossible. So the genus is exactly one. A genus-one fibred knot has breadth two and monic Alexander polynomial, by the determinant of \(T I\) minus the actual fibre monodromy on its rank-two homology. If \(A=0\) the polynomial is \(1\); if \(A\ne0\) its two extreme coefficients have absolute value \(|j|\,|A|\). These facts give the claimed nonfibredness and the exact unit-phase necessary condition, without any genus or fibre claim about the original restoring knot.
