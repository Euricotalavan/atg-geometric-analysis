# R54: The center-deletion point-gluing obstruction holds at every radius

In curvature \(-1\), take the eight signed marks at distances \(r,2r\) from the deleted common origin on two perpendicular axes. For **every \(r>0\)** this table has no realization by a finite tree of convex Hilbert blocks glued at points. The same conclusion allows the additional explicit at-most-four-point blocks with counted ports of [R52](R52-center-deletion-hilbert-point-gluing-obstruction.md). The proof combines analytic small- and large-radius bounds with a reproducible outward interval certificate on the entire compact middle range. It does not rule out general spectral realizations.

Divide distances by \(r\). Write \(h_{ab}=\operatorname{arcosh}(\cosh(ar)\cosh(br))\), \(L=h_{11}/r,\ J=h_{12}/r,\ H=h_{22}/r\), \(K=4-H\), \(e=L^2-2\), and
\[
 t=K+\sqrt{(K^2+e)/2},\qquad J_*=2-t+\sqrt{1+t^2+e}.
\]
We prove \(J>J_*\). This is exactly the distance that the structural proof of R52 forces to be \(J_*\) if the eight points are placed by the stated gluing architecture.

## Side conditions at all radii

Strict triangle inequalities give \(L<2,\ H<4,\ J<L+1,\ H<L+2\). The identity \(\cosh^2(h_{12})=\cosh(h_{11})\cosh(h_{22})\), together with strict convexity and monotonicity of \(\log\cosh\), gives \(L+H<2J\). Positive series coefficients give \(L>\sqrt2\) by comparing \(\cosh^2 r=(1+\cosh(2r))/2\) to \(\cosh(\sqrt2\,r)\). Moreover \(H>2L\), since \(\cosh^2(2r)-\cosh(2h_{11})=2\sinh^4r>0\). On positive \(t\), the function \(2t-\sqrt{2t^2+e}\) is strictly increasing. Its values at 1 and 2 are \(2-L<K\) and \(4-\sqrt{L^2+6}>K\), respectively, using \(H<L+2\) and \(H>2L>\sqrt{L^2+6}\). Thus \(1<t<2\), with \(K\in(0,2)\). These are all the structural gates needed in R52 apart from the strict mismatch \(J>J_*\).

## Small radii: \(0<r^2\le10^{-3}\)

Put \(x=r^2\) and \(\Phi(u)=\cosh\sqrt u\). For \(0\le u\le.009\), its remainder after \(1+u/2+u^2/24\) is nonnegative and at most \(u^3/700\) by the positive series and a geometric tail. For \(A=a^2,B=b^2\le4\), the two expressions
\[
\Phi(Ax)\Phi(Bx),\qquad
\Phi\bigl((A+B)x+(AB/3)x^2\bigr)
\]
agree through degree two in \(x\). Their residuals after that common quadratic are nonnegative and at most \(3x^3,5x^3\), respectively. For the product use \(8/3+10^{-3}(256/576)+2(1.003)64/700<3\); for the second use \(32/9+10^{-3}(16/3)^2/24+729/700<5\). Since \(\Phi'\ge1/2\) on nonnegative arguments, the error in \(h_{ab}^2/r^2\) is at most \(10x^2\). Taking square roots gives
\[
\left|\frac{h_{ab}}r-\sqrt{A+B}-\frac{AB}{6\sqrt{A+B}}x\right|\le5x^2.
\]
For instance the two error terms are bounded by \(10/(2\sqrt2)\) and \((16/3+.01)^2/(8\cdot2^{3/2})\), whose sum is below 5.

At \(x=0\) we have \(K_0=4-2\sqrt2,\ e_0=0,\ t_0=2\). The first-order terms of \(K,e\) are \(-4x/(3\sqrt2)\) and \(x/3\), with remainders at most \(5x^2\) and \(10x^2\). In particular \(|K-K_0|<1.01x\) and \(0\le e<.345x\). For \(K>1,e\ge0\), the partials of \(t(K,e)\) are bounded by \(2,1/2\) in absolute value and its second partials by 1; thus
\[
 t=2-\tfrac58(1+\sqrt2)x+E,\quad |E|\le16x^2,\quad |t-2|<1.54x.
\]
For \(J_*(t,e)\) on this domain the two partials are bounded by \(1,1/2\) and the second partials by 1. Its analogous first-order remainder is at most \([21+(1.54+.345)^2/2]x^2<23x^2\). Subtracting from the expansion of \(J\) gives
\[
 J-J_*\ \ge\ \frac{4-5(1+\sqrt2)(\sqrt5-2)}{8\sqrt5}\,x-28x^2
 \ >\ (7/144-28/1000)x\ >0.
\]
The bound on the linear coefficient follows from \(\sqrt2<3/2,\sqrt5<9/4\).

## Middle radii: \(1/32\le r\le2\)

The [outward interval verifier](../experiments/check-r54-middle-radius-gap.mjs) covers the whole closed interval, not just sampled points. Every endpoint and operation is fixed-point integer arithmetic of spacing \(10^{-24}\). It encloses
\[
\Psi(r,w)=\frac{\cosh(rw)-1}{r^2}
=\sum_{k\ge1}\frac{w^2(r^2w^2)^{k-1}}{(2k)!}.
\]
All terms are nonnegative and nondecreasing in \(r,w\). The tail after \(k=32\) is bounded by twice the first omitted term for \(r\le2,w\le4\). Products and divisions are rounded respectively down or up for the requested bounds. The normalized wire \(W=h_{ab}/r\) satisfies
\[
\Psi(r,W)=\Psi(r,a)+\Psi(r,b)+r^2\Psi(r,a)\Psi(r,b).
\]
For \(r\) in a closed cell \([r_0,r_1]\), a lower bound on \(W\) follows by testing \(\Psi(r_1,\cdot)\) against a lower bound of the right side at \(r_0\); the upper bound uses the reverse endpoints. The test maintains valid bounds even if it cannot decide a bisection comparison. All initial wire brackets follow from Euclidean lower comparison or the triangle inequality (specifically \(1<L<2,\ 2<J<3,\ 2<H<4\)).

On each cell use lower enclosures of \(J-2,K,e\) to obtain a lower enclosure of \(t\), rounding the integer square root down. Then
\[
 (J-2)^2+2(J-2)t-(1+e)>0
\]
is verified from below using an upper enclosure of \(e\) in the last term. This implies \(J>J_*\), because \(J-2+t>0\). If a cell does not certify the inequality, it is split at a shared endpoint into two closed cells. The run certified **3,490 terminal cells**, with maximum depth 15, and no unresolved cell. The independent [fixed-width dyadic verifier](../experiments/check-r54-dyadic-radius-gap.mjs) uses monotonicity of normalized wires along hyperbolic radial geodesics (convex distance from 0) and checks 8,128 closed cells over \([1/64,2]\). Every floating estimate in that implementation merely proposes a bracket; all brackets and strict inequalities are certified by outward integers. The compact interval overlaps the analytic small-radius range since \(1/32^2<1/1000\).

## Large radii: \(r\ge2\)

Let \(q=e^{-2r}\le1/49\), \(x_1=rL,\ y_1=rH,\ j=rJ,\ m=(x_1+y_1)/2,\ n=(y_1-x_1)/2\). The identity \(\cosh^2j=\cosh^2m+\sinh^2n\) and the mean value theorem imply
\[
 j-m>\frac{\sinh^2n}{2\cosh^2j}.
\]
The bounds \(y_1>4r-\log2\) (compare the coshes) and \(x_1<2r\) give \(n>r-\frac12\log2\). Using \(\cosh j\) squared equal to \(\cosh^2r\,\cosh^2(2r)\) gives, with \(M=(L+H)/2\),
\[
 J-M>\frac{q^2}{r}\left(\frac{1-2q}{(1+q)(1+q^2)}\right)^2
       >\frac45\,\frac{q^2}{r}.
\]
The last bound holds even at \(q=1/49\).

Put \(A=2-L,\ d=K-A=2+L-H>0,\ u=t-1>0\). Comparing \(x_1<\log(2\cosh^2r)=2r-\log2+2\log(1+q)\) with the lower bound on \(y_1\) gives \(d<2q/r\). Also \(d<K<\log2/r<7/20\). The cap equation yields
\[
 u[4(1-K)+2u]=d(4-A-K),\qquad u<20d/13,\quad |u-d/2|\le27d/26.
\]
Directly subtracting squares and using this identity yields
\[
 J_*-M=\frac{(u-d/2)^2}{J_*+M-4+2t}.
\]
The denominator is \(\sqrt{L^2+2u+u^2}+L+u-d/2\ge4-2K>33/10\), since \(L=2-K+d\). Hence \(J_*-M<(4/3)q^2/r^2\). Together the bounds imply \(J>J_*\) for every \(r\ge2\).

The analytic estimates have independent checks. The finite bridge is an exact-arithmetic certificate for real interval coverage, not a Lean formalization or a claim that numerical samples settle the continuum. The conclusion excludes the specified finite point-gluing architecture without assuming a spectral scale.
