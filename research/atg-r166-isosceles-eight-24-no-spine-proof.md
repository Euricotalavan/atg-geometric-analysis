# R166: an eight-site 24-wire family with open-page counts 3+2+2+1 and no spine mark

This is an exact positive partial result for a different geometry from the one-spine R164/R165 constructions. It realizes eight distinct hyperbolic labels in a literal Euclidean four-page book on exactly 24 of 28 pairs, for all sufficiently small positive scale \(b\). No marked site is on the book spine. The four omitted pairs will be the two within-mirror pairs and the two opposed-sign mixed wires. There is no 25/26-wire or optimality claim for this table.

## Physical layout and exact common hyperbolic parameters

In the common unfolded plane take the three anchor points
\[
 A_\pm=(\pm a,0),\qquad C=(0,b)
\]
in the first page below the horizontal line \(y=b\ell\). The other open pages fold to the other side of that line and have respectively
\[
 P_\pm=(\pm4,bY),\qquad Q_\pm=(\pm x,bZ),\qquad E=(0,b\kappa).
\]
Here \(1<\ell<\min(Y,Z,\kappa)\); each pair shares its own page, and \(E\) is in a singleton page. Distances from anchors to other points are ordinary Euclidean distances in these indicated coordinates; two points in different nonanchor pages have squared distance \((x_i-x_j)^2+(y_i+y_j-2b\ell)^2\). This is one physical four-page placement.

Use the hyperboloid with inner product \(u_0v_0-u_1v_1-u_2v_2\), where the two anchor points are \(A_\pm^H=(\cosh a,\pm\sinh a,0)\). Put
\[
 f_a(r)=\operatorname{arcosh}\!\left(\frac{\cosh\sqrt{a^2+r^2}}{\cosh a}\right)\quad(r\ge0).
\]
The third anchor is \(C^H=(\cosh f_a(b),0,\sinh f_a(b))\). Take \(E^H=(\cosh f_a(b\kappa),0,-\sinh f_a(b\kappa))\), where the exact calibration
\[
 \kappa-1=\frac{f_a(b\kappa)+f_a(b)}{b}
\tag{1}
\]
matches the \(CE\) wire. The other two \(E\)-to-anchor wires and all three anchor wires are then exact. At \(b=0\), the right side of (1) is \(\beta(\kappa+1)\), with \(\beta=\sqrt{\tanh(a)/a}<1\), so the simple solution is \(\kappa_0=(1+\beta)/(1-\beta)\). The function \(f_a(bw)/b\) for positive \(w\) extends analytically in \(b^2\) near zero: its hyperbolic cosine is \(1+b^2\) times an analytic correction with positive leading coefficient, so use the analytic odd expression \(\operatorname{arsinh}(b\sqrt{(\cosh^2 f_a(bw)-1)/b^2})\). Thus the implicit function theorem solves (1) analytically in \(a,b^2\) near the base choice, with \(\kappa_0>1\).

For a folded mark \((z,bW)\) with \(z>0\), let \(r_\pm=\sqrt{(z\mp a)^2+b^2W^2}\) and define its first two hyperboloid coordinates
\[
 U_0=\frac{\cosh r_++\cosh r_-}{2\cosh a},\qquad
 U_1=\frac{\cosh r_- -\cosh r_+}{2\sinh a}.
\]
Take \(U_2=\sigma\sqrt{U_0^2-U_1^2-1}\), \(\sigma=+1\) for \(P_+\) and \(-1\) for \(Q_+\). The two \(A_\pm\) distances are automatically exact. Reflect \(U_1\) for the corresponding minus mark, keeping \(U_2\). The limits at \(b=0\) are \(U_0=\cosh z,U_1=\sinh z,U_2=0\). The radicand is \(b^2\) times a strictly positive analytic factor near the stated solution, as checked by the formula below, so the hyperboloid branch also has an analytic signed extension particular to this model.

## The first nonzero exact equations at the small-scale boundary

First define \(c_z=\sqrt{U_0^2-U_1^2}\) and \(t=\operatorname{artanh}(U_1/U_0)\) from the two specified hyperboloid coordinates. They are analytic in \(b^2\) near their positive base values, and \(U_0=c_z\cosh t,\ U_1=c_z\sinh t\). Expand \(t=z+b^2u+O(b^4)\) and \(c_z=1+\tfrac12b^2W_*+O(b^4)\), initially without assuming a sign for \(W_*\). Comparing the \(b^2\) coefficients in the two known cosines \(c_z\cosh(t\mp a)\) gives \(W_*=W^2\alpha_a(z)^2>0\) and the following formulas, with the chosen signed \(w=\sigma\sqrt{W_*}\). Define \(\operatorname{sinhc}(s)=\sinh(s)/s\):
\[
 \alpha_a(z)^2=\frac{\operatorname{sinhc}(z-a)\operatorname{sinhc}(z+a)}{\operatorname{sinhc}(2a)},\qquad
 w=\sigma W\alpha_a(z),\qquad
 u=\frac{W^2}{2}\left(\frac1{z-a}-\alpha_a(z)^2\coth(z-a)\right).
\tag{2}
\]
Indeed, after division by \(\sinh(z\mp a)\) the two comparisons read \(W^2/(2(z\mp a))=u+(w^2/2)\coth(z\mp a)\). Subtraction yields the positive \(\alpha_a^2\) and either equation fixes \(u\). We use strict \(z\ne a\), checked at both exterior marks. This certifies \(U_2=\sigma b\sqrt{(c_z^2-1)/b^2}\) analytically, and taking \(v=\operatorname{arsinh}U_2=bw+O(b^3)\) gives the actual Fermi coordinates.

For two marks whose leading longitudinal separation is \(g\ne0\), let \(u\) be the difference of their longitudinal order-\(b^2\) corrections, and \(w,v\) their signed transverse coefficients. The exact leading coefficient of \(d_H^2-g^2\) divided by \(b^2\) is
\[
 \mathcal R(g,u,w,v)=2gu+g\coth g\,(w^2+v^2)-2wv/\operatorname{sinhc}(g).
\tag{3}
\]
This follows by expanding the hyperboloid cosine
\(\cosh v_1\cosh v_2\cosh(t_1-t_2)-\sinh v_1\sinh v_2\) and using \((\cosh\sqrt q)'=\operatorname{sinhc}(\sqrt q)/2\). Formula (3) also shows why the sign choice in (2) affects the mixed rows.

Let \((u_P,w_P)\) be (2) for \(z=4,W=Y,\sigma=+1\), and \((u_Q,w_Q)\) for \(z=x,W=Z,\sigma=-1\). At the boundary \(C\) and \(E\) have zero longitudinal coordinate and transverse coefficients \(\beta\) and \(-\beta\kappa_0\). The five exact normalized equations at \(b=0\), for active \((a,x,Y,Z,\ell)\), equate:
\[
\begin{array}{c|l|l}
 &\text{hyperbolic coefficient}&\text{book coefficient}\\\hline
 CP_+&\mathcal R(4,u_P,w_P,\beta)&(Y-1)^2\\
 CQ_+&\mathcal R(x,u_Q,w_Q,\beta)&(Z-1)^2\\
 EP_+&\mathcal R(4,u_P,w_P,-\beta\kappa_0)&(Y+\kappa_0-2\ell)^2\\
 EQ_+&\mathcal R(x,u_Q,w_Q,-\beta\kappa_0)&(Z+\kappa_0-2\ell)^2\\
 P_+Q_+&\mathcal R(4-x,u_P-u_Q,w_P,w_Q)&(Y+Z-2\ell)^2 .
\end{array}
\]
Each row is the evaluation at zero of the **actual squared hyperbolic distance minus actual squared book distance divided by \(b^2\)**. Before division the distances have identical squared longitudinal base for any active values; those bases are nonzero near the verified root. The squared hyperbolic distance is analytic there via \(\operatorname{arcosh}\) of a value strictly greater than one. Its cosine is an analytic function of \(b^2\), by the signed analytic branches above. Thus division by \(b^2\) has a joint analytic extension and the normalized boundary equations suffice for an actual implicit-function argument.

## Exact certificate and count

The standalone directed Q54 replay \(\texttt{atg-r166-isosceles-eight-24-no-spine-q54.mjs}\) certifies a simple common zero in a radius-\(10^{-20}\) box near
\[
(a,x,Y,Z,\ell)=(7.013120207959,\ 10.230135990187,\ 2.824777442777,\ 5.148657537744,\ 1.292657563030).
\]
The preconditioned derivative error is \(<3.11\cdot10^{-10}\), and the center correction is \(<4.893\cdot10^{-48}\). A fixed rational preconditioner, outward special-function intervals and automatic differentiation give the usual self-mapping contraction and simple derivative. The certified normalized depths of all five named types \(\ell,\ell-1,\kappa_0-\ell,Y-\ell,Z-\ell\) exceed .292. The analytic implicit function theorem now continues the five true rows to every sufficiently small positive \(b^2\).

The six labels \(A_\pm,P_\pm,Q_\pm\) have mutually distinct nonzero limiting longitudes, and the remaining \(C,E\) have positive exact separation \(b(\kappa-1)\) for \(b>0\). Thus all eight labels are distinct in the book and in the hyperbolic plane, all have nonzero physical page depth, and the anchor triangle is noncollinear. The three anchor wires, all fifteen wires from anchors to other marks, the four \(E\)-to-pair wires, and the two aligned-sign \(P,Q\) wires are exact (the negative partners follow by the common mirror isometry). These are \(3+15+4+2=24\) distinct wires.

The opposed mixed wires are longer in H, with leading difference of squared distances \(\mathcal R(4+x,u_P+u_Q,w_P,w_Q)-(Y+Z-2\ell)^2>3.157\) after division by \(b^2\). The two same-page mirror pair distances have leading positive differences \(8\cdot4\,u_P+4\cdot4\,\tanh(4)w_P^2>11.574\) and \(8x u_Q+4x\tanh(x)w_Q^2>62.908\), respectively. These follow from (3) using \(g=2z\) (or from \(d_H(P_+,P_-)=2\operatorname{arsinh}|\cosh v\,\sinh t|\)) and the exact same-page book lengths \(2z\). Their strict signs persist, so the four omitted distances are not inadvertently restored. The construction certifies this precise 24-wire nonspinal family only.


## Independent direct finite check at \(b=1/1000\)

The optional standalone runner \(\texttt{atg-r166-isosceles-eight-24-explicit-finite-q54.mjs}\) proves an actual witness at the literal rational \(b=.001\), without needing an estimate on the implicit branch's radius. It keeps \(\kappa\) as a sixth variable instead of eliminating it, and uses the original exact \(A_\pm\) hyperboloid reconstruction, with \(C^H=(c,0,\sqrt{c^2-1})\) and \(E^H=(e,0,-\sqrt{e^2-1})\). Here \(c=\cosh\sqrt{a^2+b^2}/\cosh a\), \(e=\cosh\sqrt{a^2+b^2\kappa^2}/\cosh a\), and the two exterior branches use the literal strict signs of \(U_2\). It imposes the \(CE\) wire and the five rows in the table, each now as \((\cosh d_H-\cosh d_B)/b^2\) at finite \(b\). This only rescales the six exact equations.

Directed rational arithmetic encloses the common root with a closed sup-norm radius \(10^{-26}\), preconditioned derivative error below \(.000117\), and preconditioned center correction below \(1.524\cdot10^{-43}\). All normalized physical depths exceed \(.292\). The three independent omitted cosh residuals divided by \(b^2\) are greater than \(83960,1078,590900000\), in the order opposed mixed, within \(P\), within \(Q\). The same exact wire accounting applies. This establishes the standalone finite example even without calling upon the separate family proof.

## Why this exact mirror incidence has no isolated 25-wire possibility

If a pair \((\pm z,y)\), \(z,y>0\), retains both anchor feeds to \((\pm a,0)\) with mirror-symmetric hyperbolic placement, then its \(U_1\) is strictly larger than \(\sinh z\). At \(y=0\) the formula for \(U_1\) gives \(\sinh z\), while its derivative in \(y^2\) is positive: it is a positive multiple of
\(\operatorname{sinhc}(\sqrt{(a+z)^2+y^2})-\operatorname{sinhc}(\sqrt{(a-z)^2+y^2})\).
Thus the hyperbolic mirrored pair distance \(2\operatorname{arsinh}U_1\) is strictly greater than the same-page book length \(2z\). In this symmetric physical layout both same-page pair wires must be missed. The two opposed-sign mixed wires are equal by the common reflection, so either they both match or neither does. This is a scoped incidence obstruction to exactly 25, not an obstruction to a possible 26 of this design.
