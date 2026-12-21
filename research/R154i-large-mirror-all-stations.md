# R154i. All station positions are excluded once the smaller mirror radius is large

There is an absolute \(R_*\) such that the R152 two-mirror 26-wire arrangement is impossible whenever \(r_2>r_1\ge R_*\), even for arbitrarily small \(r_2-r_1>0\), arbitrarily large \(r_2\), and any choice of station positions. This strengthens the [preceding growing-window result](R154e-large-mirror-growing-window.md). It treats the stipulated mirror arrangement and exact mutual mirror wires only; it does not exclude an asymmetric 26-wire witness or the remaining intermediate mirror radii.

Use the [R152e station-order condition](R152e-two-mirror-tower-26-criterion.md). For any three exact shared stations, their positive distances from the common foot are \(0<s_0<b<s_1<s_2\). The first necessary scalar condition is
\[
 \mathcal D V(s_0,s_1)=\mathcal D V(s_1,s_2),\qquad
 V(s)=\frac{r_2 G_{r_1}(s)-r_1G_{r_2}(s)}{r_2-r_1}.
\]
Here \(\mathcal D\) denotes a divided slope, \(G_r(s)=d_r(s)^2-r^2-s^2\), and \(d_r(s)=\operatorname{acosh}(\cosh r\cosh s)\). Write \(D_r\) for a divided slope in the **radius variable** across \(r_1,r_2\), and \(\Delta=r_2-r_1>0\). Distinguish these from the station divided slopes.

## Uniform elementary expansions

Let \(L=\log2,\ p_r=e^{-2r},\ f(s)=\log\cosh s,\ h(s)=\operatorname{sech}^2s,\ \psi(s)=\log(1+e^{-2s})\), so \(f=s-L+\psi\). The earlier quadratic formula gives
\[
 d_r=r+f+\epsilon(p_r,h),\quad
 \epsilon(p,h)=\log\frac{1+p+\sqrt{(1+p)^2-4ph}}2.
\]
Also \(\log\cosh r=r-L+\eta_r\), where \(\eta_r=\log(1+p_r)=\epsilon(p_r,0)\). On the compact parameter rectangle \(0\le p\le e^{-2},0\le h\le1\), the smooth identities at \(p=0\) and \(h=0\) give
\[
 \xi_r:=\epsilon(p_r,h)-\eta_r=-p_r h+O(p_r^2 h).
\]
In detail, the difference \(\epsilon(p,h)-\epsilon(p,0)+p h\) has zero constant and linear Taylor coefficients in \(p\), and vanishes at \(h=0\). Taylor's integral formula in \(p\) followed by the fundamental theorem of calculus in \(h\) writes it as \(p^2h\) times a smooth bounded function. Derivatives used below therefore have the same bounds after removing the explicitly differentiated factors. In particular \(\epsilon=O(p_r)\), its first two \(s\)-derivatives are \(O(p_rh)\), and the same respective bounds hold after one \(r\)-derivative. All constants are absolute for \(r\ge1,s\ge0\).

Put \(E_r=2(r+f)\epsilon+\epsilon^2\). Then
\[
 G_r=2rf+f^2-s^2+E_r,\qquad
 V=f^2-s^2+A,\quad A=E_{r_1}-r_1 D_rE.
\]
Since \(f\le s,\ f'\le1,\ f''=h,\ h',h''=O(h)\), the first two \(s\)-derivatives of both \(E_r\) and \(\partial_r E_r\) are \(O((r+1)p_r)\) uniformly in \(s\). For example terms containing \(f(s)h(s)\) are bounded independently of \(s\). By the mean-value theorem in radius and monotonicity of \((r+1)p_r\),
\[
 \sup_{s\ge0}(|A'(s)|+|A''(s)|)=O((r_1+1)^2p_{r_1}).
\]
In particular the \(V'\) and \(V''\) profiles converge uniformly to those of \(V_\infty(s)=f(s)^2-s^2\), with no assumption on \(\Delta\).

## Subtracting the asymptotic line gives signs for all distant stations

Let \(l_r=\log\cosh r\) and subtract the asymptotic affine part of \(V\). The resulting \(J\) can be written
\[
 \delta_r=d_r^2-(s+l_r)^2,\qquad
 J(s)=\frac{r_2\delta_{r_1}(s)-r_1\delta_{r_2}(s)}{\Delta}.
\]
This does not change the difference between divided slopes of \(V\). In terms of \(\xi_r\),
\[
 \delta_r=2r\psi+P+\chi_r,\quad P(s)=\psi(s)[s+f(s)-L],\quad
 \chi_r=2(r+f)\xi_r+2\psi\eta_r+(\epsilon+\eta_r)\xi_r .
\]
Consequently \(J=P+\chi_{r_1}-r_1D_r\chi\). On \(s\ge2\), \(\chi_r,\chi_r'\) and their \(r\)-derivatives have absolute values at most \(C p_r(r+s+1)e^{-2s}\), using \(h\le4e^{-2s}\) and \(\psi,|\psi'|\le2e^{-2s}\). The mean-value theorem in radius gives
\[
 |J-P|+|J'-P'|\le C(r_1+1)(r_1+s+1)p_{r_1}e^{-2s}\quad(s\ge2).
\]
Meanwhile \(P(s)>s e^{-2s}\) and \(-P'(s)>s e^{-2s}\) for \(s\ge2\). To check this put \(z=e^{-2s}<1/49\), use \(z/(1+z)\le\psi\le z\) and \(L<.7\), and compute
\[
 -P'(s)=\frac{2z}{1+z}[2(s-L)+2\psi]-2\psi
 \ \ge\ 2z\left(\frac{2(s-L)}{1+z}-1\right)>s z .
\]
Thus \(J(s)>0\) and \(J'(s)<0\) throughout \(s\ge2\) for all sufficiently large \(r_1\), uniformly in \(r_2>r_1\).

## The small shared station lies on the opposite side of that line

From the [common station bounds](R154f-mirror-two-radius-boxes-all-stations.md#a-universal-bound-on-the-small-common-distance), \(0<s_0<b<1\) and
\[
 K(s_0)+m_\infty s_0+C_\infty<0.
\]
Since \(K=2f+D_rE,\ m_\infty=2+2D_r\eta\), and \(C_\infty=-2L+D_r[2(r-L)\eta+\eta^2]\), it follows that
\[
 s_0+f(s_0)-L\le
 \begin{cases}
 C r_1p_{r_1},&0<\Delta<1,\\
 C r_1p_{r_1}/\Delta,&\Delta\ge1 .
 \end{cases}
\]
For the first case use bounds on the radius derivatives of these correction terms for \(0\le s\le1\). For the second use the two endpoint bounds, noting \(r_2p_{r_2}\le r_1p_{r_1}\). Thus \(P(s_0)\) has the same respective upper bounds.

On \(0\le s\le1\) write \(\chi_r=-2r p_r h+H_r\). The expansion for \(\xi_r\) gives \(|H_r|+|\partial_r H_r|\le C p_r\) uniformly there; the term \(2r(\xi_r+p_r h)=O(rp_r^2)\) and its radius derivative are \(O(p_r)\), and all other terms have the same bound. The contribution of the displayed main term to \(J(s_0)\) is
\[
 -2\,\frac{r_1r_2(p_{r_1}-p_{r_2})}{\Delta}\,h(s_0).
\]
If \(\Delta<1\) its negative magnitude is at least a constant times \(r_1^2p_{r_1}\), as \(p_{r_1}-p_{r_2}\ge2e^{-2}\Delta p_{r_1}\) and \(h(s_0)\ge\operatorname{sech}^2(1)>0\). The remainder \(H_{r_1}-r_1D_rH\), together with \(P(s_0)\), is bounded above by \(C(r_1+1)p_{r_1}\). If \(\Delta\ge1\), the negative magnitude is at least a constant times \((r_1r_2/\Delta)p_{r_1}\), since \(p_{r_2}\le e^{-2}p_{r_1}\). Use the direct endpoint remainder \(C(r_2/\Delta)p_{r_1}\), and the compatible upper bound for \(P(s_0)\) above. In either case \(J(s_0)<0\) for sufficiently large \(r_1\), uniformly in \(r_2>r_1\).

Therefore if \(s_1\ge2\) the left divided slope of \(J\) is positive (it connects \(J(s_0)<0\) to \(J(s_1)>0\)), and the right divided slope is negative by \(J'<0\) on \([2,\infty)\). They cannot agree.

## All bounded \(s_1\le2\)

The cap estimate above also gives \(s_0<.56\) uniformly for large \(r_1\), since \(.56+f(.56)-L>0\). The following simple facts about \(V_\infty=f^2-s^2\) are verified by the [exact scalar checker](../code/atg-r154-large-mirror-all-stations-scalar-q54.mjs) (`node code/atg-r154-large-mirror-all-stations-scalar-q54.mjs`):
\[
 \begin{gathered}
 f(1.2)<1,\quad -1.345<V_\infty'(1)<-1.335,\quad V_\infty'(.56)>-1.0,\\
 \mathcal D V_\infty(.56,1.2)>-1.247,\qquad
 \mathcal D V_\infty(.56,2)>-1.358 .
 \end{gathered}
\]
Hence \(V_\infty''=2h(f-1)\) is uniformly strictly negative on \([0,1.2]\). Also \(V_\infty'=-2L+P'\le-2L<-1.38\) for \(s\ge1.2\). Indeed \(P'<0\) there: \(2(s-L+\psi)>1+e^{-2s}\) follows from \(L<.7\) and \(2\psi\ge2e^{-2s}/(1+e^{-2s})>e^{-2s}\), and the derivative formula above gives the sign.

All strict derivative comparisons needed now persist for \(V\) by uniform convergence of \(V'\) and \(V''\). In particular \(V''<0\) on \([0,1.2]\), \(V'(1)>-1.35\) and \(V'(1)<-1.33\), \(V'(.56)>-1.01\), and \(V'(s)<-1.38\) for \(s\ge1.2\) for sufficiently large \(r_1\), using the positive margin from the exact lower bound on \(L\). If \(s_1\le1\), strict concavity gives \(\mathcal DV(s_0,s_1)>V'(s_1)\), and the right secant is bounded above by \(V'(s_1)\), by the same concavity then the derivative tail.

For \(s_1\ge1\), \(V'\ge V'(.56)\) before .56 and \(V'\le V'(.56)\) afterwards, so \(\mathcal DV(s_0,s_1)\ge\mathcal DV(.56,s_1)\). On \(1\le s_1\le1.2\), the ideal latter secant is \(>-1.247\) by concavity and the endpoint check, so the actual left exceeds \(-1.25\); the right is \(<-1.33\). For \(1.2\le s_1\le2\), the ideal secant exceeds \(-1.358\): the function \(V_\infty(s)-V_\infty(.56)+1.358(s-.56)\) decreases on this interval and is positive at 2 by the endpoint check. Thus the actual left exceeds \(-1.36\), and the right is below \(-1.38\). Uniform convergence of the derivatives controls these secants by the mean-value theorem, with no lower bound on station gaps.

The strict sign of the divided-slope residual in all cases rules out the three shared stations. This proves the large-radius assertion without relying on a finite optimizer or an unresolved coalescence/horizon limit.
