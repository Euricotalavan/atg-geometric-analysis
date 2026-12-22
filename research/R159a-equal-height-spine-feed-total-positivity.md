# R159a: four equal-height exterior sites cannot feed four distinct spine sites

Consider an exact curvature \(-1\) hyperbolic distance table on some marks of a literal Euclidean book. A spine mark at longitude \(\lambda\) and an open-page mark of longitude \(x\) and height \(h>0\) are at distance \(\sqrt{(\lambda-x)^2+h^2}\). We prove:

1. For any four exterior labels with the same height \(h>0\) and four **different** longitudes \(x_i\), four distinct spine longitudes cannot match all 16 spine-to-exterior wires. This part requires neither the exterior-exterior nor the spine-spine wires to match, and does not require specific exterior page assignments.
2. For four exterior labels of the same positive height in four different pages, assume all six exterior wires match. Allow tied longitudes, and write \(k\) for the number of their distinct longitudes. Then at most \(k-1\) distinct spine longitudes can match all four feeds. In particular this rules out the entire equal-height exterior branch of the four-spine 26-wire screen R157g, where both omissions are on the spine.

There is no bound on these longitudes or on \(h\) other than positivity. No universal unequal-height spine cap is claimed.

## Bilateral Laplace representation

Put \(f_h(s)=\cosh\sqrt{s^2+h^2}\). For
\[
 A=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\qquad
 B=\begin{pmatrix}0&1\\1&0\end{pmatrix},
\]
the identity \((sA+hB)^2=(s^2+h^2)I\) gives \(f_h(s)=\tfrac12\operatorname{tr}\exp(sA+hB)\).

Expanding the matrix exponential in the off-diagonal perturbation using the iterated Duhamel formula (or iterating its integrating-factor integral equation) gives, for \(k\ge0\), the \(h^k\) term
\[
 \int_{\substack{\ell_0,\ldots,\ell_k\ge0\\\ell_0+\cdots+\ell_k=1}}
 e^{\ell_0sA}B e^{\ell_1sA}B\cdots B e^{\ell_ksA}\,d\ell .
\]
The simplex integration is Lebesgue in \(k\) free duration coordinates, with total volume \(1/k!\); for \(k=0\) take the single \(e^{sA}\). This series also follows by writing
\(U(t)=e^{tsA}+h\int_0^t e^{(t-\tau)sA}B U(\tau)\,d\tau\)
and substituting iteratively at \(t=1\); the terms are dominated in norm by \(e^{|s|}h^k/k!\).
An odd number of swaps has zero trace. For even \(k\), the half-trace of the integrand is
\[
 \tfrac12\sum_{\sigma=\pm1}
   \exp\bigl(s\sigma(\ell_0-\ell_1+\cdots+\ell_k)\bigr).
\]
Each is a positive Laplace integrand at a point in \([-1,1]\), and the positive sum of the duration pushforwards is finite. Thus
\[
 f_h(s)=\int_{[-1,1]}e^{su}\,d\mu_h(u)
\]
for a finite positive measure. Every open subinterval of \((-1,1)\) has positive measure, already from the \(k=2\), \(\sigma=+1\) term with \(u=1-2\ell_1\); at each \(0<\ell_1<1\) the remaining durations have a positive-length simplex section. This full interior support is all that is needed below; atoms at the ends do not create cancellation.

## Strict shift-matrix nonsingularity

For any strictly increasing real lists \(\lambda_1,\ldots,\lambda_m\) and \(x_1,\ldots,x_m\), expansion of the determinant and Fubini's theorem give
\[
 \det[f_h(\lambda_i-x_j)]_{i,j=1}^m
 =\frac1{m!}\int
 \det[e^{\lambda_i u_k}]_{i,k=1}^m
 \det[e^{-x_j u_k}]_{k,j=1}^m\,
 \prod_{k=1}^m d\mu_h(u_k).
\]
On \(u_1<\cdots<u_m\), the first determinant is strictly positive and the second has strict sign \((-1)^{m(m-1)/2}\). To verify this elementary exponential Vandermonde fact, a nontrivial linear combination of \(m\) exponentials with distinct real exponents cannot have \(m\) distinct real roots: factor the smallest exponential and take a derivative, then apply Rolle and induction. The determinant for increasing arguments and exponents is therefore nonzero and its sign is constant on the connected ordered-argument region. At equally spaced arguments \(u_j=j\delta\), \(\delta>0\), its sign is positive by the ordinary Vandermonde in \(e^{\delta a_i}\). For the second determinant transpose and reverse the decreasing exponent order. A permutation of the \(u_k\) changes both determinant signs and not their product. Repeated \(u_k\) contribute zero, and an ordered set of distinct \(u_k\) has positive measure (choose disjoint increasing interior subintervals). The integral is consequently nonzero, with no cancellation.

Equivalently a nontrivial real combination of any \(m\) distinct shifts of \(f_h\) has at most \(m-1\) distinct real zeros: evaluating it at \(m\) zeros would annihilate a vector under the nonsingular matrix. This is a distinct-root bound, with no need for a multiplicity assertion.

## Applications to exact spine feeds

The hyperboloid cross matrix of cosh distances between any two lists of H² marks has rank at most three, since it is a matrix of signed Lorentz inner products in three dimensions. If four exterior longitudes and four spine longitudes are distinct, their exact book feed matrix would be the nonsingular \(4\times4\) shift matrix above, proving part 1.

For part 2, write \(C_{ij}=\cosh d(i,j)\) for the full old exterior Gram. There is a nonzero vector \(v\) with \(\sum_i v_i P_i=0\) for the four actual exterior hyperboloid vectors. It satisfies \(C v=0\) and
\[
 \sum_{i=1}^4 v_i f_h(\lambda-x_i)=0
\]
at every exactly fed spine mark. Group equal exterior longitudes. The coefficients of the resulting distinct shifts are the corresponding sums of the \(v_i\). They cannot all vanish. Indeed, between groups the old cosh entries are constant on each group because all exterior heights are \(h\) and their pages distinct. Within one equal-longitude group the off-diagonal cosh entry is \(c=\cosh(2h)>1\) and the diagonal is 1. If every group sum vanished, \((Cv)_i=(1-c)v_i\) for every \(i\), contradicting \(Cv=0\) and \(v\ne0\). The distinct-root bound therefore gives at most \(k-1\) exactly fed spine positions, proving the claim. No statement about spectral price extension or arbitrary book capacity is inferred.

Independently checked. These are metric results; they do not assert spectral price extension.
