# An actual Kobayashi case-four splitting with first homology of order two has an irreducible SU(2) representation

Let \(L=P_1\cup_{T_1}W\cup_{T_2}P_2\) be an actual [Kobayashi case (iv) torus decomposition, printed pp. 437–438 and 452–453](https://ir.library.osaka-u.ac.jp/repo/ouka/all/6170/ojm21_02_14.pdf#page=2) of an orientable closed irreducible manifold with \(H_1(L)=C_2\). The two actual tori are incompressible. Each \(P_i\) is the supplied disk-base two-cone Seifert piece. The actual \(W\) is the exterior of the supplied two-component two-bridge link \(K_1\cup K_2\) in the known \(S^3\). The true fibre of \(P_i\) is attached to the actual \(i\)-th meridian \(\mu_i\) of that link. Then \(\pi_1(L)\) has an irreducible \(SU(2)\) representation. The proof needs no hypothesis on the charge-two chart, on a rank or on the finite type of \(L\); it treats an actual decomposition with these true marked attachments.

Use the genuine \((\mu_i,\lambda_i)\) on \(T_i\), where \(\lambda_i\) is now the actual preferred **link** longitude. Write \(\ell=\operatorname{lk}(K_1,K_2)\), \(A_i=a_i b_i\) for the product of the actual two old cone orders, and \(t_i=|\operatorname{Tor}H_1(P_i)|\). Choose the actual free \(P_i\)-degree positive on its fibre and put
\[
                 \phi_{P_i}(\mu_i)=A_i/t_i,\qquad
                 \phi_{P_i}(\lambda_i)=q_i/t_i.
\]
Let \(\alpha_i\) be the true primitive null slope of \(P_i\), distinguished from the link longitude \(\lambda_i\).

## 1. Actual two cuts and exact near-side slope

For each \(i\), cut the real \(L\) only at \(T_i\), with the actual opposite side \(R_i=W\cup_{T_{3-i}}P_{3-i}\). The [actual single-torus lemma and extension, case (i), §1](poincare-r03-an-actual-kobayashi-case-one-splitting-with-first-homology-of-order-two-has-an-irreducible-su2-representation.md#1-true-integral-peripheral-images-and-representation-extension) applies to this genuine two-side decomposition: each side has \(b_1=1\), each true free boundary row is primitive, and its actual primitive free kernel slope vanishes integrally. The proof of that step uses only \(H_1(L)=C_2\), the orientations, and the connected single-torus boundaries. As in that theorem, the two cone rows make the positive degree of the genuine fibre \(A_i/t_i\), so the true leaf slope is
\[
                   \alpha_i=(q_i/t_i)\mu_i-(A_i/t_i)\lambda_i.
\]
In particular \(\gcd(q_i/t_i,A_i/t_i)=1\). The chosen link longitude is a section slope of the genuine \(P_i\)-fibration because it intersects its true fibre once.

In \(H_1(W)=\mathbb Z[\mu_1]\oplus\mathbb Z[\mu_2]\), the genuine link longitude classes satisfy \([\lambda_i]=\ell[\mu_{3-i}]\). In gluing one \(P_i\) to \(W\), choose an actual boundary element of free degree one, whose image splits the free summand, and eliminate that summand in Mayer–Vietoris. Its true torsion complement is retained (the boundary image intersects it trivially), and the only remaining relation from \(T_i\) is the genuine \(\alpha_i\)-row in \(H_1(W)\). In particular gluing both leaves gives
\[
                2=t_1t_2\left|
                   (q_1/t_1)(q_2/t_2)-\ell^2(A_1/t_1)(A_2/t_2)
                   \right|=\left|q_1q_2-\ell^2 A_1 A_2\right|.
\]
This is the genuine integral determinant, including the side torsion and the actual signs of the linking entries.

In the opposite side \(R_1\) alone, this same elimination gives its true marked homology
\[
 H_1(R_1)=\operatorname{Tor}H_1(P_2)
       \ \oplus\
   \frac{\mathbb Z[\mu_1]\oplus\mathbb Z[\mu_2]}
        {\langle (q_2/t_2)\mu_2-\ell (A_2/t_2)\mu_1\rangle}.
\]
Here \([\mu_1]\) is still its genuine boundary meridian class. In particular as soon as \(q_2\ne0\), the actual torsion order is
\[
     t_{R_1}=t_2\gcd\bigl(q_2/t_2,\ell A_2/t_2\bigr),
       \qquad
     |\phi_{R_1}(\mu_1)|=|q_2|/t_{R_1}.
\]
The last equality is the primitive degree of the first basis vector in a rank-one quotient by the indicated actual row. The equations hold with indices reversed. In fact \(q_1,q_2\ne0\): vanishing of either in the actual closed determinant would give \(\ell^2A_1A_2=2\), impossible since \(A_1,A_2\ge4\). Also \(t_{R_i}\mid 2\) by the genuine \(P_i,R_i\) single-torus determinant.

## 2. Nonzero linking: an actual Seifert cap on one leaf

Suppose \(\ell\ne0\). At least one genuine opposite degree \(|\phi_{R_i}(\mu_i)|\) is \(>1\). Indeed otherwise \( |q_{3-i}|=t_{R_i}\le2\) for both \(i\), and the true determinant would give
\[
                    \ell^2 A_1 A_2\le |q_1q_2|+2\le6,
\]
contrary to \(A_i\ge4\). Fix such an \(i\), and let \(\beta_i\) be the actual primitive null slope of \(R_i\) on \(T_i\). The actual fibre distance of \(\beta_i\) is \(\Delta(\beta_i,\mu_i)=|\phi_{R_i}(\mu_i)|>1\) since the row on \(T_i\) is primitive. Thus \(P_i(\beta_i)\) has its true sphere base with the two old cone orders and a third cone of order \(|\phi_{R_i}(\mu_i)|\). Its actual first homology order is \(2/t_{R_i}\in\{1,2\}\) by the true separating-torus determinant. [Sivek–Zentner, *A Menagerie of SU(2)-Cyclic 3-Manifolds*, Theorem 2.7](https://arxiv.org/pdf/1910.13270#page=8) gives an irreducible representation: the only exceptional triples \((2,4,4)\) and \((3,3,3)\) have integral Seifert homology determinants divisible by eight and nine, respectively, incompatible with this actual order. By the true torus extension, the cap's representation restricts to \(P_i\) and extends across the genuine \(R_i\) by an abelian degree character. It remains irreducible on \(L\).

## 3. Zero linking: true partial surgery in the known sphere

Suppose \(\ell=0\). The genuine determinant is \(q_1q_2=\pm2\). Reorder the actual components so that \(|q_1|=1,\ |q_2|=2\). Then \(t_1=1\) since \(t_1\mid q_1\), and \(t_2=1\) or \(2\). Each actual link component is unknotted: for a two-component two-bridge link each component contributes one trivial bridge arc in each of the two actual bridge balls. Hence \(\alpha_1=\pm\mu_1-A_1\lambda_1\) is a genuine signed reciprocal surgery on the actual unknot \(K_1\), giving the known \(S^3\) by its ordinary genus-one gluing. Denote this actual ambient by \(V\), and the carried second component by \(K'_2\). Its true knot exterior in \(V\) is the compact manifold \(B=W(\alpha_1)\) with remaining torus \(T_2\). The exterior is irreducible because it is a knot exterior in the known sphere. We verify that the actual remaining \(T_2\) is incompressible, rather than assuming \(K'_2\) nontrivial from the old link alone.

The tori \(T_i\) inject in \(W\) because they inject in the actual \(L\). There is no incompressible annulus in \(W\) spanning \(T_1,T_2\). Indeed its two true boundary slopes would be primitive and essential, and their homology classes in \(W\) agree up to sign. Since \([\lambda_1]=[\lambda_2]=0\) and the meridians form an integral basis, both actual slopes must be their true \(\lambda_i\). Extend the embedded annulus along separate standard longitudinal annuli in the actual removed tubes, joining it to the two real link cores (an isotopy in the tubes first straightens the boundary slopes). This produces an embedded annulus between \(K_1,K_2\) in the known \(S^3\). Such an annulus exhibits the link as two parallel curves on a ribbon along its core: shrink the ribbon by a literal isotopy of the embedded annulus and extend the isotopy. The core is unknotted, as it is isotopic to either actual boundary component. Its ribbon framing is the linking number of its two boundary push-offs, here zero. An unknot with framing zero has the standard 0-framed annular ribbon, whose two edges are the two-component unlink. The true boundary tori of the unlink exterior are compressible, contradicting the actual injections.

The actual \(W(\mu_1)\) is the exterior of the unknotted \(K_2\) in the known sphere, so its \(T_2\) compresses. [Ying-Qing Wu, *Incompressibility of Surfaces in Surgered 3-Manifolds*, Theorem 1, printed p. 271](https://homepage.math.uiowa.edu/~wu/papers/p07.pdf#page=1) says that if a boundary surface \(S\) off the filled torus is incompressible before filling, and no incompressible annulus joins \(S\) to the filled torus, any two slopes compressing it have distance at most one. Here the actual \(W\) is orientable, we fill the genuine \(T_1\), and \(S=T_2\) satisfies both exact hypotheses just proved. For this torus particular case one could also use [Culler–Gordon–Luecke–Shalen, *Dehn Surgery on Knots*, Theorem 2.4.4, printed p. 276](https://marc-culler.info/static/home/papers/CyclicSurgery.pdf#page=41), since either a cable space or the product would contain the forbidden spanning annulus. Since \(\Delta(\alpha_1,\mu_1)=A_1\ge4\), the genuine \(T_2\) is incompressible in \(B\). Thus \(K'_2\) is nontrivial.

On \(T_2\) the actual meridian is unchanged because its removed tube was not moved. Its actual \(\lambda_2\) remains nullhomologous after the first cap: already \([\lambda_2]=\ell[\mu_1]=0\) in \(W\), and the first cap kills \([\mu_1]\) and never kills \([\mu_2]\). Hence it is the genuine preferred longitude in the new \(S^3\), without a framing shift. The actual second slope is therefore \(\alpha_2=(q_2/t_2)\mu_2-(A_2/t_2)\lambda_2\), a true nonzero rational surgery of absolute value \(2/A_2\le 1/2\). The known ambient \(V=S^3\), nullhomologous knot, and actual irreducible boundary-incompressible exterior meet [Ghosh–Sivek–Zentner, Theorem 3.5](https://www.maths.dur.ac.uk/users/raphael.zentner/homology-rp3.pdf#page=14). It gives an irreducible \(SU(2)\) representation of \(W(\alpha_1,\alpha_2)\).

The restriction of this representation to the genuine \(W\) kills both actual \(\alpha_i\), and is still irreducible because the double-filled group is a quotient of \(\pi_1(W)\). At each true boundary, its restriction therefore agrees with the abelian degree extension on the actual \(P_i\), as the genuine row is primitive. Van Kampen on the real three-vertex chain glues the actual representations and gives an irreducible \(SU(2)\) representation of \(L\). No representation extension to an arbitrary restoring slope is part of this assertion.
