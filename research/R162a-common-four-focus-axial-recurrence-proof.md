# R162a: a scalar axial sign recurrence and a robust four-focus initial-jet family

**Scoped result.** In the serial folded geometry with four fixed target foci \(F_i=(-\log\cosh i,0)\) in their true output charts, the positive-side four-focus optical family is locally viable for the newly selected first contact \(Q_0=(0,.05)\), slope \(-.16\), and every first graph tangent-angle derivative \(\gamma\in[.111,.122]\) with respect to \(x\). This gives one common positive but **not numerically specified** small Y interval for the family of literal first quadratics
\[
 f_\gamma(x)=.05-.16x+\tfrac12(1+.16^2)\gamma x^2 .
\]
At these fixed \(r,m\), this is \(f''(0)\in[.1138416,.1251232]\). In particular it includes the first profile with \(f''=.12\) used in the released-jet \(F_1\) control. No radius .3 or other explicit width, no preassigned old prefix, no full spectral price, and no eventual tails are claimed.

## Axial geometry is independent of the first curvature

More generally write \(Q_0=(0,r)\), \(f'(0)=-m\) and \(f''(0)=(1+m^2)\gamma\). The first incoming ray at \(t=0\) is vertical and its reflected direction in the next physical plane is
\[
 E_0=\frac{(-2m,-(1-m^2))}{1+m^2}.
\]
For the \(i\)-th owner at the origin put \(D_i=i-r-\sum_{\nu<i}\rho_\nu\), \(v_i=Q_{i-1}-F_i\), \(L_i=D_i+v_i\cdot E_{i-1}\),
\[
 \rho_i=(D_i^2-|v_i|^2)/(2L_i),\qquad
 Q_i=Q_{i-1}+\rho_i E_{i-1},\qquad R_i=D_i-\rho_i.
\]
With positive \(L_i,\rho_i,R_i\) this is the genuine unsquared terminal position and \(E_i=(F_i-Q_i)/R_i\) is the true reflected direction for later radii. Its inward normal is \(N_i=v_i+D_iE_{i-1}\). The positions, axial directions and lengths depend on \(r,m\), not \(\gamma\). The tape checks their strict physical signs and that each following hit lies past the preceding tip (\(\rho_{i+1}>R_i\)). The latter is the actual axial ordering, not an identification based merely on folded coordinates.

## Exact scalar derivative recursion

Use \(h=\coth j\) as a scalar input for source \(F_j\), so \(h\) is its second \(t\)-derivative of the prescribed mixed length at zero. It is constant differentiation data for the phase \(t\); differentiation with respect to the formal input \(h\) below is separate. Let \(M=V\cdot JE\) and \(\omega\) be the phase angular derivative of the unit ray, with \(V\) the phase velocity at the ray origin. Immediately after the first reflection the exact state is
\[
 M(h)=1-rh,\qquad \omega(h)=2\gamma M(h)-h .
\]
Thus the determinant \(M\partial_h\omega-\omega\partial_hM=-1\).

At the true owner station \(i\), let \(W(h)=M(h)+\rho_i\omega(h)\). For that station's fixed \(h_i=\coth i\), \(W_i=W(h_i)\) and \(C_i=W_i+R_i\omega(h_i)\). The geometric first variation gives \(Q'_{i,x}=-N_{i,y}W_i/L_i\) and owner tangent-angle derivative \(L_i C_i/|N_i|^2\). The tangent basis \((1,s_i)\) has inner product \(-L_i/N_{i,y}\) with \(JE_{i-1}\). Also
\[
 |N_i|^2=2R_i L_i
\]
by the unsquared last arm. Consequently reflection sends the derivative state of any remaining source to
\[
 M^+(h)=-W(h),\qquad
 \omega^+(h)=\bigl(1/R_i+\omega(h_i)/W_i\bigr)W(h)-\omega(h).
\]
Here the curvature coefficient for the reflection is the curvature of the *actual* owner graph, as required. The transformation (advance by \(\rho_i\), then reflection) has determinant one as a linear map on \((M,\omega)\) with coefficients fixed at the designated owner. Thus the states stay affine in \(h\) and retain determinant \(-1\). In particular
\[
 \omega^+(h)=W(h)/R_i-(h_i-h)/W_i,\qquad
 W_{\rm next}(h)=(\rho_{i+1}/R_i-1)W(h)-\rho_{i+1}(h_i-h)/W_i.
\]
This cancels the separate reconstructed owner curvature/velocity factors. In a proposed regular strictly advancing optical branch, the sign of \(W(h_j)\) at station \(i\) must be the opposite of \(\operatorname{sgn}N_{i,y}\) for every remaining \(j\). It suffices to check \(h_i,h_4\), the extremes, since \(W\) is affine. The sign of \(C_i\) must be \(\operatorname{sgn}N_{i,y}\) to obtain nondegenerate correct signed curvature; the necessary curvature inequality from support itself permits equality. A wrong *strict* sign excludes a regular advancing supported germ for those input jets under this topology. This does not decide degenerate arrivals with vanishing velocity.

## Directed band and local continuation

The standalone Q36 check atg-r162-common-four-focus-axial-recurrence-q36.mjs validates the exact axial geometry at \(r=.05,m=.16\). It closes 44 consecutive width-.00025 cells on \([.111,.122]\), with strict minimum among the tested oriented \(W,C\) and first speed bounds greater than \(.00090069\). As isolated controls, at \(\gamma=.109\) the fourth owner's signed \(C\) is \(<-.00701567\), while \(\gamma=.124\) fails the third owner's signed \(C\) by \(>.00259239\). These points are not asserted to describe the full feasible set's boundary. No interpolation of pointwise signs is used for the accepted band.

For any \(\gamma\) in the accepted band, start with the literal first quadratic and build the true later owner graphs in order. At \(t=0\) the opposite vertical orientations and positive inward incidence supply transverse ray roots in their genuine earlier graphs. The graph abscissa derivatives are strictly positive, both for each owner and for each later source's use of its earlier owners. Thus the roots move to the correct positive sides for sufficiently small \(t>0\); earlier owner parameter windows may be chosen larger than the final small common marked window. The actual positive terminal ellipse branch is regular and has strictly correct curvature and normal signs by the oriented \(W,C\) tests. The local implicit charts and strict signs remain valid near each compact parameter value \(\gamma\); finite subcover/continuity supplies one small interval that works uniformly in the closed band. On each controller the actual contacts are on its one correctly bowed graph and are jointly supported by its tangents. This is a local geometric/optical sufficiency result, not a finite range or price extension.

Independently reviewed in the stated scope, including the directed replay where applicable.
