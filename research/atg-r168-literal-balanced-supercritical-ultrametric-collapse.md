# R168 supercritical literal thin sector: exponential Fermi-longitude collapse

Consider actual finite balanced \(2+2+2+2\) placements in a four-page Euclidean book matching at least 27 of the 28 hyperbolic distances. Choose an anchor page disjoint from the only possible omission. In its unfolded chart suppose \(a\to\infty\), maximum exterior folded altitude \(b=o(a)\), all six limiting ratios \(x_i/a\) strictly interior, and now \(p=b^2/a\to\infty\). Then all six transverse Fermi signs eventually agree, all their hyperbolic distances are \(o(p)\), all normalized spine depths satisfy \(\sqrt{a/p}\,h_i\to0\), and the Fermi longitude spread is at most
\[
 \exp[-(\kappa/2-o(1))p],\qquad \kappa=(1-\xi^2)^{-1},
\]
where \(\xi\) is their common limiting folded ratio. This is a necessary degeneration, not a nonexistence theorem inside that singular regime.

## Starting coordinates and estimates

The independently verified literal macro result \(\texttt{atg-r168-literal-balanced-all-interior-one-cluster-required.md}\) supplies common \(\xi\), all \(Y_i\to1\), \(\nu=O(1/a)\) and exact smooth feeds \(t_i=x_i+pU_i\), \(J_i=\log\cosh v_i\) with \(U_i\to-\xi\kappa/2\), \(J_i/p\to\kappa/2\). Both \(U\) and \(J/p\) have bounded first derivatives in \(x/a,Y\) on the relevant compact interior patches. On each sign branch \(v/p=\sigma(J/p+O(1/p))\) and has bounded derivatives in those same variables since \(|v|\gtrsim p\). Use
\[
 \cosh D-1=\cosh(v_i-v_j)-1+e^{J_i+J_j}(\cosh T-1),
 \qquad T=t_i-t_j,\quad D=d_H(i,j).
\tag{1}
\]
Writing \(g=x_i-x_j\), we always have \(|T-g|=O(p)\), \(|v_i|=O(p)\), and \(|T|\le D\le|T|+O(p)\). Thus \(D^2-g^2=O(p(|g|+p))\). The book reflection correction in squared distances is \(4b^2h_ih_j/(1+b^2\nu^2)\) with \(b^2\nu^2=o(1)\); a cross row, after subtracting \(g^2\), has the two nonnegative terms \(b^2(Y_i-Y_j)^2\) and that correction.

## First reduce the folded spread to \(o(p)\)

Put \(W=\max_i x_i-\min_i x_i=o(a)\). If \(W/p\to\infty\), normalize longitude by \(W\), depth by \(\sqrt{a/W}\), as in the subcritical finer proof. The general distance bound above gives scaled squared gaps \(O(1)\) after subtracting \(g^2\) and dividing by \(pW\), so cross connectivity bounds the scaled depths as before. On separated longitude patches \(T/W\) tends to the same ordered gap as \(g/W\). Exact log-cosh subtraction, with \(J_i+J_j=O(p)=o(W)\), gives the same limiting snowflake rows \(2\kappa|X_i-X_j|\) as in the subcritical proof; equal normalized longitudes give value zero by \(D^2-g^2=O(p(|g|+p))\). The scaled cross defect on separated patches again has bounded partial derivatives in \(X,Y\) for a fixed sign and a sign jump \(O(e^{-cW})\): write it as \((D+g)/W\) times \((D-g)/p\), using the exact log-cosh correction bounded by \(C e^{-cW}\), and the inverse derivative \(1+O(e^{-cW})\). Derivatives in \(X\) cost \(W\), while \(p=o(W)\); these polynomial losses preserve exponential smallness. After converting to scaled depth the defect's depth derivative tends to zero.

The collapsed-double height dominance in this \(W/p\to\infty\) branch is likewise unchanged. The assumption \(|\Delta Y|=O(|g|/\sqrt{aW})\) on an intact collapsed within pair gives \(|T-g|=O(p|g|/\sqrt{aW})\), \(D_B-|g|=O(p|g|/W)\), with both relative changes tending to zero. The difference of \(\log(\cosh D_B-1)\) and \(\log(\cosh |T|-1)\) is \(O(p(1+|g|)/W)=o(p)\), contradicting (1)'s lower \(J_i+J_j\gtrsim p\). For opposite signs, the resulting scaled height gap is \(\gg 1/W\) if \(|g|\ge1\); if \(|g|\le1\), the true within distance is at least \(|v_i-v_j|\gtrsim p\), so the scaled gap is \(\gtrsim\sqrt{p/W}\). In both cases the sign jump remains negligible. Thus exact cross subtraction gives the same prohibition on a collapsed double feeding a distinct snowflake state, and the complete-cross argument of the subcritical proof eliminates \(W/p\to\infty\).

We may therefore assume \(W=O(p)\). If \(W/p\) has a positive limit along a subsequence, normalize current longitudes by \(p\) from \(x_{\min}\), extract limiting states \(X_i\), and use \(\eta_i=\lim \sqrt{a/p}\,h_i\ge0\). The bound \(D^2-g^2=O(p^2)\) and the connected-cross argument ensure bounded scaled depths. For distinct states \(r=X_i-X_j\ne0\), log-cosh gives \(D/p\to |r|+\kappa\), hence the limiting squared book defect after subtracting \(g^2\) and dividing by \(p^2\) is
\[
 F(r)^2=\kappa^2+2\kappa|r|.
\tag{2}
\]
At equal states the nonnegative within or cross defect is at most \(\kappa^2\): \(T/p\to0\) and \(D\le |T|+|v_i|+|v_j|\). The corresponding within and cross defect lengths are \(|\eta_i-\eta_j|\) and \(\eta_i+\eta_j\). On triples with three distinct states, the profile in (2) strictly satisfies triangle, because \(\sqrt{\kappa^2+2\kappa(u+v)}<\sqrt{\kappa^2+2\kappa u}+\sqrt{\kappa^2+2\kappa v}\) for positive \(u,v\).

An intact double collapsed in \(X\) cannot fully feed to a distinct \(X\). Indeed \(|\Delta Y|=O(|g|/b)\) would give \(D_B=O(|g|)\), \(|T-g|=O((p/a+p/b)|g|)=o(|g|)\); the same log(cosh−1) difference would now be \(O(1+|g|)=o(p)\), contradicting (1). Thus \(|\Delta Y|\gg |g|/b\), and the scaled depth difference dominates the normalized longitude difference. If signs differ, the scaled depth gap is \(\gg1/p\) when \(|g|\ge1\), and bounded below when \(|g|\le1\) since \(D_B\gtrsim p\). On separated \(X\), the scaled cross residual has bounded derivatives in \(X,Y\) and sign jump \(O(e^{-cp})\), by the same log-cosh computation with \(g\asymp p\); one works in small positive-height patches about the known common limit so \(T/p\) stays separated from zero. Its derivative in scaled depth tends to zero because \(dY/d\widehat\eta=\sqrt{p/a}\to0\). Subtract the two exact cross rows toward a different state and divide by the scaled depth difference. It forces \(\eta+\eta_k=0\), inconsistent with (2).

If two intact doubles fully cross-connect, then either one collapses, in which case the preceding assertion forces all four states equal, or both are noncollapsed. In the latter case the strict triangle on three distinct states forces them to have the same two states. The within defect of either double is then \(>\kappa\), forcing one of its scaled depths \(>\kappa\), whereas its cross to the matching state in the other double has defect at most \(\kappa\). This is impossible. As usual, a sole within omission leaves two intact fully connected doubles feeding both remaining marks; a sole cross omission leaves an unaffected intact double fully connecting to each other double. All states \(X_i\) must therefore coincide, contradicting the assumed positive limit of \(W/p\). Together the two branches give \(W=o(p)\).

## The remaining scaled state metric is ultrametric

Now \(T_{ij}=t_i-t_j=o(p)\) for every pair by (1)'s feed estimates and common \(U_i\) limit. Pass to a subsequence with fixed signs, limits \(\eta_i=\lim \sqrt{a/p}\,h_i\), and extended limits \(\lambda_{ij}=\lim p^{-1}\log|T_{ij}|\in[-\infty,0]\), using \(-\infty\) for a zero gap. The ordinary triangle inequality for \(|T_{ij}|\) gives \(\lambda_{ij}\le\max(\lambda_{ik},\lambda_{kj})\). Along this subsequence (1) gives
\[
 d_{ij}:=\lim D_{ij}/p
 =\begin{cases}
 \max(0,\kappa+2\lambda_{ij}), &\sigma_i=\sigma_j,\\
 \kappa, &\sigma_i\ne\sigma_j .
 \end{cases}
\tag{3}
\]
Indeed \(\cosh T-1\) has log-rate \(2\lambda_{ij}\) from the bounds \(T^2/2\le\cosh T-1\le C T^2e^{|T|}\). For equal signs \(v_i-v_j=o(p)\) and the first term of (1) has upper log-rate zero; for opposite signs that term has rate \(\kappa\). Converting from \(\cosh D-1\) to \(D/p\) takes the nonnegative rate. Formula (3) is an ultrametric pseudodistance: within a sign use the monotone truncation of the log-gap inequality, and in a mixed-sign triangle two distances are \(\kappa\) and the third at most \(\kappa\).

There is no remaining horizontal term at scale \(p\). Exact retained book rows now require \(d_{ij}=|\eta_i-\eta_j|\) within and \(d_{ij}=\eta_i+\eta_j\) across, using \(g/p\to0\), \(\nu g\sqrt{a/p}\to0\), and \(b^2\nu^2\to0\). Therefore any intact within pair and fully fed exterior mark give an ordinary triangle equality in this ultrametric, which is only possible if one of its three distances is zero.

## A collapsed intact double cannot feed a positive ultrametric state

Take an intact pair \(i,j\) with \(D_{ij}=o(p)\). Its signs agree by (3). Write \(y=|Y_i-Y_j|\). The exact feeds give \(|g|\le 2|T|+C p y\) from \(T=g+p(U_i-U_j)\) and \(p/a\to0\). Thus \(D_{ij}=D_B\le 2|T|+C b y\) since \(p/b\to0\). Formula (1) in half-angle form gives
\[
 |T|\le 2e^{-(J_i+J_j)/2}\sinh(D_{ij}/2)
 \le e^{-\kappa p/2+o(p)}D_{ij}.
\]
Absorb the first \(T\) term from the book upper bound to conclude
\[
 |T|\le C b e^{-\kappa p/2+o(p)} y,\qquad
 |g|=o(b)y.
\tag{4}
\]
In particular \(y>0\), as \(y=0\) would force coincident same-page marks. Also \(|T|\le e^{-\kappa p/2+o(p)}\) directly from the previous bound and \(D_{ij}=o(p)\).

Suppose \(k\) is fully fed to both and \(d_{ik}=d_0>0\). By (3) \(d_{jk}=d_0\). Consider the straight coordinate segment from \((t_i,v_i)\) to \((t_j,v_j)\) for distance to the fixed \(k\); the Fermi formula is valid at every point on this segment. Uniformly on it the hyperbolic distance divided by \(p\) tends to \(d_0\). For a sign opposite to \(k\), this follows by \(|v-v_k|/p\to\kappa=d_0\) and the matching path upper bound. For the same sign, (3) gives \(|t_i-t_k|=\exp[(d_0-\kappa)p/2+o(p)]\). The preceding exponential bound on \(|t_i-t_j|\) is negligible relative to that gap because \(d_0>0\). Consequently the longitudinal gap keeps the same log-rate along the segment, and (1) gives the uniform distance limit.

On that segment \(|\partial_v D|\le1\) because varying \(v\) at fixed \(t\) follows a unit-speed normal geodesic. Differentiating (1) in \(t\) and using (1) again gives
\[
 |\partial_t D| =
 \frac{e^{J+J_k}|\sinh(t-t_k)|}{\sinh D}
 \le \exp[(\kappa-d_0)p/2+o(p)].
\]
For the estimate use \(\cosh(t-t_k)-1\le e^{-(J+J_k)}(\cosh D-1)\) and
\(|\sinh q|=\sqrt{(\cosh q-1)(\cosh q+1)}\), where \(\cosh q+1=e^{o(p)}\) since \(q=o(p)\). The \(v\)-variation is \(O(p y)\) by its fixed-sign derivative bound and (4). Combining the two derivatives with (4) therefore proves
\[
 |D_{ik}-D_{jk}|\le b y\,e^{-d_0p/2+o(p)}+O(p y)=o(b y).
\tag{5}
\]

But on the straight folded-coordinate segment \((x,Y)\) between the two book marks the book distance to \(k\)'s different page is the square root of
\[
 (x-x_k)^2+b^2(Y-Y_k)^2+\frac{4b^2 h\,h_k}{1+b^2\nu^2}.
\]
Its quotient by \(p\) tends uniformly to \(d_0=\eta_i+\eta_k\). Indeed \(\eta_i=\eta_j\) from the within collapsed row and the indicated scaled quantities are affine in the varying mark before taking the square root. Also \(\nu(x-x_k)=o(p/b)\). Its partial derivative in \(Y\), divided by \(b\), therefore tends uniformly to \(1\), since \(Y-Y_k+2h_k/(1+b^2\nu^2)=h+h_k+o(p/b)\). Its partial derivative in \(x\) is \(o(1)\), since \(x-x_k=o(p)\) and \(b^2\nu h_k=O(p^2/b)=o(p)\). With (4), integrating along the segment gives
\[
 |D^B_{ik}-D^B_{jk}|=b y(1+o(1)),
\]
contradicting (5) for the retained feeds. This proves the assertion.

## Complete-cross implication

For two intact doubles fully cross-connected, suppose one has positive within \(d\). Triangle equality in the ultrametric requires each mark of the other double to have zero cross distance to the endpoint of the first double with the smaller \(\eta\); indeed the other endpoint has strictly larger, hence positive \(\eta\). Thus the second double has both \(\eta=0\), and collapsed within \(d=0\), while it fully feeds to a positive state (the first double's larger endpoint). This contradicts the derivative obstruction. So both have collapsed within distances, and all their mutual cross distances are zero by the same derivative obstruction.

With one within omission the other two doubles fully connect, collapse, and both feed to the two remaining marks. With one cross omission the unaffected intact double fully connects to each other intact double. The ultrametric property then makes all six exterior pair distances in (3) zero in either case, including omitted wires. All six signs agree and every \(\eta_i=0\). The same-sign Fermi bound \(|T_{ij}|\le e^{-\kappa p/2+o(p)}D_{ij}\) then holds for all pairs by (1); \(D_{ij}=o(p)\) absorbs into the subexponential factor.

Every extracted subsequence has this conclusion, proving the claimed singular degeneration for the original literal sequence. No conclusion is made about impossibility inside the exponential cluster, endpoint-ratio limits, or moderate anchor sizes.
