# Two identical vertical triples with additional singletons and controlled pairs

**Theorem.** Fix three distinct real offsets \(t_1<t_2<t_3\). In curvature −1 H³ there exists an exact jointly priced finite menu containing these same three offsets at each of two distinct target feet, and any additionally prescribed finite collection of singleton offsets at other feet. If the central triple is symmetric about zero (\((-a,0,a)\), \(a>0\)), an arbitrary two-offset group may also be prescribed at any of the additional feet. For general central triples a symmetric outside pair always works, as do the explicit more general pairs in (5) below. All feet may be chosen at one sufficiently large common hyperbolic radius, with the two triple feet antipodal. The model is one actual priced \(H^2_{-\kappa^2}\times_2\) real Hilbert product, using a changed projection and \(1<\kappa<2\) sufficiently close to 1 subject to a fixed strict branch choice. The target metric is unscaled curvature −1. Both prescribed collinear triples have their true affine dependencies exactly; this is not perturbing a singular Gram into a strictly positive one. The triple offset lists here are identical, not independently prescribed.

## 1. Perpendicular central projections and their exact two nulls

Put \(A_l=\log\cosh t_l\), and set \(w=((t_3-t_2)/(t_3-t_1),-1,(t_2-t_1)/(t_3-t_1))\), so \(w\cdot1=w\cdot t=0\). Set \(M_2=w\cdot t^2>0\), \(M_A=w\cdot A>0\). By the one-triple calibration (or its following short IFT), fix \(\kappa>1\), \(0<\nu<1\), c and β with
\[
 A_l = \kappa^{-1}\log\cosh(\kappa\nu(t_l-c))+\beta, \qquad l=1,2,3 .
\]
At κ=1 the solution is ν=1,c=β=0. For \(z_l=\tanh t_l\), the Jacobian in (ν,c,β) has columns \(g(z_l),-z_l,1\) with \(g(z)=z\operatorname{atanh}z\), hence invertible by strict convexity of g. If \(f(z)=-\tfrac12\log(1-z^2)\), differentiating the equations in κ and taking second divided differences gives \(\nu'(1)+1=f[z_1,z_2,z_3]/g[z_1,z_2,z_3]\in(0,1)\), since f and g−f have positive second derivatives. Thus choose κ>1 close enough for \(0<\nu<1\) and this Jacobian still invertible. Write \(v=1-\nu^2,\ K=vM_2/(2M_A)>0\).

In the target let the two triple feet lie on opposite rays at radius R about the base origin. In the model place their projected feet at opposite radius \(R+\eta\), and each projected triple on the real model geodesic perpendicular to the diameter at its foot, with signed arclength \(\nu_R(t_l-c_R)\) in a reflection-symmetric orientation. Here (ν_R,c_R,η) will be solved near (ν,c,β−K/2). The true mixed target distances D and projected mixed distances \(r'\) have exact hyperboloid formulas
\[
 \cosh D_{lm}=\cosh(2R)\cosh t_l\cosh t_m-\sinh t_l\sinh t_m ,
\qquad
 \cosh(\kappa r'_{lm})=\cosh(2\kappa(R+\eta))\cosh u_l\cosh u_m-\sinh u_l\sinh u_m ,
\]
where \(u_l=\kappa\nu_R(t_l-c_R)\). This follows by using Lorentz coordinates \((\cosh u_l\cosh\kappa(R+\eta),\,\pm\cosh u_l\sinh\kappa(R+\eta),\,\sinh u_l)\) in the model unit hyperboloid before division by κ. In particular the mixed residual squared matrix \(B_{lm}=D_{lm}^2-(r'_{lm})^2\) is symmetric. Let \(a_l=\kappa^{-1}\log\cosh u_l\) and \(\Delta_l=A_l-a_l-\eta\). Uniformly in a compact small parameter neighborhood, the exact expansion is
\[
 B_{lm}=4R(\Delta_l+\Delta_m)+2(\Delta_l+\Delta_m)(A_l+A_m)
              -(\Delta_l+\Delta_m)^2+O(R e^{-\mu R}),
 \tag{1}
\]
where \(\mu=2\) works for this central-central block. The error and its first derivatives with respect to \((\nu_R,c_R,\eta)\) obey that bound. Indeed factoring the leading positive exponential from each Lorentz cosine gives a relative error and all these derivatives bounded by \(O(e^{-\mu R})\) on the compact neighborhood; arcosh versus log and subsequent squaring preserve the stated bound.

The exact condition desired is \(Bw=v_R M_2\,1\) with \(v_R=1-\nu_R^2\). By symmetry it will impose the null on both sides at once. Let \(d_\Delta=(\Delta_2-\Delta_1,\Delta_3-\Delta_1)\), \(d_A=(A_2-A_1,A_3-A_1)\), and let \(L(d_\Delta)=w\cdot\Delta\) (a well-defined linear form on differences, \(L(d_A)=M_A\)). The two differences between rows of \(Bw\) and its first row are, by (1),
\[
 2[(M_A-L(d_\Delta))d_\Delta+d_A L(d_\Delta)]+O(R e^{-\mu R}).
 \tag{2}
\]
The leading expression vanishes at \(d_\Delta=0\) with invertible derivative \(2(M_A I+d_A L)\): on \(\ker L\) it has eigenvalue \(2M_A\), and on \(d_A\) eigenvalue \(4M_A\). The derivative of \(d_\Delta\) in \((\nu_R,c_R)\) is invertible at the calibration, by eliminating the constant column β of its three-row Jacobian. This holds independently of η, as η cancels from differences. The uniform \(C^1\) error in (2) gives a continuous choice of exact roots of the two differences for η in a fixed compact neighborhood of \(\beta-K/2\), with
\[
 (\nu_R(\eta),c_R(\eta))=(\nu,c)+O(R e^{-\mu R}).
\]
For explicit uniform IFT justification, precondition by the inverse of the fixed derivative at the known root, choose a small closed ball so the resulting Newton fixed-point map has derivative norm <1/2 throughout it, and use the uniform \(C^1\) error for the same property for large R. The fixed-point displacement is at most twice the residual at the fixed center. The η-dependent fixed points are continuous by their uniform contraction.

At these solved differences, (1) yields
\[
 (Bw)_1-v_R M_2=4(\beta-\eta)M_A-vM_2+O(R^2 e^{-\mu R}).
\]
The potentially large \(4R\,w\cdot\Delta\) is now inside the last error because \(d_\Delta=O(R e^{-\mu R})\). The leading scalar has opposite strict signs on either side of \(\eta_0=\beta-K/2\), so IVT gives an actual \(\eta_R=\eta_0+O(R^2 e^{-\mu R})\) attaining zero. Fix these calibrated parameters for this R. Thus \(Bw=B^\top w=v_R M_2\,1\) exactly and the leading central-cross length gap is K. Within each central projected triple its true projected distances are \(\nu_R |t_l-t_m|\) because the line is real, so the residual is exactly \(v_R(t_l-t_m)^2\). This gives the same exact action on w within the group. In particular \(v_R>0\) for large R.

## 2. Both central nulls for every additional individual mark

Choose the original target outside rays with angles \(\theta_j\in(0,\pi)\) from the first central ray, with \(\cot(\theta_j/2)=U_j=T^j\) for a fixed large lacunarity \(T>2\) chosen below, and all at target radius R. Denote by \(c_{ij}=2\log\sin(|\theta_i-\theta_j|/2)\) the angle constants for every distinct pair of target feet and use \(c'_{ij}\) for the analogous model constants. For an outside label of offset s at ray j, its model polar radius is \(R+\log\cosh s+\delta\), and its model angle is \(\vartheta\in(0,\pi)\), both to be chosen. Let the central rays have angles 0 and π in both planes.

In §2 use the looser \(\mu=\kappa<2\) for the outer mixed estimates. For each of the two central feet \(i=0,1\), the target hyperbolic distance from its t_l label to this outside label is \(2R+c_{ij}+A_l+\log\cosh s+O(e^{-\mu R})\), by the true Fermi cosine formula. The projected model distance is
\[
 2R+c'_{ij}(\vartheta)/\kappa + A_l+\log\cosh s+\delta-K/2+O(R^2 e^{-\mu R}).
\]
Here the perpendicular tangent term of the projected central point contributes only \(O(e^{-\kappa R})\) relative to the positive leading Lorentz cosine, and \(\eta_R+a_l=A_l-K/2+O(R^2 e^{-\mu R})\) by §1. Both expansions, including derivatives in (δ,ϑ), are uniform near the finite fixed angular centers, bounded away from 0 and π for this fixed roster. Put \(\Delta_{ij}=c_{ij}-c'_{ij}(\vartheta)/\kappa-\delta+K/2\). The weighted residual row \(\sum_l w_l[D_{il,j}^2-(r'_{il,j})^2]-v_RM_2\) is then \(2M_A(\Delta_{ij}-K)+O(R^3 e^{-\mu R})\) in \(C^1\). Terms independent of t_l disappear against w; this is the same explicit squared expansion as (1) with only one varying offset.

The two limiting equations \(\Delta_{0j}=\Delta_{1j}=K\) are solved by
\[
 \cot(\theta'_j/2)=U_j^\kappa,\qquad
 \delta_j^0=c_{0j}-c'_{0j}(\theta'_j)/\kappa-K/2 .
\]
Indeed their difference is the logarithmic tangent relation, obtained from the opposite central angles. Their Jacobian has first column \((-1,-1)\) and second column \((-\cot(\vartheta/2)/\kappa,\ \tan(\vartheta/2)/\kappa)\), which are linearly independent for \(0<\vartheta<\pi\). The same uniform contraction argument gives exact simultaneous roots within \(O(R^3 e^{-\mu R})\) of \((\delta_j^0,\theta'_j)\) for this particular label. These choices for distinct outside labels have no dependency on one another: only the already solved center geometry enters each two-row system. They are physical coordinates before the joint price is selected. In a two-offset group the angles can thus differ by \(O(R^3e^{-\mu R})\). A sufficiently small angular difference at large radius can have a non-negligible physical length, so the within-group metric must be checked separately, as done in §3 below.

## 3. Exact physical within-group check for outside pairs

The \(O(R^3e^{-\kappa R})\) estimate for the outer angle alone is insufficient for a pair at common large physical radius. Here is the sharper same-group difference. Write \(W_*=\sum_l w_l\tanh(\kappa\nu(t_l-c))\), and use the fact that §1 has \(\mu=2\), hence \(w\cdot(A-a)=O(Re^{-2R})\). The latter stronger bound follows directly there: the central-central transverse term is \(O(1)\), relative to the leading order \(e^{2\kappa R}\), not merely \(O(e^{-\kappa R})\) relative.

For a trial outside angle \(\vartheta\) let \(k_0=\sin^2(\vartheta/2), k_1=\cos^2(\vartheta/2)\), \(L_s=R+A(s)+\delta\). The exact central/outside model Lorentz cosine is
\[
 \cosh u_l\big[k_i\cosh(\kappa(R+\eta_R+L_s))
            +(1-k_i)\cosh(\kappa(R+\eta_R-L_s))\big]
       -\sinh u_l\,\sinh(\kappa L_s)\sin\vartheta .
\]
Factoring the leading positive \(k_i\cosh u_l\,e^{\kappa(R+\eta_R+L_s)}/2\) shows
\[
 r'_{i,l}(s)=L_s+F_{i,l,R}(\vartheta)+O(e^{-2\kappa R}),\qquad
 F_{i,l,R}(\vartheta)= R+\eta_R+a_l+c'_{ij}(\vartheta)/\kappa
    +\kappa^{-1}\log\!\left(1-\frac{\sin\vartheta}{k_i}\tanh u_l\,e^{-\kappa(R+\eta_R)}\right).
\]
The correction displayed inside the log is independent of s,δ. All other relative terms have order \(e^{-2\kappa R}\) or smaller for the fixed actual offset/ray data, and the log is evaluated near 1. The target similarly has \(D_{i,l}(s)=2R+c_{ij}+A_l+A(s)+O(e^{-2R})\). For fixed \((\delta,\vartheta)\), the difference of the weighted residual equations of §2 for s and s′ is therefore
\[
 2\Delta A\,b_{i,R}(\vartheta)+O(Re^{-2R}),\quad
 b_{i,R}=\sum_lw_l(2R+c_{ij}+A_l-R-\delta-F_{i,l,R}),\quad
 \Delta A=A(s)-A(s').
\]
Indeed it is the squared-distance expansion with the shared \(A(s)\) addend, and the constant terms imposed by the central null cancel. At any angles tending to \(\theta'_j\),
\[
 e^{\kappa R}b_{i,R}\longrightarrow
 \frac{\sin\theta'_j}{\kappa k_i(\theta'_j)}e^{-\kappa\eta_0}W_*.
\]
This uses \(1<\kappa<2\), the central \(O(Re^{-2R})\) weighted difference, and the preceding single-log expansion.

Let \(\vartheta_s,\vartheta_{s'}\) be the actual roots of §2. Subtract the two exact systems and use the averaged derivative along the segment connecting their roots; this derivative converges to the invertible Jacobian \(2M_A\,\partial(\Delta_{0j},\Delta_{1j})\). Subtraction of the two central equations eliminates the radial variable in that limiting matrix. Using
\[
 \sin\theta'(k_0^{-1}-k_1^{-1})=4\cot\theta',\qquad
 \cot(\theta'/2)+\tan(\theta'/2)=2/\sin\theta',
\]
one obtains the exact angular limit
\[
 e^{\kappa R}(\vartheta_s-\vartheta_{s'})
 \longrightarrow
 \frac{2\Delta A\,e^{-\kappa\eta_0}\,W_*\,\cos\theta'_j}{M_A}.
 \tag{4}
\]
Thus the limiting within-group projected distance \(r'_\infty\), by the true hyperboloid law
\(\cosh(\kappa r')=\cosh(\kappa(L_s-L_{s'}))+
(1-\cos(\vartheta_s-\vartheta_{s'}))\sinh(\kappa L_s)\sinh(\kappa L_{s'})\),
satisfies
\[
 \cosh(\kappa r'_\infty)=\cosh(\kappa\Delta A)
   +\frac{(\Delta A)^2 W_*^2\cos^2\theta'_j}{2M_A^2}\,
      e^{\kappa(A(s)+A(s')+2\delta_j^0-2\eta_0)}.
 \tag{5}
\]
A chosen outside pair is admitted in this theorem whenever (5) is strictly below \(\cosh(\kappa|s-s'|)\). In that case its limiting within-group squared Hilbert residual is strictly positive. If \(s'=-s\ne s\), then \(\Delta A=0\) and this always holds. When the central triple is \((-a,0,a)\), the calibrated \(c=0\): strict local uniqueness and reflection of the three equations imply this, or use the explicit even calibration. Then w is reflection-symmetric and \(\tanh(\kappa\nu t_l)\) is odd, so \(W_*=0\). In this case *every* distinct outside pair satisfies the strict inequality since \(|A'|<1\). Condition (5) is purely sufficient for the general pair; we make no claim at equality and do not replace it by the insufficient coarse coordinate limit.

## 4. One residual CND matrix and one actual price

All distinct-foot residuals have the uniform form
\[
 C(t,s)=4R G_{ij}+2G_{ij}(c_{ij}+A(t)+A(s))-G_{ij}^2+o(1),
\]
with \(G=K\) for any pair involving a central foot, and \(G=K+\xi_{ij}\) for two outside feet. Put \(z=\min(U_i,U_j)/\max(U_i,U_j)\le 1/T\). Exact cotangent half-angle subtraction gives
\[
 \xi_{ij}=2\log(1-z)-(2/\kappa)\log(1-z^\kappa),\qquad |\xi_{ij}|\le4/T .
\]
Indeed \(c_{ij}-c_{0i}-c_{0j}=2\log|U_i-U_j|\); the analogous model expression uses \(U^\kappa\), and the two offsets \(\delta_j^0\) shift the common gap by K. The perturbations of ordered central parameters and all outside angular/radial choices are exponentially small even after multiplication by R, as required for the uniform \(o(1)\). This cross-foot claim concerns distinct target angles; same-foot terms were handled separately in §3.

Choose T so \(4m/T<K/2\), m the number of outside feet. Decompose total-zero coefficients into group sums g with group-constant coefficients and individual group-zero parts h. The \(4R\) term on group sums is
\(-4RK\|g\|^2+4R\sum\xi_{ij}g_ig_j\le -2RK\|g\|^2\).
The entire \(O(1)\) displayed cross-foot remainder vanishes on separate group-zero vectors, since it is additive in the individual offsets. Internal h is strictly negative except along the two disjoint w-lines: within each central block the exact line residual is \(v_R(t_l-t_m)^2\), and each additional pair in scope has a strictly positive limiting squared residual, hence a strictly negative internal zero-sum form. The exact equations in §§1–2 give \(Cw_i=v_RM_2\,1\) across *all* rows for each central w_i, so both w_i are genuine bilinear nulls on total-zero-sum space. On their orthogonal complement, the mixed group/internal term is \(O(\|g\|\|h\|)\) while the internal term is at most \(-c\|h\|^2\) for some \(c>0\) and large R. Completing the square against the order-R group term proves CND. The centered finite real Gram supplies one actual Hilbert correction and thus one joint full-price restriction, with both true vertical triple dependencies exactly retained. The whole model \(H^2_{-\kappa^2}\times_2\)Hilbert is admitted by uniform physical scaling of the genuinely priced curvature −1 product by \(1/\kappa\). No unrelated leaf, fixed-projection or full H³ realization follows.