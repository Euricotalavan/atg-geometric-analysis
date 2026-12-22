# R159d: exact collision chart for the two missing-wire signs

This is a local theorem about a different, deliberately singular slice of the nonlocal-mate problem. It proves a smooth **blown-up** chart through coincidence of two labels and why sign reversal here gives no 20-wire IVT. It does not prove that the two distant nonlocal fixtures of the paired R159 note lie on one globally continued component.

## Regularized equations at the collision

Use ideal feeds \(1,\dots,5\) on pages \(1,2,3,4,3\). The host is feed 4. The extra site \(M\) is on the host page. Fix \(x_1=-1,h_1=1.7,v_1=0,h_3=1/4\); allow \(x_3\) to vary. Let \(a\) denote the *signed physical spine-coordinate gap* \(x_M-x_4\), and write
\[
 x_M=x_4+a,\quad h_M=h_4+aH,\quad v_M=v_4+aV,\quad
 \ell_M=\ell_4+aL.
\]
At the ideal limit every feed has \(\ell_j=x_j\), but the mate's logarithmic upper-half-plane height is given only by the displayed expression. For any such pair let \(C_{ij}\) be book cosh minus hyperbolic cosh, as in the paired R159 note. Retain all ten old pair equations. For \(j=1,2,3\) use
\[
 \frac{C_{Mj}-C_{4j}}{a};
\]
the numerator vanishes identically at \(a=0\), and \(C_{4j}=0\) on the retained old system. For the host wire use \(C_{M4}/a^2\). Here the latter numerator and its derivative in \(a\) vanish identically at \(a=0\) even off the old system, since both actual distances are zero there and cosh is even in length. Smoothness explicitly follows either by Taylor division or by integrating the relevant derivatives; the book term at the host has the even series for \(\cosh(a\sqrt{1+H^2})\).

At the ideal point \(t=0,a=0\) put \(s=x_4-x_j\), \(g=h_4+h_j\), \(u=v_4-v_j\), \(q=e^{-x_4-x_j}\), \(D=\sqrt{s^2+g^2}\), \(B=\tfrac12 q u^2\). The three cross-page limiting rows are
\[
 \frac{\sinh D}{D}(s+gH)-quV+(B-\sinh s)L .
\]
The limiting within-page row is
\[
 \frac{1+H^2-L^2-e^{-2x_4}V^2}{2}.
\]
Thus the regularized square system has fourteen unknowns \((x_2,h_2,x_4,h_4,x_5,h_5,v_2,v_3,v_4,v_5,x_3,H,V,L)\), and fourteen rows. In particular this is not testing the plainly singular unregularized mate equations at coincidence.

The exact Q54 runner \(\texttt{atg-r159-signed-mate-collision-chart-q54.mjs}\) certifies a zero of this limiting system in radius \(10^{-24}\), with derivative contraction \(<2.701\cdot10^{-8}\) and center displacement \(<8.013\cdot10^{-47}\). It uses outward interval differentiation of the above formulas. At that root \(H\approx-.511466949844\), \(V\approx.000053765251\), \(L\approx1.117989046915\). The same cross-page limiting row evaluated for \(j=5\), the omitted fifth-feed wire, exceeds \(4740.92\); \(L-1>.11798\). All old heights and book/upper-half-plane label separations are strict at this limit. For example each old feed has positive height, and their \(v\)-coordinates are distinct (\(v_1=0<v_5<v_4<v_2<v_3\), already visible from the exact box center whose independent coordinate widths are \(10^{-24}\)).

## Finite joint chart and the two strict actual losses

For \(t=1/\lambda>0\), put the actual spine label at \(\lambda\) and the hyperbolic counterpart at \((0,e^\lambda)\). Replace \(\ell_j\) for the five feeds by \(\log Y_j(t)\), using the same smooth R158 exact calibration and the flat extension at \(t\le0\). Use \(\ell_M=\ell_4+aL\) with this finite \(\ell_4\). The regularized equations are smooth jointly in \(t,a\) (the apparent quotients in \(a\) are removed as above). Their derivative at \(t=a=0\) is the certified invertible one, so the smooth implicit-function theorem gives one nearby branch for all sufficiently small \(t\) and \(a\). Its five finite spine wires and fourteen old pair wires are exact for \(t>0,a\ne0\), and the physical mate is distinct from host because their longitude difference is exactly \(a\). The corresponding hyperbolic mate is also distinct for such \(a\), since its logarithmic height differs by \(aL\) and \(L>1\) persists. It stays physically and hyperbolically distinct from all other feeds by their old strict separations.

For the omitted old wire, \((C_{M5}-C_{45})/a\) is likewise smooth and has strictly positive limit \(>4740.92\). Since \(C_{45}=0\), its sign is strictly that of \(a\) in a joint small rectangle. The omitted spine-distance defect has the same conclusion. To see its smoothness, put \(\rho=e^{-\lambda}\) with flat extension to zero, \(y=e^{\ell_M}\) and \(Z=(1+\rho^2(v_M^2+y^2))/y\). From the exact upper-half-plane formula,
\[
 d_H(M,E)-\lambda=\log\frac{Z+\sqrt{Z^2-4\rho^2}}{2},
\]
and \(d_{\rm book}(M,E)-\lambda\) has the usual smooth square-root expression in \(t\). At \(t=0\) their book-minus-hyperbolic difference is identically \(\ell_M-x_M=a(L-1)\). At \(a=0\) the finite difference vanishes on this chart because host 4 is an exact spine feed. Dividing the smooth difference by \(a\) thus gives a smooth function with strictly positive joint limiting value \(>.11798\). Both omitted **actual finite** wires are too long for \(a>0\), and too short for \(a<0\).

This chart produces exact 19/21 on both sides and an exact local obstruction to a 20th matched wire along this branch. The sign change is through \(a=0\), where the labels coincide and do not give a seven-point metric. The same statements remain locally valid when the two pinned heights are varied sufficiently slightly, by the parameterized implicit-function theorem. No claim about other gauges, different branches, or connection to the distant fixtures is implied.


The exact replay and finite smooth continuation argument were independently checked. Replay: `node code/atg-r159-signed-mate-collision-chart-q54.mjs`.
