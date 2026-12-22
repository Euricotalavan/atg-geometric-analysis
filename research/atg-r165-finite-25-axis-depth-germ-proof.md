# R165: an exact 25-wire germ with finite spine, opposite 47 sign, and a local obstruction to 26

Use the R164 page register \((1,2,3,4,3,2,1)\), spine label \(S\), and omitted wires \(17,26,47\), but now fix \(x_1=-1\), \(x_7=-5\) at longitude gap \(4\). There is a real local family of eight distinct points at every sufficiently small positive common depth scale, with exactly 25 matched book–hyperbolic distances and **all three** omitted book distances strictly shorter. In particular the \(47\) mismatch has the opposite sign from R164. The family is based at a simultaneous depth-collapse boundary with a literal finite spine longitude near \(7.0831\); every asserted eight-site example is at positive depth, not the collapsed endpoint. This does not prove any connection to R164 of simple branches through distinct points, or a 26-wire witness. It gives an exact local no-26 on the indicated matching branch.

## Resolve the collapse by dividing the actual angular chord, not by a distance residual approximation

Write \(p\) for the common depth scale, \(h_i=pH_i\) with \(H_1=1\), and \(t=1/\lambda>0\). The twelve active variables are
\[
(x_2,H_2,x_3,H_3,x_4,H_4,x_5,H_5,x_6,H_6,H_7,t).
\]
Use \(a=3\) as star center; \(3,5\) are in the same page and all other spokes are across pages. Define \(d_i=\lambda-x_i\), \(L_i=\sqrt{d_i^2+p^2H_i^2}\), \(\delta_i=L_i-\lambda\), \(\phi_i=\arctan(pH_i/d_i)\), and \(s_{ij}=+1\) across pages and \(-1\) within a page. Let \(D_{ij}\) be the literal book distance for \(p\ge0\). Write \(J_{ij}\) for the analytic average
\[
J_{ij}=\int_0^1\operatorname{sinhc}\sqrt{(1-u)(L_i-L_j)^2+uD_{ij}^2}\,du .
\]
The function \(\operatorname{sinhc}\sqrt x\) is entire in \(x\) by its power series; the squared lengths also extend analytically in \(p\) across zero. For either sign convention the signed scaled half-angle target is
\[
B_{ij}(p)=
\sqrt{\frac{4e^{-\delta_i-\delta_j}L_iL_j J_{ij}}
 {(1-e^{-2L_i})(1-e^{-2L_j})}}\,
\frac{\sin((\phi_i+s_{ij}\phi_j)/2)}{p}.
\tag{1}
\]
The last quotient has an analytic continuation at \(p=0\) because its numerator is analytic and odd in \(p\). All square roots are of positive arguments near the stated boundary solution.

Choose
\[
 A_a=0,\qquad A_i=-B_{ia}\ (i\ne a),\qquad
 C_i=\sqrt{1-e^{-2\lambda}p^2 A_i^2}.
\]
At the boundary solution all \(B_{ia}>0\) for \(i\ne a\), including the correct signed within-page \(5,3\) spoke. Upon constructing the hyperbolic placement, put the \(i\)-th site at polar radius \(L_i\) from one point \(E\), at the actual signed angle \(2\arcsin(e^{-\lambda}pA_i)\) from the ray through \(a\). Then \(C_i\) is its positive half-angle cosine. All \(S\)-distances and six \(a\)-spoke distances are exactly matched by the hyperbolic cosine rule. More generally the cosine rule, and the derivative identity \((\cosh\sqrt z)'=\operatorname{sinhc}(\sqrt z)/2\), show that a retained pair is realized exactly if
\[
 A_i C_j-A_j C_i = \eta_{ij}B_{ij}(p),
\tag{2}
\]
where either orientation sign is allowed. The left side is the signed half-angle sine scaled by \(e^\lambda/p\), not an approximation. All calculations in (1)–(2) are in one common polar coordinate system. We choose the row signs \((-,-,-,-,+,+,+,+,+,+,+,+)\) in the usual R164 order
\[
12,14,15,16,24,25,45,46,56,27,57,67.
\]

At \(p=0\), \(C_i=1\), and (1) is exactly
\[
 B_{ij}(0)=
 \sqrt{\frac{e^{x_i+x_j}d_i d_j\operatorname{sinhc}(x_i-x_j)}
 {(1-e^{-2d_i})(1-e^{-2d_j})}}\,
 \left(H_i/d_i+s_{ij}H_j/d_j\right).
\tag{3}
\]
The twelve boundary equations are \(A_i-A_j-\eta_{ij}B_{ij}(0)=0\). Only this boundary system is enclosed computationally; analyticity and rank continue the actual nonlinear equations (2).

## Directed certificate and finite conclusion

The standalone Q54 runner \(\texttt{atg-r165-finite-25-axis-depth-germ-q54.mjs}\) certifies a simple common boundary zero in a closed radius \(10^{-20}\) box. With an exact rational preconditioner and directed automatic differentiation it gives
\[
\|I-MDF\|_\infty<3.70\cdot10^{-10},\qquad
\|MF(\mathrm{center})\|_\infty<5.798\cdot10^{-41}.
\]
Thus the map \(z\mapsto z-MF(z)\) is a strict contraction of the box into itself and its simple fixed point solves the equations. The solution has \(\lambda\approx7.0831115274346\), and successive book longitude gaps exceed \(.156\). The certified \(H_i\) all exceed \(.0153\). Every signed star quantity \(A_i\) except \(A_a=0\) is strictly negative, and the intended sign of the twelve expressions \(B_{ij}(0)\) is strictly positive.

On the three omitted pairs define the normalized actual angular excess to be
\[
G_{ij}(p)=|A_i C_j-A_j C_i|-|B_{ij}(p)|.
\]
The boundary intervals strictly give \(G_{17}(0)>.0388\), \(G_{26}(0)>.000074\), \(G_{47}(0)>.00000160\). By the implicit function theorem at the verified simple boundary zero, equations (2) have one local smooth branch for \(p\) near zero, and also under a small perturbation of the fixed \(x_7\), with all these strict omitted signs persisting. Positive \(G_{ij}(p)\) for \(p>0\) makes the actual hyperbolic cosine distance strictly greater than the book cosine distance, since the two squared half-angle sines compare strictly with identical positive cosine-rule factors. So no omitted pair accidentally closes on this local branch.

At every sufficiently small positive \(p\), all physical page heights are positive. The positive separated \(d_i\)'s, and hence the distinct polar radii \(L_i\), persist, making all book sites and all hyperbolic sites distinct. The spine radius is 0 and none of the others is, and some actual signed polar angle is nonzero, so the hyperbolic sites are not all collinear. Exactly 25 wires match. A putative zero of the \(47\) residual elsewhere on a different shape or component is not addressed.
