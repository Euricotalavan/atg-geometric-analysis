# R161a: A two-bank horizon ceiling independent of later retuning

Two necessary bounds for the actual serial specular \(F_1\) mechanism used by R160e:

1. Keep only its initial physical first contact \(Q(0)=(0,.04)\) and slope \(-.18\). Even with an arbitrary new right \(C^{1,1}\) convex first graph and new later owner horizons, the same **positive-first, downward-second, regular two-bank route** cannot cover continuously to \(t=.275\). In particular it cannot cover to .3 or .4.
2. Keep instead its exact first contact and tangent at \(t=.2\). The same topology cannot extend continuously to \(t=.242\), independently of its later ramp/profile/horizon parameters.

Here “same topology” means the following physical assumptions: \(Y_t=(t,0)\), actual first ray and specular reflection in one true folded planar chart as below, positive ordinate \(y=f(x)>0\) at first hit, convex \(C^{1,1}\) first graph \(f\), a positive remaining arm and positive final arm to the fixed focus in the second folded chart, and simultaneous convex second-controller support of those true nonzero terminal normals with \(N_y<0\). We trace the continuous branch emanating from the designated first contact. The endpoint hypotheses do **not** follow from terminal wire lengths alone. The result does not exclude other geometries, other first jets, other local topologies even if the same metric is realized, or arbitrary spectral prices.

## Reflection yields a necessary curvature cap

For \(t>0\) write \(h=\operatorname{arcosh}(\cosh 1\cosh t)\), \(\kappa=\tanh(1)/\sinh t\). The actual first ray has unit direction
\[
 e^-=\left(-\frac{\cosh 1\sinh t}{\sinh h},\frac{\sinh 1}{\sinh h}\right)
\]
and equation \(y=\kappa(t-x)\). Write \(Q=(x,f(x)),s=f'(x), V=Q'\), and \(\ell=y/e^-_y\). Reflection in \(Q\)'s true tangent gives the outgoing unit \(e=e^+\) and leaves budget \(D=h-\ell\). Let \(P=Q+\rho e\), \(0<\rho<D\), be the terminal bend, \(F\) the fixed folded focus, and \(\|P-F\|=D-\rho\). If \(J\) is positive quarter rotation, \(e'=\omega Je\), put
\[
 N=Q-F+De,\quad L=N\cdot e,\quad M=V\cdot Je,\quad
 W=M+\rho\omega,\quad C=M+D\omega .
\]
The assumed regular inward final bend has \(L>0\); indeed \(L=(D-\rho)+(P-F)\cdot e\), nonnegative by Cauchy and strictly positive unless both final legs are linearly opposed in the degenerate equality. Its true terminal normal is a positive multiple of the exact planar detour gradient, \(N/(D-\rho)\).

The identity \(h'=-e_x^-\), the first-arm derivative, and reflection fixing \(V\) give \(D'=-V\cdot e\). Thus \(N'=CJe\). Differentiating the final length equality gives \(P'\cdot N=0\), and \(P'\cdot Je=W\), so
\[
 P'_x=-N_y W/L,\qquad \left(-N_x/N_y\right)'=LC/N_y^2 .
\]
The first normal is inward: in the regular regime \(\kappa+s>0\). Hence \(V\cdot Je^-=-x'(e_y^- -s e_x^-)<0\) for \(x'>0\). It reverses sign under reflection, so \(M>0\). In particular, if \(C>0\) then \(W=(\rho/D)C+(1-\rho/D)M>0\). At such a differentiability point the second terminal abscissa and its tangent slope would **both** increase. This is impossible for simultaneous downward support: comparing the tangent lines of two supported contacts with strictly increasing abscissae makes their slopes nonincreasing. This is already a local contradiction by the two positive derivatives at the point. Thus \(C\le0\) almost everywhere where the actual forward branch is regular. The \(C^{1,1}\) graph and positive arms make the actual routed quantities locally Lipschitz, so the argument uses no smoothness beyond almost-everywhere differentiation.

For completeness, the reflected angular derivative is \(2f''x'/(1+s^2)-\omega^-\), and the tangential projection of the incoming-end velocity is the tangential projection at \(Y_t\) plus \(\ell\omega^-\). Consequently
\[
 C=-C_0+\frac{2D f''x'}{1+s^2},
 \qquad C_0=\sinh(1)\frac{h\cosh h-\sinh h}{\sinh^2 h}.
\]
This uses a true reflected route; it does not follow merely from one-distance interpolation. The initial-ray equation gives the exact, nonsingular slope bound formula
\[
 x'=\frac{1-y\cosh(t)/\tanh 1}{1+s/\kappa},
\]
using \(\coth(t)/\kappa=\cosh(t)/\tanh 1\).

## Origin-only ceiling

Work while \(0<t\le .3\), \(x\ge0\), and \(s<0\). Near zero the branch starts to the right: the ray equation and \(y\to.04\) give \(x/t\to1-.04/\tanh1>0\). Convexity and the calibrated slope give \(-.18\le s<0\), hence \(0<y\le .04\), \(x<t\), and \(x'>0\). All constants below are directed-checked in the exact runner. On \(0\le t\le .3\), \(1\le h<1.1\), \(\kappa>2.4\) for \(t>0\), \(\cosh t<1.05\), \(\sinh 1>1.17\), \(1.33<\sinh 1.1<1.34\), and \(\tanh1>.75\). Since \(h\cosh h-\sinh h\) is increasing, these give
\[
 C_0<.434,\qquad D>.954,\qquad x'>.944.
\]
In the last inequality the denominator is at most one and positive. Therefore \(f''\ge .25\) would give \(C>.00215652>0\), contradicting the necessary support inequality. So \(f''<.25\) almost everywhere. Integrating in \(x\) is legitimate since \(x'>.944\) and the graph is \(C^{1,1}\). The initial slope cannot reach zero on the interval: \(s\le-.18+.25x\le-.105<0\). The first abscissa cannot leave to the left either. Thus the bootstrap bounds hold on the entire proposed positive-side trajectory through the tested ceiling.

Integration gives \(0<y\le U(x)=.04-.18x+.125x^2\). This polynomial decreases for \(0\le x\le .3\), and \(U(.275)=-.000046875\), so any such hit must have \(x<.275\). At a permitted hit \(U(x)>0\), and
\[
 t=x+y/\kappa\le x+U(x)/2.4<.275+U(.275)/2.4<.275 ,
\]
because the upper time envelope is increasing. Thus no continuous family meeting the physical hypotheses can reach \(t=.275\).

## Sharper bound with the literal .2 contact and tangent

The actual [R160d](R160d-retuned-centre-point-two-proof.md) \(F_1\) root at \(t_0=.2\) is the unique intersection of the literal incoming cubic with \(y=(\tanh1/\sinh .2)(.2-x)\). Exact endpoint signs put \(x_0\) in \((.1982,.1983)\), \(y_0<.00662\), and \(s_0\in(-.16,-.1575)\). Start again on the actual advancing branch. On \(t\in[.2,.3]\), as long as \(s\le0\), \(y<.01\), \(s\ge s_0\), and the same bounds give \(D>.988\), \(x'>.978\) (alternatively use \(\coth(.2)<5.1\)), and \(C_0<.434\). Then \(f''\ge .25\) implies \(C>.03707254>0\), hence again \(f''<.25\) almost everywhere. The slope cannot reach zero before the test, since \(s\le s_0+.25(x-x_0)\) with \(x\le .3\). Strict positive \(x'\) keeps this branch to the right of \(x_0\). Let \(u(d)=.00662-.1575 d+.125d^2\). We have \(0<y\le u(x-x_0)\); \(u\) decreases on the relevant range, and \(u(.242-.1983)=-.00002403875\). It follows that actual \(x<.242\) and
\[
 t\le x+u(x-x_0)/2.4<.242+u(.242-x_0)/2.4<.242,
\]
again using the increasing time envelope. The .242 ceiling therefore needs only the actual retained first contact and tangent of the .2 path, not the entire fourth bank or any later fixed outputs.

The short directed rational and hyperbolic constant check is atg-r161-fixed-prefix-first-two-bank-ceiling-q36.mjs. These are scoped necessary bounds rather than a claim that the displayed ceilings are sharp. An extension reaching the respective ceiling by a reselected two-bank design must change the calibrated initial physical jet or leave the stated topology; a .3 target cannot be reached by a later ramp or moving owner horizons alone.

Replay: `node code/atg-r161-fixed-prefix-first-two-bank-ceiling-q36.mjs`. Exact constants and analytic hypotheses were independently checked.
