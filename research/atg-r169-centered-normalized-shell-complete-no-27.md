# R169: the centered bounded micro-shell admits no normalized-leading 27 sequence

This excludes one precise asymptotic sector, not 27-wire existence in general. In the balanced \(2+2+2+2\) normalized leading \(b^2\)-coefficient model with \(a\to\infty\), the other six folded chart coordinates cannot all remain in the centered bounded shell
\[
 s=a^{-1/2},\qquad x_i=sX_i,\qquad Y_i=1+s^2y_i,\qquad
 X_i,y_i,L=a(\ell-1),\lambda=a\nu\ \hbox{bounded},
\]
while retaining at least 27 wires. All eight marks must be distinct, with positive open-page depths, and the anchor double avoids any omission. Common Fermi sign may be assumed along subsequences by the independently audited R168 interior-collapse theorem for the normalized leading model. This proof does not address \(X\) or \(y\) escaping this shell, a drifting center outside it, actual positive transverse \(b\), or a finite moderate anchor.

The previous centered roster theorem forces, on subsequences in this shell, all limiting \(H_i=a h_i=0\) and one common limit for the \(X_i\). We therefore address the remaining smaller collapse rather than reuse the nonzero-depth contradiction at the old scale.

## Rescale by largest strictly positive current depth

Put \(t=\max H_i\to0\). The exact relative version of the expansion \(R/s^4=G^2+O(s^2)(G^2+(\Delta y)^2)\) holds uniformly, including vanishing coordinate gaps, by factoring the longitudinal/transverse differences and \(g\tanh(g/2)\), as in the divided-defect proof. Here \(G=\Delta X\) and \(\Delta y=\Delta H+s\lambda G\). Any retained height square has size \(O(t^2+st|G|+s^2G^2)\), so the exact row forces \(G=O(t)\). Connectivity extends this to all folded pairs, including the possible omitted wire.

Extract limits of \(H_i/t\) and the translated \(X_i/t\). At least one depth limit is one. On separated pairs the relative expansion, after scaling by \(t^2\), tends in \(C^1\) to the squared line gap; height derivatives vanish, and the book cross and within forms tend to the corresponding height sums/differences. The zero-center and radial-side incidence in the preceding centered roster applies verbatim to these child limits: at least one zero, common zero longitude, positive longitudes on its two signed radial sides. In particular the three-positive-page roster is excluded by the same-side same-sign buddy monotonicity argument, which only needs the indicated \(C^1\) line-profile limit and strict positive scaled reference depths.

## Relative graph facts at a positive child-depth source

Take a left positive source of current depth \(K\asymp t\). Its positive-feeder cross graph meets the own within graph at depth zero. Denote the exact homogeneous diagonal gap root there by \(\rho_*\) and its discriminant by \(\mathcal D\) as in the critical shared-root proof. If this source fully feeds an intact all-zero child-scale double at depths \(a_0<b_0=o(t)\), the exact within row of that double forces
\[
 \mathcal D=-(1/2+o(1))s^2K.
\tag{1}
\]
Indeed the homogeneous secant defect relative to \(\rho_*(1)\) equals \(-2\mathcal D K^2/[(K+a_0)(K+b_0)](1+o(1))\) by the integral tangent-remainder formula. The regular order-\(s^2\) cross minus within gap slope is \(-s^2(K+a_0)(1+o(1))\) with the **within** coefficient \(-S(H_i+H_j)/2\); thus equality gives (1). This is the corrected calculation in \(\texttt{atg-r169-smaller-one-feeder-depth-hierarchy.md}\) and is uniform for arbitrarily tiny secant widths.

Let \(X_c(z)\) be the positive source's cross graph for child-zero depths \(z=o(t)\). Its exact relative root representation, written at its zero reference, gives \(X_c'=1+O(s)\), \(X_c''=O(s^2)\), and
\[
 X_c'''(z)=(6+o(1))s^2/K .
\tag{2}
\]
For (2) differentiate the singular graph curvature \(4K^2/(K+z)^3\,\rho_*''\). By (1), \(\rho_*''=-(1/2+o(1))s^2K\) uniformly in direction; its first direction derivative is \(O(s^4K^2)\) by the exact diagonal quadratic. The derivative of the regular gap term contributes \(O(s^2)\) and that of the relative remainder \(O(s^3/K)\), both negligible to \(s^2/K\). These estimates use \(z=o(t)\) and \(K\asymp t\).

For the divided within defect \(\Lambda(z,z')\) on this one graph we have
\[
 \|\partial\Lambda\|=O(s^2),\qquad
 \partial_1\partial_2\Lambda=(2+o(1))s^2/K>0
\tag{3}
\]
on these near-zero depth rectangles. Here is a direct derivative check avoiding an unrestricted Taylor denominator. Let \(m=X_c[z,z']\). Since
\[
 \Lambda=m^2-(1+s\lambda m)^2+s^2 E_s,
\]
the exact relative \(R\) formula makes \(E_s\) bounded in \(C^2\) as a function of the two coordinates/heights and secant \(m\), before substitution of their dependence on \(z,z'\). This follows from the same exact difference factorizations for \(R\); the divided Taylor remainders are smooth. After substitution \(m=1+O(s)\), \(\partial m=O(s^2)\), and \(\partial_{12}m=\int_0^1\theta(1-\theta) X_c'''(z'+\theta(z-z'))\,d\theta=(1+o(1))s^2/K\). The only possibly growing mixed derivative of \(E_s\) is through \(\partial_{12}m=O(s^2/K)\), so its owned factor \(s^2\) yields \(O(s^2+s^4/K)=o(s^2/K)\). The derivative of \(m^2-(1+s\lambda m)^2\) with respect to \(m\) tends to 2, giving (3). In particular the exact between-buddy bound \(\Lambda(u,z_1)\ge4u/z_1\) versus \(|\Lambda(u,z_1)-\Lambda(z_0,z_1)|\le Cs^2u\) remains available.

## Two positive sources cannot provide the needed common zero graphs

Opposite-side positive sources have transverse cross residuals at the child zero state, since the \(C^1\)-scaled line-profile limit gives the two rows proportional to \((-1,-1),(1,-1)\). Hence they fully cross-feed at most one zero coordinate in that neighborhood.

For two same-side positive sources, both fully feeding one intact zero double, let their current depths \(K_1,K_2\asymp t\). The diagonal discriminants at their zero roots differ by \(O(s^3t)\): the exact leading \(\mathcal D/s^2\) is coordinate-independent, its absolute-source first derivatives are \(O(s)\), and the source/zero coordinates differ by \(O(t)\). By (1), \(K_1/K_2\to1\). Fix the smaller-depth common zero as an observed target. Both sources lie on the same local left-root parametrization \(X(K)\) of this one feed, whose derivative is bounded (indeed asymptotically \(-1\)) by the uniform relative gap equation. If their current depths equal they coincide physically and in the same-sign hyperbolic target, impossible. Otherwise order them by current depth.

The exact root expansion (5) of the smaller-child note, uniformly on the interval of source depths \(K\sim K_1\) and target depths \(h=o(t)\), gives
\[
 \partial_K \partial_h^2 R_K(h)=(2+o(1))s^2/K_1>0 .
\]
For transparency the dominant term is \(\partial_K[4K^2/(K+h)^3\,\rho_K'']\): the factor's derivative is \(-4/K_1^2(1+o(1))\) and \(\rho_K''=-(1/2+o(1))s^2K_1\). Its other derivatives are smaller because the discriminant source derivative is \(O(s^3)\), and the regular relative remainder costs \(O(s^3/K_1)\). This comparison is uniform along the actual source curve, so it holds for arbitrarily small depth differences. Thus the low-minus-high right graph difference is **strictly concave**, yielding at most two common zero roots. Moreover, if both positive pages are singleton-positive and the sole omitted pair joins them, the lower source's zero buddy lies on its own within graph and the higher source's cross graph. At that buddy the low-minus-high cross-graph difference is positive, since switching its low within wire to a cross adds \(4K u>0\) to the book square. If the two exact common zeros are the third page's endpoints, this buddy is strictly between them in current depth. On the high graph, (3)'s between-buddy contradiction excludes its retained cross to the upper endpoint.

## Exhaustion at the child scale

If there are two positive pages each carrying a singleton, the opposite-side case has a unique possible missing feed to one third-page zero by transversality. With that omission the earlier opposite-two-positive argument uses only graph monotonicity and \(\|\partial\Lambda\|=O(s^2)\), so the within-versus-cross buddy comparison and between-buddy contradiction apply without using a nonzero limiting old-scale depth. The same-side case is the preceding strict-concavity contradiction. If at least one positive page has a double, the earlier no-five-candidates incidence applies unchanged: opposite sources cannot both fully feed two third-page same-page zeros, except when the unique omission is the singleton positive's feed to one zero. In that exceptional case the two same-side double sources both feed all three zero marks (the singleton buddy and both third-page zeros), contradicting the at-most-two graph intersections. If there is only one positive page with two positive marks, opposite-side sources cannot jointly feed an intact zero double; same-side sources have at least three distinct common zero roots across the other two pages, again impossible. These counts require only one omitted edge, as in the earlier roster proof.

It remains to treat a sole positive singleton. At this child scale its depth is \(K=t\); every other depth, including its own buddy, is \(o(t)\). If all four outside zero marks feed it, at least one outside double is intact, and (1)–(3) apply on their one cross graph. With both outside within rows intact, the R168 positive mixed-derivative rectangle contradiction applies (the between-buddy rule orders the intervals, and one of two cross-corner choices avoids the sole omission). If the omitted edge is one of those within rows, the R169 missing-zero-within proof applies without change: \(\|\partial\Lambda\|=O(s^2)\) excludes an opposite depth above the intact pair, the between gate excludes the interior, and the exact mixed derivative of \(4xz/(x-z)^2\) is negative below it, incompatible with (3) and the four exact cross corners. Thus the sole omission must be the positive-to-one-outside-zero feed. Its left-root orientation follows from the same relative gap comparisons as in the critical-tilt note: these bounds only require small current depths, the exact intact within pair, and uniform \(\partial_z L=-1+O(s),\partial_z R=1+O(s),\partial_xR=2+O(s)\). For these left branches, the exact zero rectangle and (1) give \(K z/[(a_0+z)(b_0+z)]\to1\), using the explicit mixed divided difference in the smaller-child note and \(c=O(s^2a_0b_0)\). Since every zero depth is \(o(K)\), this forces \(z=o(a_0)\). Now along the left-root graph from source depth \(a_0\), the gap's derivative between target depths \(c,z\) exceeds the within diagonal slope \(\rho_*(-1)\) by a positive quantity of order \(s^2K\): use the exact integral tangent remainder for \(\rho_*''\sim-s^2K/2\), with direction \((a_0-z)/(a_0+z)\to1\). All regular terms cost \(O(s^2(a_0+z))=o(s^2K)\). The two third-page marks are within \(O(c+z)\) of the zero reference (one on the positive cross graph, the other on the bounded-slope left graph). Their exact within slope is therefore \(\rho_*(-1)+O(s^2(c+z))\), strictly smaller than the left-root secant. This contradicts their retained within row directly.

Every rescaled roster would therefore fail, whereas the rescaling by \(t>0\) necessarily produces a positive depth of limit one. This proves the claimed centered-shell exclusion. It leaves genuinely different relative scales and ordinary finite candidate geometry open.
