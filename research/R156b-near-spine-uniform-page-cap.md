# R156b. Uniform page bound near the spine at bounded height ratio

Fix \(C\ge1\). Suppose one labelled metric table occurs both in a literal Euclidean book and in the curvature \(-1\) hyperbolic plane. For any \(h,H\) satisfying
\[
 0<h\le H\le (12C)^{-1},\qquad H/h\le C,
\]
the number of book pages carrying a label of height in \([h,H]\) is \(O_C(1)\), independent of \(h,H\), the longitude span and the ambient number of pages. The assertion counts pages, not marks on one page.

For an explicit constant, set \(R=200C^3,\ \eta=(2R+1)^{-1}\). Let \(\varepsilon_C>0\) be the normalized algebraic rectangle threshold from [R154h](R154h-explicit-comparable-gap-six-site-cutoff.md) with height interval \([1,C]\) and normalized gap floor \(\eta\). Put
\[
\begin{aligned}
 A_{\rm lac}&=\max\{11,4\log(9216C^2e^8)\},\\
 A_{\rm comp}&=\max\left\{\frac{11}{\eta},
 \frac{2}{\eta}\log\frac{1024C^2e^8}{\eta\varepsilon_C},
 \sqrt{\frac{32C^2}{\eta^3\varepsilon_C}}\right\},\\
 A&=\max\{A_{\rm lac},A_{\rm comp}\}.
\end{aligned}
\]
Then \(12500\lceil 6 C A\rceil\) is a bound. The estimates are deliberately conservative.

## 1. All absolute Fermi altitudes are at most 2H

Consider any finite selection of marks on distinct pages. Write their longitudes \(x_i\), heights \(h_i\), and total longitude span \(T=x_n-x_1\) after sorting. If \(T>0\), choose the oriented complete H² line through the two extreme labels, and put \(\lambda_i=(x_i-x_1)/T\). Let \(P_i\) be the point on their actual H² segment at normalized fraction \(\lambda_i\). The CAT(0) squared-distance inequality gives
\[
 d(i,P_i)^2\le(1-\lambda_i)d(i,1)^2+\lambda_i d(i,n)^2-\lambda_i(1-\lambda_i)d(1,n)^2.
\]
For an intermediate label the squared book distances are \((x_j-x_i)^2+(h_i+h_j)^2\). The longitudinal squares cancel exactly on the right. Its remaining positive terms are at most \(4H^2\), and the remaining subtraction is nonnegative. The extremes themselves lie on the line. Hence every signed Fermi altitude \(r_i\) satisfies \(|r_i|\le2H\). This also holds for tied longitudes when \(T>0\), by the same computation with \(\lambda_i=0\) or 1. If \(T=0\), take any complete H² line through the first mark and use \(d(i,1)\le2H\).

The altitude proof does not depend on the number of sites or any positive gap. It is the key to both large- and small-longitude improvements.

## 2. Five are impossible in a fixed narrow strip, even as h vanishes

Use signed Fermi coordinates \((s_i,r_i)\) on the line of §1, and let \(e_{ij}\) denote the Euclidean distance between their coordinate pairs. The H² metric is \(dr^2+\cosh^2r\,ds^2\), so \(e_{ij}\le d_{ij}\le\cosh(2H)e_{ij}\): for the upper bound the straight coordinate segment stays in the strip. Since \(\sinh(2H)\le3H\) when \(H\le1/12\), for a selected set with longitude span \(T\le1/(6C)\) this yields
\[
 0\le d_{ij}^2-e_{ij}^2
 \le9H^2(T^2+4H^2)\le h^2/2 .
\]
The endpoint ties do not matter. The last inequality follows from \(T^2,4H^2\le1/(36C^2)\) and \(H/h\le C\).

Suppose there were five labels in distinct pages in this strip. Choose a nonzero real vector \(v=(v_i)\) orthogonal to the four vectors \(\boldsymbol1,(h_i),(s_i),(r_i)\), which is possible by dimension. The Euclidean centered quadratic form is
\[
 -\frac12\sum_{ij}v_iv_j e_{ij}^2
 =\left(\sum_i v_i s_i\right)^2+\left(\sum_i v_i r_i\right)^2=0 .
\]
The book squared formula, read as the off-diagonal expression with subtraction \(4h_i^2\) on the diagonal, gives
\[
 -\frac12\sum_{ij}v_iv_j d_{ij}^2
 =\left(\sum_i v_ix_i\right)^2-\left(\sum_i v_ih_i\right)^2+2\sum_i h_i^2v_i^2
 \ge2h^2\|v\|_2^2 .
\]
But the difference of forms is at most \((h^2/4)\sum_{i\ne j}|v_i v_j|\le h^2\|v\|_2^2\). This is a contradiction. Thus the uniform width \(1/(6C)\) represents at most four pages.

## 3. A large-gap Fermi estimate with an H² factor

Now take a selected set with all consecutive longitude gaps at least \(2K+3\), \(K=4H\). Its Fermi projection coordinates about the endpoint line preserve order and satisfy \(|s_i-(x_i-x_1)|\le K\). Indeed the triangle inequality for the foot and \(|r_i|\le2H\) give
\[
 \big||s_i|-(x_i-x_1)\big|\le4H,\qquad
 \big||D-s_i|-(x_n-x_i)\big|\le4H,\quad D=d(1,n)\ge T.
\]
As usual an exterior foot \(s_i\le0\) would then force \(x_i-x_1\le K\) by comparing the bounds on \(D+|s_i|\), and similarly beyond the right end. The two endpoints have the asserted error since \(0\le D-T\le2H\). Every forward pair satisfies \(S=s_j-s_i\ge(x_j-x_i)-2K\ge3\).

Set \(B=\log\cosh r_i+\log\cosh r_j\) and \(q=\tanh r_i\tanh r_j\). We have \(0\le B\le4H^2,\ |q|\le4H^2\), by \(\log\cosh r\le r^2/2\) and \(|\tanh r|\le|r|\). Write \(z=e^B(\cosh S-q)=\cosh d(i,j)\) and \(z'=\cosh(S+B)\). Both are \(\ge e^{S+B}/4>2\) because \(\cosh S-1\ge e^S/4\) for \(S\ge3\). Moreover,
\[
 |z-z'|\le e^B\left(4H^2+\tfrac12(1-e^{-2B})e^{-S}\right)\le8H^2e^B .
\]
The derivative of \(\operatorname{arcosh}\) on the interval between \(z,z'\) is at most \(8e^{-(S+B)}\). Consequently the error in the approximation \(d(i,j)=S+B+\mathrm{error}\) is bounded by \(64H^2 e^{-S}\). This improves the non-small-height estimate specifically through the \(H^2\) factor. In an ordered mixed four-entry difference the \(S+B\) terms cancel, giving the bound
\[
 256H^2 e^{2K-(x_k-x_j)},\qquad i<j<k<l. \tag{*}
\]

## 4. Both incompatible separated patterns have uniform thresholds

**Comparable six.** If the span is \(T\) and each adjacent gap at least \(\eta T\), the R154h algebraic obstruction applied to normalized heights \(h_i/h\) demands at least one rectangle defect \(>h^2\varepsilon_C\) for the coefficients \(W_{ij}=(h_i+h_j)^2/(t_j-t_i)\), \(t_i=(x_i-x_1)/T\). The exact book Taylor estimate has error at most \(2H^4/(T^3\eta^3)\) per wire in
\[
 d_{ij}=T(t_j-t_i)+W_{ij}/(2T)+\mathrm{error}.
\]
Comparing with (*) when \(T\ge A_{\rm comp}\), bounding \(H\le1\), and dividing by \(h^2\), gives every rectangle coefficient defect divided by \(h^2\) at most
\[
 512TC^2e^{8-\eta T}+\frac{16C^2}{T^2\eta^3}<\varepsilon_C.
\]
To see the strict sign in the first addend's allowance, use \(y e^{-y/2}<1\) for \(y=\eta T>0\), and the stated logarithmic condition implies \(e^{-y/2}\le \eta\varepsilon_C/(1024 C^2 e^8)\). The square-root condition bounds the second addend by \(\varepsilon_C/2\). Also \(\eta T\ge11\ge2K+3\). This rules out the six-site pattern.

**Lacunary five.** For longitudes \(0,a,L,L',L''\) with \(a\ge A_{\rm lac},\,L\ge Ra,\,L'\ge RL,\,L''\ge RL'\), the proof of the [global bounded-height theorem](R155a-global-bounded-height-page-cap.md) applies verbatim after its required mixed-error budget is verified. In each relevant rectangle the actual middle gap is \(x_k-a\ge x_k/2\), \(k=3,4\), so (*) bounds the error by \(256 C^2 h^2 e^8 e^{-x_k/2}\). As \(x_k^2 e^{-x_k/4}\le64/e^2<9\), the stated logarithmic condition bounds this by \(h^2/(4x_k^2)\le a h^2/(4x_k^2)\). All gaps are at least \(A_{\rm lac}\ge11\ge2K+3\), and \(a\ge\max(1,2H)\). For clarity the exact remainder difference in that proof is \(\delta(U_k-U_{k+1})-a(V_k-V_{k+1})\), where \(\delta=h_1-h_2\), \(U_k\in[h/x_k,2H/x_k]\), \(V_k\in[h^2/x_k^2,8H^2/x_k^2]\), from the book correction \(\sqrt{t^2+s^2}-t\). With \(R>144(H/h)^3\) these comparisons force incompatible intervals \(a h^2/(8Hx_k)\le\delta\le18aH^2/(h x_k)\), for \(k=3,4\). Reflection excludes the opposite lacunary direction as well.

## 5. Counting, and an absolute corollary for exact equal height

The elementary five-ary tree of the global bounded-band proof uses only these two forbidden patterns: cluster an \(A\)-separated set greedily into windows of width \(\eta\) times its current diameter, with at most five children because of comparable six. A nonsingleton at depth five gives two core points and at least three outer ancestors on a common side with successively growing distances by a factor \(1/(2\eta)>R\), which is the forbidden lacunary five. Thus at most 3125 representatives can be \(A\)-separated.

Choose one mark per represented page. Greedy windows of width \(A\) cover their longitude set with at most 3125 starts. Split each into \(\lceil6 C A\rceil\) subintervals of width \(\le1/(6C)\). Section 2 bounds each by four pages, proving the result.

For exact equal height \(h=H\), take \(C=1\) here when \(h\le1/12\), use the previously proved fixed-band bound for \(1/12\le h\le1\), and use the [tall additive-thickness theorem](R155e-tall-height-subpolynomial-page-cap.md) with thickness zero for \(h\ge1\). An absolute constant therefore bounds the pages of any one exact height layer, uniformly over every \(h>0\). The varying-height result here does not cover ratios \(H/h\to\infty\); in particular it does not bound total pages across arbitrarily many distinct near-spine height bands.