# R73: Sharp centered-cone error for the radius-1 and radius-2 hyperbolic cross

For the nine hyperbolic marks of [R69](R69-polyhedral-hyperbolic-cross.md), require that the center \(O\) be the vertex of a metric cone, and that every center-to-mark and within-axis distance be exact. At radii \(1\) and \(2\), the least possible maximum absolute error among the 36 wires is
\[
 e_*=\frac{H(2,2)-2H(1,1)}{3}\approx0.10505148,\qquad
 H(s,t)=\operatorname{arcosh}(\cosh s\cosh t).
\]
One approximating configuration attaining this error lies in the genuine four-page book spectrum of [R70](R70-four-page-book-spectrum.md), over the finite prime fields covered there. This lower bound does not apply if the center is not the cone vertex, the axial data can move, or the ambient space is not a metric cone.

## Lower bound by homogeneity

Along each of the four signed rays the inner radius is 1, the outer radius 2, and their distance is 1. The metric cone cosine rule forces both marks to use the same angular direction. For any one cross-axis sign pair let \(x\) be its inner–inner distance. Its outer–outer distance is \(2x\). Write \(L=H(1,1)\), \(J=H(1,2)\), \(U=H(2,2)\). If all wire errors are at most \(e\), then
\[
 U-2L=(U-2x)+2(x-L)\le3e.
\]

## Upper bound in the four-page book

Set \(x=(L+U)/3\) and \(\kappa=x^2/2-1\). Here \(0<\kappa<1\). Use the first two separate pages for the positive and negative halves of the first axis, each vertical with spine coordinate zero. Use the last two pages for the corresponding halves of the second axis, with height speed \(\kappa\) and signed spine speed \(\sqrt{1-\kappa^2}\). All axial distances are exact: the second axis is a straight line in the unfolding of its two pages. Cross-axis squared distances are the same for all four sign choices and equal \(s^2+t^2+2\kappa st\). At the tested radii, this gives
\[
 \begin{array}{c|c|c}
 (s,t)&\text{book wire}&\text{signed error}\\ \hline
 (1,1)&x&+e_*\\
 (2,2)&2x&-e_*\\
 (1,2),(2,1)&\sqrt{1+2x^2}&\sqrt{1+2x^2}-J .
 \end{array}
\]
The mixed-radius residual is between \(0.053288\) and \(0.053293\), strictly smaller than \(e_*>0.1050506\). For a reproducible proof, run [the BigInt check](../experiments/check-r73-cone-minimax.mjs): truncate the \(\cosh\) series at degree 40, round the terms outward with scale \(10^{30}\), and bound the positive tail by twice its first term (all arguments are in \([0,4]\)). It certifies rational brackets for \(L,J,U\), bounds \(\kappa\), and verifies the mixed residual using only rational squared comparisons. Thus the two diagonal errors really give the maximum over all 36 pairs.

The four-page book \(\mathbb R\times_2 Y_4\) itself is a metric cone based at a spine point, with angular link four semicircles sharing their poles. For the price assignment it is enough to take a scaled copy of R70's compact hull, of size at least \(2\sqrt2\), since each mark has \(|\mathrm{spine}|+\mathrm{height}\le\sqrt2\) times its radius. A global choice of prices on an unbounded book is not needed.

## General radii: a one-parameter minimax problem

For \(0<a<T\) with the same exact-axis requirement, take any one mixed sign pair in any competitor cone. Its \(\kappa=-\cos(\text{truncated angular distance})\) gives mixed lengths \(\sqrt{s^2+t^2+2\kappa st}\) at \((a,a),(a,T),(T,T)\). Each target hyperbolic distance lies strictly between \(\sqrt{s^2+t^2}\) and \(s+t\), by strict comparison for the right hyperbolic triangle and the strict triangle inequality. Hence clipping \(\kappa\) to \([0,1]\) cannot make any error larger. Conversely the same four-page geometry realizes every \(\kappa\in[0,1]\) for all sign pairs simultaneously. The exact minimax value is therefore
\[
 \min_{\kappa\in[0,1]}
 \ \max_{(s,t)\in\{(a,a),(a,T),(T,T)\}}
 \left|\sqrt{s^2+t^2+2\kappa st}-H(s,t)\right|.
\]
This gives a one-variable evaluation: the maximum positive residual is strictly increasing in \(\kappa\), the maximum negative residual strictly decreasing, and the two meet at the minimizer. For general radii the two equal-radius pairs need not be the active constraints. The closed formula above for radii \(1,2\) is asserted only after checking the mixed-radius pair. No Lean verification is claimed.

Equivalently, write \(f_i\) and \(h_i\) for the three model and target distances, and let \(k_i=f_i^{-1}(h_i)\). For each pair order it so \(k_i\le k_j\), then solve the monotone equation \(f_i(k)+f_j(k)=h_i+h_j\) on \([k_i,k_j]\). Its common error \(e_{ij}=f_i(k)-h_i=h_j-f_j(k)\) is the pair optimum, including the zero case of equal roots. At fixed error tolerance each individual condition defines a closed interval in \([0,1]\). Three such intervals intersect exactly when every pair intersects, so the value of the full problem is \(\max_{i<j}e_{ij}\).
