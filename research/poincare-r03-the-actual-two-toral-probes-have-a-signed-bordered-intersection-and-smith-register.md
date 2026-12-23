# The actual two toral probes have a signed bordered intersection and Smith register

Let \(M=A\cup_\Sigma B\) be an actual integral homology sphere with an actual distance-three toral chart: each supplied system of \(g-1\) genuine disjoint disks cuts its own bank to a solid torus, and the two middle curves \(c_1,c_2\) of the genuine closest path miss the respective whole systems. Use [the supplied higher-genus chart](poincare-r03-a-supplied-distance-three-opposite-cosystem-gives-two-short-actual-toral-cap-slopes.md) or [its genus-two version](poincare-r03-an-actual-genus-two-distance-three-geodesic-carries-a-short-marked-four-holed-sphere.md). Let \(W\) be the same actual exterior of the two retained cores. Complete the two actual cut systems to old meridian systems \(\alpha_1,\ldots,\alpha_g\) of \(A\) and \(\beta_1,\ldots,\beta_g\) of \(B\) by their true restoring meridians \(\alpha_g=\delta_A,\beta_g=\delta_B\) on the two cut tori. Rim markings on \(\Sigma\) are understood through the real spots and original product collars.

Orient \(\Sigma\) as \(\partial A\). Write
\[
 P=(\alpha_i\cdot\beta_j)=
 \begin{pmatrix}D&d\\ e^T&h\end{pmatrix},
 \quad
 p_i=\alpha_i\cdot c_2,\quad q_j=c_1\cdot\beta_j\quad(i,j<g),
 \qquad w_A=\alpha_g\cdot c_1,\quad w_B=c_2\cdot\beta_g .
\]
Then \(\det P=\pm1\), \(|w_i|\) are exactly the two original restoring windings, and the signed linking of the actual paired cores is \(\ell=(P^{-1})_{gg}=\det D/\det P\) with the conventions below. If \(r_A,r_B\) are the old meridian-coordinate numerators of the two actual probes in their preferred bases, then the genuine probe–probe first homology has equivalent presentations
\[
 R=\begin{pmatrix}r_A&w_B\ell\\w_A\ell&r_B\end{pmatrix},
 \qquad
 P'=\begin{pmatrix}D&p\\q^T&0\end{pmatrix}.
\]
The first presentation has the two actual restoring meridian generators on \(W\); the second is the actual probe Heegaard diagram. In particular the signed equality is
\[
 \det P\,\bigl(r_A r_B-w_Aw_B\ell^2\bigr)=-q^T\operatorname{adj}(D)p .
\]
No cyclicity or simple connectivity of the alternate is assumed.

## 1. The literal old meridians and the signs of the two true longitudes

The true cut systems followed by their old solid-torus meridians are actual complete disk systems. The old integral sublattices they span in \(H_1(\Sigma)\) are complementary because \(M\) is an integral homology sphere, by Mayer–Vietoris, and their intersection pairing \(P\) is therefore unimodular. Before restoring, each retained compressionbody kills precisely its old first \(g-1\) disk classes in the Abelianization of the positive level. Thus
\[
 H_1(W)=H_1(\Sigma)/\langle\alpha_i,\beta_i:i<g\rangle
       =\mathbf Z\langle\mu_A,\mu_B\rangle,
 \qquad \mu_A=[\alpha_g],\quad\mu_B=[\beta_g].
\]
These are physical meridians of the two cores, not an unmarked choice of two generators. The formula also follows by presenting the same collar from the positive level by the actual two families of 2-handles; the remaining boundary components are the two true tori.

Orient each actual restoring core so the meridian from its written rim has linking \(+1\) with it. On the cusp use the corresponding oriented preferred longitude (zero linking with its own core; parallel to that core in its actual tube). The ordered pair (meridian, longitude) has positive intersection on the boundary of its solid torus oriented as part of \(M\). The compressed \(A\) surface has the original level orientation, whereas the compressed \(B\) surface with its outward boundary orientation has the opposite one. Consequently \(w_A=\alpha_g\cdot c_1\) on \(\Sigma\) and \(w_B=c_2\cdot\beta_g\) on \(\Sigma\) are exactly the signed longitude coefficients of the probes on their actual tori. Each \(\alpha_g\) or \(\beta_g\) can be represented away from the old disk feet on its true capped level. The pairings with the appropriate probe are unchanged by compressing, by rounding in the genuine product collars. The signed linking convention is the higher-genus version of [the actual preferred-longitude computation](poincare-r03-the-actual-genus-two-cap-line-is-the-preferred-longitude-of-its-residual-link-core.md).

For a direct marked calculation write any class as \((a,b)\) in the two old integral meridian bases. For \(c_1=(a^{(1)},b^{(1)})\), disjointness from the actual first \(A\)-system gives
\[
 P b^{(1)}=w_A \mathbf e_g.
\]
For \(c_2=(a^{(2)},b^{(2)})\), its disjointness from the first \(B\)-system similarly gives \(P^T a^{(2)}=w_B\mathbf e_g\). Here \(\mathbf e_g\) is the last unit vector. Put \(r_A=a_g^{(1)}\) and \(r_B=b_g^{(2)}\). In the quotient \(H_1(W)\) these are the own-meridian coefficients. To read the preferred linking number by the same argument, take the actual preferred longitude on the first capped torus, represented away from all its old feet, and carry it up to \(\Sigma\) off the first \(A\)-system. It has signed longitude coefficient \(+1\) and its own-meridian coefficient is zero by the preferred condition. Applying \(P b=\mathbf e_g\) gives its other-meridian coefficient \((P^{-1})_{gg}\). By the integral linking pairing of the actual homology-sphere link exterior, the coefficient of \(\mu_B\) is its linking with the second core, exactly the linking of the actual two cores. The same calculation on the opposite cap gives the identical \(\ell\). Thus the true probes have columns \((r_A,w_A\ell)^T,(w_B\ell,r_B)^T\) in \(H_1(W)\), and genuine filling takes their cokernel.

## 2. Exact determinant, the zero-linking case, and genus-two Smith divisibility

The two actual probe fillings replace only the last \(A\)-disk rim by \(c_1\) and the last \(B\)-disk rim by \(c_2\). On each retained compressionbody, attaching its genuine probe torus makes the capped slope a meridian, and the original real old \(g-1\) disks remain their co-cores. Thus the displayed two lists are actual complete disk systems of the alternate, not just lists of null classes. The actual \(c_1,c_2\) are disjoint; hence the last entry of the alternate pairing matrix \(P'\) is zero. The first homology presentation follows either from these actual disk systems or from the identical old level quotient
\[
 H_1(\Sigma)/\langle\alpha_i,\beta_i\ (i<g),c_1,c_2\rangle.
\]
For example, in the \(P'\)-presentation whose \(i\)-th coordinate is intersection with its \(i\)-th \(A\)-disk, the old \(\mu_A\) is represented by \((0,\ldots,0,-w_A)\); the old \(\mu_B\) has vector \((d,c_1\cdot\beta_g)\). This records the genuine meridians in both presentations.

To check the determinant sign, the ordered change of \(2g\) columns that replaces just \(\alpha_g,\beta_g\) by \(c_1,c_2\) has determinant \(\det R\), by eliminating all unchanged rows and columns with their matching indices. The old and new skew intersection matrices have the block forms \(\left(\begin{smallmatrix}0&P\\-P^T&0\end{smallmatrix}\right)\) and \(\left(\begin{smallmatrix}0&P'\\-(P')^T&0\end{smallmatrix}\right)\). Taking the top exterior power of the alternating form gives \(\det P'=\det R\,\det P\); the same Pfaffian sign \((-1)^{g(g-1)/2}\) occurs on each side. The bordered determinant is \(-q^T\operatorname{adj}(D)p\), including singular \(D\), by determinant expansion. This proves the stated signed equality.

If \(\ell=0\), \(R\) is diagonal in the two actual old meridian coordinates. In fact \(D\) then has rank \(g-2\): the invertible \(P\) forces this by bordering \(D\), and \(\det D=0\). Choose primitive right and left integral kernel vectors \(u,v\) of \(D\). The adjugate is \(\operatorname{adj}(D)=suv^T\) with \(s\) an integer: each column and row lies on its indicated primitive rational kernel line, and a primitive integral outer product has content one. Since \(\det P=-e^T\operatorname{adj}(D)d=\pm1\), the three integers \(s,e^Tu,v^Td\) all have absolute value one. Reading the older pairings gives
\[
 q^T u=r_A e^T u,\qquad v^T p=r_B v^T d.
\]
Indeed \(q^T\) consists of the first entries of \((a^{(1)})^T P\), and \(p\) of the first entries of \(P b^{(2)}\). Thus each separate diagonal integer is the signed indicated actual kernel charge. The answer includes zero numerators, using \(\mathbf Z/0=\mathbf Z\).

At \(g=2\), set \(k_A=|a\cdot c_2|\), \(k_B=|b\cdot c_1|\). By [the actual two-probe connected sum](poincare-r03-the-two-actual-distance-three-probe-fillings-give-a-marked-genus-one-connected-sum.md), the alternate's first homology is \(\mathbf Z/k_A\oplus\mathbf Z/k_B\), allowing zeros. Its first Smith divisor is therefore \(\gcd(k_A,k_B)\). The matrix \(P'\) above shows it is also \(\gcd(|a\cdot b|,k_A,k_B)\), and \(R\) shows it is \(\gcd(r_A,r_B,w_A\ell,w_B\ell)\) (nonnegative gcd). In particular \(\gcd(k_A,k_B)\) divides the actual \(a\cdot b\); if \(k_A=k_B=0\), Smith forces \(a\cdot b=0\) and \(R=0\). This is an exact necessary relation of the original marks, not a classification of the original closed group.
