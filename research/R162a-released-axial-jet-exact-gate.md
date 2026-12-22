# R162a: exact axial entrance gates for a released first jet

The setting is the serial reflected planar geometry used for the four positive \(X\) radii, with fixed folded foci \(F_i=(-\log\cosh i,0)\), \(i=1,\dots,4\), and prescribed mixed profiles \(h_i(t)=\operatorname{arcosh}(\cosh i\cosh t)\) for \(Y_t=(t,0)\). This note classifies the **strict local axial entrance checks** for this model. It supplies a no-direct-two-bank result with the same folded foci, not a general geometric or spectral obstruction. The local sufficiency statement yields an unspecified neighborhood of \(t=0\), not a closed band through .3, not an earlier full spectral character, and not an eventual tail.

## 1. Common axial positions and normals

At \(t=0\) the incident unit vector is \(e^-=(0,1)\) for all four targets. Choose a first graph with \(Q_0=(0,r)\), \(r>0\), first slope \(s_0\), and its physical second derivative \(k_0\) there. Reflect \(e^-\) in that tangent to obtain \(e_0\). For example,
\[
0<r<\bigl(1-(\log\cosh1)^2\bigr)/2
\]
suffices for a positive-arm first owner terminal: \(|Q_0-F_1|<1-r\), so the equation \(\rho+|Q_0+\rho e_0-F_1|=1-r\) has its unique positive unsquared root with \(0<\rho<1-r\). This follows either from the elementary ellipse fraction or from the strict inequality at \(\rho=0\) and the degenerate \(\rho=1-r\) endpoint being excluded. At this terminal \(P_1\), separately require the model's strict signs: its ordinate is negative, the inward terminal normal has negative second component, and its first component is positive. In particular \(e_1=(F_1-P_1)/|F_1-P_1|\) has nonzero vertical component.

Inductively let \(P_i\) be the terminal of owner \(i\), and allow all higher targets to reflect at its genuine owner tangent into the direction \(e_i=(F_i-P_i)/|F_i-P_i|\). At \(t=0\) these higher targets share the same incident ray, bend and tangent with the owner. The owner consumes total length exactly \(i\) from \(Y_0\) through \(P_i\) to \(F_i\), since \(h_i(0)=i\). The next owner's remaining budget at \(F_{i-1}\) is therefore one. Put \(d_i=\log\cosh i-\log\cosh(i-1)\in(0,1)\) for \(i\ge2\). The actual positive axial bend is
\[
 P_i=F_{i-1}+\delta_i e_{i-1},\quad
 \delta_i=\frac{1-d_i^2}{2(1+d_i e_{i-1,x})},\quad
 R_i=|F_i-P_i|=1-\delta_i.
\]
Indeed this is obtained from \(|(d_i,0)+\delta_i e_{i-1}|=1-\delta_i\), and \((1-d_i)/2\le\delta_i\le(1+d_i)/2\) makes both arms positive, so no wrong squared branch is used. In particular the bend is beyond the previous focus. The next terminal normal is \(N_i=(d_i,0)+e_{i-1}\), obtained by writing \(Q-F_i+D e_{i-1}\) at \(Q=F_{i-1},D=1\). Its vertical component has the same sign as the bend's ordinate; these signs alternate strictly. Its inward transversality \(L_i=N_i\cdot e_{i-1}>0\) holds without an extra bound. Its **rightward** component needs the separate exact condition \(e_{i-1,x}>-d_i\).

These three rightward tests can be reduced to one interval. Write \(\xi_i=\operatorname{arctanh}(e_{i,x})\), \(b_i=\operatorname{arctanh}d_i\). Using the above formula,
\[
 e_{i,x}=-\frac{(1+d_i^2)e_{i-1,x}+2d_i}{1+d_i^2+2d_i e_{i-1,x}},
 \qquad \xi_i=-\xi_{i-1}-2b_i .
\]
Thus the rightward normals for owners \(2,3,4\) are equivalent to
\[
 \max(-b_2,\ 2b_3-2b_2-b_4)<\xi_1<b_3-2b_2.
\]
The interval is nonempty because \(b_2<b_3<b_4\) (strict convexity of \(\log\cosh\)). This last observation is not a claim that an arbitrary first-jet family hits the permitted interval.

## 2. Exact transverse derivative transfer

Write \(J\) for positive quarter rotation. Along one actual ray family at the common axial phase, define the small transverse state \((q,\omega)=(V\cdot JE,\omega)\), where \(V\) is the velocity of a chosen point on the ray and \(E'=\omega JE\). Traveling by axial length \(\ell\) sends \((q,\omega)\) to \((q+\ell\omega,\omega)\) even if the travel length varies: its derivative is tangential. At a true contact with graph tangent \(T=(1,s)\), its station derivative satisfies \(x'=q/(T\cdot JE)\). Reflection sends the state to
\[
 (q,\omega)\longmapsto(-q,\beta q-\omega),\qquad
 \beta=\frac{2k}{(1+s^2)(T\cdot JE)}
\]
for physical curvature \(k=f''\). This follows by differentiating the specular angle identity and noting that the reflection fixes the contact velocity and reverses its \(JE\)-projection. Both transfer matrices have determinant \(1\). Initially the state is \((-1,\lambda)\) for \(\lambda=\lambda_j=\coth j\), as follows by differentiation of the incident unit direction \((-\cosh j\,\sinh t,\sinh j)/\sinh h_j(t)\) at zero. The initial physical curvature must be used: for instance at \(Q_0\) the reflection coefficient is \(-2k_0/(1+s_0^2)\), not \(-2k_0\) unless \(s_0=0\). All states on an already fixed axial prefix are therefore affine in \(\lambda\); values at intermediate \(\lambda\) may be read as a linear algebra extension, not as extra routed targets.

At a true terminal, let \(Q\) be the incoming origin, \(D\) its remaining budget, \(P=Q+\rho E\), and \(R=D-\rho=|P-F|\). Write \(N=Q-F+DE\), \(L=N\cdot E>0\). If the state at the incoming origin is \((q,\omega)\), put \(W=q+\rho\omega\) and \(C=q+D\omega\). We have \(D'=-V\cdot E\) by induction: the derivative of the prescribed \(h_j\) is minus the initial horizontal direction, so this holds at \(Y_t\); subtracting an arm derivative \((V_{\rm next}-V)\cdot E\) and using specular reflection (which preserves the tangential dot product with \(V_{\rm next}\)) gives it at the next origin. Differentiation now gives \(N'=CJE\). The graph's \(x'=-N_y W/L\), and its tangent angle derivative is \(\gamma=LC/\|N\|^2=C/(2R)\), since \(\|N\|^2=2RL\). Thus at the owner terminal the reflection coefficient is exactly
\[
 \beta_i=\frac{2\gamma_i}{W_i}=\frac{C_i}{R_iW_i}.
\]
This uses the owner-generated physical graph tangent and second derivative, not an independently prescribed curvature on that later graph.

Now reflect through owner \(i\)'s actual terminal and advance formally to its own \(F_i\) along the axial leg. At \(\lambda_i\) the new state is \((0,w_i)\), where \(w_i=W_i/R_i\), since the reflected angular speed is \(C_i/R_i-\omega=W_i/R_i\) and the reflected transverse coordinate is \(-W_i\). The full product has determinant \(1\); the initial state together with its \(\lambda\)-derivative has determinant \(-1\). Hence at this focus
\[
 q(F_i;\lambda)=\frac{\lambda-\lambda_i}{w_i}
 \qquad (w_i\ne0).
\]
This identity uses a transverse state at the axial location of the old focus, not a requirement that another target's varying off-axis ray must meet that same focus. At owner \(i\ge2\), write \(q_F=q(F_{i-1};\lambda_i)\) and \(\omega_F=\omega(F_{i-1};\lambda_i)\). Then \(W_i=q_F+\delta_i\omega_F\), \(C_i=q_F+\omega_F\), and \(W_i=(1-\delta_i)w_i\), so precisely
\[
 C_i=\frac{1-\delta_i}{\delta_i}\left(w_i-\frac{\lambda_i-\lambda_{i-1}}{w_{i-1}}\right).
\]
With \(\varepsilon_i=(-1)^{i+1}\) the required signs are \(\varepsilon_i W_i>0\), \(\varepsilon_i C_i<0\). Assuming the preceding owner sign, these are **equivalent** to
\[
 \varepsilon_i w_i>0,\qquad
 0<|w_iw_{i-1}|<\coth(i-1)-\coth i.
\]
The first owner's derivative signs are checked directly. To check all higher targets advancing at any earlier owner \(P_i\), the associated incoming \(q(\lambda)\) is affine, the nonzero \((1,s_i)\cdot JE=-L_i/N_{i,y}\) is independent of the target in that shared axial chart, and it suffices to check the two endpoints \(\lambda_i,\lambda_4\). At the common first contact the velocity is \(1-r\lambda_j\); the sufficient upper bound on \(r\) in Section 1 in particular makes it positive.

## 3. Local sufficiency and the separate direct obstruction

For a chosen smooth first graph with the stipulated strict convexity near \(Q_0\), success of all stated geometric and derivative gates certifies a genuinely shared short axial continuation. At a relay the incidence equation in the actual graph abscissa has nonzero derivative \((1,s)\cdot JE\); at a terminal the ellipse denominator is positive and both unsquared arms are strictly positive. Construct successively each owner's smooth terminal curve around zero using those regular equations and the previous owners' curves. Positive owning \(x'\) makes it a graph, signed strict curvature persists, and the same nonzero derivatives give every higher route through that **same** graph. Positive visit \(x'\) keeps all small positive targets on its positive-phase part. Strict physical support follows from the signed curvature on a sufficiently small interval; the inward sign at each contact excludes previous points of its incoming ray. Finitely many stages allow a single short window. For \(C^2\) first data these checks may instead be read as strict axial first-variation conditions; where higher differentiability through the owner construction is needed, choose the analytic first graph with those same axial jets. All geometry and strict gate values vary continuously in the first jet while denominators stay nonzero. This explains local stability under release of the old jet, not a bound on how far the compatible routes continue. A finite .3 theorem needs all physical relay equations, supports, sign regimes, capacity pricing and any required prior/far overlaps independently over a whole interval.

There is also an exact obstruction to replacing the serial geometry by a common **direct** second-bank path for two target radii, keeping these folded foci. At \(t=0\) the shared physical first hit and reflected ray are common. Two different second-bank points cannot both be strictly inward contacts supported by one controller: the farther point's actual inward tangent excludes every earlier point on the same ray, including the nearer point. Thus the second bend would have to be one point \(P\), with the same accumulated prefix length for both targets. Their required final Euclidean lengths would differ by \(j-i\). But
\[
 \big||P-F_j|-|P-F_i|\big|\le|F_j-F_i|
 =\log\cosh j-\log\cosh i<j-i
\]
for \(j>i\), since \(\tanh x<1\). The contradiction holds irrespective of a released first jet. It only excludes this common regular direct topology with the prescribed focus placement and joint actual supports; it does not constrain retuned focus positions or unrelated realizations.


## Directed axial example

The first jet \((r,s_0,k_0)=(.05,-.16,.12)\), obtained by the literal first graph \(f(x)=.05-.16x+.06x^2\), satisfies the strict entrance gates. The independent Q36 transfer replay atg-r162-released-axial-jet-transfer-q36.mjs uses the formulas above and verifies all actual axial arm and orientation signs, all later-owner visit signs, \(N_{i,x}>.0074\), and adjacent product margins \(>.052,\ >.00375,\ >.00120\), respectively. It does not sample or certify any nonzero-time window.

Independently reviewed in the stated scope, including the directed replay where applicable.
