# R154k. A universal single-inflection profile reduces the mirror screen to two radii

In the [R152e mirror-tower arrangement](R152e-two-mirror-tower-26-criterion.md), write \(K,V,G_r,d_r\) as in the [common radius and station notation](R154f-mirror-two-radius-boxes-all-stations.md#common-coordinates-for-the-two-mirror-26-wire-test). The three shared stations must satisfy
\[
 \mathcal D V(s_0,s_1)=\mathcal D V(s_1,s_2),\qquad 0<s_0<b<s_1<s_2.
\]
The following gives a test in **only** the two mirror radii for the first station equation. It is not an existence criterion for the full 26-wire arrangement, and does not claim that every pair passes the exclusion test.

Set \(u(r)=\tanh^2r/r\) and
\[
 F(d)=\frac{(d\cosh d-\sinh d)\cosh^2d}{\sinh^3d}.
\]
Then \(G_r''(s)/r=2\operatorname{sech}^2s\,u(r)F(d_r(s))\). By a direct logarithmic derivative,
\[
 (\log F)'(d)\coth d=\frac{1}{d\coth d-1}-\frac{3}{\sinh^2d}.
\]
This last function is strictly decreasing for every \(d>0\). Its derivative has the negative sign of
\[
 P(d)=(\cosh d\sinh d-d)\sinh^3d-6\cosh d(d\cosh d-\sinh d)^2.
\]
To prove \(P>0\), the exact exponential identity is
\[
 16P=\cosh5d-27\cosh3d+26\cosh d
       +4d(11\sinh3d+15\sinh d)-24d^2(\cosh3d+3\cosh d).
\]
The constant coefficient is zero. For even \(k\ge2\) the coefficient multiplied by \(k!\) is
\[
 5^k-3^{k-2}(24k^2-156k+243)-(72k^2-132k-26).
\]
It is zero for \(k=2,4,6,8\) and \(2,654,208>0\) for \(k=10\). Each of the two positive bracket polynomials for \(k\ge10\) grows by a factor less than 2 from \(k\) to \(k+2\): the respective differences of twice the old value minus the new value are \(24k^2-252k+459\) and \(72k^2-420k-50\), both positive there. Thus the subtracted terms grow by at most 18, while \(5^k\) grows by 25. Induction proves positivity for every later even \(k\) and hence \(P(d)>0\).

For \(r_2>r_1\) the ratio \(F(d_{r_2}(s))/F(d_{r_1}(s))\) strictly decreases on \(s>0\), since \(d_r'(s)=\tanh s\coth d_r\), both distances are ordered, and the just-proved logarithmic derivative is decreasing. The ratio tends to 1, using \(F(d)=d-1+o(1)\) as \(d\to\infty\). Also \(V''(0)<0\) because \(G_r''(0)/r=2(\coth r-1/r)\) strictly increases with \(r\). It follows that:
- If \(u(r_2)\ge u(r_1)\), \(V''<0\) everywhere, excluding the mirror slate directly.
- If \(u(r_2)<u(r_1)\), \(V''\) starts negative and switches to positive exactly once, by the strict ratio comparison and its limit.

In the second case let \(J(s)=V(s)-\ell_\infty s-\beta_\infty\) be \(V\) minus its affine asymptote, so \(J\to0\). Here \(\ell_\infty=2(r_2\log\cosh r_1-r_1\log\cosh r_2)/(r_2-r_1)<0\) by strict convexity of \(\log\cosh r\). Since \(V'(0)=0\), \(V'\) strictly decreases before the single inflection and then strictly increases to \(\ell_\infty\) from below. Thus \(J\) has a unique maximum at some \(a>0\), increases before \(a\), and strictly decreases to zero afterwards. It is strictly positive for all \(s\ge a\).

## One cap sign excludes all station profiles

Let \(m_\infty,C_\infty\) be the slope and intercept of the affine asymptote of \(K\), and let \(\sigma\) denote the unique positive zero of \(K(\sigma)+m_\infty\sigma+C_\infty\). It lies in \((0,1)\): \(C_\infty<0\), the curve is strictly increasing, and it is positive at \(-C_\infty/m_\infty\in(0,1)\). The last ratio bound follows from the proved strict increase of \((1+\log\cosh r)^2-r^2\). The actual small shared station has \(s_0<\sigma\) by the exact cap inequality.

Suppose \(J(\sigma)\le0\). Then \(\sigma<a\), because \(J>0\) at and after its maximum, and strict increase gives \(J(s_0)<0\). If \(s_1\le a\), strict concavity holds through \(s_1\), so the left divided slope of \(V\) exceeds \(V'(s_1)\). This derivative dominates every later derivative: they decrease up to the inflection, and afterwards remain below \(\ell_\infty\le V'(s_1)\). Thus the right divided slope is at most \(V'(s_1)\). If \(s_1\ge a\), the left divided slope of \(J\) is positive (since \(J(s_0)<0<J(s_1)\)) and the right divided slope is negative. Subtracting an affine function does not change their difference. The necessary equality fails in both cases.

Thus any unresolved two-radius pair must have \(u(r_2)<u(r_1)\) **and** \(J(\sigma)>0\). A direct rigorous two-dimensional interval screen of \(J(\sigma)\) is sufficient for exclusions without any station-box search. A positive value of that scalar would not prove that the two station equations have a simultaneous finite root.


## Exact sufficiency for the first scalar only, at each fixed station ratio

For \(u(r_2)<u(r_1)\), the scalar inequality \(J(\sigma)>0\) is not only necessary but sufficient for the **first** divided-slope equality somewhere along each fixed ratio \(s_2=\lambda s_1\), \(\lambda>1\). No radius pair with \(J(\sigma)>0\) is asserted here. For each \(s_1>0\) choose \(w=m/2\), \(b=s_1-K(s_1)/m\), and the unique small station \(s_0\) by the monotone \(K\) equation. All are continuous, \(0<w<1\), and \(0<s_0<b<s_1\), by the strict convexity of \(K\). The normalized first residual
\[
 F_1(s_1)=\mathcal D V(s_0,s_1)-\mathcal D V(s_1,\lambda s_1)
\]
is positive for small \(s_1>0\), because \(V''(0)<0\). For the fixed radii, \(K(s)=m_\infty s+C_\infty+O((1+s)e^{-2s})\) and \(J(s)=O((1+s)e^{-2s})\). These follow from the exact right-triangle asymptotic \(d_r(s)=s+\log\cosh r+O(e^{-2s})\), established by the same quadratic formula as in the earlier mirror proof. Consequently \(m=m_\infty+O(e^{-2s_1})\) and \(m s_1-K(s_1)\to-C_\infty\) along the fixed ratio, giving \(s_0\to\sigma\) by the unique monotone \(K\) equation. Subtracting the affine asymptote of \(V\), the left divided slope becomes \(-J(\sigma)/s_1+o(1/s_1)\), while the right is \(O(e^{-2s_1})\). Thus \(F_1<0\) for large \(s_1\) if \(J(\sigma)>0\), and a finite root follows by IVT.

This only closes the normalized collinearity/divided-slope equation. The independent affine **intercept** equation in R152, and the fourth-station gates, remain unproved.
