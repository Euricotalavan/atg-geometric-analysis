# R144i: two X magnitudes against the entire signed Y interval [-8,8]

Use the two bank geometry and staged price proof in [the finite two-bank construction](R144d-two-X-radii-sixteen-Y-radii-priced-37-sites.md). The new statement holds on the complete bounded interval, not only a fixed list. The runner [standalone directed checker](../experiments/r144-two-bank-full-window-0-8-q54.mjs) is exact outward arithmetic.

## Contact curvature criterion

Write $q$ for the true first hit, $u=(q-Y_t)/|q-Y_t|$, $e$ for its reflection in the old tangent, $D=H_b-|q-Y_t|$, and $p=q+\rho e$ for the second contact, where $|p-F_b|=D-\rho$. Let $J$ denote counterclockwise quarter turn, $M=q'\cdot Je$, $e'=\omega Je$, $N=q-F_b+D e$, and $L=N\cdot e$. The ellipse identity yields $n=e+(p-F_b)/|p-F_b|=N/(D-\rho)$, the true inward normal. Old reflection gives $q'\cdot u=q'\cdot e$, and the chosen ray enforces the target derivative at $Y_t$. Thus $D'=-q'\cdot e$, $N'=(M+D\omega)Je$, $p'\cdot Je=M+\rho\omega$. Differentiating the full norm-sum also gives $N\cdot p'=0$. With $L>0$, the conditions $N_y<0,\ M+\rho\omega>0,\ M+D\omega<0$ force $p_x'>0$ and strict decrease of the graph slope $-N_x/N_y$, because its derivative is $\det(N,N')/N_y^2=L(M+D\omega)/N_y^2$. Hence the curve is a strictly concave upper graph and lies in every prescribed support half-plane. This certifies all pairs of supports simultaneously.

## Regularity and first-root enclosure

Write $\beta=\angle(-e_x,u)$, so $\beta'=-\sin\beta/\tanh H_b$, and extend to $\beta(0)=\pi/2$. If the old tangent slope is $-m$, differentiation of the first hit constraint gives $q_x'=(\sin\beta+\ell\beta')/(\sin\beta-m\cos\beta)$, $q_y'=-m q_x'$, with $\ell=|q-Y_t|$. The denominator is positive by the old tangent intercept and its strictly increasing incidence ratio. Also $ \ell\le R_a(t)\cos\beta_a(t)/\cos\beta_b(t) < \tanh H_b(t)$ for $t>0$: new first abscissa is at least the old one, the cosine ratio equals $\tanh H_b/\tanh H_a$, and the original seam proves $R_a<\tanh H_a$. At zero the strict length inequality holds directly. Thus $q_x'>0$ and $v(t)$, the first-contact parameter of the old strictly increasing graph, is increasing. The checker therefore encloses the full $v$ range by endpoint brackets. At $t=0$ use $v(0)=0$; the regular incidence equation is $y_a(v)\cos\beta+(x_a(v)-t)\sin\beta=0$, with nonzero $v$-derivative there. No division by $t$ or $\cos\beta(0)$ occurs.

## Directed compact certificate

The integer runner takes the usual analytic contact formulas and cancels the powers of $w=e^{-t}$ before interval evaluation. For an individual profile parameter $s$, use $z=e^{-2s}$, $k=\tanh r$, $l=s+\log\cosh r$, and
$$
 S=\sqrt{(1-z)^2+4zk^2},\quad A=2k^2/(1-z+S),\quad E=1+zA,\quad
 \Delta_*=\log(1+zA)/z,\quad H=l+z\Delta_*.
$$
Here $E=e^{H-l}$. Write $d=\cos\beta_r=(1-z)/S,\ Q=\sin\beta_r/e^{-s}=2k/(E-z/(\cosh^2r\,E)),\ V=Q^2/(1+d),\ g=\Delta_*+lV$. The exact formulas are
$$
 R_r=\Delta_*(2l+z\Delta_*)/(2g),\quad
 m/e^{-s}=(HV-\Delta_*)/(HQ),\quad
 x_r'=Q^2H(1-R_r/\tanh H)/g.
$$
The tangent's turning derivative is obtained from
$\gamma_r'=-m'/(1+m^2)$, using the original identity
$-m'=(1-d l/H)(\cosh H-\sinh H/H)/\sinh r$; the corresponding factor $e^{-s}$ is cancelled exactly. In the new ellipse let $Y=q_y/w$, $E_y=e_y/w$, $E_x=(1+e_x)/w^2=E_y^2/(1-e_x)$, $d_x=q_x+c_b$, $B=\Delta_{b*}-\ell V_b$. The stable identities are $D-d_x=w^2 B$, $L/w^2=B+d_xE_x+Y E_y$, $\rho=[B(D+d_x)-Y^2]/[2(L/w^2)]$.

The output covers every point of $[0,8]$ by 1846 closed accepted leaf cells. Lower margins for $-N_y/w,\ (M+\rho\omega)/w,\ -(M+D\omega)/w$ exceed .6744, .00008327, .00003163 respectively. It also proves $\rho>.7007,\ D-\rho>.5766,\ q_x'>.5774,\ L/w^2>.3392$. The incoming ray approaches from below the actual old tangent by the first-entrance property, so reflection with $\rho>0$ gives the required exterior sign on the other arm.

Therefore every finite subset of the interval satisfies the earlier relative two-controller price proof, and both sign copies are exact using the unchanged right angle at the origin. Fixed-field physical-price compactness over those dense samples and transport completion supply the single compatible price on the entire signed interval. The tail above 8 is not checked by this note.

This certificate tests signs on closed intervals that cover the entire parameter domain; it is not a discretization of the support condition. Both derivative identities and the exact replay were independently checked. Scope: one fixed finite field in the stated planar-price class, no additional X radii.
