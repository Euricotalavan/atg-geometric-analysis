# Four priced plane factors realize two identical arbitrary vertical triples and arbitrary outside pairs

**Theorem.** Prescribe any three distinct real offsets \(t_1<t_2<t_3\) to occur at each of two Fermi feet in curvature −1 H³. At each of any finite number m of additional feet prescribe an arbitrary singleton or pair of distinct real offsets, with no symmetry, sign or magnitude restriction. One can choose the target feet on one sufficiently large base circle, with the two triple feet antipodal, so the entire genuine finite H³ distance menu is exact in one actually priced product of four curvature \(-\kappa^2\) hyperbolic planes and a real Hilbert space. The projection is changed; the target physical distances are not rescaled. Both true collinear triple dependencies are preserved exactly. The two triple offset lists are identical, not independently selectable. This differs from the separate one-plane theorem, whose limiting physical angular displacement imposes an additional pair condition.

## 1. Real central fits with independent orthogonal response components

Write \(A_l=A(t_l)=\log\cosh t_l\), and set \(w=((t_3-t_2)/(t_3-t_1),-1,(t_2-t_1)/(t_3-t_1))\), so \(w\cdot 1=w\cdot t=0\), \(M_A=w\cdot A>0\), \(M_2=w\cdot t^2>0\). The ordinary one-triple fit at curvature parameter \(\widehat\kappa\) close to 1 gives
\[
 A_l=\widehat\kappa^{-1}\log\cosh\big(\widehat\kappa\,\widehat\nu(t_l-\widehat c)\big)+\widehat\beta .
\]
For completeness its three-coordinate evaluation map in \((\widehat\nu,\widehat c,\widehat\beta)\) has independent columns \(z_l\operatorname{atanh}z_l,-z_l,1\) at \(\widehat\kappa=1,z_l=\tanh t_l\). Differentiating in \(\widehat\kappa\) gives \(1+\widehat\nu'(1)= f[z_1,z_2,z_3]/g[z_1,z_2,z_3]\in(0,1)\), with \(f=-\frac12\log(1-z^2)\), \(g=z\operatorname{atanh}z\), since \(f''>0\) and \(g''-f''>0\). Thus for \(\widehat\kappa>1\) sufficiently close to 1 this branch has \(0<\widehat\nu<1\), with its evaluation map still invertible.

Work in four model plane factors of a single physical curvature \(-\kappa^2\), choosing \(\kappa/2>1\) in that small interval. Put
\[
 \omega=(1/2,1/2,1/2,1/2),\quad e_0=(1,-1,0,0)/\sqrt2,\quad e_1=(0,0,1,-1)/\sqrt2,\quad
 \gamma_i=\omega+\epsilon e_i\quad(i=0,1).
\]
Choose \(\epsilon>0\) so small that all \(\gamma_{i,j}>0\) and all \(\widehat\kappa_{i,j}=\kappa\gamma_{i,j}\) stay in the valid interval. In physical factor j a real projected geodesic with arclength parameter \(\nu_j(t-\widehat c_j)\) perpendicular to its outward radial direction has logarithmic radial response \(\kappa^{-1}\log\cosh(\kappa\nu_j(t-\widehat c_j))\). Take \(\nu_j=\gamma_{i,j}\widehat\nu(\widehat\kappa_{i,j})\) and offset the radial base foot by \(\gamma_{i,j}\widehat\beta(\widehat\kappa_{i,j})\) to fit the vector response \(\gamma_i A(t_l)\) at all three labels. This scaling leaves the physical curvature of factor j equal to \(-\kappa^2\), not \(-\widehat\kappa_{i,j}^2\). The two groups have the same true product speed \(S=\sqrt{\sum_j\nu_j^2}\), because exchanging factor pairs (1,2) and (3,4) swaps the two \(\gamma_i\) and the associated fit parameters. At \(\epsilon=0\), \(S=\widehat\nu(\kappa/2)<1\); choose positive \(\epsilon\) within continuity radius to preserve \(0<S<1\). Put \(v=1-S^2>0\) and
\[
 K=\frac{vM_2+\epsilon^2 \sum_l w_l A_l^2}{2M_A}>0 .
\]
The strict positivity follows either by making \(\epsilon\) small or by convexity of \(A(t)^2\) (\(A\ge0\) convex).

We will use a variable \(a=(a_1,a_2,a_3)\) near the constant \(K/2\) and require the actual three-label responses (radial shifts plus log-cosh terms) to be
\[
 Q_i(t_l)=\gamma_i A_l-\omega a_l\in\mathbb R^4 .
 \tag{1}
\]
This is physically achievable near that constant a: in each factor the same invertible three-coordinate evaluation map, with scaled speed and with the real radial shift as the constant column, solves uniquely near its fitted baseline. A common shift in every \(a_l\) changes only the radial shift parameters by the corresponding constant \(-\omega_j\) times that shift. The model factor-pair exchange still gives identical speeds for the two whole central triples, now \(S(a)\), with \(v(a)=1-S(a)^2>0\) independent of a common shift in a. In each factor place the two actual perpendicular geodesics at opposite rays and choose matching orientation of the perpendicular physical y-axis. Combining reflection of the model diameter with exchange of the factor pairs swaps the two projected triples. Their true mixed squared product matrix, as well as the true target mixed squared matrix between antipodal feet, is symmetric.

## 2. Exact finite-R mixed null for both central triples

In the target put both triple feet at radius R on opposite base rays. In model factor j the nominal radial distance of its central foot is \(R\omega_j\) plus its prescribed radial-shift parameter; all are positive for large R. The actual model central cross distances in each factor have vector expansion
\[
 r'_{lm}=2R\omega+Q_0(t_l)+Q_1(t_m)+O(e^{-\mu R})
\]
for some \(\mu>0\), uniformly with first derivatives on a compact small a-neighborhood. The proof is the ordinary perpendicular true Lorentz formula: the central cross cosine is a product of two bounded \(\cosh\) line terms and the cosine of the whole outward radial sum, minus the product of two bounded \(\sinh\) line terms. The radial sum is \(2R\omega_j+O(1)\) in each fixed-curvature factor, so every omitted term is relatively exponentially small. Target \(D_{lm}=2R+A_l+A_m+O(e^{-2R})\). Let \(B_{lm}=D_{lm}^2-\|r'_{lm}\|^2\), shrinking μ if needed. Since \(\omega,e_0,e_1\) are three orthonormal vectors, (1) yields
\[
 B_{lm}=4R(a_l+a_m)+2(a_l+a_m)(A_l+A_m)-(a_l+a_m)^2
                 -\epsilon^2(A_l^2+A_m^2)+O(R e^{-\mu R}) .
 \tag{2}
\]
The crucial cross term between \(\epsilon e_0 A_l\) and \(\epsilon e_1 A_m\) is exactly zero, while their squared norms are the displayed additive terms.

We impose \(Bw=v(a)M_2\,1\) exactly. Let \(d=(a_2-a_1,a_3-a_1)\), \(d_A=(A_2-A_1,A_3-A_1)\), and \(L(d)=w\cdot a\), \(L(d_A)=M_A\). The difference of the last two rows of \(Bw\) from its first row, by (2), is
\[
 2[(M_A-L(d))d+d_A L(d)]+O(R e^{-\mu R}).
\]
Its leading derivative at \(d=0\) is \(2(M_A I+d_A L)\), eigenvalues \(2M_A,4M_A\). A uniform small closed-ball contraction after preconditioning by that derivative gives exact continuous solutions \(d=O(R e^{-\mu R})\) for every \(a_1\) in a fixed compact interval around \(K/2\); the \(C^1\) error gives contraction and the leading derivative is independent of \(a_1\). The remaining common row is then
\[
 (Bw)_1-v(a)M_2=4a_1 M_A-\epsilon^2\, w\cdot A^2-vM_2+O(R^2 e^{-\mu R}).
\]
The large term \(4R\,L(d)\) is now in the vanishing error, and \(v(a)=v+O(R e^{-\mu R})\) since common shifts in a do not change speeds. Scalar IVT gives \(a_1=K/2+O(R^2e^{-\mu R})\) making this row exactly zero. Fix a at these roots; by the actual symmetry \(Bw=B^\top w=v(a) M_2 1\). Within each central triple the residual is exactly \(v(a)(t_l-t_m)^2\), since the projected central roster lies on a true product geodesic with speed \(S(a)\). Both central within-block nulls therefore have the same exact value required by the mixed block.

## 3. Exact outside rows by radial shifts only

Fix \(T>2\) to be chosen large. Let target outside foot j at radius R have angle \(\theta_j\in(0,\pi)\) with \(\cot(\theta_j/2)=U_j=T^j\). In every model factor its ray angle \(\theta'_j\) is fixed by \(\cot(\theta'_j/2)=U_j^{\kappa/2}\); both labels of a group stay on this very same ray. Use angle constants \(c_{ij}=2\log\sin(|\theta_i-\theta_j|/2)\) and \(c'_{ij}\) similarly for model angles, with central angles 0 and π. Write \(b_{ij}\) for the model vector with every coordinate \(c'_{ij}/\kappa\). Then
\[
 c_{0j}-\omega\cdot b_{0j}=c_{1j}-\omega\cdot b_{1j}
\]
because subtracting the two logarithmic angle constants gives \(4\log\tan(\theta_j/2)\) and \(\sum_l\omega_l=2\). For an outside mark at offset s seek its real model radius vector \(R\omega+\omega A(s)+d\), with the exact affine restriction
\[
 \omega\cdot d=c_{0j}-\omega\cdot b_{0j}-K/2 .
 \tag{3}
\]
The radius in each factor is positive for large R and bounded d. Across either central group the projected cross distance vector is
\(2R\omega+\omega A(s)+b_{ij}+d+Q_i(t_l)+O(e^{-\mu R})\); here central perpendicular arms contribute their exact log-cosh response, whereas their transverse Lorentz term against another ray is only relatively \(O(e^{-\kappa R/2})\). The target cross distance is \(2R+c_{ij}+A(s)+A_l+O(e^{-2R})\). Thus the residual squared distances have leading \(4RK\) plus their limiting bounded remainder, uniformly on compact d-sets with first derivatives, after absorbing the \(O(R^q e^{-\mu R})\) effect of replacing \(a_l\) by \(K/2\) for a fixed finite q. Indeed \(\omega\cdot Q_i(t_l)\to A_l-K/2\), and (3) gives scalar shift \(c_{ij}-K/2\) on either side.

The equations \(\sum_l w_l C(t_{i,l},s)=v(a)M_2\), one for each central i, have limiting affine dependence on d. Their derivative in d is \(-2M_A\gamma_i\): the central \(w\)-weighted response tends to \(\gamma_i M_A\) and all independent terms cancel. The affine equations are independent of s since the quadratic s term multiplies \(w\cdot1=0\), and the remaining s linear term multiplies \(w\cdot(A-\omega\cdot Q_i)=w\cdot(K/2)=0\) in the limit. On the allowed variation plane \(\operatorname{span}(e_0,e_1)\subset\omega^\perp\) the derivative matrix is the diagonal \(-2M_A\epsilon I\), strictly invertible. Choose a limiting center \(d_j^0\) on (3) solving the two affine equations. On its translate of this variation plane, the same uniform small contraction (now with fixed Lipschitz derivative inverse) gives each actual outside label in this group an exact \(d_j(s,R)=d_j^0+O(R^q e^{-\mu R})\) satisfying both null equations. Unlike the one-plane architecture, no outside angle is changed for any label. Hence for distinct s,s′ at the same outside foot, the squared product distance on the model rays converges exactly to \(\|\omega(A(s)-A(s'))\|^2=|A(s)-A(s')|^2\), strictly smaller than the true squared gap \(|s-s'|^2\) because \(|A'|<1\). This supplies the physical same-foot residual without an unbounded angular-amplification error.

## 4. One strict quotient Gram and one genuine fixed-field price

Let \(C\) be the entire target-squared minus actual projected-product-squared table. Across distinct feet its uniform leading entry is \(4R G_{ij}\), with \(G_{ij}=K\) whenever a triple foot is involved, and \(G_{ij}=K+\xi_{ij}\) on distinct outside feet. Indeed
\[
 \xi_{ij}=2\log(1-z)-(4/\kappa)\log(1-z^{\kappa/2}),
 \qquad z=\min(U_i,U_j)/\max(U_i,U_j)\le 1/T.
\]
This uses (3) and exact half-angle subtraction, \(\sin(|\theta_i-\theta_j|/2)/(\sin(\theta_i/2)\sin(\theta_j/2))=|U_i-U_j|\), so the terms \(\log\max U\) cancel with the fixed exponent \(\kappa/2\). The two shifts in (3) contribute K for outside pairs. Choose T large enough that \(m\max_{z\le1/T}|\xi_{ij}|<K/2\) before R. The bounded limiting remainder is additive in the individual offsets up to a foot-pair constant: for the two central groups this is (2) at \(a_l=K/2\); for central/outside the mixed term with \(A(s)\) cancels by \(\omega\cdot Q_i(t)=A(t)-K/2\); for outside/outside the two shifts \(A(t),A(s)\) enter only together along the unit vector \(\omega\), canceling their quadratic term. The exponentially small coordinate corrections are still \(o(1)\) after expanding squares. All within-group residuals are as proved above.

Extend w from each triple by zeros on all other labels, obtaining independent \(w^{(0)},w^{(1)}\). Every exact equation already imposed says \(Cw^{(i)}=v(a)M_2\,1\) for either i. Hence they are exact bilinear nulls on the total-zero coefficient space, no matter what the remaining accidental finite approximations are. Decompose that space orthogonally into group-constant coefficients (group sums g) and internal separate group zero sums h. The leading group form obeys
\[
 \sum_{i\ne j} G_{ij}g_i g_j\le -K\|g\|^2 + \frac K2\|g\|^2
                   =-\frac K2\|g\|^2
\]
by total zero sum and the ξ matrix norm bound. The leading term annihilates all h; its bounded cross-foot remainder has zero limiting internal quadratic by additivity. Inside each triple \(v(a)(t_l-t_m)^2\) gives the quadratic \(-2v(a)(h\cdot t)^2\) on internal zero sums, strict perpendicular to w there. Each two-point internal group gives a strictly negative form by the true limiting positive within-pair residual. On the total-zero orthogonal complement of the two w's, the group/internal mixed term is bounded \(O(\|g\|\|h\|)\) while the internal block has a fixed strictly negative definite bound (if nonzero dimensional); completing the square against the growing \(4R\) group bound proves the centered CND criterion. The two nulls are exact, so this proves CND on the whole space. It gives one finite real Hilbert Gram with the required residual squared lengths.

Finally the four actual plane factors and the correcting Hilbert factor have a genuine common fixed-field price: use the audited R187 repeated flat-bank-cofinal factor theorem with an isotropic spare Hilbert reserve (its §§3–4 give repeated hyperbolic plane factors), and physical scaling for their admitted curvature \(-\kappa^2\). Restrict this one actual source to the corrected finite menu. Both triple dependencies, all within-pair and all cross-foot distances hold together at the original curvature −1 numerical distances. No conclusion follows for arbitrary prescribed feet, different triple rosters, additional complete leaves, or full H³.