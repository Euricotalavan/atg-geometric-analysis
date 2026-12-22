# R166: exactly 26 of 28 distances on eight distinct nonspinal marks

There is a genuinely noncollinear hyperbolic eight-point configuration whose 28 labeled distances agree with those of a Euclidean book on exactly 26 pairs. In the book the open-page counts are \(3+2+2+1\); no marked point lies on the spine. The only mismatches are the two disjoint same-page mirror pairs. This is an existence result for a different geometry from R164/R165, not a universal optimality theorem or an exact eight-point embedding.

## Common finite book and hyperbolic placement

Use the isosceles construction of the adjacent R166 eight-24 proof, now allowing both exterior longitudes to move. In one unfolded coordinate plane the anchors
\[
 A_\pm=(\pm a,0),\qquad C=(0,b)
\]
occupy one page below the horizontal spine \(y=b\ell\). The other pages fold above it and carry respectively
\[
 P_\pm=(\pm x_P,bY),\qquad Q_\pm=(\pm x_Q,bZ),\qquad E=(0,b\kappa).
\]
The physical gates are \(b>0\) and \(1<\ell<\min(Y,Z,\kappa)\). Within the anchor page, and between any anchor and an exterior mark, use ordinary unfolded planar distances. A cross-page pair of exterior marks has squared length \((x_i-x_j)^2+(y_i+y_j-2b\ell)^2\).

In a common hyperboloid, with Lorentz product \(u_0v_0-u_1v_1-u_2v_2\), take \(A_\pm^H=(\cosh a,\pm\sinh a,0)\),
\[
 f_a(s)=\operatorname{arcosh}\frac{\cosh\sqrt{a^2+s^2}}{\cosh a},\quad
 C^H=(\cosh f_a(b),0,\sinh f_a(b)),\quad
 E^H=(\cosh f_a(b\kappa),0,-\sinh f_a(b\kappa)).
\]
Calibrate \(\kappa>1\) by \(\kappa-1=[f_a(b\kappa)+f_a(b)]/b\). At \(b=0\) its analytic equation in \(\varepsilon=b^2\) has the simple root \(\kappa_0=(1+\beta)/(1-\beta)\), \(\beta=\sqrt{\tanh(a)/a}<1\); this exact law matches \(CE\). The other \(E\)-anchor wires and the three own anchor wires match exactly. For \(b\ge0\), the same expression can be written in the form \(f_a(bw)=\operatorname{arsinh}(b\sqrt{(\cosh^2 f_a(bw)-1)/b^2})\) near \(b=0\), for positive normalized \(w\); its odd continuation provides analyticity after division by \(b\).

For a positive exterior folded point \((z,bW)\), its \(A_\pm\)-anchor distances \(r_\pm=\sqrt{(z\mp a)^2+b^2W^2}\) determine
\[
 U_0=\frac{\cosh r_++\cosh r_-}{2\cosh a},\qquad
 U_1=\frac{\cosh r_- -\cosh r_+}{2\sinh a}.
\]
Use the third coordinates \(U_2=+b\sqrt{(U_0^2-U_1^2-1)/b^2}\) for \(P_+\) and \(U_2=-b\sqrt{(U_0^2-U_1^2-1)/b^2}\) for \(Q_+\), and reflect \(U_1\) for the negative mirror partner. The analytic radial factor is strictly positive by the expansion below. This simultaneously matches both anchor wires to each of the mirror marks. All hyperbolic points are in one common coordinate system.

## Actual equations and verified simple small-scale endpoint

The leading Fermi geometry about the hyperbolic anchor axis is \(t=z+b^2u+O(b^4)\), \(v=bw+O(b^3)\). The two explicitly matched anchor cosine equations give
\[
 \alpha^2=\frac{\operatorname{sinhc}(z-a)\operatorname{sinhc}(z+a)}{\operatorname{sinhc}(2a)},\quad
 w=\sigma W\alpha,\quad
 u=\frac{W^2}{2}\left(\frac1{z+a}-\alpha^2\coth(z+a)\right),
\tag{1}
\]
where \(\sigma=+1\) for \(P\), \(-1\) for \(Q\), and \(\operatorname{sinhc}(s)=\sinh(s)/s\). To derive these coefficients without assuming a sign, expand \(c_z=\sqrt{U_0^2-U_1^2}\) and \(t=\operatorname{artanh}(U_1/U_0)\), which are analytic at the base, and compare the two anchor cosines \(c_z\cosh(t\mp a)\). The longitudinal coefficient is \(u\), and the coefficient of \(b^2\) in \(c_z^2-1\) is \(W^2\alpha^2>0\). Selecting the signed analytic \(U_2\) therefore gives the stated \(w\). Formula (1) uses \(z+a\) to avoid artificial singular behavior at \(z=a\); our endpoint itself has distinct longitudes.

Set
\[
 {\cal R}(g,u,w,v)=2gu+g\coth g\,(w^2+v^2)-2wv/\operatorname{sinhc}(g).
\]
For two arcs with starting longitudinal difference \(g\), longitudinal order-\(b^2\) difference \(u\), and signed transverse coefficients \(w,v\), this is the leading coefficient of \(d_H^2-g^2\) after dividing by \(b^2\). It follows by expanding \(\cosh v_1\cosh v_2\cosh(t_1-t_2)-\sinh v_1\sinh v_2\) and using \((\cosh\sqrt q)'=\operatorname{sinhc}(\sqrt q)/2\). Let \((u_P,w_P)\), \((u_Q,w_Q)\) be (1) for the two mirrored types. At zero the six exact normalized equations equate the two columns:
\[
\begin{array}{c|l|l}
 & H\text{ coefficient} & \text{book coefficient}\\\hline
 CP_+&{\cal R}(x_P,u_P,w_P,\beta)&(Y-1)^2\\
 CQ_+&{\cal R}(x_Q,u_Q,w_Q,\beta)&(Z-1)^2\\
 EP_+&{\cal R}(x_P,u_P,w_P,-\beta\kappa_0)&(Y+\kappa_0-2\ell)^2\\
 EQ_+&{\cal R}(x_Q,u_Q,w_Q,-\beta\kappa_0)&(Z+\kappa_0-2\ell)^2\\
 P_+Q_+&{\cal R}(x_P-x_Q,u_P-u_Q,w_P,w_Q)&(Y+Z-2\ell)^2\\
 P_+Q_-&{\cal R}(x_P+x_Q,u_P+u_Q,w_P,w_Q)&(Y+Z-2\ell)^2
\end{array}
\]
Unlike the eight-24 branch, the last equation is included and \(x_P\) is an active variable. Each row is the exact value at \(\varepsilon=0\) of the actual squared hyperbolic distance minus actual squared book distance divided by \(\varepsilon=b^2\). Those squared distances have equal constant terms in the active variables, and every limiting longitudinal gap used here is strictly nonzero, including \(x_Q-x_P\). The analytic cosine parametrization and division after cancellation therefore define actual analytic equations on a neighborhood of the boundary root.

The standalone directed Q54 checker \(\texttt{atg-r166-isosceles-eight-exact-26-no-spine-q54.mjs}\) certifies a common simple zero of the six boundary rows. In order \((a,x_Q,Y,Z,\ell,x_P)\), it is approximately
\[
(19.921121836529,\ 19.064665564594,\ 3.892388192470,\ 3.892399820386,\ 1.170457612783,\ 19.064575080602).
\]
The closed sup-norm radius is \(10^{-20}\), the directed preconditioned derivative bound is \(<1.93\cdot10^{-10}\), and the directed preconditioned center correction is \(<6.996\cdot10^{-48}\). Thus a fixed rational preconditioner gives a strict self-map contraction with invertible derivative. The checker enforces \(x_Q-x_P>.0000904\), every normalized depth \(>.170\), and strictly positive own-pair squared differences below. The approximate proposals do not justify any of these assertions without the outward interval replay.

At the simple zero the analytic implicit function theorem supplies a true solution of all six actual nonlinear equations for every sufficiently small positive \(\varepsilon\). Selecting any such \(b=\sqrt{\varepsilon}>0\) makes a literal finite book and one true hyperbolic placement. The anchor horizontal magnitudes \(a,x_P,x_Q\) are mutually distinct and positive at the zero and stay so. The only remaining longitudinal equality is \(C,E\), which have positive exact distance \(b(\kappa-1)\) for \(b>0\). All eight sites, on both sides, are distinct and the anchor triangle is noncollinear. There is no marked point on the spine.

The three anchor wires, all fifteen anchor-exterior wires, the four singleton-to-mirror wires, and **all four** cross \(P,Q\) wires match, with the mirror equivalents supplied by the same hyperbolic reflection. This is \(3+15+4+4=26\). The only unretained rows \(P_+P_-\) and \(Q_+Q_-\) have positive leading squared-difference coefficients
\[
 8x_Pu_P+4x_P\tanh(x_P)w_P^2>29.63,\qquad
 8x_Qu_Q+4x_Q\tanh(x_Q)w_Q^2>29.63.
\]
They are obtained from \({\cal R}(2z,2u,w,w)\) and the actual same-page lengths \(2z\). The strict signs persist, giving exactly 26 distances, with the mismatches a matching of two edges.


## Standalone direct finite witness at \(b=1/1000\)

The independent-scope tape \(\texttt{atg-r166-isosceles-eight-exact-26-explicit-finite-q84.mjs}\) checks one actual positive-scale placement directly. It uses the same book layout and exact hyperboloid formulas, with \(b=.001\) fixed and \(\kappa\) a seventh unknown. The seven rows are the actual \(CE\) wire and the six distances in the table. Each residual is
\[
\frac{\cosh d_H-\cosh d_{\rm book}}{b^2(1+\cosh d_{\rm book})},
\]
whose strictly positive denominator does not change the equation. The two \(A_\pm\) cosines are still built into each exterior point, not included as approximate residuals. The singleton and \(C\) still have their actual opposite/positive transverse signs, respectively.

Because the direct positive-scale hyperboloid coordinates are large and nearly cancel, the replay uses a finer directed scale \(10^{84}\) and forms its point preconditioners by signed decimal Gaussian elimination, not a floating inverse. The final fixed rational preconditioner has a fully interval-verified derivative norm \(<5.65\cdot10^{-17}\) and center shift \(<1.886\cdot10^{-63}\) on a closed radius \(10^{-39}\) sup-norm box. Invertibility of the preconditioner follows from the same norm bound. All normalized heights exceed \(.170\) and \(x_Q-x_P>.0000904\). The two omitted wires each have strictly positive residual in the above cosh scaling, with exact lower bound \(.3886\). Thus the same 26-wire accounting holds at this literal finite scale independently of any estimate on the implicit family's neighborhood.
