# R132: No single-controller fold from any nonnegative third-page bearing in the fixed benchmark

Keep [the R132 genuine book](R132-compatible-three-page-price-tangent.md) and its old optical routes fixed. The new terminal has hyperbolic radius \(r=.32\) and target bearing of slope \(-.06\). The book spine has original-plane slope \(-.0589\). Work in the actual third-page unfolding, with spine \(y=0\), controller \(K\) in \(y\ge0\), and a folded cap tip \(Z\), and a final true point tail of length \(\tau\ge0\). The center wire is the intrinsic routed minimum and has a real minimizing gate \(C\in K\). If \(C\ne O\), write \(C=d e\) with actual axial unit germ \(e\) in the closed upper half-plane; if \(C=O\), use the auxiliary unit germ described below. The two old \(X\) wires are assumed to be exact intrinsic routed controller distances, realized at \(p_+,p_-\in K\), and the shared controller points have their true Euclidean wires to the folded tip in the copied page. Under these hypotheses no such insertion fits \(Y_+\) as well. In particular no physical yaw, tail length, or nominal-germ choice can repair this single-controller model at the specified data. This does not apply to unrelated spine choices or arbitrary spectral extensions.

Let \(R=(r,0)\), \(V=r e=(x,y)\), \(s=r-\tau\). In this unfolding the two opposing old \(X\) gates have foci \(F_\pm=(\pm a,-h)\), \(a>r,\ h>0\), with respective targets \(L_\pm\) after subtracting the corresponding old tails. The true old \(Y_+\) aperture has fixed unfolded source \(F_Y\) and target \(L_Y\) after its old tail. The existing relay proves, for any physical \(q\) in the rectangle \([.31,.33]\times[0,.002]\),
\[
 d(Y_+^{\mathrm{cap}},q)\le\|F_Y-q\|.
\]
This follows along the actual old edge, actual spine, and genuine third page; it is not a claim of equality for arbitrary cross-page spectra.

## Axial and virtual bounds

The intrinsic center wire has \(s=d+\|Z-C\|\), with \(d=\|C\|\). If \(s=0\), the whole new terminal is a tail from \(O\), giving the wrong positive \(X\) target \(t+r>L_+\); assume \(s>0\). If \(d=0\), then \(\|Z\|=s\); reflect \(Z\) into the closed upper half-plane, if necessary, to obtain \(s e\). For every controller point \(p\) this gives \(\|p-Z\|\ge\|p-s e\|\). If \(d>0\), first-order optimality at \(C\) for \(p\mapsto\|p\|+\|p-Z\|\) produces the supporting halfplane containing \(K\); its boundary reflects \(Z\) to \(s e\). Indeed for \(f=\|Z-C\|>0\) the inward gradient is \(e+(C-Z)/f=(s e-Z)/f\), and the line through \(C\) perpendicular to this vector is its perpendicular bisector. If \(Z=C\) or the gradient vanishes, \(Z=s e\) directly. Thus
\[
 \|p-Z\|+\tau\ge\|p-s e\|+\tau\ge\|p-V\|\qquad(p\in K).
\]
In particular \(\|V-F_\pm\|\le L_\pm\). The positive \(X\) bound gives \(x\ge a-\sqrt{L_+^2-h^2}>0\) and
\[
 0\le y\le y_0:=\sqrt{L_+^2-(a-r)^2}-h.
\]
Write \(d_\pm^0=\|F_\pm-R\|\). The negative \(X\) bound sharpens this: since \(r-x=y^2/(r+x)\le y^2/r\),
\[
 \begin{aligned}
 L_-^2-(d_-^0)^2
 &\ge\|V-F_-\|^2-(d_-^0)^2
 =2hy-2a(r-x)\\
 &\ge 2(h-a y_0/r)y .
 \end{aligned}
\]
The last coefficient is positive. The [exact interval checker](../experiments/atg-r132-book-all-positive-germ-all-yaw-all-tail-q54.mjs) verifies \(y_0<.000271876\), \(y\le y_1<.000067097\), and \(\omega:=r-\sqrt{r^2-y_1^2}<7.035\cdot10^{-9}\), so \(\|V-R\|\le y+\omega\).

Put \(Z'=Z+\tau e\), so \(\|Z'\|\le r\). At the positive \(X\) contact \(\|F_+-p_+\|+\|p_+-Z'\|\le L_+\). Reflect \(Z'\) across the spine if it has negative ordinate, which can only reduce its distance to a page point. Therefore
\[
 L_+^2\ge(a-Z'_x)^2+(h+|Z'_y|)^2.
\]
It follows that \(a-\sqrt{L_+^2-h^2}\le Z'_x\le r\), \(|Z'_y|\le y_0\), and \(\|Z'-R\|\le D_0<.000273156\).

The tail has a separate small uniform bound. Put \(g_+(V)=(V-F_+)/\|V-F_+\|\) and \(\delta_+(V)=L_+-\|V-F_+\|\). The exact positive \(X\) wire and the axial reflection also give \(L_+\ge\|F_+-s e\|+\tau\), so convexity of the norm at \(V\) gives \(\delta_+(V)\ge\tau(1-g_+(V)\cdot e)\). On the above bearing interval the checker bounds this denominator from below using \(e_x\ge\sqrt{r^2-y_1^2}/r\), \(0\le e_y\le y_1/r\), and the coordinate bounds on \(g_+\). Together with \(\delta_+(V)\le L_+-d_+^0\) proved below, it gives \(\tau<.000013179\).

## Both old \(X\) contacts force a point close to \(V\)

For either \(X\) contact write \(u=p_\pm-V\), \(g=g_\pm(V)\), and \(\delta_\pm(V)=L_\pm-\|V-F_\pm\|\). The norm tangent and the reflected lower leg show
\[
 \|u\|+g\cdot u\le\delta_\pm(V).
\]
Here \(g_y>0\) in both cases, \(u_y\ge-y\), and the signs of \(g_x\) are opposite. The positive focus's norm tangent at \(R\) gives
\[
 \delta_+(V)\le \delta_+^0-g_{+,y}^0 y,\qquad
 \delta_\pm^0=L_\pm-d_\pm^0,\quad g_{\pm,y}^0=h/d_\pm^0,
\]
since \((g_+)_x(R)<0\) and \(x\le r\). Also \(g_{+,y}(V)\ge g_{+,y}^0\): the ratio \((h+y)/(a-\sqrt{r^2-y^2})\) increases here, as \(a-r>(h+y_1)y_1/\sqrt{r^2-y_1^2}\). For the negative focus the analogous ratio increases directly (numerator increases, denominator decreases), and \(\delta_-(V)\le\delta_-^0\) from the squared difference above. Set \(A=\delta_+^0/(2g_{+,y}^0)\).

If a contact has \(g_x u_x\ge0\), then its own distance from \(V\) is at most \(\delta_\pm^0+g_y y\). Otherwise the two contacts have opposite horizontal displacements, and their segment gives \(q\in K\) with \(q_x=x\). At either endpoint with \(u_y\ge0\), minimizing \(\sqrt{u_x^2+u_y^2}+g_xu_x\) over \(u_x\) gives \(g_yu_y\). Hence the endpoints' positive height excesses are at most \(\delta_\pm(V)/(2g_y)\), and their negative excesses have magnitude at most \(y\). The positive-focus excess is bounded by \(A-y/2\), and the checker shows that all other cases are dominated by the same number, even at \(y=y_1\). In either case there is a real shared \(q\in K\) with
\[
 \|q-V\|\le A-y/2,\qquad A<.00013631846,
\]
and the checker verifies \(q\) belongs to the stated optical rectangle.

## The real old-\(Y_+\) route contradicts its target

Using the actual relay, the shared copied-page wire and the new tail, the route through this \(q\) costs at most
\[
\begin{aligned}
 \|F_Y-q\|+\|q-Z\|+\tau
 &\le \|F_Y-V\|+2\|q-V\|+\|Z'-V\|+2\tau\\
 &\le \|F_Y-R\|+2A+D_0+2\tau+y+2\omega .
\end{aligned}
\]
The second bound uses both \(\|V-R\|\le y+\omega\) terms, less \(y\) from the two-contact estimate. This cancellation is what makes the actual bearing unrestricted. The checker gives
\[
 L_Y-\|F_Y-R\|>.00068087305,\qquad
 2A+D_0+2\tau+y+2\omega<.00063926013.
\]
Hence the target is larger than a real allowed route by more than \(.0000416129\), impossible. All signs are outward Q54 bounds, including the old reflection aperture and the selected old calibration. The proof requires no sampling over actual bearings.
