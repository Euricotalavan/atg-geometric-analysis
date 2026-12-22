# R168 literal finite refinement in the subcritical transverse scale

This strengthens the actual macro limit in \(\texttt{atg-r168-literal-balanced-all-interior-one-cluster-required.md}\) when \(p=b^2/a\to0\). In the same balanced \(2+2+2+2\) setting, at least 27 exact literal wires, \(a\to\infty\), and all six limiting folded longitude ratios in \((-1,1)\), the entire folded longitude spread tends to zero, the six Fermi signs are eventually equal, and \(\sqrt a\,h_i\to0\) for the six normalized spine depths \(h_i=Y_i-\ell-\nu x_i\). There is no lower bound on \(b\). This is not a proof against the remaining microscopic escape.

The finite macro theorem supplies a common ratio \(\xi\in(-1,1)\), \(Y_i\to1\), \(h_i\to0\), and \(\nu=O(1/a)\). Write \(\kappa=(1-\xi^2)^{-1}\). Retain its exact notation \(t=x+pU\), \(J=\log\cosh v\). Its uniform Fermi estimates give, on compact interior ratio/positive-height patches, \(C^1\) convergence of \(U\) and \(J/p\) in \((x/a,Y)\), to \(-\xi\kappa Y^2/2\) and \(\kappa Y^2/2\), respectively (interpreted as functions of the ratio before taking its common limit). Because \(p\to0\), the signed \(V=v/\sqrt p\) also converges in \(C^1\) to \(\sigma\sqrt\kappa Y\) on each fixed sign branch. One can see this by analytic inversion of \(\log\cosh\sqrt q\) at \(q=0\), with derivative \(1/2\), then taking the positive square root of \(v^2/p\) (uniformly bounded below at positive \(Y\)). We repeatedly use the exact identity
\[
 \cosh D-\cosh T=\cosh(v_i-v_j)-1+(e^{J_i+J_j}-1)(\cosh T-1),
 \qquad T=t_i-t_j,\quad D=d_H(i,j).
\tag{1}
\]
The actual squared book rows, after subtracting \(g^2=(x_i-x_j)^2\) and dividing by \(p\), are \(a(Y_i-Y_j)^2\) within and \(a[(Y_i-Y_j)^2+4h_i h_j/(1+b^2\nu^2)]\) across. The denominator tends to one.

## Literal mesoscopic regime

Suppose \(W=\max x_i-\min x_i\to\infty\) along a subsequence. Since ratios are common, \(W=o(a)\). Define \(\widehat x_i=(x_i-x_{\min})/W\to X_i\). As in the macro transfer, because \(p\le1\), \(D^2-g^2=O(p(1+|g|))\) for every pair: for \(|T|\le1\) use \(q\mapsto\cosh\sqrt q\), for \(|T|\ge1\) use the log-cosh mean-value estimate, and use \(T-g=O(p)\). Thus the scaled rows give \((Y_i-Y_j)^2, h_ih_j=O(W/a)\) across. By connectivity and \(\nu W=O(W/a)\), \(Y_i=1+O(\sqrt{W/a})\) and \(h_i=O(\sqrt{W/a})\). Pass to limits \(\widehat\eta_i=\sqrt{a/W}\,h_i\to\eta_i\).

For separated \(X\) patches, \(g/W\) stays separated from zero. Subtract the two log-coshes and invert as in the macro transfer, now with exponential errors \(O(e^{-cW})\) after scaling (a polynomial in \(W\) can be absorbed in the exponent). This gives
\[
 (D^2-g^2)/(pW)\longrightarrow 2\kappa |X_i-X_j|,
\]
because \(U_i-U_j\to0\) and \((J_i+J_j)/p\to\kappa\). For equal \(X\) the scaled row instead tends to zero by the pairwise \(O(p(1+|g|))\) bound. On separated \(X\) patches the scaled function has uniformly bounded derivatives in \(\widehat x,Y\) for fixed signs: after taking \(g>0\) by exchanging endpoints, write it as \((D+g)/W\) times \((D-g)/p\); the latter is controlled in \(C^1\) by \(\Delta U+(J_i+J_j)/p\) plus the exponentially small transverse sign correction. Here \(d g/d\widehat x=W\), the derivative of \(U\) with respect to \(\widehat x\) costs \(O(W/a)\), and each inverse derivative error loses only powers of \(W\) against \(e^{-cW}\). A single sign change alters the scaled value by \(O(e^{-cW})\) since \(\tanh v_i\tanh v_j=O(p)\). Converting \(Y=\ell+\nu x+\sqrt{W/a}\widehat\eta\) gives a scaled derivative in \(\widehat\eta\) tending to zero and keeps the \(\widehat x\) derivative bounded.

The limiting distance rows consequently agree with the normalized proof's snowflake profile \(2\kappa|X_i-X_j|=(\eta_i\mp\eta_j)^2\). To pass its collapsed-double subtraction, consider an intact within pair with \(g=o(W)\) and suppose \(|Y_i-Y_j|=O(|g|/\sqrt{aW})\) when \(g\ne0\). Then \(D_B-|g|=O(p|g|/W)\), where \(D_B\) is its exact within book distance, and
\[
 |T-g|=O(p(|g|/a+|Y_i-Y_j|))=O(p|g|/\sqrt{aW}).
\]
The difference of \(\log(\cosh D_B-1)\) and \(\log(\cosh|T|-1)\) is \(O(p(1+|g|)/W)=o(p)\), using \(|T|,D_B\asymp|g|\) and derivative \(\coth(x/2)\). But (1) forces a difference at least \(J_i+J_j\gtrsim p\) when \(D_B=D\). Thus \(|Y_i-Y_j|\gg |g|/\sqrt{aW}\), with unequal heights automatic if \(g=0\) and the same-page marks distinct. It follows that \(|\Delta\widehat x|=o(|\Delta\widehat\eta|)\).

For opposite signs a polynomial lower bound on \(|\Delta\widehat\eta|\) suffices. If \(|g|\ge1\), the just-proved dominance gives \(|\Delta\widehat\eta|\gg1/W\). If \(|g|\le1\), the squared difference \(D^2-T^2\ge c p\), by the first term of (1), the opposite sign and the bounded inverse derivative of \(q\mapsto\cosh\sqrt q\) on the bounded distance range. Also \(T^2-g^2=o(p)\) by the \(C^1\) feed bound, \(|g|\le1\), \(\Delta Y\to0\), and \(p\to0\). Therefore \(b^2(Y_i-Y_j)^2\ge c'p\) and \(|\Delta\widehat\eta|\gtrsim W^{-1/2}\). The sign change error is negligible after division by \(\Delta\widehat\eta\).

Subtract two fully fed cross rows from this collapsed double toward a distinct \(X\) and divide by its \(\Delta\widehat\eta\), exactly as in the normalized finer proof. The scaled distance target derivative in \(\widehat\eta\) tends to zero and the Euclidean scaled cross derivative tends to \(2(\eta_i+\eta_k)\), since \(\nu W\sqrt{a/W}\to0\), \(b^2\nu^2\to0\). It forces both depths zero, inconsistent with a nonzero snowflake distance. The complete-cross argument from the normalized note therefore rules out diverging \(W\) (it would force all \(X\) equal contrary to the extreme states 0 and 1).

## Literal bounded longitudinal regime

Use bounded offsets \(x_i-x_{\min}\to X_i\), fixed signs after subselection, and scaled depths \(\widehat\eta_i=\sqrt a\,h_i\to\eta_i\). These are bounded by the same \(O(p(1+|g|))\) estimate with bounded \(g\) and graph connectivity. The exact MVT inverse of \(q\mapsto\cosh\sqrt q\), which is analytic and has positive derivative on the bounded nonnegative squared-distance interval (including \(q=0\)), gives the scaled profile
\[
 (D^2-g^2)/p\longrightarrow \kappa\bigl[2r\coth r-2\sigma_i\sigma_j r/\sinh r\bigr],
 \qquad r=X_i-X_j.
\tag{2}
\]
This convergence is \(C^1\) in the bounded offset and \(Y\) coordinates with signs fixed. Indeed, first expand \(\cosh D-\cosh g\) exactly to first order in \(p\) using \(T=g+p(U_i-U_j)\) and \(v_i=\sqrt p V_i\). Dividing by \(p\) gives \((U_i-U_j)\sinh g +\tfrac12(V_i^2+V_j^2)\cosh g-V_iV_j+O(p)\) uniformly in \(C^1\); these functions of \(p\) are analytic at \(0\) since the square-root sinh factors occur in pairs. Then multiply by the mean derivative of the inverse on the interval between the two cosh values; it tends in \(C^1\) to \(2/S(g)\). At common \(\xi\) and \(Y_i,Y_j\to1\) this proves (2). The limiting cross targets, including equal offsets and opposite signs, are precisely those of the \(d_\sigma\) Hilbert profile in the normalized proof. In the local coordinates \((x_i-x_{\min},\widehat\eta_i)\), \(Y_i=\ell+\nu x_i+a^{-1/2}\widehat\eta_i\), the scaled target's depth derivative tends to zero.

For a collapsed intact double in this state metric, \(g\to0\) and the two signs are the same. Put \(\rho=|g|/a+|Y_i-Y_j|\). The uniform \(C^1\) feed estimates give \(T-g=O(p\rho)\), \(v_i-v_j=O(\sqrt p\,\rho)\), and \(J_i+J_j=p\kappa(1+o(1))\). Exact identity (1), now with \(T,D\to0\), yields
\[
 D^2-T^2=p\kappa T^2(1+o(1))+O(p\rho^2).
\]
For this formula the inverse derivative of \(q\mapsto\cosh\sqrt q\) tends to 2, and it multiplies both difference terms in (1); this avoids dividing an uncontrolled absolute Taylor error by \(g^2\). Using \(D^2=g^2+b^2(Y_i-Y_j)^2\), it follows that
\[
 a(Y_i-Y_j)^2=\kappa g^2(1+o(1))+O(|g|\rho+\rho^2).
\tag{3}
\]
If \(g=0\), this forces \(Y_i=Y_j\) for large \(a\), impossible for distinct same-page labels. For \(g\ne0\), (3) is exactly the normalized finer proof's signed-slope bound, giving \(\sqrt a\,|Y_i-Y_j|/|g|\to\sqrt\kappa\), and hence the same slope magnitude for \(\Delta\widehat\eta/g\).

Subtracting two exact cross feeds from this collapsed double toward a distinct Hilbert state and dividing by \(g\) therefore forces \(|\partial_X d_\sigma|=1\), which is impossible by the strict derivative in the Fourier embedding proved in the normalized note. The intact fully cross-connected double argument applies verbatim and forces all states identical, all limiting \(\widehat\eta_i=0\). This is true on every bounded-spread subsequence, and the mesoscopic case precludes unbounded spread. The asserted literal microscopic collapse follows.

Only the subcritical transverse regime \(b^2/a\to0\) is covered by this finer extension; the literal macro proof allows the more general \(b=o(a)\). No impossibility is inferred inside the resulting microscopic regime.


## Bounded positive transverse parameter: a hypercycle-defect replacement

In fact the literal finer theorem above holds whenever \(p=b^2/a\) is bounded. Along a subsequence not covered by \(p\to0\), take \(p\to p_0\in(0,\infty)\). The macro result remains unchanged. In the mesoscopic proof all estimates remain valid: \(D^2-g^2=O(p(1+|g|))\) when \(p\) is bounded, by the same log estimate for \(p\le1\) and the triangle bound \(D\le |T|+O(p)\) for \(p\ge1\). Separated mesoscopic \(g\asymp W\) still uses exact log-cosh subtraction; \(p=O(1)\) does not affect its vanishing exponential errors or the \(C^1\) bounds. The log(cosh−1) within contradiction is identical, and the opposite-sign, \(|g|\le1\) lower still uses the bounded distance bracket and \(\cosh(v_i-v_j)-1\gtrsim p\). Thus the folded spread is bounded.

Set \(v_0>0\) by \(\log\cosh v_0=p_0\kappa/2\), and \(C=\cosh v_0>1\). At bounded offsets, \(T-g=p(U_i-U_j)\to0\), and \(v_i\to\sigma_i v_0\); the spacing is \(r=X_i-X_j\). The actual profile \((D^2-g^2)/p\) now tends to \(F_\pm(r)^2/p_0\), where
\[
 D_+(r)=2\operatorname{arsinh}(C\sinh(|r|/2)),\quad
 D_-(r)=2\operatorname{arcosh}(C\cosh(r/2)),\quad
 F_\pm(r)=\sqrt{D_\pm(r)^2-r^2}.
\]
The \(+\) sign denotes equal transverse signs, and the \(-\) sign opposite. These formulas follow immediately from the hyperboloid cosine law with the transverse limits; for example \(\cosh D_+=C^2\cosh r-(C^2-1)\), \(\cosh D_-=C^2\cosh r+(C^2-1)\). The limit of the squared defect is \(C^1\) in bounded offset and altitude variables on fixed sign branches, by smoothness of the square-distance inverse \(q\mapsto\cosh\sqrt q\), including zero; as before, moving a scaled depth changes \(Y\) by \(O(a^{-1/2})\), so the defect's scaled-depth derivative tends to zero.

The state metric \(F\) on \((X,\sigma)\), selecting \(F_+\) or \(F_-\) by signs, has strict triangle on distinct states and strict distance derivative bound
\[
 |\partial_X F|<\sinh v_0
\tag{4}
\]
against any distinct state. Here is an elementary verification. For \(r>0\), \(D_+'\!>1\) and \(D_+\) is strictly concave, by differentiating \(D_+'=C\cosh(r/2)/\sqrt{1+C^2\sinh^2(r/2)}\). Thus \(F_+\) is strictly increasing and \(F_+(r)/r=\sqrt{[D_+(r)/r]^2-1}\) is strictly decreasing from \(\sinh v_0\). It follows that \(0<F_+'<\sinh v_0\) and \(F_+\) is strictly subadditive on positive arguments. Also \(F_-\) is strictly increasing on \(r>0\): put \(u=r/2,w=D_-(r)/2>u\); then
\[
 D_- D_-'=2w\tanh u/\tanh w>2u=r
\]
since \(w\coth w>u\coth u\). The difference \(F_-^2-F_+^2\) is strictly decreasing for \(r>0\), since the two cosh arguments differ by the positive constant \(2(C^2-1)\), their common changing part is increasing, and the derivative of squared arcosh is strictly decreasing on \((1,\infty)\) (it is \(2s/\sinh s\) at \(\cosh s\)). As \(F_->F_+>0\), this gives \(0<F_-'<F_+'\). At \(r=0\) the opposite-sign derivative is zero by evenness and a strictly positive opposite-sign distance. This proves (4).

For mixed-sign triangles, two same-sign distinct endpoints are joined by \(F_+\). Their distance is strictly less than the sum of the two cross-sign distances because \(F_->F_+\) and \(F_+\) satisfies triangle. The absolute difference of those two cross-sign distances is strictly less than the same-sign distance: if their argument magnitudes differ, integrate \(F_-'<F_+'\) between them and use the subadditivity and monotonicity of \(F_+\); if the argument magnitudes are equal then the difference is zero. This proves the remaining strict inequalities. All-same triangles follow directly from \(F_+\)'s strict subadditivity and monotonicity.

For an intact collapsed same-state double with \(g\to0\), use \(\rho=|g|/a+|Y_i-Y_j|\). The exact Fermi formulas on one sign branch give \(T-g=O(\rho)\), \(v_i-v_j=O(\rho)\), and \(e^{J_i+J_j}-1\to \sinh^2 v_0\). As \(T,D\to0\), (1) now gives
\[
 b^2(Y_i-Y_j)^2=\sinh^2v_0\,g^2(1+o(1))+O(|g|\rho+\rho^2).
\]
For \(g=0\) this is incompatible with distinct same-page marks since \(b^2\to\infty\); otherwise the same bounded-ratio argument as (3) yields \(b|Y_i-Y_j|/|g|\to\sinh v_0\). Since \(b/\sqrt a\to\sqrt{p_0}\), the absolute scaled-depth slope is \(\sinh v_0/\sqrt{p_0}\). Subtracting fully fed cross rows to a distinct state would force \(|\partial_X F|=\sinh v_0\), inconsistent with (4). Together with strict state triangles the same completed double argument forces all states equal and all \(\sqrt a h_i\to0\). Any bounded \(p\) sequence has subsequences of the zero or positive types, proving the extension.

Thus the literal microscopic condition requires only \(b=O(\sqrt a)\), whereas the literal macro one-cluster result still holds for \(b=o(a)\) without this added restriction. The supercritical transverse region \(b/\sqrt a\to\infty\) and the microscopic escape remain open.
