# R158d: six exact finite marks, with one spine label and five ideal-calibrated feeds

There is an exact six-point hyperbolic metric in a standard four-page Euclidean book, with one spine point and five sites distributed \(1+1+2+1\) in the open pages. This is a genuine finite six for every sufficiently distant spine parameter, not an ideal-only table, not a 26-wire result, and not a claim of four-page minimality.

## Ideal square system

For a positive-height site \(i\), use physical book coordinates \((x_i,h_i)\) and hyperbolic upper-half-plane coordinates \((v_i,y_i)\). Temporarily impose \(y_i=e^{x_i}\) for all five sites. Assign the sites pages \(1,2,3,4,3\), in that order. For pair \(i<j\) put \(s=x_i-x_j,\ u=v_i-v_j\), and \(g=h_i-h_j\) if their pages agree, otherwise \(g=h_i+h_j\). The exact residual in the ideal calibration is
\[
 C_{ij}=\cosh\sqrt{s^2+g^2}-\cosh s-\tfrac12 e^{-x_i-x_j}u^2.
\]
It is zero precisely when the actual book and hyperbolic pair distances agree. In particular the same-page pair 3,5 uses a height difference; every cross pair uses a height sum. All coordinates register into one fixed four-page book.

Fix \((x_1,h_1,v_1)=(-1,1.7,0)\) and \((x_3,h_3)=(1,.25)\). The ten active variables are
\[
 (x_2,h_2,x_4,h_4,x_5,h_5,v_2,v_3,v_4,v_5).
\]
The [directed checker](../code/atg-r158-five-ideal-feeds-six-finite-q54.mjs) (`node code/atg-r158-five-ideal-feeds-six-finite-q54.mjs`) encloses a simultaneous zero in a radius \(10^{-20}\) box. Its center rounded for reading is
\[
 (-.850993582804166,\ .879407717338754,\ -5.139842456279274,\
 2.319057895663015,\ -8.902941008212947,\ 3.520229189926295,\
 1.332262502201215,\ 2.978521594162643,\ .745234084678982,\ .717054415178088).
\]
For \(D=\sqrt{s^2+g^2}>0\), the two longitude derivatives are respectively \(s\sinh D/D-\sinh s+\tfrac12e^{-x_i-x_j}u^2\) and its opposite first two terms plus the same final term. The height derivatives are \(g\sinh D/D\) and its signed copy as prescribed by the true same/different-page law. The horizontal \(v\) derivatives are \(\mp e^{-x_i-x_j}u\). These are the exact Jacobian rows used by the checker.

The standalone Q54 arithmetic bounds are
\[
 \|I-M\,DC\|_\infty<4.081\cdot10^{-11},\qquad
 \|MC(X_0)\|_\infty<2.206\cdot10^{-33}
\]
for a rational preconditioner \(M\); the derivative bound is over the entire closed box. This gives a fixed point of the contraction \(X\mapsto X-MC(X)\). The same norm bound ensures \(MDC\), hence \(M\) and \(DC\), invertible, so the fixed point is a genuine zero with full derivative rank. The directed enclosures also verify heights \(>.24\), the strict horizontal order \(v_1<v_5<v_4<v_2<v_3\) with all gaps \(>.028\), and same-page longitude separation \(x_3-x_5>9.90\). Floating-point arithmetic only proposes the starting coordinates and rational preconditioner; the acceptance and contraction checks use outward integers and a geometric bound on the exponential series remainder.

## Actual finite spine point, all fifteen wires

Set \(t=1/\lambda\), physical spine coordinate \(\lambda\), and hyperbolic label \(E=(0,e^\lambda)\) for \(t>0\). For each of the five sites let \(L_i=\sqrt{(\lambda-x_i)^2+h_i^2}\), \(\rho=e^{-1/t}\), \(\kappa_i=e^{L_i-\lambda}\), and
\[
 \mathcal B_i=\kappa_i+\rho^2/\kappa_i,\qquad
 Y_i=\frac{2(1+\rho^2v_i^2)}{\mathcal B_i+
      \sqrt{\mathcal B_i^2-4\rho^2(1+\rho^2v_i^2)}}.
\]
The same smooth compactification as for the four-feed construction applies: set \(\rho=0\) for \(t\le0\) and compute \(L_i-\lambda\) by
\[
 -x_i+\frac{t h_i^2}{\sqrt{(1-t x_i)^2+t^2h_i^2}+1-tx_i}.
\]
All radicals and denominators are positive near the certified ideal root. Thus \(Y_i=e^{x_i}\) at zero and the family is smooth (not claimed analytic across the flat cutoff). For \(t>0\), the quadratic equation \(\mathcal B_iY_i=1+\rho^2(v_i^2+Y_i^2)\) gives exactly \(d_H(E,(v_i,Y_i))=L_i\) by the upper-half-plane distance formula. These are five exact spine-to-site wires.

Now replace the ideal cosh distance in all ten residuals by the cosine-hyperbolic distance of \((v_i,Y_i)\) and \((v_j,Y_j)\), keeping the prescribed book pages and the fixed coordinate entries above (the physical \(y\) values are defined by the new formula, not independently fixed). At \(t=0\) this replacement equals \(C\), with identical active-variable derivative; both statements follow because the map \(Y_i(0)=e^{x_i}\) holds identically in the active variables. The smooth implicit function theorem through the fully certified ten-dimensional ideal zero yields one exact solution for every sufficiently small \(t>0\). All strict geometric signs persist. Thus there are ten exact nonspine-to-nonspine and five exact spine wires, simultaneously in one book metric.

## Sharp capacity when a marked point must lie on the spine

The six-point construction attains the sharp cardinality for noncollinear hyperbolic sets embedded isometrically in an at-most-four-page standard book with a marked point on the spine. Indeed, consider seven marks of which \(s\ge1\) are on the spine. The two most occupied page closures contain at least \(s+\lceil(7-s)/2\rceil\ge5\) marks. Their complete table unfolds in a Euclidean plane. The planar bound (the two-page case of R134b) forces those five hyperbolic marks to be collinear. A point off that line, which exists if the seven are not all collinear, gives the forbidden fully fed pattern of [R157d](R157d-five-collinear-no-26-wires-in-any-book.md). Any larger noncollinear table with a spine mark contains a noncollinear seven-mark restriction with a spine mark: keep a noncollinear triple and the spine mark first. This upper bound also follows from the earlier R137b occupancy theorem. The present contribution is attainment, not a claim that this particular six-point metric needs four pages.

## Suggested exact eight-lift gate; not completed

Retain the spine point and its five exact feeds. Add two old nonfeed marks, one on each of two different singleton pages of the \(1+1+2+1\) pattern. Ask for complete old seven distances, omitting just the two new marks' wires to the spine. At the ideal limit, each nonfeed has four independent real coordinates \((x,h,v,\log y)\), while the five-feed system leaves three local shape degrees of freedom, e.g. \((x_1,h_1,x_3,h_3)\) modulo simultaneous book longitude translation / hyperbolic dilation and the normalization \(v_1=0\); one may simply retain \(x_1=-1\) and vary \(h_1,x_3,h_3\). Hence there are exactly eleven free parameters for the eleven new pair wires (ten to the original five feeds and the mutual nonfeed wire). A strict ideal zero of these eleven equations with full derivative rank would extend by the same smooth finite construction and yield 26 verified finite wires. No seven-feed metric or eleven-row zero is asserted here.

The exact interval contraction and finite continuation argument were independently reviewed. No Lean formalization or new spectral-pricing theorem is claimed.
