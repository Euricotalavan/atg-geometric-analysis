# A collapsing but regular two-focus launch for growing radial lists

This supplies genuinely released initial data in the small-radius regime that any R171-style growing list must eventually confront. There are constants \(a_0>0\) and \(s_0>0\) such that, for each \(0<a<a_0\), a second radius \(b\sim(4a)^{1/3}\) has a true regular two-focus optical realization on the common phase band \(0\le t\le s_0a\). The two radius choices also satisfy the positive axial deficit rule used by R146d. The positive window is proportional to the *smallest* radius, not uniform in physical Y length. The result adds no third compact focus and constructs no cofinal full-cross witness.

## 1. Released polynomial and exact axial seed

Use the actual first graph near 0
\[
 f_a(x)=a(1/5-x/4+x^2/20).
\]
The axial contact is \((0,a/5)\), first slope \(-a/4\), and first second derivative \(a/10\). In the second bank put \(F_a=(-c_a,0)\), \(c_a=\log\cosh a\). For the axial F1 terminal let \(D=a-a/5\), \(E\) be the true first reflected direction and \(v=(0,a/5)-F_a\). Use the positive ellipse arm
\[
 \rho=\frac{D^2-\|v\|^2}{2(D+v\cdot E)},\qquad N=v+DE,\qquad R=D-\rho.
\]
All following limits are expansions of these exact equations, \(a\downarrow0\):
\[
 \frac{\rho}{a}\to\tfrac12,\quad \frac Ra\to\tfrac3{10},\quad
 \frac{N_x}{a^2}\to\tfrac1{10},\quad
 \frac{N_y}{a}\to-\tfrac35,\quad
 \frac{P_y}{a}\to-\tfrac3{10}.
\]
Indeed \(E_x/a\to-1/2,\ E_y\to-1,\ c_a/a^2\to1/2\). The unsquared arms are positive for small \(a\), and \(L/a=(D+v\cdot E)/a\to3/5>0\). Their actual outgoing direction to \(F_a\) has leftward rapidity
\[
 \gamma_1=\operatorname{artanh}\!\left(-\frac{(F_a-P)_x}{R}\right)
            =\tfrac56 a+O(a^3),
\]
since \(P_x/a^2\to-1/4\). Thus \(d_a=a-\gamma_1=a/6+O(a^3)>0\).

The physical derivative states satisfy \(W_1=3/10+O(a^2)\), and
\[
 \frac{C_1}{a^2}\longrightarrow -\frac13+\frac{16}{125}<0.
\]
For the second limit apply the true first reflection identity
\(C=-C_0+2D f_a''(x)x'(t)/(1+f_a'(x)^2)\) at \(t=0\), where
\(C_0=a\coth a-1\) and \(x'(0)=1-(a/5)\coth a\to4/5\). For the first limit \(M=1-(a/5)\coth a\to4/5\), \(\omega=-1/a+O(a)\), and \(W=M+\rho\omega\). In particular the terminal abscissa advances and its downward curvature sign is correct. The physical angular speed after reflection toward the old focus is \(w_1=W_1/R=a^{-1}+O(a)\).

Pick \(b>a\) by the R146d equality
\[
 \Delta(a,b)=a+b-2\operatorname{artanh}\bigl((c_b-c_a)/(b-a)\bigr)=2d_a.
\]
There is a regular positive branch \(a=\zeta^3,\ b=\zeta B(\zeta)\), with \(B(0)=4^{1/3}\). Indeed
\[
 \Delta(a,b)=\frac{(a+b)(b-a)^2}{12}+O(b^5)\quad(0\le a<b\to0),
\]
by expanding the averaged \(\tanh\) and then \(\operatorname{artanh}\). All functions are analytic in \(\zeta,B\) after division by \(\zeta^3\); the leading equation is \(B^3/12=1/3\) and its \(B\)-derivative is nonzero. This gives both the exact calibration and \(b/a\to\infty\). The next axial bend is strictly beyond \(F_a\) by the positive unsquared root with length budget \(b-a\) there. Its new deficit is again \(d_a>0\).

## 2. The genuine first owner is uniform on \(0\le t\le \text{const}\,a\)

Write \(t=a s,\ x=a X\), and divide planar positions and length budgets for the \(a\)-source by \(a\). The divided incident \(\sinh H_a(as)/a\), initial direction and optical evaluations extend analytically to \(a=0\) for \(s\) near zero, because \(H_a(as)^2/a^2\) extends analytically with leading \(1+s^2\). This uses the smooth inverse of \(z\mapsto\cosh\sqrt z\) near \(z=0\). The initial equation has nonzero \(X\)-derivative; its limit yields \(X=4s/5\). The signed first graph is then horizontal at height \(1/5\). The limiting reflected direction is \((-s,-1)/\sqrt{1+s^2}\); the normalized terminal equation gives
\[
 P_a(as)/a\longrightarrow (3s/10,-3/10),\qquad N_a(as)/a\longrightarrow(0,-3/5).
\]
For example the normalized incident budget is \(4\sqrt{1+s^2}/5\), its exact normalized ellipse \(L\) has leading \(3/(5\sqrt{1+s^2})\), and the terminal arm has leading \(\sqrt{1+s^2}/2\). Both terminal arms and the real inward denominator remain positive near \(s=0\).

The limiting zero in \(N_x/a\) is identically zero in \(s\), so the extension \(N_x/a^2\) is analytic and has strictly positive value \(1/10\) at \(s=0,a=0\). The first reflection formula gives the analytic divided \(C/a^2\) with the strictly negative value from §1, since \(C_0(a,as)/a^2\) extends smoothly and \(D=O(a)\), \(f_a''=a/10\). Thus for one fixed small \(s_*>0\) all these strict signs hold on \([0,s_*]\) for small \(a\), and \(d(P_{a,x}(as)/a)/ds>0\). In particular the genuine F1 terminal can be written as one graph throughout the occupied stations; it is downward and correctly concave, and its physical curvature is \(O(a)\) there. The last estimate follows from tangent angular derivative \(C/(2R)=O(a)\), positive velocity bounded below, and bounded slope. Its slope is \(O(a)\) also directly from \(N_x/a=O(a)\), \(|N_y|/a\) bounded below.

## 3. A second exact owner on a common short band

Next route the genuine \(b\)-source at \(t=a s\) through this same old F1 graph. Dividing the second ray's first contact coordinates by \(a\) gives \(Q/a\to(s,1/5)\) uniformly for bounded small \(s\), because \(\sinh(as)/\tanh b=O(a/b)\). Its reflected direction tends to \((0,-1)\), reaching the normalized F1 graph at \((s,-3/10)\), transverse with inward sign. The normalized F1 station there has owner phase \(u/a\to10s/3\), as its graph parameterization in §2 has \(x/a=3(u/a)/10\). The intersection extends smoothly in \((\zeta,s)\) by the scalar implicit function theorem, after the \(a\)-division, and its actual physical abscissa has derivative with respect to \(t\) tending to 1. At \(s=0\) it is exactly the shared axial station. Thus for one \(s_0>0\) small enough the nonnegative phases \(0\le s\le s_0\) stay on the admitted positive-phase part of the actual F1 graph, within its \([0,s_*]\) owner horizon; one can first use an open implicit neighborhood of the axial station and then restrict using the positive first derivative. The inward tangent ensures true first entry, not a later algebraic root. The first two physical arms here have length \(O(a)\).

For the new terminal in the third bank, after the two real reflections, \(E_y\to1\), \(E_x=O(a/b)\), and the previously used position is \(O(a)\). Dividing its remaining budget \(D\), its inward denominator \(L\), and its elliptical arms by \(b\) gives the limits \(1,1,1/2,1/2\), respectively. In particular the terminal height is positive of order \(b\). Also \(N_x=c_b+O(a)\), so \(N_x/b^2\to1/2\), since \(a=O(b^3)\), while \(N_y/b\to1\).

For the derivative gates, on the initial \(b\)-source the incoming angular speed times \(b\) tends to \(1\) and the incoming transverse state tends to \(-1\). The first and second reflections reverse that transverse component; travelling the \(O(a)\) intermediate arms costs only \(O(a/b)\) in it. Each actual reflecting curvature is \(O(a)\) by §2 and the prescribed first graph, and the actual station velocities on their occupied hits remain bounded, so the outgoing angular speed after the two reflections times \(b\) still tends to \(1\). On reaching the new terminal \(W\to-1/2\). Finally the two identities \(C^+=-C^-+2D f'' x'/(1+f'^2)\) give
\[
 C_2=C_0(b,as)+O(ab),\qquad C_0(b,as)/b^2\to1/3.
\]
The latter follows from \(H_b(as)/b\to1\) and the small-argument hyperbolic expansions. Hence \(C_2>0\), \(W_2<0\), and \(x'_2=-N_yW_2/L>0\). All estimates are uniform on the fixed small scaled interval \([0,s_0]\); only the upper bound on small \(a\) is being decreased. This proves a common \([0,s_0a]\) of genuine supported, advancing terminal curves. No unrestricted phase extrapolation is used.

For fixed small \(a\), one may continue the last occupied first graph jet by a convex decreasing connector to the usual exponential sufficiently far out: its chord lies strictly between the negative original endpoint slope and the exponentially small negative final slope, so the two curvature moments admit a positive curvature pulse. The R164 eventual mechanism for the same two positive radii supplies genuine late banks; the compact strict heights and rightward normals support sufficiently late tapering tangents in both directions. With the actual zero focus-order marker, the verified adjacent-bank finite selectors and two axis copies therefore supply the usual single fresh fixed-field price for the two-focus compact band and eventual rays. This optional attachment does not fill a middle gap or preserve an earlier price.

The constant \(s_0\) is independent of \(a\), but no numerical value is claimed. The proof does **not** assert any third regular compact owner. The exact zero deficit can be reused for the separate R146d higher zero+tail schedule; that schedule by itself contains no control on the later \(t>0\) compact owner derivatives, and cannot upgrade this shrinking band to a fixed cofinal Y window.
