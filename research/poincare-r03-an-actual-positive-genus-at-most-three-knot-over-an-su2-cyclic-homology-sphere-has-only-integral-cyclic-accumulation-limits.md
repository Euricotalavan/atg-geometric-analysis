# An actual genus-at-most-three knot over an SU(2)-cyclic homology sphere has only integral cyclic accumulation limits

Supply a genuine knot \(K\) of genus \(1\le g\le3\) in an actual oriented SU(2)-cyclic integral homology sphere, with its actual preferred meridian–longitude coordinates. If it has infinitely many actual SU(2)-cyclic slopes, their unique finite limit \(r\) is an integer. More precisely the following is a necessary, not sufficient, list:
\[
\begin{array}{c|c|c|l}
g & t^g\Delta_K(t)& \Delta_K''(1)/2 & |r|\text{ can only belong to}\\\hline
1&\Phi_6&1&6\\
2&\Phi_{10}&3&10,30\\
3&\Phi_6\Phi_{12}&5&12,15,60\\
3&\Phi_{14}&6&14,21,42 .
\end{array}
\]
No assertion is made that all sign assignments, all rows, or any non-torus examples occur, and the result does not identify the ambient manifold.

## 1. Exact actual Alexander support

The [actual positive-genus infinitude theorem](poincare-r03-infinitely-many-actual-su2-cyclic-fillings-over-an-su2-cyclic-homology-sphere-force-a-fibred-boundary-prime-and-a-cyclotomic-limit.md) preserves the real genus and Alexander polynomial under the actual boundary-prime extraction. The genuine retained knot is fibred over its actual old meridional integral homology sphere. The same theorem provides true nonzero rank-minimal surgeries and the [actual coherent-chain conclusion](poincare-r03-an-actual-integral-instanton-l-space-surgery-over-rank-one-forces-the-alternating-alexander-bound-and-the-sharp-degree-threshold.md) in this ambient: every Alexander-graded group has dimension zero or one with no cancellation, the Alexander degree is \(g\), and the nonzero coefficients alternate from the leading \(+1\). [Baldwin–Sivek, Theorem 1.7, physical page 3](https://arxiv.org/pdf/1801.07634#page=3) makes the \(g-1\) graded group nonzero for this actual positive-genus fibre; the excluded \(\#^{2g}(S^1\times S^2)\) is not an integral homology sphere. Thus the top pair is \(t^g-t^{g-1}\); for \(g=1\) the second exponent is the central one.

For \(g=1\), symmetry and \(\Delta(1)=1\) give \(t-1+t^{-1}\). For \(g=2\), the same rules give \(t^2-t+1-t^{-1}+t^{-2}\). For \(g=3\) the positive exponent \(1\) is the only free support bit: if absent the polynomial is \(t^3-t^2+1-t^{-2}+t^{-3}\); if present it is \(t^3-t^2+t-1+t^{-1}-t^{-2}+t^{-3}\). Multiplying by \(t^g\) gives the displayed cyclotomic polynomials, using
\[
 (t^2-t+1)(t^4-t^2+1)=t^6-t^5+t^3-t+1
\]
in the third row. For a symmetric normalized Laurent polynomial the second derivative half is the sum of the squared positive exponents with their signed coefficients, giving \(1,3,5,6\) respectively. This uses the actual marked \(t\) coming from the genuine meridian.

## 2. Exact jump arithmetic at the actual limit

The actual cyclotomic mean formula in the cited infinitude theorem gives
\[
 |r|=\frac{4D}{|\sum_i c_i(1-2u_i)|},
 \qquad D=\Delta_K''(1)/2,\qquad z_i=e^{2\pi i u_i},\quad 0<u_i<1/2 ,
\]
with nonzero denominator and \(c_i\) the signed half jumps. All the indicated upper roots are simple. At a simple root of the actual Alexander determinant the Hermitian Seifert matrix has nullity one and its one crossing eigenvalue changes sign (locally the other eigenvalues are nonzero and the determinant has a simple zero), so each \(c_i=\pm1\). This uses no assumed assignment of signs.

The ordered weight lists \(1-2u_i\) are, respectively,
\[
 (2/3),\quad(4/5,2/5),\quad(5/6,4/6,1/6),\quad(6/7,4/7,2/7).
\]
After reversing all signs if necessary, the nonzero absolute signed sums are \(2/3;\ 6/5,2/5;\ 10/6,8/6,2/6;\ 12/7,8/7,4/7\), respectively. Dividing \(4D\) by these exact values gives the table. The list concerns the genuine limit, not individual slopes or the existence of a cyclic progression for a polynomial chosen abstractly.
