# R161e: exact two-center elimination for the finite all-spine-feed eight target

This is a complete finite equation reduction, not an existence claim for 25 or 26 matches. It applies to a Euclidean four-page book with one spine label \(S\), seven off-spine labels in counts \(2+2+2+1\), all seven \(S\)-wires specified, and all six off-spine wires incident to the label \(a\) in the singleton page specified. The principal 26 slate omits only two within-page wires of two different pairs. An optional 25 slate can omit a third wire *not incident to \(S\) or \(a\)*. No independent fit of different physical or hyperbolic copies is used.

## Measurements and gauges

Take book longitude/height \((x_i,h_i)\), \(h_i>0\), for each off-spine label. Translate the spine so one chosen old longitude is fixed (e.g. \(x_1=-1\)) and let \(\lambda\) be the longitude of \(S\). The finite formulas allow arbitrary real \(\lambda\); positive \(\lambda\) is used for the distant-right compactification, not asserted without loss of generality after fixing the gauge. Then \(\lambda\) is measured in this fixed book gauge; it is a free parameter if the spine position is not prescribed. Book spine lengths and singleton-to-site lengths are
\[
 L_i=\sqrt{(\lambda-x_i)^2+h_i^2},\qquad
 D_{ai}=\sqrt{(x_i-x_a)^2+(h_i+h_a)^2}.
\]
The second height sum is compulsory because no other old point occupies \(a\)'s page. Other book distances use a height difference within a page and a height sum across pages.

For a genuine hyperbolic solution one common hyperbolic isometry places \(E\), the hyperbolic \(S\), at \((0,e^\lambda)\) and places the singleton counterpart \(a_H\) at \((0,y_a)\) below it, where
\[
 y_a=e^{\lambda-L_a}.
\]
This is possible because the specified \(S a\) distance is \(L_a>0\), and the upper-half-plane vertical distance is the absolute log-ratio. The only remaining isometry fixing these two points pointwise is reflection \(v\mapsto-v\). The particular height \(e^\lambda\) fixes a hyperbolic dilation and is not another imposed wire.

## Actual finite elimination

Write \(i_H=(v_i,y_i)\), \(Z_i=v_i^2+y_i^2\), and use the exact upper-half-plane formula. The two true circle conditions are
\[
 2e^\lambda y_i\cosh L_i=Z_i+e^{2\lambda},\qquad
 2y_a y_i\cosh D_{ai}=Z_i+y_a^2 .
\]
Thus define \(\rho=e^{-\lambda}\), \(\delta_i=L_i-\lambda\), \(B_i=e^{\delta_i}+\rho^2e^{-\delta_i}\). Subtracting the two equations and substituting back gives
\[
 \boxed{\ 
 y_i=\frac{1-\rho^2 y_a^2}{B_i-2\rho^2y_a\cosh D_{ai}},\qquad
 v_i=\sigma_i\sqrt{V_i},\quad
 V_i=2y_a y_i\cosh D_{ai}-y_i^2-y_a^2,\quad \sigma_i=\pm1 .
 \ }
\]
The formulas are necessary and sufficient for the twelve star wires from \(E,a_H\) to the other six old marks once \(Ea_H\) is fixed. We require positive denominator and strictly positive \(V_i\). The numerator is \(1-e^{-2L_a}>0\), so the first condition gives a genuine upper-half-plane height. Positivity also follows for a literal strictly nondegenerate triangle of lengths \(L_a,L_i,D_{ai}\): the hyperbolic cosine rule puts its angle strictly between \(0,\pi\), yielding the two symmetric nonvertical circle intersections with \(y_i>0\); elimination then forces the same denominator to be positive and \(V_i>0\). If the circle triangle degenerates, the present strict sign branch is not asserted. For bounded book data with positive heights and \(\lambda\) beyond all off-spine longitudes, the Euclidean unfolding of the \(S,a,i\) triangle is nondegenerate: the \(a,i\) segment crosses the spine once between its two longitudes, not at \(S\). The literal two-page distances thus provide strictly nondegenerate triangle sides in that setting.

At fixed gauge, the equations for one mark really eliminate its two hyperbolic coordinates locally on each strict branch. The determinant of the unscaled pair of cosh equations in derivatives \((v_i,y_i)\) is
\[
 \frac{v_i(e^{2\lambda}-y_a^2)}{2y_i^3e^\lambda y_a}\ne0.
\]
Alternatively invert by the displayed formulas. The six nonzero signs are independent before the other wires are imposed, with global reflection giving at most \(2^5=32\) classes.

## Compactified endpoint and remaining dimensions

For \(t=1/\lambda>0\), use
\[
 \delta_i=-x_i+\frac{t h_i^2}{\sqrt{(1-tx_i)^2+t^2h_i^2}+1-tx_i},
 \qquad \rho^2=e^{-2/t}.
\]
Extend \(\rho^2\) by zero at \(t\le0\). The expression for \(\delta_i\) extends smoothly, and \(y_a=e^{-\delta_a}\). At \(t=0\),
\[
 y_a=e^{x_a},\quad y_i=e^{x_i},\quad
 V_i=2e^{x_i+x_a}\left(\cosh D_{ai}-\cosh(x_i-x_a)\right)>0.
\]
The last inequality uses \(h_i+h_a>0\) and the strict monotonicity of cosh on positive arguments. All denominators and radicands stay positive near zero for fixed ideal book data. This gives exactly the common Busemann normalization \(y_i=e^{x_i}\) and the diagonal ideal star formula \(v_i=\sigma_i\sqrt{V_i}\), with the singleton horizontal coordinate fixed at 0. Smooth continuation, not analyticity across the flat \(\rho^2=0\) extension, is asserted. Simultaneous translation of book longitudes and dilation of the hyperbolic upper half-plane have been removed by fixing one old longitude; the fixed finite \(\lambda\) is relative to that gauge.

There are thirteen book variables (seven heights and seven longitudes minus one fixed longitude). The seven spine wires and six singleton-star wires, thirteen total without double-count, are now matched automatically by the actual coordinates. For the 26 slate there are thirteen remaining specified wires, all between nonsingleton off-spine labels; check their exact book-minus-hyperbolic cosh rows at those same points. This is a \(13\times13\) system for fixed \(\lambda\) (or fixed \(t\)). A 25 version with a third non-star omission leaves twelve scalar rows; one may fix a compatible shape coordinate and test a square system. At a strict ideal solution the same row functions have a smooth finite continuation and a simple zero in the active variables gives a finite solution by IFT. Inversion of the eliminated blocks justifies the corresponding Schur-complement/simple-root condition; at the ideal endpoint \(y_i=e^{x_i}\) is fixed and the one remaining star derivative with respect to \(v_i\) is nonzero.

To assert a genuine **eight-site** witness one must additionally check all six signs and all labels distinct in both book and hyperbolic space, including between labels on different pages for the latter. A point copied from a different old page can solve some partially omitted systems yet fail this distinctness. For *exactly* 25 or 26 rather than a lower bound, also verify the omitted residuals really are nonzero. This reduction alone supplies none of those roots or incidence claims.


The exact circle elimination, positive domains, nonzero diagonal Jacobian blocks and the finite/ideal dimension count were independently reviewed. No solution of the reduced target system is supplied.
