# An exact unscaled five-site certificate from one Lorentz circuit

Use the [PSD quadric-level compatibility theorem](R190-hyperbolic-quadric-surfaces-from-one-priced-plane-tube.md) over a fixed admitted field. Let \(x_0,\ldots,x_4\) be the actual future unit hyperboloid representatives of five H³ sites whose linear span is all of \(\mathbb R^{1,3}\). Their real linear relation space is one-dimensional. Choose any nonzero relation \(\sum_{i=0}^4\lambda_i x_i=0\). If
\[
                |\lambda_i|\le \sum_{j\ne i}|\lambda_j|
                \qquad\text{for every }i,
\]
then all ten original ambient distances have a compatible price, with **no radial contraction**, scale change, or motion of any original mark. Equality, including relations with zero coefficients, is allowed. This is exactly the feasibility test for a nonzero PSD common Lorentz-coordinate quadratic level in this five-site full-span setting; violation does **not** exclude another pricing architecture.

## General finite quadratic feasibility

For any finite roster define in \(\operatorname{Sym}_4(\mathbb R)\)
\[
 L=\operatorname{span}\{x_i x_i^{\mathsf T}-x_0 x_0^{\mathsf T}:i>0\}.
\]
A nonzero PSD \(A\) with all \(x_i^{\mathsf T} A x_i\) equal is exactly a nonzero PSD point of \(L^\perp\). Such a point exists if and only if \(L\) contains no positive definite matrix. One direction is strict positivity of the trace pairing of a positive definite matrix with a nonzero PSD matrix. For the converse, if \(L^\perp\) meets no nonzero PSD matrix, strictly separate the closed subspace \(L^\perp\) from the disjoint compact trace-one PSD set. The separator must vanish on the entire subspace, because its supremum there is finite, and can be taken strictly positive on that compact set. Its symmetric matrix lies in \(L\) and is positive definite by testing the trace-one rank-one projections. This establishes the alternative. With a full-span roster the common quadratic value is then positive: if it were zero every \(x_i\) would lie in \(\ker A\), forcing \(A=0\). Otherwise zero-level cases are already handled by the cited quadric theorem.

## Exact reduction for five marks

A matrix in \(L\) is \(\sum_i c_i x_i x_i^{\mathsf T}\) with \(\sum_i c_i=0\). If it is positive definite, its positively weighted columns must span \(\mathbb R^4\): a nonzero vector perpendicular to their span would have nonpositive quadratic value. Thus among five coefficients there are exactly four strictly positive ones and one negative one. Write \(i\) for the negative index and \(B\) for the invertible four-column matrix of the others. Put \(v=B^{-1}x_i\) and \(w_j=c_j/\sum_{k\ne i}c_k>0\); the \(w_j\) sum to one. Dilating by the total positive weight and conjugating by \(B^{-1}\), the positive definite condition is exactly
\[
       \operatorname{diag}(w_j)-vv^{\mathsf T}\succ0
       \quad\Longleftrightarrow\quad \sum_{j\ne i}\frac{v_j^2}{w_j}<1 .
\]
The last equivalence follows by conjugating with the inverse square root of the positive diagonal: \(I-uu^{\mathsf T}\) is positive definite exactly when \(\|u\|^2<1\). Over the open weight simplex the infimum of the sum is \((\sum |v_j|)^2\) by Cauchy–Schwarz and proportional weights; when some \(v_j=0\), approximate the proportional vector by strictly positive weights. Thus a positive definite matrix of this sign pattern exists exactly when \(\sum|v_j|<1\).

Conversely, if the nonzero circuit has a strictly dominant \(|\lambda_i|>\sum_{j\ne i}|\lambda_j|\), then \(\lambda_i\ne0\), so the other four columns are independent (otherwise a second relation would exist, with zero coefficient at \(i\)). Here \(v_j=-\lambda_j/\lambda_i\), and \(\sum|v_j|<1\) produces the prohibited positive definite matrix by the preceding equivalence. In the opposite direction any positive definite witness necessarily had this form and so a strictly dominant circuit coefficient. The general semidefinite alternative now proves the stated exact test, including equality by allowing a singular \(A\), and the quadric-level theorem prices the original table.

There is no implication from a labeled linearly dependent relation after ordinary Euclidean orthogonal projection; the four-dimensional span and all coefficients above are those of the true hyperboloid representatives.


**Review status.** Analytic proof checked with explicit stated scope and assumptions; not Lean-formalized.
