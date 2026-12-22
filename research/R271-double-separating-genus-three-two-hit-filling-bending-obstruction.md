# R02: direct bending obstruction to the double-separating genus-three exterior, except a unit-fibre-distance case

Assume the actual genus-three exterior setup of [the \(d\)-filling note](R270-actual-exterior-cuff-filling-and-genus-three-opposite-seifert-side.md), and in addition assume **both** actual exterior handlebodies have a **separating** meridian whose boundary meets the common cuff geometrically twice. Thus \(E(d)=X_A\cup_{\widehat C}X_B\), with each \(X_i\) the actual Seifert side over \(D^2(m_i,n_i)\) constructed there, with \(m_i,n_i\ge2\). The signs on each of the two actual disks are opposite. Write \(\phi_A,\phi_B\) for their indicated, actually registered primitive fibre slopes on the same torus \(\widehat C\), and \(j=\Delta(\phi_A,\phi_B)\). Then \(\pi_1(E(\mu))=1\), where \(\Delta(\mu,d)=3\), implies
\[
                   j=1,\qquad
       \gcd(m_A,n_A)=1\ \ \text{or}\ \ \gcd(m_B,n_B)=1.
\]
No result about cyclic/toroidal surgery of knots in the standard \(S^3\), geometrization of \(E\), or unknown small Seifert structure of \(E(\mu)\) is used. This is not a statement about an arbitrary one-sided or nonseparating two-hit disk.

## 1. The actual dual-to-\(d\) loop crosses both indicated fibre annuli

The true \(d\)-filling torus of \(E(d)\) is cut by the two meridian disks used to cap \(C\), into two actual 2-handles, one in each side. The loop along its core is a dual slope \(\gamma\) to \(d\) (up to taking a power of the already killed slope \(d\)); on the two actual 2-handles it follows their two proper co-core intervals \(\kappa_A,\kappa_B\), with endpoints the same two centres on \(\widehat C\), and runs one interval forwards and the other backwards.

In each side, the regular neighbourhood of the vertical gluing annulus \(F_i\) from the opposite separating construction includes the entire actual added 2-handle, with this co-core interval an interval fibre of the regular neighbourhood. This uses the actual local model: \(F_i\) is the 2-handle core disk plus the rectangle in the restored original disk handle between the two \(d\)-tracks. Its orientable interval neighbourhood is \(F_i\times I\); over the interior of the core disk it is the original 2-handle product. The adjacent discarded half-balls only enlarge collars of the true cut solid tori, so do not touch this co-core interval. Thus its two endpoints lie on the actual horizontal copies \(F_i\times\{0,1\}\) in \(\partial X_i=\widehat C\).

In that boundary choose a path \(e_i\) from the initial endpoint to the terminal endpoint of \(\kappa_i\): go along the first horizontal face to one chosen adjacent solid torus, span its other boundary annulus, and return along the other horizontal face. The traversing loop \(y_i=\kappa_i e_i^{-1}\) then represents a transverse slope in this actual chosen solid torus: retract its strip portions into the annulus at that solid torus, and its two spanning parts lie on the two complementary boundary annuli. Its slope crosses the winding-\(m_i\) regular fibre once. In the boundary torus basis this makes its winding a unit modulo \(m_i\); hence after killing the regular fibre, its class is a unit power of the corresponding exceptional generator. Base the two generators using this same path to that annulus; the other exceptional generator and the boundary product use the ordinary marked base-disk arcs. Changing the boundary return path multiplies \(y_i\) by an element of the actual \(\pi_1\widehat C\), not by an unregistered interior group element.

Orient both \(\kappa_i\) from the first cap to the second. The actual \(\gamma\) in the gluing group is therefore
\[
             y_A\,(e_Ae_B^{-1})\,y_B^{-1},
             \qquad e_Ae_B^{-1}\in\pi_1(\widehat C).
\tag{1}
\]
In all subsequent quotients this is one indicated exceptional power, a common boundary element, and another indicated exceptional power. This is the actual peripheral loop, not just some mixed element of the abstract amalgam. Finally \(\mu=d^r\gamma^{\pm3}\) in the peripheral torus group, since its distance to \(d\) is three. Any nontrivial representation of \(E(d)\) with the image of \(\gamma\) of order three therefore descends to a nontrivial representation of \(E(\mu)\), which is impossible.

## 2. Fibre distance at least two

Kill both fibre slopes in \(\pi_1(E(d))\). In each Seifert side the quotient by its own fibre is \(C_{m_i}*C_{n_i}\), with the true torus boundary coordinate equal to its product \(a_ib_i\). Killing the other primitive fibre gives the further relation \((a_ib_i)^j=1\), since the actual slope coefficient transverse to the first fibre is \(\pm j\). The common torus quotient is cyclic \(C_j\), and each primitive boundary product is a generator (the two attaching exponents are units modulo \(j\) by determinant one). Thus the quotient is
\[
 \Delta(m_A,n_A,j)*_{C_j}\Delta(m_B,n_B,j)
\]
by the actual amalgam presentation, with boundary circles identified by the appropriate cyclic isomorphism.

Use only the **algebraic** [Boyer–Gordon–Zhang, Lemma 6.2](https://arxiv.org/pdf/2004.04219#page=13): for any \(m_A,n_A,m_B,n_B,j\ge2\), this amalgam has a compatible \(\operatorname{PSL}_2(\mathbb C)\) representation with irreducible restrictions to both triangle groups, and the common boundary product has nontrivial finite-order image. (In their exceptional order-six case the common image still has order three.) This is a lemma about the displayed groups, not application of that paper’s topological Dehn surgery theorems. Conjugate so this common semisimple image is diagonal. The image of either exceptional generator has **both** off-diagonal entries nonzero: otherwise it preserves one of the two common diagonal eigenlines, and so does the other exceptional generator, since their product is the corresponding diagonal boundary element. This contradicts irreducibility on that side. A unit power of either exceptional generator still has both entries nonzero: the image has finite nontrivial order dividing its original order; the power is coprime to that order, and in a lift to \(\operatorname{SL}_2\) the two off-diagonal entries of a power multiply by the same nonzero eigenvalue-difference ratio. Its inverse has the same property. The middle word of (1) is diagonal, so it preserves this property on either neighbouring matrix.

Bend one side by \(\operatorname{diag}(t,t^{-1})\), \(t\in\mathbb C^*\), keeping the other side fixed. This remains an actual representation of the amalgam because the bending commutes with the common boundary image. For either lift choice of the two matrices in (1), the trace of their bent product has form
\[
                    A t^2+B+C t^{-2},\qquad AC\ne0 .
\]
Indeed the coefficients \(A,C\) are the two opposite off-diagonal products. The equation that this trace be \(1\) is a quadratic in \(t^2\) with nonzero leading and constant terms, hence has a nonzero complex solution. The matrix then has eigenvalues \(e^{\pm i\pi/3}\), i.e. genuine order three in \(\operatorname{PSL}_2(\mathbb C)\), and the representation remains nontrivial on a fixed irreducible vertex group. This contradicts (1) and the simply connected filling.

## 3. Equal fibre slopes, and the nontrivial-gcd unit case

If \(j=0\), killing the common fibre instead gives \((C_{m_A}*C_{n_A})*_{\mathbb Z}(C_{m_B}*C_{n_B})\), with the two actual boundary products identified up to inversion. It admits compatible irreducible representations with common diagonal image \(D=\operatorname{diag}(\lambda,\lambda^{-1})\) for sufficiently large positive \(\lambda\). For one factor choose the traces \(a=2\cos(\pi/m_i)\), \(b=2\cos(\pi/n_i)\) and set
\[
 L=\begin{pmatrix}p&1\\p(a-p)-1&a-p\end{pmatrix},\qquad Q=L^{-1}D.
\]
Choose \(p\) so \((a-p)\lambda+p\lambda^{-1}=b\). Then \(\det L=\det Q=1\), their traces prescribe the desired exact projective orders, and for large \(\lambda\) one has \(p\to a\) and \(p(a-p)-1\to-1\). Both generators consequently have nonzero off-diagonal entries. If the second side identifies its product with \(D^{-1}\), the same formula uses \(\lambda^{-1}\) and has \(p\to0\), still with the lower entry tending to \(-1\). The same bend and trace equation applies.

If \(j=1\), killing both fibres gives the free product \(C_{\gcd(m_A,n_A)}*C_{\gcd(m_B,n_B)}\) with common boundary image trivial. If both gcds exceed one, choose nontrivial finite-order projective representations of those factors with both off-diagonal entries nonzero. The two indicated exceptional powers remain nontrivial (each exponent is a unit modulo its original order and hence modulo the gcd). The same diagonal bend is permitted, with the middle word of (1) now the identity, and again produces order three and a contradiction.

In the unit-distance case with at least one gcd equal to one, the particular quotient may kill an entire side, and this bend argument makes no claim. No existence of both separating disks is supplied by the earlier disk-condition or cap arguments.
