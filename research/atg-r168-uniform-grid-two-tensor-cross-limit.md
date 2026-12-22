# R168. Two finite tensor tests give a quantitative capped-cross continuum gate

This combines the uniform R166 two-assisted-tensor inequalities and the R164 fixed-field anchor compactness. The new estimate replaces the number-of-rows factor when extracting a worst deficit from dense-menu mean data. It is a reduction, not a constructed character or an algorithm for evaluating assisted prices.

Fix one field, caps \(A,B>0\), and a full character \(\phi\) in the three-anchor fiber with physical wires \(OF=A,OG=B,FG=h(A,B)\), where \(h(a,t)=\operatorname{arcosh}(\cosh a\cosh t)\). In its complete canonical priced hull put
\[
r_\phi(u,v)=d_\phi(X_{Au},Y_{Bv})-h(Au,Bv),\qquad (u,v)\in[0,1]^2.
\]
Here the two rails are actual affine fractions in the same hull, not independent placements. Both terms of \(r_\phi\) are individually 1-Lipschitz in each physical arclength, by the triangle inequality on the true rails or on the hyperbolic model rails. Consequently
\[
 |r_\phi(u,v)-r_\phi(u',v')|\le 2A|u-u'|+2B|v-v'|,
 \qquad |r_\phi|\le 2\min(A,B)\le A+B .
\]
The latter follows because each distance is between \(|Au-Bv|\) and \(Au+Bv\). In particular \(C=2(A+B)\) is one common sup-norm Lipschitz constant over the fiber.

## Uniform mean-to-worst-deficit estimate

Suppose \(r_\phi\le\alpha\) everywhere and its normalized area mean is at least \(-\gamma\), with \(\alpha,\gamma\ge0\). If the minimum is \(-E<0\) at \(p\), then
\[
 \alpha-r_\phi(z)\ge (E-C\|z-p\|_\infty)_+.
\]
For \(0\le\rho\le1\), a sup-norm ball of radius \(\rho\) around any \(p\in[0,1]^2\) intersects that square in area at least \(\rho^2\), including edge/corner centers. Since \(E/C\le1/2\), integration of this cone by layers gives
\[
 \alpha+\gamma\ \ge\ \int(\alpha-r_\phi)\ \ge\
 \int_0^E \left(\frac{E-y}{C}\right)^2dy=\frac{E^3}{3C^2}.
\]
Therefore
\[
 \|r_\phi\|_\infty
 \le \max\left\{\alpha,\ [12(A+B)^2(\alpha+\gamma)]^{1/3}\right\}.
 \tag{R168.1}
\]
This bound is independent of the number of sampled rows. For a finite specified X list instead of an X interval, the same one-dimensional argument in Y, with that row's positive atomic weight \(w\), yields \(E\le\sqrt{4B(\alpha+\gamma)/w}\). It needs no row-specific minimizer regularity.

The anisotropic Lipschitz bound improves the cubic coefficient from \(12(A+B)^2\) to \(24AB\). Indeed for any nonnegative decreasing \(f\) on \([0,1]\), \(\int_0^1 f(|u-u_0|)\,du\ge\int_0^1 f(u)\,du\): split at \(u_0\) and compare the duplicate initial interval \([0,u_0]\) to the missing final interval \([1-u_0,1]\). Apply this separately in both coordinates to the nonnegative cone \((E-2A|u-u_0|-2B|v-v_0|)_+\). It suffices to integrate the corner cone \((E-2Au-2Bv)_+\), whose support triangle lies in the square since \(E\le2\min(A,B)\). Its integral is \(E^3/(24AB)\). Thus one may use \(\|r_\phi\|_\infty\le\max\{\alpha,[24AB(\alpha+\gamma)]^{1/3}\}\) in the same gate.

## Capped continuum iff refining two-tensor menus stay admissible

Take the whole product of midpoint grids with sizes \(N_X,N_Y\), \(q=N_X+N_Y\) slots, and \(m=N_XN_Y\) mixed rows. Write \(M_*,S_*\) for its true canonical maximum and arithmetic mean. Put \(G=A/N_X+B/N_Y\). Each point lies within residual drift \(G\) of its cell midpoint; the mean drift over each cell is at most \(G/2\) by integrating coordinate deviations. Hence \(\max r_\phi\le M_*+G\) and \(\int r_\phi\ge S_*-G/2\).

Use exactly the two test quantities \(M_n,S_n\) of R166 on this finite menu, with error bars
\[
 \ell_n={(\sqrt A+\sqrt B)^2\over4(n-2)},\quad
 u^M_n={D_r+D_m\over n},\quad u^S_n={D_r\over mn},
\]
where \(D_r=A+\delta_\phi\log_2(2q)\), \(D_m=A+\delta_\phi\log_2m\), and \(\delta_\phi\le A+B\). Uniformly larger replacement constants with \(\delta_\phi\) replaced by \(A+B\) are also valid. Suppose the two tests on this *one* character satisfy
\[
 M_n\le u^M_n+\epsilon,\qquad S_n\ge-\ell_n-\epsilon.
\]
The R166 inequalities imply that (R168.1) holds with
\[
 \alpha=u^M_n+\ell_n+\epsilon+G,\qquad
 \gamma=u^S_n+\ell_n+\epsilon+G/2.
\]
In particular take \(N_X=N_Y=n\ge3\). An exact joint capped positive continuum over the fixed field implies the two displayed tests with \(\epsilon=0\) for every \(n\). Conversely, if on an unbounded sequence of \(n\) both tests pass on some anchor character for each \(n\), with \(\epsilon_n\to0\), then \(\|r_{\phi_n}\|_\infty\to0\). For instance when \(\epsilon_n=0\) the rate is \(O_{A,B}((\log n/n)^{1/3})\). By compactness of the fixed-field fixed-wire physical anchor fiber, take a cluster subnet of these characters. R164 continuity for every true pair of fractions makes all its residuals zero. Its one canonical priced hull therefore realizes the exact capped continuum, though none of the finite characters needed to be identical. This does not exchange an infimum over characters with separately optimizing the two tests; both must be checked on the **same** character at each accuracy.

Equivalently, if the continuum does not exist in this fiber, the common residual norm has a strictly positive minimum: pointwise row continuity and compactness suffice (or a finite mesh plus uniform Lipschitz gives continuity in sup norm). Once the displayed error bound is below this minimum, a **single grid and a single common n**, with two explicit tensor formulas, reject every character. This is a conditional finite obstruction and gives neither a presently known positive minimum nor a finite general routine certifying it. For a given \(\phi\), high and low assisted-price excursions have the distinct evidence requirements already stated in R165.

## Changing caps and sign copies

For varying finite caps \(A_j,B_j\) tending to infinity, apply the uniform-error criterion on each actual capped common character first. If the resulting error bounds tend to zero, every fixed finite positive cross menu is approximated jointly in one specified field and one physical scale. EGT §2.3's fixed-field pointed limit yields one compatible positive-cross price on the limit, using only a radius bound for each fixed finite menu. No cap point is sent to infinity as a pointed-limit representative. This argument does not retain a prescribed old full anchor price unless the separate finite price tests for it are imposed.

To get signs, work next with the resulting **exact** positive cross. For every finite cap use an already available sequence of exact positive phases tending to zero on the actual rail: \(h(A,t)>A\) and convexity imply that \(O\) is the nearest point of the other rail to its terminal focus. The sequence is used to prove the metric projection in the exact positive host, not as an infinite input to any finite selector. The R162b two projected one-mark copies give each signed finite menu; the fixed-field limit then supplies the specified signed domain. This uses exact positive coexistence before copying, not a claim that noisy tables or unrelated center/tail characters can be pasted. It realizes only the cross if the hypotheses are met, and not an embedding of the full hyperbolic plane.