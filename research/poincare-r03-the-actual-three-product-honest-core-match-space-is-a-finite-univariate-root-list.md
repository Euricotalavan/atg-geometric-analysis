# The actual three-product honest core-match space is a finite univariate root list

Keep the supplied genuine three-product switched chart and the [actual two-generator quotient](poincare-r03-the-actual-honest-three-product-core-match-quotient-eliminates-its-sleeve-in-the-two-old-handlebody-generators.md), \(n=3\) or \(5\), with its exact three relator words written in the actual old book basis \(h,z\) of the [central-binding theorem](poincare-r03-the-genuine-old-order-three-binding-has-central-cube-in-every-nontrivial-honest-switched-core-match.md). Let \(L\) be the maximum number of \(z^{\pm1}\) letters in those actual relator words. Then the entire honest \(SU(2)\) character space of the original with the genuine preferred longitude killed consists of the trivial character and **at most \(2L\) nontrivial characters**, with an exact computation of the latter by two finite lists of real roots of polynomials in \(\mathbb Q(\sqrt3)[t]\). Among these, there are at most eight possible nontrivial finite-image characters, all others being dense. This is a finite and effective description for the supplied actual words, not a uniform bound on \(L\), a nontrivial realization theorem, or a reduction of an arbitrary original to this geometry.

## 1. Exact real polynomial reduction for the old generator pair

Write the three actual relator words after the genuine elimination as \(r_j(h,z)\), \(j=1,2,3\), with each equality written as a word equal to \(1\). Their old free basis is precisely the genuine first page foot and third-binding core \(h,z\), not a new basis selected according to a representation. The preceding marked central-binding theorem gives the following normal forms for **all** nontrivial characters, with no separate finite-image hypothesis:
\[
             H=\mathbf i,\qquad
             Z_0=s/2+(\sqrt3/2)(t\,\mathbf i+u\,\mathbf j),
      \qquad s\in\{\pm1\},\quad -1<t<1,\quad u=\sqrt{1-t^2}>0 .
\]
In this normal form the real \(h,z\) values determine the entire actual matched character, and different \((s,t)\) give distinct characters. Conversely such a pair satisfying the actual quotient relators gives a nontrivial honest representation of that quotient (since \(H\) is pure), hence its unique genuine original match.

For a fixed sign \(s\), evaluate each actual \(r_j\) as a product of symbolic quaternions in the two real variables \(t,u\) with coefficients in \(\mathbb Q(\sqrt3)\). Inverting unit quaternions uses their linear conjugation: use \(H^{-1}=-\mathbf i\) and \(Z_0^{-1}=s/2-(\sqrt3/2)(t\mathbf i+u\mathbf j)\), since the actual parameters have \(t^2+u^2=1\). Thus each coefficient is a polynomial of total degree at most the \(z\)-letter count of that relator. Conjugation by \(\mathbf i\) fixes \(H\) and sends \(Z_0(t,u)\) to \(Z_0(t,-u)\). This holds in the actual symbolic polynomial word as well (using the same linear inverse expressions). It follows that the coefficients along \(1,\mathbf i\) are even in \(u\), and the other two, along \(\mathbf j,\mathbf k\), are odd in \(u\). Replace every even power of \(u\) by the corresponding power of \(1-t^2\). For the odd coefficients first factor out \(u\), then make the same replacement. The actual relator value becomes, on the indicated circle,
\[
       A_{js}(t)+B_{js}(t)\mathbf i
             +u\,C_{js}(t)\mathbf j+u\,D_{js}(t)\mathbf k ,
\]
where the four univariate coefficients lie in \(\mathbb Q(\sqrt3)[t]\), and have degrees at most \(L,L,L-1,L-1\), respectively whenever the corresponding polynomial is nonzero. This follows since each replacement \(u^{2k}\mapsto(1-t^2)^k\) does not increase the original total degree. Because the admissible \(u\) is strictly positive, the exact three relator conditions are the finite list of univariate polynomial equations
\[
        A_{js}(t)-1=B_{js}(t)=C_{js}(t)=D_{js}(t)=0
          \qquad (j=1,2,3).
\]
No endpoint division or complex-angle condition is substituted for these real equations.

For **each** sign at least one polynomial among the \(A_{js}-1,B_{js}\) is nonzero, in fact some member of their list is nonzero at \(t=1\). If not, set \(t=1,u=0\) in the symbolic relators as before division: every actual relator equals \(1\), giving a true representation of the perfect \(\Pi_n\) by two commuting matrices \(H,Z_0\). Its image is abelian yet \(H=\mathbf i\ne I\), a contradiction. The same argument at \(t=-1\) ensures there is no actual endpoint solution. In particular no sign yields an identically vanishing system or an unaccounted interval of characters, even if other relators are redundant.

Compute in \(\mathbb Q(\sqrt3)[t]\) the greatest common divisor of the listed polynomials for each \(s\), ignoring identically zero entries and taking an arbitrary common nonzero scalar normalization. There is at least one nonzero member, so the gcd has degree at most \(L\). Its distinct real roots in \((-1,1)\) are **exactly** the actual admissible parameters. A nonzero constant gcd gives no roots. Real algebraic polynomial root isolation over this explicit real number field is an exact finite procedure, and the displayed normal form yields the true matrices for each root, using the positive square root of \(1-t^2\). The two signs therefore give at most \(2L\) distinct nontrivial matched original characters in total. The trivial character is separate from this pure-\(h\) family. All statements concern the full character set, not a multiplicity of polynomial roots, a formal perturbation count, or a claim that every original representation kills \(\lambda_\gamma\).

## 2. Mark the finite-image roots and all other dense roots

For each realized nontrivial character the image is perfect, and as already proved it is either a full binary icosahedral subgroup or dense in \(SU(2)\). In the finite case its projective images of \(H,Z_0\) have exact orders \(2,3\) and generate \(A_5\). The projective order of their product must be \(5\): the other allowed projective orders are \(1,2,3\). Order \(1\) contradicts the different generator orders. If its order is \(2\), the group on those two generators is a quotient of the triangle group \((2,3,2)\cong S_3\); if \(3\), it is a quotient of \((2,3,3)\cong A_4\). Neither can be \(A_5\). The displayed normal form has
\[
                         \operatorname{tr}(H Z_0)=-\sqrt3\,t .
\]
The four possible signed traces of the binary lifts of projective order-five rotations are
\[
              \pm\phi,\quad \pm\phi^{-1},\qquad
                            \phi=(1+\sqrt5)/2.
\]
Thus the only finite-image points on each exact sign list are
\[
                          t=\pm\phi/\sqrt3,\quad
                          t=\pm\phi^{-1}/\sqrt3 .
\]
They all lie in \((-1,1)\), so at most eight nontrivial finite-image candidates are possible across both signs.

Conversely if any one of these exact numbers is a realized root, the corresponding projective product has order five, by the same angle calculation. Its projective subgroup is generated by two elements of orders \(2,3\) with product order \(5\), so is a quotient of the finite spherical triangle group \((2,3,5)\cong A_5\). It must be all of \(A_5\), by its nontrivial elements and simplicity (or the generator orders and finite subgroup divisibility). Since the actual binary group contains \(H^2=-I\), it is precisely the binary inverse image. Thus these eight tested values are the exact possible finite-image sector, not just necessary traces; every other realized root gives dense image. These standard spherical triangle presentations concern only abstract rotation groups and use no recognition of a closed 3-manifold. The root algorithm decides the nontrivial matched sector and distinguishes dense from finite image for each one, without deciding either existence or recognition of the original itself.