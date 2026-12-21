# R145 compact/tail curvature certificate: proof of the checking method

This is the verification method for the third bank of [the exact finite construction](R145-three-X-radii-sixteen-Y-radii-priced-39-sites.md). The finite listed grid is already exact. The [compact runner](../experiments/r145-c3-third-bank-compact-0-8-q36.mjs) and the [tail certificate](R145f-third-bank-third-radius-tail-certificate.md) independently certify all sign conditions on their respective intervals. This note explains why those interval decisions imply the required global support.

## 1. Genuine entrance parameter

Let $F(t,s)$ be the height of the exact old R144 upper graph point $P_b(s)$ minus the height of the first reflected $c=3$ ray at its abscissa, divided by $w=e^{-t}$:
$$
 F(t,s)=P_{b,y}(s)/w-q_{1,y}(t)/w
  -\bigl(P_{b,x}(s)-q_{1,x}(t)\bigr)(e_{1,y}(t)/w)/e_{1,x}(t).
$$
The checker brackets the root by opposite signs. This is the real old graph, so inward incidence selects the unique first entrance along the ray, not an alternate hit: the graph minus the affine ray is concave as a function of its abscissa, with negative sign to the right of an entering root. The exact positive horizontal-forward middle arm and tangent-normal transversality make the chosen root regular. At $t=0$, take $s=0$ on the established old axial ray, and cover the initial cell using the positive $t$-derivative at fixed $s=0$ of the unscaled residual.

On any compact cell, it is efficient to enclose endpoint signs by a mean-value expansion in $t$ around the cell midpoint for each proposed fixed rational $s$ endpoint. Set $E_{1y}=e_{1,y}/w$, $m_1=-q_{1,y}'/(w q_{1,x}')$, and $\Omega_1=\omega_1/w$ where $\omega_1$ is the angular derivative of $e_1$. Then
$$
 F_t=F+q_{1,x}'(m_1+E_{1y}/e_{1,x})
       -(P_{b,x}(s)-q_{1,x})\Omega_1/e_{1,x}^2 .
$$
The first $F$ on the right is the derivative of the $1/w$ scale. For the zero-cell sign use the remaining two terms, namely the unscaled derivative divided by $w$. No approximate root seed is evidence: only exact outward sign brackets count.

## 2. Turning derivatives on the third route

Keep the notation $N_b,L_b,D_b,\rho_b,M_b,\omega_b$ of the proved R144 second curve at its parameter $s$, and $w_b=e^{-s}$. Let starred $N_x,N_y,L,M,\omega$ denote respectively division by $w_b^2,w_b,w_b^2,w_b,w_b$. Its graph slope divided by $w_b$ is $-N_x^*/N_y^*$; its exact abscissa derivative and tangent turning derivative are
$$
 x_b'=-N_y^*(M_b^*+\rho_b\omega_b^*)/L_b^*,\qquad
 \gamma_b'/w_b=\frac{L_b^*(M_b^*+D_b\omega_b^*)}{w_b^2(N_x^*)^2+(N_y^*)^2}.
$$
These follow from $p_b'\parallel JN_b$ and $N_b'=(M_b+D_b\omega_b)Je_b$ as in R144.

Let $S_2$ be the actual old second tangent slope at $q_2=P_b(s)$, divided by $w=e^{-t}$. From $q_2=q_1+\ell_2e_1$ and projection onto $Je_1$,
$$
 q_{2,x}'=\frac{M_1^*+\ell_2\Omega_1}{S_2 e_{1,x}-E_{1y}},
 \qquad s'=q_{2,x}'/x_b',\qquad
 \Omega_2=2(w_b/w)(\gamma_b'/w_b)s'-\Omega_1 .
$$
This also explains the first-entrance transversality denominator. With $E_{2y}=e_{2,y}/w$, the new $M_2/w$ is $q_{2,x}'(S_2 e_{2,x}-E_{2y})$. Set $M_2=q_2'\cdot Je_2$, $\omega_2=w\Omega_2$. Write $D=H_c-\ell_1-\ell_2$, $N=q_2-F_c+D e_2$, and $L=N\cdot e_2>0$.

Stationarity at both real earlier tangents and the chosen terminal derivative at Y imply $D'=-q_2'\cdot e_2$. As in R144, $N'=(M_2+D\omega_2)Je_2$, $N\cdot p_3'=0$, and $p_3'\cdot Je_2=M_2+\rho_3\omega_2$. For this **lower** contact graph the sufficient signs are
$$
 N_y>0,\qquad M_2+\rho_3\omega_2<0,\qquad M_2+D\omega_2>0.
$$
The first two imply increasing $p_{3,x}$; the last gives $\det(N,N')>0$ and therefore increasing slope $-N_x/N_y$. The graph is then strictly convex and lies in each of its inward supporting half-planes. If the signs hold on adjacent compact and tail windows, their conclusions join across the endpoint because the same regular first-entry branch and tangent formulas are used; all cross-window support pairs are then included automatically.

## 3. Why centered intervals are sound

For the finite-$t$ runner, every computed scalar can be represented by its interval at the cell midpoint, an interval for its derivative on the cell, and its enclosing value interval. After each elementary operation, intersect its natural value range with the midpoint interval plus the derivative interval times the centered parameter box. This is the ordinary real mean value theorem, not a numerical Jacobian estimate. The first-contact root derivative is the geometric $v'=q_x'/x_a'$; the second root derivative is the $s'$ identity above, already valid once the true crossing is transverse. Thus these are enclosures for the same analytic t-parameter branch, including one-sided behavior at zero. Log and exponential evaluations themselves use directed series, not floating calls; only proposed rational brackets can use floating seeds, and every decision uses exact interval signs.

Once all three signs and both positive final arms are checked, the finite proof’s three relative selections apply to every finite subset of the certified window, with all future actual relay labels predeclared. Fixed-field cofinal price compactness then yields the continuum in that window (or the full signed line if the tail is also covered). No automatic k-bank induction is asserted.
