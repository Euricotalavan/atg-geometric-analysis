# R146b: every outer magnitude fails at the origin for the frozen fourth optical continuation

Fix the actual R144/R145 banks of radii $1,2,3$, and their true zero-axis geometry. Continue a target $d>3$ by the same prescribed incoming angular derivative, first-entry reflections in the fixed old bank curves, and the fourth ellipse contact on the resulting ray. For each fixed $d>3$, the proposed $t=0$ fourth contact and all sufficiently small positive-$t$ contacts cannot be included with their intended optimal routes in one registered convex fourth controller. The conclusion is not uniform in $d$ as $d\downarrow3$, and does not apply to a redesigned family, a tail-only witness, or arbitrary spectral pricing.

## Affine zero-jet recurrence

At $t=0$ all positions and incident/reflected unit directions up to $q_3=p_3(0)$ agree with the established old axial row, independently of $d$. The incoming angular derivative is $\coth d$. The first-contact x derivative $1-r_0\coth d$ is affine in it. All subsequent angular and positional first derivatives are affine as well: the old slopes, physical leg lengths, and signed transverse denominators in the zero-jet formulas below are fixed. The genuine zero contacts have transverse incidence for both old banks. The outward coefficient runner tests each first-hit x velocity positive at both $\coth d=\coth3$ and its limiting value $1$, so all intermediate targets use the actual positive-parameter old branches, by affine interpolation and the implicit function theorem.

Set $x=d-3>0$, $u=\coth3-\coth(3+x)$, and let $e$ be the outgoing unit direction at $q_3$ toward $F_3$. At zero $\omega$ is its instantaneous angular derivative and $M=q_3'\cdot Je$. Write
$$
 M=M_3+m u,\qquad \omega=\omega_3+A u,\qquad D=D_3+x,\quad D_3=|q_3-F_3|.
$$
For the old target $d=3$, the incoming chain hits $p_3(t)$ as its actual first contact, and its outgoing line is exactly the line to $F_3$ by the old optical stationarity. Thus $M_3+D_3\omega_3=0$ identically at the origin (differentiate $q_3+D_3 e=F_3$ and project on $Je$). Consequently, with $B=m+D_3 A$,
$$
 \frac{M+D\omega}{x}=B\frac{u}{x}+\omega_3+A u .
$$

The [standalone Q54 runner](../experiments/r146-all-outer-frozen-origin-obstruction-q54.mjs) is the zero-jet replay plus exact coefficient extraction. Since the propagation is algebraically affine, the coefficient is obtained by evaluating at $u=0$ and $u=1$ and subtracting; $u=1$ is not interpreted as a physical input. Exact outward bounds give $m>3.46304,\ A>46.72339,\ B>37.34125,\ M_3>0,\ \omega_3<0$, and the endpoint limits checked below. The displayed bounds are enforced by integer signs.

## Global sign in the outer magnitude

Direct differentiation gives $u'=\operatorname{csch}^2(3+x)>0$ and
$$
 -\frac{(u/x)'}{u'}=
 \frac{\sinh (2x)-2x+\coth3\,(\cosh(2x)-1)}{2x^2}
 =:\mathcal R(x).
$$
For example $u/u'=\sinh x\cosh x+\coth3\,\sinh^2x$. The power series of $\mathcal R$ has positive constant and strictly positive higher coefficients; it increases strictly for $x>0$. Hence the derivative of $C/x$, where $C=M+D\omega$, equals $u'[A-B\mathcal R(x)]$, with at most a positive-to-negative sign change. Its infimum is thus a boundary limit. At $x\downarrow0$ that limit is $B\operatorname{csch}^2 3+\omega_3>0.34530$; at infinity it is $\omega_3+A(\coth3-1)>0.20542$. Both inequalities are evaluated by the directed runner. Therefore $C>0$ for every $d>3$.

## Why this excludes the selected small-contact extension

The zero ellipse lies strictly beyond $F_3$: its old-focus value is $D_3+\log\cosh d-\log\cosh3<D_3+x$, and the sum along the outgoing ray is strictly increasing with positive final unsquared arm because $q_3,F_3,F_d$ are noncollinear. Thus its positive radius satisfies $\rho<D$. Also $N_y=x e_y<0$, because $q_3-F_3+D_3e=0$ and $F_3-F_d$ is horizontal. The tangential velocity $R=M+\rho\omega$ is positive: if $\omega\ge0$, use $M\ge M_3>0$; otherwise use $\rho<D$ and $R>C>0$. The real outward support test $S(t)=N(0)\cdot[p_4(t)-p_4(0)]$ has zero value and derivative at zero and $S''(0)=-CR<0$. Hence every sufficiently small positive $t$ violates the zero tangent. A point on the shared controller chord from $p_4(0)$ toward $p_4(t)$ strictly shortens the actual two-chart detour from the fixed $q_3(0)$ to $F_d$. Adding the unchanged old prefix implies $d(O,X_d)<d$ in that proposed layout. This route upper bound does not require a general theorem identifying remote prices with intrinsic glued metric.


## Explicit zero-jet propagation

Write $c_j=\log\cosh j,\ k_j=\tanh j,\ F_j=(-c_j,0)$. At zero the common first contact is $q_1=(0,r_0)$, $r_0=(1-c_1^2)/2$, and the reflected direction is the unit direction toward $F_1$. The old tangent slope is $-c_1$, its physical first-curve abscissa derivative is $x'_1=1-r_0/k_1>0$, and its tangent angle derivative is $(1/k_1-1)/(1+c_1^2)$, from the R143 one-source equation. For incoming target $j$ the first abscissa derivative is $q_{1x}'=1-r_0/k_j>0$, by differentiating the actual incidence equation at zero (here $H_j''(0)=1/k_j$). Its y derivative is $-c_1 q_{1x}'$. The incoming angular derivative is $1/k_j$, so the reflected angular derivative is twice the old tangent angle derivative at the actual moving contact, minus $1/k_j$.

At each successive real axial old hit $Q$ with graph slope $s$, abscissa derivative $x'_Q$ and tangent angular derivative $\gamma'_Q$, let $q,v=q'$ be the previous hit and its velocity, $e,\omega$ its reflected unit direction and angular derivative, and $\ell=|Q-q|$. With $J$ the counterclockwise quarter-turn, differentiation of $Q=q+\ell e$ gives
$$
 Q_x'=\frac{v\cdot Je+\ell\omega}{s e_x-e_y},\qquad
 Q_y'=sQ_x',\qquad
 \omega_{\rm out}=2\gamma'_Q Q_x'/x'_Q-\omega .
$$
The denominators are the signed inward-transversality tests, with opposite signs for upper and lower old charts. At $t=0$ the hit $Q$ is the old contact of parameter zero: the incident ray is exactly the old axial one, and its old strict support excludes earlier hits. Reflection points along $Q\to F_i$ in the true old chart, where $F_i$ is the previous terminal associated to that contact. Nonzero signed incidences give analytic implicit roots. The code checks $Q_x'>0$ at each step, so for small positive $t$ the continued roots are in the actual physical old parameter range, not a formal negative extrapolation.

At the final outgoing hit $q$ for target $j$, let $D=j-\text{length of the real prefix}$, $d=q-F_j$,
$$
 L=D+d\cdot e,\quad
 \rho=\frac{D^2-|d|^2}{2L},\quad
 N=d+D e,\quad M=q'\cdot Je,\quad C=M+D\omega,\quad R=M+\rho\omega .
$$
The zero point is $p=q+\rho e$. The code checks $L,\rho,D-\rho>0$ and $\rho>|q-F_{j-1}|$. These are unsquared branch and axial order tests. As in R144/R145, $N'=CJe$, $N\cdot p'=0$ and $p'\cdot Je=R$. Therefore
$$
 p_x'=-N_yR/L,\qquad \gamma'=LC/|N|^2.
$$
Use this to calculate each of the old $j=2,3$ derivatives before the $j=4$ recurrence, so no finite differences or numerical derivative guesses enter.

The directed coefficient replay and its positive-magnitude sign argument were independently checked.
