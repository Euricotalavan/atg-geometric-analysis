# R159b: any fixed four-exterior fixture has only finitely many full-feed spine positions

Fix four labelled exact H²/book marks in four different open book pages, with arbitrary fixed heights \(h_i>0\) and longitudes \(x_i\). The set of real spine longitudes where all four feeds can be matched in a common H² realization of the fixed old table is finite. There is no numerical cardinality claim and the result need not be uniform over exterior realizations. The separate equal-height result gives a sharper bound of three.

Let \(P_i\) be a choice of hyperboloid vectors for the matched old four marks and choose a nonzero Lorentz linear dependence \(v\), so \(\sum v_iP_i=0\). If a spine mark can be adjoined, then
\[
 G(t)=\sum_i v_i\cosh\sqrt{(t-x_i)^2+h_i^2}=0
\]
at its longitude \(t\), by taking its Lorentz inner product with this dependence. The old distances fix the ordinary cosh Gram, and the dependence is in its kernel. In this four-distinct-open-page setting the old three-point submetrics all have strict triangle inequalities, so the old vectors span three Lorentz dimensions and their kernel line does not depend on which isometric old realization was chosen. If desired, strict triangle inequality is seen directly by unfolded positive heights: for any distinct pages \(i,j,k\), the two legs through \(j\) have sum at least \(\sqrt{(x_i-x_k)^2+(h_i+h_k+2h_j)^2}\), strictly larger than the direct distance. Thus there are no hyperbolic collinear triples.

Group identical old \((x_i,h_i)\). Their profile coefficients sum to a coefficient \(c_i\) on each distinct pair. Not all such sums vanish: if they did, all other-group contributions to the old Gram's row vanish, and within the same group off-diagonal entries are \(\cosh(2h)\), diagonal 1, leaving \((1-\cosh(2h))v_i=0\) at each row, a contradiction. Drop groups with zero coefficients. In what follows the pairs \((x_i,h_i)\) are distinct and the coefficients \(c_i\) are not all zero.

For positive real \(t\) sufficiently large put \(r_i(t)=\sqrt{(t-x_i)^2+h_i^2}\) with its positive value. The function
\[
 r_i(1/s)-1/s=
 -x_i+\frac{s h_i^2}{
          \sqrt{(1-x_i s)^2+h_i^2s^2}+1-x_i s}
\]
is real analytic at \(s=0\) (take the analytic root of value 1 there). Hence
\[
 G(t)=\tfrac12 e^t A(1/t)+\tfrac12e^{-t}B(1/t),
\quad
 A(s)=\sum_i c_i e^{r_i(1/s)-1/s},\quad
 B(s)=\sum_i c_i e^{-(r_i(1/s)-1/s)}
\]
with \(A,B\) analytic near zero. In fact \(A\) cannot be identically zero: if it were, the complex holomorphic germ \(\sum_i c_i e^{r_i(z)}\) at a positive real basepoint sufficiently far right would vanish. Analytically continue it around a loop based there enclosing exactly one simple branch point \(x_i+i h_i\) and no others. Each \(r_j\) for \(j\ne i\) returns to its original sign, whereas \(r_i\) reverses sign, by the simple zero of its quadratic radicand. Such points are pairwise distinct across the groups since \(h_i>0\). The zero germ must remain zero after continuation. Subtract its starting value from its returning value to get \(c_i(e^{-r_i}-e^{r_i})=0\) at the positive basepoint. This forces \(c_i=0\), and applying it to every group gives a contradiction. The argument is just the square-root monodromy of a radicand with a single enclosed simple zero.

Therefore \(A\) has a first nonzero Taylor term and \(G(t)\) has a nonzero fixed sign for all sufficiently large positive \(t\); the exponentially small \(B\) term cannot cancel that finite-order term. Replace \(x_i\) by \(-x_i\) to obtain the corresponding result as \(t\to-\infty\). On the real line the function \(G\) is real analytic (each profile can also be defined by the entire cosh-of-square-root power series in its quadratic radicand), and it is not identically zero by the positive tail. Its zeros on the remaining compact interval are isolated and finite. This proves the necessary finiteness assertion without assessing the candidate spine point's Lorentz norm or making a sufficiency claim.

Independently checked. These are metric results; they do not assert spectral price extension.
