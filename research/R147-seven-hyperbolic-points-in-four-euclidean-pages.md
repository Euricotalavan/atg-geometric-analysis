# R147: an exact seven-mark hyperbolic metric in four Euclidean book pages

There are seven points in the curvature \(-1\) hyperbolic plane with no three collinear whose complete 21-distance metric is realized by a Euclidean book with page counts \(2+2+2+1\), no mark on its spine. In this example four pages are necessary. The proof is a direct directed-interval contraction at a true finite width, not an inference from approximate continuation, an extrapolation from doubling limits, or a new spectral realization theorem for all books.

Labels are \(A,B,P_-,P_+,Q_-,Q_+,D\). The first pair is in one page, the \(P\) and \(Q\) pairs each in their own pages, and \(D\) is in the fourth. The exact marked geometry is defined by the unique zero in the explicit box certified by \(\texttt{atg-r147-exact-seven-four-page-q54.mjs}\).

In the notation of the capacity problem, this gives **\(7\le N_{\mathrm{gp}}(4)\le N(4)\le 8\)** by the R134b upper bound. The remaining question is whether eight marks can be embedded, with or without general position. The metric result is field-independent. Combining it with the compatible book pricing of R135 gives a simultaneous spectral realization under R135's stated fixed finite prime-field hypotheses.

Replay the exact interval checker with `node scripts/r147-exact-seven-four-page-q54.mjs` from the repository root. This is a computer-assisted proof with an analytic reduction and a replayable interval certificate, not a Lean verification.

## 1. Fixed anchor chart and hyperbolic coordinates

Use the positive unit hyperboloid with Lorentz product
\[
 \langle U,V\rangle_L=-U_0V_0+U_1V_1+U_2V_2,\qquad
 d_H(U,V)=\operatorname{acosh}(-\langle U,V\rangle_L).
\]
Write \(\mathrm{Exp}(U,v,s)=\cosh s\,U+\sinh s\,v\) for arclength along a unit tangent. A positive radius polar point of bearing \((c,s_\theta)\) is \(U=(\cosh r,\sinh r\,c,\sinh r\,s_\theta)\), with oriented orthonormal tangent basis
\[
 E_r=(\sinh r,\cosh r\,c,\cosh r\,s_\theta),\quad
 E_\theta=(0,-s_\theta,c).
\]
Use \(J\) to denote positive quarter-turn in this basis or in the plane, as appropriate. A half-angle parameter \(u\) stands for the actual rotation with cosine \((1-u^2)/(1+u^2)\) and sine \(2u/(1+u^2)\). The reciprocal-half-angle convention negates that cosine and retains the sine.

Take \(A_H=(1,0,0)\), \(B_H=(\cosh L,\sinh L,0)\), \(a=(0,0),b=(L,0)\). For any \(U\) under consideration, put \(a_U=d_H(A_H,U)\), \(b_U=d_H(B_H,U)\). Its **raw planar comparison point** \(f(U)\) is
\[
 x_U=\frac{L^2+a_U^2-b_U^2}{2L},\qquad
 f(U)=\left(x_U,\sqrt{a_U^2-x_U^2}\right).
\]
The positive square root is used throughout. This preserves both anchor distances identically and does not assert anything about wires between other raw points.

## 2. Actual finite companions and the actual spine

The eleven real variables, in order, are
\[
 (L,r,\ell_H,\ell_E,\tau,\rho,s_E,s_H,\epsilon,t_P,t_Q).
\]
Take hyperbolic \(P\) at radius \(r\), positive bearing \((9/10,\sqrt{19}/10)\), with the **reversed** unit direction \(v_P\) at half-angle \(t_P\) in its polar basis. Thus \(Jv_P\) is the same oriented quarter-turn of that reversed direction. Set
\[
 P_\pm=\mathrm{Exp}(P,v_P,\pm\epsilon),\quad
 p_\pm=f(P_\pm),\quad
 m_P=(p_++p_-)/2,\quad w=(p_+-p_-)/|p_+-p_-|.
\]
Define \(Q=\mathrm{Exp}(P,\mathrm{Rot}_{s_H} v_P,\ell_H)\), using the stated half-angle convention. In \(Q\)'s own polar basis take the forward unit direction \(v_Q\) at **reciprocal** half-angle \(t_Q\). Put \(Q_\pm=\mathrm{Exp}(Q,v_Q,\pm\epsilon)\), \(q_\pm=f(Q_\pm)\), and \(m_Q=(q_++q_-)/2\). Prescribe
\[
 Q^\star=m_P+\ell_E\,\mathrm{Rot}_{s_E}w .
\]
The actual straight book spine is the perpendicular bisector of \(m_Q,Q^\star\), with normal \(n=(Q^\star-m_Q)/|Q^\star-m_Q|\) and offset \(h=n\cdot(m_Q+Q^\star)/2\). Let \(S\) be reflection in that spine. The interval certificate tests \(|Q^\star-m_Q|>1.2194\). The anchors \(a,b\) are in the positive half-plane \(n\cdot x>h\), and the raw companion points \(p_\pm,q_\pm\) in the negative half-plane \(n\cdot x<h\). These are strict tests on all actual endpoints, not just on the midpoints.

A raw wing point is interpreted on its designated physical page by keeping its projection on the common spine and assigning height \(|n\cdot x-h|\). Two points from different pages both drawn in the negative half-plane have physical distance \(|x-S(y)|\), while a positive-side anchor and a raw negative-side point have physical distance \(|a-x|\) or \(|b-x|\). Same-page distances are Euclidean inside their common raw chart. In particular the physical \(P_iQ_j\) wires are \(|p_i-S(q_j)|\).

## 3. The single fourth-page endpoint

Use \(e_E=\mathrm{Rot}_{\tau}n\), \(e_H=(e_E\cdot w)v_P-(e_E\cdot Jw)Jv_P\), and \(D_H=\mathrm{Exp}(P,e_H,\rho)\). The sign in the transverse term specifies this single chart; it is not chosen per wire. Let \(d_\pm=d_H(P_\pm,D_H)\). In the actual planar \(P\)-pair frame set
\[
 x_D=\frac{d_-^2-d_+^2}{4\epsilon},\qquad
 y_D=\sqrt{\frac{d_-^2+d_+^2}{2}-\epsilon^2-x_D^2},\qquad
 D^\star=m_P+x_Dw+y_DJw .
\]
The positive circle-intersection branch is used with certified \(y_D^2>.0658\). The raw singleton is \(d=S(D^\star)\); it lies strictly on the negative side and goes in its separate fourth page. At the solution the internal \(P\)-pair chord is \(2\epsilon\); hence the squared distances \(|p_\pm-D^\star|^2\) are exactly \(d_\pm^2\) by this two-circle formula. The two old-to-new \(P\) wires thus need no additional numerical equations. Both \(Q\) wires use the **same** endpoint \(D^\star\), not different reflected copies or separate planar fits.

## 4. Eleven simultaneous equations and exact certificate

The function \(F\) consists of these eleven rows:
- \(|p_+-p_-|^2/(4\epsilon^2)-1\) and \(|q_+-q_-|^2/(4\epsilon^2)-1\);
- for each of the four \(i,j\), \(\cosh|p_i-S(q_j)|+\langle P_i,Q_j\rangle_L\);
- \(\cosh|a-d|+\langle A_H,D_H\rangle_L\) and \(\cosh|b-d|+\langle B_H,D_H\rangle_L\);
- \(n\cdot D^\star-h-.044\);
- for each of the two \(j\), \(\cosh|q_j-D^\star|+\langle Q_j,D_H\rangle_L\).

The exact hyperbolic geometry is well-defined in the enclosure, and every radicand or denominator that is differentiated has the strict required sign. At a zero, the two within-page rows match the true arclength separations \(2\epsilon\). All cosh equations are actual true Lorentz distance equalities, since the cosh function strictly increases on the nonnegative real line. The anchor comparison already gives the anchor pair and the eight anchor-to-companion wires. The two \(P_\pm D\) wires are exact by the single circle construction above. Thus nine anchor wires, two internal-companion wires, four cross-companion wires, two anchor-to-\(D\) wires, and four companion-to-\(D\) wires give all \(21\). The one remaining equation is the strictly positive singleton height, not an extra distance or an omitted wire.

The rational box has half-width \(10^{-20}\) in sup norm. Its center, rounded here for readability, is
\[
\begin{split}
 (&1.270941447124209,\ 4.258353669830240,\ 3.585302460129317,\
   3.598647695989978,\ .5572502433398623,\ 2.963633182813976,\\
  &.004451917297107253,\ -.02574131552759284,\ .2316382519897730,\
   .07458581181983183,\ .001672605147024152).
\end{split}
\]
Use the full rational values in the runner rather than these rounded numbers. With a rational preconditioner \(M\), the directed checker gives
\[
 \sup_{X\ {\rm in\ box}}\|I-M\,DF(X)\|_\infty<.028051,\qquad
 \|M F(X_0)\|_\infty<3.78\cdot10^{-29}
\]
at the rational center \(X_0\). The contraction \(X\mapsto X-MF(X)\) maps the complete closed box into itself and has a unique fixed point. The same inequality implies that \(MDF\) and consequently \(M\) are invertible there, so the fixed point is a zero of this \(F\), with full Jacobian rank. All admissibility signs are certified over the whole box. In particular \(.23163<\epsilon<.23165\); all six old book depths exceed .244 and the seventh depth equals .044 by its exact row. Q54 uses directed scaled integer arithmetic, monotone inversion of cosh and explicit positive-series tail bounds, together with outward forward automatic differentiation. Floating calculations were only used to propose coordinates and a preconditioner, not to accept any wire or any derivative sign.

## 5. Noncollinearity and minimum page number

All 35 \(3\times3\) determinants of the true hyperboloid point vectors have absolute value greater than .00664 throughout the certified root box. Three points are collinear in \(\mathbb H^2\) precisely when their hyperboloid vectors lie in a common two-dimensional linear plane. Thus no three of this exact metric's marked points are collinear.

A hypothetical realization in three or fewer book pages would place at least five marks in the union of two pages (assign any spine mark to one of the pages for counting). Those five unfold into a single Euclidean plane and, by their metric, have no three collinear. Five Euclidean points in general position contain four in convex position. One elementary proof considers their convex hull: if the hull is a triangle \(A,B,C\) with interior points \(P,Q\), label the hull so \(Q\) is in the interior of \(ABP\). If neither \(ACPQ\) nor \(BCPQ\) were convex, \(P\) would be strictly inside both \(ACQ\) and \(BCQ\), since \(Q\) is inside neither \(ACP\) nor \(BCP\). But \(A,B\) are on opposite sides of the line \(CQ\), which prevents this.

A convex Euclidean quartet cannot share all distances with a noncollinear hyperbolic quartet: at the Euclidean diagonal crossing pick the same fraction of the corresponding hyperbolic diagonal. Strict hyperbolic-to-Euclidean triangle comparison gives strictly smaller distances to both endpoints of the other diagonal; summing contradicts that diagonal's matched length. Three pages are therefore impossible for this metric, and the explicit four-page witness attains the minimum.

The proof establishes one exact noncollinear seven-site metric, not universality for other configurations or a maximum possible number of sites in a four-page book.
