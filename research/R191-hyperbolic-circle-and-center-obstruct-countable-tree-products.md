# A hyperbolic circle and its center obstruct countable tree products

**Metric theorem.** In a totally geodesic \(\mathbb H^2\) of curvature \(-1\), take one complete metric circle of radius \(R>0\), with its **ambient** distances, and its actual center. It cannot embed isometrically in a rooted squared-distance product of finitely or countably many arbitrary real trees and an arbitrary real Hilbert factor. In particular any full hyperbolic sphere of positive radius and dimension at least one, plus its center, fails in this architecture by restricting to one great circle. The proof uses only shell/center distances, no known interior mixed geodesics, no spectral assumption, and no uniform finite error claim over varying product types.

## 1. Scalar radial isometry for lengths of tree curves

For any Lipschitz curve \(g:[a,b]\to T\) in a real tree rooted at \(o\), put \(r(t)=d_T(o,g(t))\). On every closed subinterval \([c,d]\) the curve length is exactly \(\operatorname{Var}_{[c,d]}(r)\). The inequality \(\operatorname{Var}r\le\operatorname{length}g\) follows because root distance is 1-Lipschitz. Conversely for a partition of \([c,d]\), the continuous image on each subinterval contains the unique tree segment joining its two endpoints. Indeed deleting any interior point of that segment separates those endpoints into distinct components. In particular the image contains their last common root ancestor \(p\). Insert a time for \(p\) into that subinterval; the resulting two radial increments have sum of absolute magnitudes \(r(t_1)+r(t_2)-2d(o,p)=d(g(t_1),g(t_2))\). Summing and taking the partition supremum proves the reverse length inequality. This argument includes repeatedly changing branches and repeated radii; no regularity of the branch locus is used.

The scalar Lipschitz r has variation \(\int |r'|\). Hence for all \(t,t+h\),
\[
       |r(t+h)-r(t)|\le d_T(g(t+h),g(t))
                   \le\int_{[t,t+h]} |r'(s)|\,ds ,
\tag{1}
\]
where the integral is over the interval in ascending order. At each differentiability point of r which is also a Lebesgue point of \(|r'|\), (1) proves that the metric speed exists and equals \(|r'|\).

## 2. An even four-row deficit

Parameterize the original hyperbolic circle by its unit angular parameter \(t\); write \(+\) for its site at t and \(-\) for its antipode. The circle map has Lipschitz constant \(\sinh R\), by its actual intrinsic arclength in H². Suppose an exact metric product embedding exists. Every antipodal pair has the old center as its midpoint, so coordinatewise in each tree its \(+\) and \(-\) labels have the same root radius \(r_i(t)\) and their geodesic passes through the factor root. In the Hilbert factor the two translated vectors are literal negatives.

In a factor i, put \(x_\pm=g_i^\pm(t)\), \(y_\pm=g_i^\pm(t+h)\), and define
\[
 \mathcal K_i(t,h)=\frac14\sum_{\alpha,\beta\in\{+,-\}}d_i(x_\alpha,y_\beta)^2
                         -r_i(t)^2-r_i(t+h)^2.
\]
The corresponding Hilbert \(\mathcal K\) vanishes by the parallelogram identity. In tree factors \(\mathcal K_i\ge0\) by the CAT(0) midpoint inequality: for each \(y_\beta\), the mean of the two squared x-distances is at least \(r_i(t)^2+r_i(t+h)^2\). Conversely the two opposite-sign rows each have length at most \(r_i(t)+r_i(t+h)\) via the root, so always
\[
 0\le\mathcal K_i\le\frac14\big(d_i(x_+,y_+)^2+d_i(x_-,y_-)^2
                              -2(r_i(t)-r_i(t+h))^2\big).
\tag{2}
\]
If \(r_i(t)=0\), the deficit is identically zero for all h. If \(r_i(t)>0\), continuity ensures that for all sufficiently small \(|h|\) each \(y_\pm\) remains in its corresponding \(x_\pm\) component of \(T_i\setminus\{o_i\}\): leaving it would cost at least \(r_i(t)\). The two components are distinct by midpoint equality. Both opposite-sign routes then pass through the root and attain their length bounds, so (2) is an equality (the inequality alone also suffices). Formula (1) applies separately to \(g_i^+\) and \(g_i^-\) with their common radius. At a.e. t, dividing by \(h^2\) makes the right-hand side of (2) tend to zero, giving \(\mathcal K_i=o(h^2)\) for each individual factor.

## 3. No hidden dimension bound in the sum

For each finite set of factors, the sum of squared radial difference quotients is at most the squared full angular distance quotient, at most \(\sinh^2R\). Pass to the derivative at the common a.e. differentiability points and then increase the finite set. Thus \(\sum_i |r_i'|^2\le\sinh^2 R\) a.e. For the tail after N, let \(A_N(s)=\sum_{i>N}|r_i'(s)|^2\), bounded and integrable. The upper side of (1), Cauchy–Schwarz and (2) give
\[
         0\le\sum_{i>N}\mathcal K_i(t,h)
                    \le \frac{|h|}{2}\int_{[t,t+h]} A_N(s)\,ds.
\]
The estimate applies to the two sign curves because both have the common radial derivative in each factor. Take t in the common full-measure set of radial differentiability and relevant Lebesgue points, including the countably many \(A_N\). The finitely many head terms are \(o(h^2)\). Thus
\(\limsup_{h\to0}\sum_i\mathcal K_i(t,h)/h^2\le A_N(t)/2\) for every N, and \(A_N(t)\to0\) by summability. The total deficit must be \(o(h^2)\) a.e. This is the true product deficit, since the defining finite sum identity passes to the countable sum by square-summability of all four distances and the two center distances.

## 4. Hyperbolic curvature contradicts the vanishing deficit

Let \(F(v)=(\operatorname{arcosh}v)^2\), \(a=\sinh^2R>0\). The two same-sign original squared distances equal \(F(1+a(1-\cos h))\), and the two opposite-sign squared distances equal \(F(1+a(1+\cos h))\). Subtracting the two radius squares gives the actual full deficit
\[
 \frac{F(1+a(1-\cos h))+F(1+a(1+\cos h))}{2}-2R^2
       =\frac a4\big(F'(1)-F'(1+2a)\big)h^2+O(h^4).
\]
Here \(F(1)=0\), \(F(1+2a)=4R^2\), and \(F'(1)=2\) by the local analytic inverse of \(s\mapsto\cosh\sqrt{s}\). The positive derivative \(F'(v)=2\int_0^\infty(v+\cosh w)^{-1}dw\) is strictly decreasing for \(v\ge1\), including its endpoint by continuity. Consequently the displayed second-order coefficient is strictly positive, contradicting the observed \(o(h^2)\). No curvature statement about arbitrary spectral spaces follows.


**Review status.** Independent analytic review passed on the explicit scope and proof; not Lean-formalized.
