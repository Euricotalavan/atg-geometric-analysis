# R170: exact balanced endpoint 25 with a literal anchor separation 1000

This is a constructive **25/28** result in the endpoint layer, neither a 26 nor a 27 witness. The eight physical labels occupy \(2+2+2+2\) open pages of one Euclidean book, have one common distinct noncollinear hyperbolic realization of the matched distances, and have exactly three strict discrepancies. The same construction has a regular limit as the two anchor labels separate to infinity, with a nondegenerate exterior cluster. Its folded longitudes relative to the anchor midpoint tend to the **endpoint** in relative units, so it lies outside the R169 interior thin obstruction.

## Book geometry and exact two-anchor feeds

Put the anchor sites at \((0,0),(-L,0)\) in one page, and declare the common spine
\[
 x+\theta y=h,\qquad H(x,y)=\frac{x+\theta y-h}{\sqrt{1+\theta^2}}.
\]
Here \(h>0,\theta>0\). The six exterior folded positions \(P_-,P_+,Q_-,Q_+,D,E\) have positive \(H\), with the pairs \(P,Q,(D,E)\) in three separate exterior open pages. In the unfolded frame against the anchor page, all anchor-to-exterior distances are ordinary planar distances. External same-page pairs also use their ordinary squared difference; cross-page pairs add \(4H_iH_j\) to that square. The anchor marks are both strictly on the other side of the spine.

Use hyperboloid sign convention \(U_0V_0-U_1V_1-U_2V_2\). The anchors are \((1,0,0)\) and \((\cosh L,-\sinh L,0)\). For a folded point \((x,y)\), put \(r=\sqrt{x^2+y^2}\), \(r_f=\sqrt{(L+x)^2+y^2}\), \(u_0=\cosh r\), \(c=U_0+U_1\), \(d=U_0-U_1\). Its **exact** prescribed feeds to both anchors give
\[
 z_0=r_f-L=x+\frac{y^2}{r_f+L+x},\qquad
 c=\frac{e^{z_0}+e^{-(r_f+L)}-2e^{-2L}u_0}{1-e^{-2L}},
 \quad d=2u_0-c,\quad U_2=+\sqrt{cd-1}.
\]
The possible coincident inverse branch is irrelevant: all chosen radicands are strictly positive and the positive sign is selected simultaneously. With \(U_1=(c-d)/2\) these formulas give a future unit vector, because the norm is \(cd-U_2^2=1\) and \(U_0=u_0>0\). Its two Lorentz cosines are exactly \(u_0,\cosh r_f\). The external pair product is \((c_i d_j+d_i c_j)/2-U_{2,i}U_{2,j}\). Thus no separately optimized hyperbolic coordinates, shape gluing, or approximate feeds are used.

At \(p=1/L=0\), set \(c=e^x\). This is the exact endpoint limit: \(z_0\to x\), the two exponentially small terms tend to zero, and \(z_0=x+p y^2/[\sqrt{(1+p x)^2+p^2 y^2}+1+p x]\) extends smoothly through \(p=0\). Extend the decaying exponentials flat at \(p=0\). The same limiting external equations and all open depth/radicand gates are meaningful there. The ideal point itself is not an eighth finite hyperbolic site; it is used only as a limit and as an IFT control.

## Two exact contractions

The standalone directed \(10^{54}\) checker \(\texttt{atg-r170-balanced-endpoint-25-far1000-q54.mjs}\) fixes the literal gauges \(h=.179366124436\), \(P_+\)'s folded ordinate \(-1.133993071052\). The unknowns are \(\theta\) and the eleven remaining folded coordinates. It equates the actual book and hyperboloid cosines for **all** twelve exterior pairs except \(P_+E,Q_-E,Q_+E\). These 12 equations are checked in 12 variables by a fixed rational preconditioner and outward interval AD. The candidate numerical inverse and preliminary midpoint steps are only proposals; the contraction uses the outward derivative bound and centre shift throughout each resulting closed radius \(10^{-12}\) box.

* At \(p=0\), the certified preconditioned derivative error is \(<2.477\cdot10^{-6}\), centre shift \(<3.702\cdot10^{-48}\), and all six depths exceed .040. The ordered omitted book-cosh excesses exceed \(2.0207,20.6261,13.0363\).
* At the actual literal finite separation \(L=1000\), the independently constructed box has derivative error \(<2.475\cdot10^{-6}\), shift \(<3.948\cdot10^{-48}\), depths \(>.040\), and the three cosh excesses \(>2.0128,20.5077,12.9583\). The two tiny exponentials in the exact formula are enclosed by \([0,10^{-54}]\) (their positive exponents exceed 1900); their derivatives are propagated with the same positive factor and the actual exponent derivatives. They are not set to zero in this finite computation. Every exterior-exterior book distance is \(>.26\) and hyperbolic cosh \(>1.03\), and the near anchor with \(P_-,Q_-\) has a nonzero Lorentz determinant. Positivity anchors the required physical page profile in each box.

The derivative error \(<1\) makes the preconditioner invertible and supplies the closed-box self-map and contraction. At the ideal root it also proves a simple zero in the twelve variables, so the smooth implicit function theorem supplies the same retained pattern for **every sufficiently large positive** finite \(L\), with the gauges fixed. The named \(L=1000\) witness is checked directly and does not rely on a quantitative IFT neighborhood. The distinct labels and the strictly signed discrepancies persist.

The anchor pair and its twelve exterior feeds give 13 exact wires, and the twelve solved exterior rows add 12. The three unretained exterior wires are genuinely too long in the book, by the strict cosine inequalities. All four page counts are exactly two, but no minimum-page theorem is claimed here. This endpoint limit was suggested by a numerical continuation from R149b; neither the continuation path nor any unsuccessful extra-wire solve is used by the two exact certificates.
