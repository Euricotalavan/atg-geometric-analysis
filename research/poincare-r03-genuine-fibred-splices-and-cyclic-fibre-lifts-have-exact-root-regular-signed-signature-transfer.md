# Genuine fibred splices and cyclic fibre lifts have exact root-regular signed signature transfer

There are two portable signed statements for genuinely supplied fibres in oriented integral homology spheres. Neither statement assumes simple roots, semisimplicity, or a purely unit-circle Alexander spectrum.

* For an actual supplied torus in a genuine fibred knot exterior, use the actual genus-independent fibre cut of the [genuine marked torus transfer, §§1–2](poincare-r03-a-single-actual-nonzero-su-two-cyclic-filling-in-genus-at-most-three-excludes-every-essential-exterior-torus.md). Let $W>0$ be the true absolute winding, $P$ the actual capped pattern knot, and $X$ the true inner companion knot. For any $\zeta\in S^1$ where the actual old Alexander polynomial is nonzero, the exact actual signatures in one common convention are
  \[
                    \sigma_K(\zeta)=\sigma_P(\zeta)+\sigma_X(\zeta^W).       \tag{1}
  \]
* For a genuinely fibred knot $K$ with actual meridional $d$-fold cyclic branched cover $W_d$ itself an integral homology sphere, let $K_d$ be its actual lifted core. At an angle $t\bmod1$ where the actual $\Delta_{K_d}(e^{2\pi it})\ne0$,
  \[
 \sigma_{K_d}(e^{2\pi i t})
   =\sum_{j=0}^{d-1}\sigma_K(e^{2\pi i(t+j)/d})
      -\sum_{j=0}^{d-1}\sigma_K(e^{2\pi i j/d}).                       \tag{2}
  \]
  All terms in (2) are root-regular: the actual raised return $H^d$ has neither a root at the sampled point nor at $1$. The case $t=0$ is included with the usual zero signature at $1$.

No formula at an actual degenerate root is asserted. In both statements the maps, slope marks, and knot Seifert forms are the genuine ones, not predictions from abstract characteristic polynomials.

## 1. Actual symplectic linear algebra and its regular deformation

For the actual oriented page, write $\Omega=S-S^{\mathsf T}$ for the true unimodular page pairing in the positive-push convention and $H$ for the genuine return. The pushed-off page relation from the [actual simple-root transfer proof](poincare-r03-an-actual-simple-unit-root-fibre-has-an-exact-cyclic-branched-lift-signature-transfer.md) gives $S=\Omega(I-H)^{-1}$. This formula uses only the actual push-off and $\det(I-H)\ne0$, not simplicity. For the following real linear-algebra computation, the same formula defines a bilinear form for any nearby real symplectic matrix $L$ with $1$ not an eigenvalue: since $L^{\mathsf T}\Omega L=\Omega$, its transpose equals $S_L L$ and its skew part is exactly $\Omega$. Indeed
\[
 S_L^{\mathsf T}=-(I-L^{\mathsf T})^{-1}\Omega
               =-\Omega(I-L^{-1})^{-1}=\Omega(I-L)^{-1}L .
\]
Thus at $\zeta\ne1$ the true-convention Hermitian matrix for this computation is
\[
  A_\zeta(L)=(1-\zeta) S_L +(1-\bar\zeta)S_L^{\mathsf T}
       =(1-\zeta)\Omega(I-L)^{-1}(I-\bar\zeta L).
                                                               \tag{3}
\]
It is nonsingular precisely when the sample is not an eigenvalue of $L$. At $\zeta=1$ its signature is zero by definition. These real perturbations are only a computation of regular signatures for the actual initial $H$; no perturbation is presumed to be realized by a knot or monodromy.

First suppose $L$ has distinct complex eigenvalues. For eigenvectors $v,u$ at $\lambda,\mu$, the skew sesquilinear form $v^*\Omega u$ is zero unless $\bar\lambda\mu=1$. This follows directly from symplectic invariance. In a complex eigenbasis the true Hermitian (3), by congruence, has the same pattern of zero entries, since its other factor is scalar on each eigenline. Thus an off-unit pair $\lambda,1/\bar\lambda$ gives a Hermitian two-dimensional block with zero diagonal: the off-diagonal terms are conjugate and are nonzero at the regular sample by nonsingularity. The block has signature zero. This accounts for all off-unit eigenvalues, since nonsingularity of $\Omega$ supplies the partner and its involution has no off-unit fixed points.

For a unit eigenvalue $z=e^{2\pi i\theta}$, the block is one-dimensional with $v^*\Omega v=ic$ and $c$ real nonzero, and the actual calculation in the simple-root proof gives for $\zeta=e^{2\pi it}$ its real entry
\[
                2c\frac{\sin(\pi t)\sin(\pi(\theta-t))}
                             {\sin(\pi\theta)},\qquad 0<t<1.
\]
Its true signature jump at $\theta$ is $-2\operatorname{sgn}(c)$. The two conjugate unit eigenlines have opposite $c$'s, so near angle zero and near angle one the actual contribution of all unit lines is zero. A real unit eigenvalue cannot be simple in a real symplectic matrix: its real eigenvector would give zero for its sole possible pairing with itself, contradicting nonsingularity of $\Omega$. Thus this accounts for all simple-spectrum cases at issue.

For clarity, the relevant simple-spectrum perturbations are dense. The real symplectic group is connected: in standard symplectic coordinates the polar decomposition of a real symplectic matrix has its positive factor symplectic (for $A=L^{\mathsf T}L$, $J^{-1}AJ=A^{-1}$ and hence $J^{-1}A^tJ=A^{-t}$ by positive functional calculus), and its orthogonal symplectic factor commutes with $J$ and belongs to the connected unitary group. Characteristic-polynomial discriminants of $L$, and of $L^d$ when needed, are real-analytic functions on that connected real-analytic group. They are not identically zero: generic distinct rotations in its standard symplectic two-planes give distinct eigenangles and distinct $d$-th powered eigenangles. The zero locus of each such function has empty interior. We can therefore take genuine real symplectic perturbations approaching the actual matrix, with the needed simple spectra. The required determinants at $1$ and at the specified regular sample remain nonzero by continuity, so the Hermitian signatures at those samples are unchanged for all sufficiently close perturbations. For sample $1$ the signature is identically zero even on this approximating family.

## 2. Apply the regular computation to the two true operations

For the actual splice, true fibre Mayer–Vietoris gives the capped pattern handle block and the $W$ genuine companion page handle blocks. It is an orthogonal sum for the true integral page intersection form: the underlying real handle cycles are represented in disjoint page interiors, and actual meridian-disk capping of the pattern page boundary does not alter the intersections of its handle cycles. The genuine return is the actual pattern return and the actual cyclic $W$-block with true first inner return $H_X$, using an orientation of the genuine companion marks that makes winding positive. Formula (3) therefore splits off exactly the actual capped pattern signature. It remains to compare the cyclic inner block with the actual companion.

For simple spectrum of the inner return $L$, the induced cyclic return also has simple spectrum: each genuine eigenvalue $\lambda\ne0$ produces the $W$ distinct roots $\eta^W=\lambda$, disjoint for distinct $\lambda$. In bases transported between the actual copies, an $\eta$-eigenvector for such a root is $(v,\eta^{-1}v,\ldots,\eta^{-(W-1)}v)$ when $Lv=\lambda v$. Off-unit eigenvalues stay off the unit circle, so give zero in either signature. On the unit circle this vector has true sesquilinear skew value $Wv^*\Omega_Xv$, since the transported page pairings are equal and every $|\eta|=1$. The actual induced jump thus agrees exactly with that of the companion at the corresponding $W$-th power angle. Across points where that power angle is zero modulo one there is no jump, since the corresponding signature is zero on both nearby sides. The two signatures start at zero and agree at every regular angle. Now perturb only the real inner return as in §1, retaining its given actual alternating pairing, and use (3) continuity at the actual root-regular point and its power. The equality for the actual matrices follows, proving (1).

For the actual branched lift, the real lifted page is the same oriented page and its genuine return is $H^d$ by the marked cyclic exterior cover. If $H,H^d$ have simple spectra, off-unit lines contribute zero on both sides of (2), and each unit eigenline has its actual jump transported from angle $\theta$ to fractional angle $\{d\theta\}$ with the same true sesquilinear skew coefficient. The right side of (2) has exactly the same signed jumps: as $t$ increases through a relocated angle the corresponding actually sampled angle $(t+j)/d$ increases through the original unit eigenangle. The subtraction forces value zero near zero (no sampled actual $d$-th root is an Alexander root), agreeing with the true signature on the left. For an arbitrary $H$, use the dense perturbations in §1 with both $L,L^d$ simple, keeping nonzero their determinants at the genuine regular points and at $1$. Continuity at the lifted sample and the finitely many old samples gives (2) for the actual pair. This needs no fixed-point or Floer nondegeneracy assumption. ∎
