# R175 algebraic readout of the raw cut coefficient

For the directed four-by-four crossed cut of the concurrent-ray note, use its affine cofactor weights \(\lambda_i,\mu_j\), circuit covariances \(U,V\), and coefficient \(W=(\operatorname{tr}(UV)-\operatorname{tr}U\operatorname{tr}V)/6\). In dimension two, \(\operatorname{adj}V=(\operatorname{tr}V) I-V\), hence
\[
 W=-\frac16\operatorname{tr}(U\operatorname{adj}V).
\]
If one raw bank is affinely spanning and has one point strictly inside the triangle of the other three, its circuit covariance is definite: orient and normalize its unique affine dependence to have positive coefficients summing to 1 on the three outer points, and coefficient \(-1\) at the inner point. Translate that inner point to 0. The covariance becomes a positive sum of spanning rank-one dyads. (Replacing this orientation by the cofactor orientation changes only an overall nonzero factor.) Reflection of a bank preserves definiteness up to its nonzero cofactor orientation factor.

Thus if one bank has definite covariance and the other has nonzero semidefinite covariance, then \(W\ne0\): \(\operatorname{adj}V\) is definite if \(V\) is, and \(\operatorname{tr}(U\operatorname{adj}V)\) pairs a definite matrix with a nonzero semidefinite one. In particular two strictly concave raw banks rule out a fully retained cut at sufficiently small physical scale. If both covariances are nonzero rank one, \(U=a uu^T,\ V=b vv^T\) with \(a,b\ne0\), then
\[
 W=-ab\det(u,v)^2/6.
\]
So parallel directions are the only rank-one pair for which this leading obstruction vanishes.

An auxiliary signed identity is
\[
 \det U=-\lambda_1\lambda_2\lambda_3\lambda_4 .
\]
On the open set with first three noncollinear, apply an affine change of coordinates placing the first three at \(0,e_1,e_2\) and the fourth at \((u,v)\). Then \(\lambda=(u+v-1,-u,-v,1)\) and
\[
 U=\begin{pmatrix}u^2-u&uv\\uv&v^2-v\end{pmatrix},\qquad
 \det U=uv(1-u-v)=-\prod_i\lambda_i.
\]
If the linear part of an affine change is \(A\), the covariance transforms to \((\det A) A U A^T\), so both sides of the identity multiply by \((\det A)^4\). The result extends by the polynomial identity to rank-degenerate banks. In particular for four raw vertices of a strict convex quadrilateral, the affine signs are 2 positive and 2 negative and \(\det U<0\), so the covariance is indefinite. For a strict interior vertex the affine signs are 3 to 1, agreeing with the definiteness argument. These signs classify the cut covariance of each raw four-point bank, not the local incidence of the two-page unfolded quartet.
