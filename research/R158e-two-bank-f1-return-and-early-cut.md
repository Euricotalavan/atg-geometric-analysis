# R158e. A two-end return test and one genuine continuous \(F_1\) prefix

**Result.** In the physical serial specular model of R157f, keep the old cubic first bank through \(b=.172\); change the actual incoming \(F_1\) guard at \(t=.175\). There is a genuinely supported \(C^{1,1}\) retuned first-bank graph, and a genuine second-bank \(F_1\) terminal graph, connecting the old cubic optics to the **unchanged** R156e \(F_1\) optics at \(t=.21\). The \(F_1\) route is certified on the entire connecting interval, not just at three times. In contrast, no correctly bowed \(C^{1,1}\) first-bank connector preserving the first-bank jets at \(b\) and the old R156e \(F_1,t=.20\) first contact can support a regular exact \(F_1\) continuum between these ends in this same specular geometry. This is a two-bank result; it neither installs the additional \(F_2,F_3,F_4\) relays in the rebuilt bank nor claims the four-radius pricing gap closed.

## 1. Geometry of the released incoming guard

The old profile is \(f(x)=.04-.18x+.123888x^2/2-.11x^3/6\); write \(y_b=f(b)\), \(s_b=f'(b)=-.160318384\). For a target \(F_1\) at positive phase \(t\), its true first incoming line has equation \(y=\kappa(t)(t-x)\), where \(\kappa(t)=\tanh(1)/\sinh t\). This is the upper-coming ray whose horizontal unit component is \(-H_1'(t)\), as in R157f. Consider an actual right contact at \(x=b+w\), \(w>0\), on this line, with tangent slope \(s\). Set \(R=\kappa(t)(t-b)-y_b\). At \(t=.175\) this is positive, with \(\kappa+s_b>0\). To support and be supported by the *entire* old convex arc through \(b\), the exact test is
\[
 s\ge s_b,\qquad
 \frac{R}{\kappa+s}\le w\le\frac{R}{\kappa+s_b}.
\]
Indeed comparing both tangent lines at the two endpoints gives these inequalities and the slope order by addition. Conversely, under that slope order the least support in either direction occurs at the old last abscissa \(b\), by convexity. The old R156e \(t=.175\) tangent slope misses \(s_b\) by more than \(.00095093211546\), so an abscissa-only move cannot preserve its slope and cure the two-sided condition. The old R156e \(F_1\) tangent at \(t=.195\) still excludes \(b\) by more than \(.00001093779\). Its \(t=.2\) guard passes this simple two-end support test, but fails the stronger optical-compatibility test below.

## 2. Constructive retuned graph and actual \(F_1\) terminal path

Let \(a\) be the actual R156e \(F_1,t=.21\) first contact abscissa, with exact old outer quartic value \(y_a\) and slope \(s_a\). A directed first-ray bracket gives \(a\in(.208617244653886,.208617244653892)\). Let
\[
 L=a-b,\quad S=s_a-s_b,\quad B=s_aL-(y_a-y_b),\quad
 m=.025,\quad M=.135,\quad E=S-mL,\quad D=M-m.
\]
Define pulse width \(l=E/D\), start \(u=(B-mL^2/2)/E-l/2\), and finish \(v=u+l\). The exact brackets give \(u\in(.0009620795300,.0009620795308)\), \(v\in(.0188090171749,.0188090171757)\), with \(0<u<v<L\). Put the following curve between the two unchanged input pieces:
\[
 g(b+w)=y_b+s_bw+\frac12m w^2+
 \frac12D\big[(w-u)_+^2-(w-v)_+^2\big],\qquad 0\le w\le L.
\]
It has curvature \(m\) away from the pulse and \(M\) inside. Its curvature mass is exactly \(S\), and its right slack moment is exactly \(B\). Hence it matches both values and slopes at \(b,a\). The global first-bank profile uses \(f\) on the left, \(g\) on the transition and the unchanged convex R156e quartic on the right. Everything here lives in the same physical first-bank chart. For \(t=.21\) all four distinguished incoming first rays hit the unchanged quartic: for fixed \(t\), their \(\kappa_j=\tanh j/\sinh t\) are increasing in \(j\), and the root \(x<t\) increases in \(\kappa_j\) by strict inward transversality. This observation concerns the first hit only.

For the new \(F_1\) owner curve, parametrizing the connector by its actual abscissa \(x=b+w\), solve \(g(x)=\kappa(t)(t-x)\) for \(t\). On the common bracket \([.174,.211]\) the right side increases strictly with \(t\) because \(t-x<\tanh t\). The residual strictly decreases in \(x\), since \(\kappa+g'>0\). The two outer exact signs bracket every required root. Thus \(t(x)\) is unique and strictly increasing; the checker encloses it by directed monotone bisection at the two cell ends. Its first endpoint lies in \((.17448209102557,.17448209102558)\), and its right endpoint is exactly \(.21\) by the definition of \(a\).

Let \(Q\) be the actual first contact, \(e\) the reflected unit ray, and \(D_1\) the budget left after the first arm. The genuine remaining two-leg root \(P=Q+q e\) is given by
\[
 v_0=Q-F_1,\quad L_0=D_1+v_0\cdot e,\quad
 q=\frac{D_1^2-|v_0|^2}{2L_0},\quad N=v_0+D_1e .
\]
Here \(q>0\) and \(D_1-q>0\), so it is the unsquared equality, and \(N/(D_1-q)\) is the true two-arm support gradient. For clarity, with \(V=Q'\) and reflected angular derivative \(\omega\), stationarity gives \(D_1'=-V\cdot e\) along the actual route. For \(J\) rotation through \(+\pi/2\), put
\[
 W=V\cdot Je+q\omega,\qquad C=V\cdot Je+D_1\omega.
\]
Then \(N'=CJe\), \(P'\cdot Je=W\), \(P'\cdot N=0\), and therefore \(P'_x=-N_yW/L_0\) while the second-bank normal angle derivative is \(L_0C/|N|^2\). The first reflection gives \(\omega=2g''(x)x'/(1+g'(x)^2)-\omega_{\mathrm{in}}\).

The exact Q54 cover of the whole connector has three closed accepted cells, maximum depth two. It checks inward incidence and both final arm signs, \(N_y<0\), terminal \(x'>.38135309\), and second-bank signed-angle derivative \(>.00114710\) (the un-oriented angle derivative is negative). On a cell meeting a pulse edge both possible curvatures are enclosed. The first profile is \(C^{1,1}\), all regular routed contacts and normal slopes are locally Lipschitz, and the derivative conditions therefore imply the correct concavity across each switch by integration. The old directly certified \(F_1\) owner before the left endpoint and the unchanged R156e \(F_1\) owner at and beyond the right endpoint match position and tangent because their first contacts and normals match there. We obtain one continuous supported old-to-new \(F_1\) owner, including the original zero geometry. No second derivative agreement is claimed.

## 3. Universal earlier-return obstruction in this \(F_1\) topology

Keeping \(b,y_b,s_b\) but attempting to return to the literal old R156e \(F_1,t=.2\) first-contact value and slope, the right tangent slack \(B\) is positive, but smaller than \(2.00621\cdot10^{-6}\). The first-bank moment bound requires the supremum of \(f''\) to exceed \(.79982\), since it is at least \(S^2/(2B)\). This is the curvature *of a \(C^{1,1}\) correctly convex graph*.

On any such connector, monotone slopes and negative endpoint slopes put the actual first position and slope in the one verified directed box
\[
 x\in[.172,.198252],\quad y\in[.00661,.01078],\quad
 s\in[-.160319,-.158526],\quad t\in[.17448,.2].
\]
The time range follows from the strict monotone first-ray equation and its fixed endpoints. In this box the real remaining local unsquared arms are positive. Holding \(t,x,y,s\) fixed, the displayed \(W,C\) are affine functions of the local graph curvature \(f''\) with strictly positive slopes: the first contact speed \(x'\), \(q\), and \(D_1\) are positive, and the only curvature dependence is in the reflection angular derivative. Uniformly at \(f''=.19\) the exact checker gives \(N_y<-.82647\), \(W>.46131\), \(C>.010402\). Therefore at every differentiability point with \(f''\ge.19\), one would have \(P'_x>0\) and strictly positive normal angle derivative, contrary to the simultaneous downward support of all actual terminal contacts of a convex \(K_2\). Indeed comparing neighboring supported contacts with increasing abscissas requires nonincreasing tangent slopes; the tangent slope's angular derivative at a fixed orientation has the same sign as the normal's angular derivative. This conclusion remains local and does not need global monotonicity of \(P_x\) as an extra assumption. It forces \(f''<.19\) almost everywhere (the first abscissa parametrization has positive speed), contradicting the lower moment budget. Thus moving just the old left guard is not a way to retain the exact \(.20\) return jet in this topology; \(.21\) allows a genuinely different connector.

Replay the [exact runner](../code/atg-r158-two-bank-f1-return-and-early-cut-q54.mjs) with `node code/atg-r158-two-bank-f1-return-and-early-cut-q54.mjs`. This is a result about the actual two-bank \(F_1\) shaping step. It does not infer downstream \(F_2,F_3,F_4\) incidences, mixed wire prices on the full gap, or arbitrary equal-price amalgamation of retained and reselected hosts.
Both the a.e. curvature exclusion and the continuous three-cell directed certificate were independently reviewed. This is not a Lean proof.
