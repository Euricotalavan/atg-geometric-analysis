# Every actual two-torus-knot fibre–meridian splice has an explicit absolutely irreducible three-dimensional representation

**R605 — actual linear representations of a supplied closed recipient, not a surgery existence claim.** Let \(P=X\cup_T Y\) be the genuine fibre–meridian splice of two nontrivial torus-knot exteriors in known spheres, with actual meridians, preferred longitudes and regular fibres. Then \(\pi_1(P)\) admits an absolutely irreducible representation into \(\mathrm{SL}_3(\overline{\mathbb Q})\), with noncyclic projective image. Nevertheless every homomorphism \(\pi_1(P)\to\mathrm{PSL}_2(\mathbb C)\) has cyclic image. In particular complex projective dimension three, in this sense, is the first dimension in which the actual splice has a noncyclic representation. No faithfulness, finite image, or existence of a surgery realizing \(P\) is asserted.

## 1. An actual meridian can be assigned prescribed distinct eigenvalues with central fibre \(-I\)

Use the actual presentation of the positive torus-knot bank with coprime cone orders \(p,q\ge2\),
\[
                  G=\langle A,B\mid A^p=B^q\rangle,\qquad
                  f=A^p=B^q,\qquad \mu=A^{-r}B^v,\quad pv-qr=1.
\]
The presentation and true meridian word are [Kitano–Morifuji, *Twisted Alexander polynomials for irreducible SL(2,C)-representations of torus knots*, §3, printed p.398, physical p.4](https://www.numdam.org/item/ASNSP_2012_5_11_2_395_0.pdf#page=4). The central generator \(A^p=B^q\) is the actual oriented regular fibre up to inversion, from the two exceptional-solid-torus core presentations of the Seifert bank (the fibre meets their meridional disks \(p,q\) times respectively). Equivalently, it is central since it commutes with the two generators, and its quotient is the centre-free \(C_p*C_q\); the genuine regular fibre generates the same centre by the actual Seifert exact sequence. A marked mirror or reversal changes the chosen true peripheral elements only by signs and simultaneous conjugacy for this argument. In all cases \([f]=D[\mu]\) in the actual \(H_1(G;\mathbb Z)=\mathbb Z[\mu]\), with signed product \(|D|=pq\).

For an algebraic \(x\ne0,\pm1\) such that \(x^D\ne-1\), there is a bank representation into \(\mathrm{SL}_2(\overline{\mathbb Q})\) with \(f=-I\) and meridian eigenvalues \(x,x^{-1}\), irreducible over \(\mathbb C\). Indeed set \(a_0=e^{\pi i/p}\), \(b_0=e^{\pi i/q}\), \(w=b_0+b_0^{-1}\) and
\[
 A_0=\begin{pmatrix}a_0&0\\0&a_0^{-1}\end{pmatrix},\qquad
 B_z=\begin{pmatrix}z&1\\ z(w-z)-1&w-z\end{pmatrix}.
\]
The actual relator holds: \(A_0^p=B_z^q=-I\), because \(B_z\) has characteristic polynomial with distinct roots \(b_0,b_0^{-1}\). The coefficient of \(B_z\) in the linear Cayley–Hamilton expression for \(B_z^v\) is
\[
           c_v=\frac{b_0^v-b_0^{-v}}{b_0-b_0^{-1}}\ne0.
\]
Here \(v\) is coprime to \(q\); similarly \(r\) is coprime to \(p\). Hence the trace of \(A_0^{-r}B_z^v\) is affine in \(z\) with nonzero coefficient \(c_v(a_0^{-r}-a_0^r)\). Choose its algebraic \(z\) to set that trace equal to \(x+x^{-1}\), invariant under inversion of the genuine meridian. If there were an invariant complex line, its character would be a homomorphism to \(\mathbb C^\ast\), thus factor over the actual abelianization. The fibre would act on it by \(x^{D}\) or \(x^{-D}\), neither equal to \(-1\). This contradicts \(f=-I\) and proves irreducibility. Distinct eigenvalues let us choose an algebraic bank basis in either meridian eigenvalue order.

## 2. Two genuine overlapping blocks give the actual rank-three representation

Use the physical fibre–meridian gluing to write \(\mu_X=f_Y,\ \mu_Y=f_X\) for the actual peripheral elements after coherent base paths and oriented generators. The two possible signs for the exchanges are equal because the torus map reverses boundary orientation in the \((\mu,f)\) bases. If both are negative, reversing both preferred curves and the oriented fibre on one bank gives the written convention. Write \([f_X]=L[\mu_X]\), \([f_Y]=U[\mu_Y]\); the two signed products satisfy \(|L|,|U|\ge6\).

Choose algebraic nonzero \(s,t\) with
\[
                  s^2t^U=-1,\qquad t^2s^L=-1,\qquad s^6\ne1,\quad t^6\ne1.
\]
The monomial map with exponent matrix \(\begin{pmatrix}2&U\\L&2\end{pmatrix}\) on \((\mathbb C^\ast)^2\) is surjective with kernel of order \(|LU-4|\) by integral Smith normal form; every preimage of \((-1,-1)\) has root-of-unity coordinates (also see the adjugate powering relations). There are \(|LU-4|\ge32\) solutions. Each fixed \(s\) allows at most two \(t\), by the second equation, so at most 12 solutions have \(s^6=1\); interchanging roles gives at most 12 with \(t^6=1\). Thus the required choice exists.

Take \(x=s^3\) in the \(X\) bank and \(y=t^{-3}\) in \(Y\). Neither is \(\pm1\), and
\[
                         x^L=-t^{-6}\ne-1,\qquad y^U=-s^6\ne-1.
\]
Use the rank-two representations of §1 with ordered meridian diagonal entries \(x,x^{-1}\) and \(y,y^{-1}\) respectively. On \(\mathbb C^3\), put the \(X\) representation on coordinates \(1,2\), multiply that block by the true abelian character \(s^{\ell_X(g)}\) with \(\ell_X(\mu_X)=1\), and give coordinate \(3\) the character \(s^{-2\ell_X(g)}\). Put the \(Y\) block on coordinates \(2,3\), multiply by \(t^{\ell_Y(g)}\), and give coordinate \(1\) the character \(t^{-2\ell_Y(g)}\), with genuine \(\ell_Y(\mu_Y)=1\). Both determinants are one. Directly using the actual fibre exponents in these two true characters gives the peripheral matches
\[
 \rho_X(\mu_X)=\mathrm{diag}(s^4,s^{-2},s^{-2})=\rho_Y(f_Y),\qquad
 \rho_Y(\mu_Y)=\mathrm{diag}(t^{-2},t^{-2},t^4)=\rho_X(f_X).
\]
For instance \(\rho_Y(f_Y)=\mathrm{diag}(t^{-2U},-t^U,-t^U)\). The marked pairs \((\mu_X,f_X)\), \((\mu_Y,f_Y)\) are genuine bases of their boundary torus groups, so the two matches give a homomorphism of the actual van Kampen amalgam and not only its homology.

The two displayed commuting matrices have three distinct joint eigencharacters: the \(s^6\) distinction separates coordinate \(1\) from the others, and the \(t^6\) distinction separates coordinate \(3\). Each simultaneous coordinate projection is a polynomial in them. Thus a subspace invariant under the actual representation is a sum of coordinate lines. The genuine irreducibility on coordinates \(1,2\) forces either both or neither of those two lines; irreducibility on \(2,3\) does the same there. Consequently the full representation is irreducible over \(\mathbb C\), hence absolutely irreducible over the algebraic coefficient field after adjoining all entries. Its projective image cannot be cyclic: a scalar extension of a cyclic projective group is contained in scalar multiples of powers of one matrix and preserves a complex eigenline.

## 3. Rank two cannot give a noncyclic projective image

For completeness, this can be checked directly on the actual same splice. Any projective bank representation lifts to \(\mathrm{SL}_2(\mathbb C)\): lift the two cone generators arbitrarily; their common-power relation is satisfied up to sign, and because at least one of \(p,q\) is odd, changing that lift's sign corrects the relation. If the projective fibre is nonidentity, the lifted fibre is nonscalar and lies in the centre of the lifted bank image. The centralizer in \(\mathrm{SL}_2(\mathbb C)\) of any nonscalar \(2\times2\) matrix is abelian, also in the Jordan case (the commutant sits in the algebra generated by that matrix). The bank image is then cyclic, generated by its actual meridian because of its true abelianization. If one bank has nontrivial projective fibre, it therefore has nontrivial projective meridian, and the other bank's fibre is that meridian. Both banks have cyclic image, and their genuine gluing identifies the second meridian with a power of the first. If both fibre images are trivial, so are both meridian images; the actual knot meridians normally generate their groups, hence both bank images are trivial. This establishes the asserted exact contrast. \(\square\)
