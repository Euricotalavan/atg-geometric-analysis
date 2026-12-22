# A fixed physical Y band for each shrinking finite X ladder

**Theorem (fixed number of foci).** Fix \(N\ge2\) and a leading list \(A_1=0,\ A_2=1<\cdots<A_N\) with the strictly positive triangular curvature coefficients of R173; the arithmetic ladder is one example. Use the released graph \(f_a(x)=a(1/5-x/4+x^2/20)\), the actual tiny X radius \(a_1=a\), the exact calibrated \(b\sim(4a)^{1/3}\), and \(a_j=bA_j\) for \(j\ge2\). There exists a **physical** \(\delta_N>0\), independent of sufficiently small positive \(a\), on which the \(N\) targets have a single true regular compact optical atlas for \(0\le t\le\delta_N\). With the admitted fixed-field real adjacent selectors and axial sign copies as in R173 this gives a jointly priced signed small-X cross on that physical Y band. The threshold on \(a\) and the width depend on the finite list; neither is uniform in \(N\). In particular X shrinks to zero, so this gives no cofinal fixed-X/Y rectangle. No old price is prescribed.

The earlier proof only kept \(t/b\) bounded; the important new issue is proving actual support and length roots uniformly up to the horizontal poles \(t/b\to\infty\). Use a second polar normalization and remove the horizontal cancellation directly using the telescoped length budget.

## 1. Second polar scaling and the genuinely traversed early arms

Write \(r=\sqrt{b^2+t^2},\ \gamma=b/r>0,\ \eta=t/r\), and
\(G_j=\sqrt{A_j^2\gamma^2+\eta^2}\). The pair \((\gamma,\eta)\) is on the unit semicircle, including its limiting horizontal poles; \(G_j\) is bounded below by 1. All estimates below are for \(r\to0\) uniformly on this semicircle, with the list fixed. We may construct the real graphs on small two-sided phase intervals around zero and price only their nonnegative-controller arcs. At negative t the horizontal-pole calculation below uses the opposite horizontal orientation.

For the actual incoming \(H=H_{a_j}(t)\) ray on the first graph, Taylor expansion gives
\[
 H/r=G_j+O(r^2),\quad E_x^-=-\eta/G_j+O(r^2),\quad E_y^-/\gamma=A_j/G_j+O(r^2).
\]
The ratio \(E_x^-/E_y^-=-\sinh t/\tanh a_j\) has physical derivative \(O(1/b)\) uniformly, since \(t\) stays in a fixed small bounded interval. Heights and slopes of the first graph are \(O(a)\) and \(a=O(b^3)\). The true first contact has \(x=t+O(a/\gamma)=t+O(b^2r)\), physical speed \(1+O(b^2)\), and the arm has length \(O(b^2r)\): divide the height by \(E_y^-\) and differentiate the transverse equation. Its graph tangent is inward because the vertical contribution has size \(\gamma\), while the slope contribution is \(O(a)\ll\gamma\).

For the next real entrance, use the actual \(a\)-owner terminal graph on its already proved fixed physical \(\delta>0\) (the first polar theorem). Its height, slope and spatial curvature are \(O(a)\). The first reflection flips the leading vertical sign; its horizontal correction is \(O(a\gamma+a^2)\), and its vertical correction is \(O(a)\). Its true angular speed is \(O(\gamma/r+a)\) from the incident formula and the \(O(a)\) reflecting curvature. Thus the derivative of \(E_x/E_y\), namely \(-\omega/E_y^2\), is \(O(1/b)\), since \(a/\gamma^2=O(br^2)\). Eliminate the second arm by vertical coordinates. The difference of endpoint heights is \(O(a)\), the abscissa coefficient is \(1-O(a/\gamma)\), and the term from differentiating \(E_x/E_y\) is \(O(a/b)=O(b^2)\). It follows that the actual second entrance also has \(x=t+O(b^2r)\), \(x'=1+O(b^2)\), and \(\ell=O(b^2r)\), with the actual supported inward tangent. It agrees axially with the old contact, and its required old phase is \(O(|t|+b^2r)\) by the uniform abscissa speed of that graph, so it stays in the true oldest physical domain on a small enough fixed interval. Positive station derivative ensures the nonnegative-phase side. The two real early arms have positive lengths; their signed vertical changes follow the opposite-order upper and lower graphs.

After these two reflections the normalized data are
\[
 Q_x/r=\eta+O(b^2),\quad Q_y/b=O(b^2),\quad
 Q_x'=1+O(b^2),\quad Q_y'=O(a),\quad
 E_x=-\eta/G_j+O(r),\quad E_y/\gamma=A_j/G_j+O(r),\quad D/r=G_j+O(r).
\]
The initial angular combination obeys \(C_0/(br)=A_jG_j/3+O(r^2)\), by \(C_0=\sinh(a_j)(H\coth H-1)/\sinh H\). Its limit is unchanged after the two reflections: the physical corrections are \(O(r a)\) and have even parity, so after division by \(br\) their relative size is \(O(a/b)\). This is the real tiny-prefix construction, not a formal deletion of its hit conditions.

## 2. Uniform actual owner hits in the second polar sector

Write as usual \(h_i=A_i-A_{i-1}>0,\ M_i=(A_i+A_{i-1})/2,\ V_i=h_i/(2A_i)\), \(\sigma_i=(-1)^i\), and \(A_1=M_1=0\) as formal scaled quantities. Inductively each older macro terminal graph on its own fixed small physical interval has
\[
 P_{i,x}(u)=V_i u+O(r_i^2),\quad
 P_{i,y}(u)/b=\sigma_i h_i/2+O(r_i),\quad
 P'_{i,x}(u)=V_i+O(r_i),\qquad r_i=\sqrt{b^2+u^2},
\]
and physical slope and curvature \(O(b)\), the latter with the explicit limiting coefficient given below. At a candidate older phase \(u\) within a fixed constant multiple of \(r\), \(r_i=O(r)\), so all these estimates are uniform.

On the way toward owner \(i\) for target \(j\), suppose the previous real station has prefix level \(M_{\rm prev}\), with zero level after the initial two small hits. The vertical direction sign is \(\sigma_i\) and its normalized value is \(E_y/\gamma=\sigma_i A_j/G_j+O(r)\). Subtracting the leading ordinate of that previous station from the new signed height \(\sigma_i b h_i/2\) gives \(\sigma_i b(M_i-M_{\rm prev})\); for the initial macro entrance take the preceding height zero. Eliminate the actual arm by \(\ell=(P_{i,y}(u)-Q_y)/E_y\). The horizontal equation, divided by \(r\), has leading root
\[
 V_i\,u/r=(1-M_i/A_j)\eta,\qquad
 \ell/r=(M_i-M_{\rm prev})G_j/A_j+O(r).
\]
Here true denominators after dividing the vertical coordinates by \(b\) are bounded away from zero. There is no implicit singularity in \(u\): the physical residual derivative is
\[
 P'_{i,x}(u)(1-\mathrm{slope}_i(u)E_x/E_y)
     =V_i+O(r),
\]
because \(b/\gamma=r\). At the predicted phase \(u=T_{ij}t\), \(T_{ij}=(1-M_i/A_j)/V_i\), the actual residual is \(O(r^2)\), using the already uniform estimates on the old graph. The intermediate value theorem and the derivative bound therefore put the physical root within \(O(r^2)\) of \(T_{ij}t\). For each new owner choose its fixed physical horizon smaller than all of the finitely many available older horizons divided by the corresponding \(T_{ij}\), with a strict padding factor; then choose the common small \(b\) so the stated error allowance fits inside the padding. The horizon choices do not shrink with \(b\).

The actual visit speed is also uniform through the horizontal poles, although doing that by a crude angle derivative would lose powers. Let \(V=Q'\), \(M=V\cdot JE\), and assume the true entering remaining budget and angular combination satisfy
\[
 D/r=(1-M_{\rm prev}/A_j)G_j+O(r),\qquad C=O(br).
\]
Stationarity gives \(\omega=(C-M)/D\). Since \(Q_x'=1-M_{\rm prev}/A_j+O(r)\), \(Q_y'=O(b)\), it gives
\[
 \frac r\gamma\,\omega = \sigma_i A_j/G_j^2+O(r).
\]
In the exact differentiated line equation,
\[
 x'_{\rm hit}=
 \frac{Q_x'-(E_x/E_y)Q_y'-(P_{i,y}-Q_y)\omega/E_y^2}
      {1-\mathrm{slope}_i E_x/E_y},
\]
the term with height and angular rate tends to \((M_i-M_{\rm prev})/A_j\). Hence \(x'_{\rm hit}=1-M_i/A_j+O(r)>0\). The actual owner phase also advances and agrees with the axial phase at zero, so the positive target visits the nonnegative part of the old graph. The genuine inward sign follows from the signed vertical component of the old normal: the horizontal correction is \(O(b^2)\), a factor \(O(r)\) relative to its positive vertical incidence of size \(b\gamma\). Thus the supporting tangent excludes every preceding ray point. This chooses the actual first entrance.

Its reflection keeps \(E_x=-\eta/G_j+O(r)\) and flips the vertical sign \(E_y/\gamma\) with error \(O(r)\), since the actual slope is \(O(b)\). Propagating the budget subtracts the true arm, so the stated limiting budget is preserved with \(M_i\) in place of \(M_{\rm prev}\). The exact \(C\) reflection transports its order \(O(br)\), and the quantitative coefficient is computed below. This closes each earlier-visit passage.

## 3. Unsquared terminal with horizontal-pole cancellation

Just before the new terminal, let \(v=Q-F_j\) and use the same inward ray and actual remaining budget. We require uniform control of the ellipse denominator even when the normalized vertical component \(\gamma\) is small. In the axis sector \(\gamma\ge1/2\), it follows directly from the limiting geometric formulas. Near either horizontal pole put \(\chi=\operatorname{sgn}\eta\). The normalized pure arms obey the exact horizontal telescope
\[
 D-\chi v_x=H-|t|-\chi c_{a_j}-\sum_{\rm prefix} \ell(1+\chi E_x),
 \qquad c_{a_j}=\log\cosh a_j.
\]
Every term may be divided by \(r\gamma^2\). For the first term use the exact identity \(H^2-t^2=a_j^2(1+O(r^2))\), uniform because the analytic squared hyperbolic length is even in \(a_j\), equals \(t^2\) at \(a_j=0\), and has quadratic leading term \(a_j^2+t^2\). Then divide by \(H+|t|\), bounded below by a positive multiple of \(r\) in this sector. The focus term is \(O(r^2\gamma^2)\). Finally
\[
 \frac{1+\chi E_x}{\gamma^2}
    =\frac{(E_y/\gamma)^2}{1-\chi E_x}
\]
is exactly regular at a horizontal pole, including on both short early arms. The normalized terms in the telescope converge to their zero-curvature model values with \(O(r)\) error, uniformly, even when \(\gamma\to0\).

Put \(\mathcal B=(D-\chi v_x)/(r\gamma^2)\). The exact deflated ellipse expressions in this sector are
\[
 \frac{L}{r\gamma^2}
 =\mathcal B+\chi\frac{v_x}{r}\frac{1+\chi E_x}{\gamma^2}
       +\frac{v_y}{b}\frac{E_y}{\gamma},\qquad
 \frac{D^2-|v|^2}{r^2\gamma^2}
 =\mathcal B\frac{D+\chi v_x}{r}-(v_y/b)^2.
\]
Using the ideal limits just established gives
\[
 \frac{L}{r\gamma^2}=\frac{h_jA_j}{G_j}+O(r),\quad
 \frac{\rho}{r}=(M_j-M_{\rm prev})G_j/A_j+O(r),\quad
 \frac{R}{r}=V_jG_j+O(r),\quad
 \frac{N_y}{b}=\sigma_j h_j+O(r).
\]
For example the limiting ordinate of the old origin is \(-\sigma_j h_{\rm prev}b/2\) and its horizontal component is \((1-M_{\rm prev}/A_j)t\). Substituting these into \(L/r\) gives the stated factor \(\gamma^2 h_j A_j/G_j\); the numerator leads to the true positive arm shown. Its square-root branch is the actual unsquared one because \(R=D-\rho>0\). These positive normalized values remain separated from zero, uniformly including \(\gamma\to0\).

The combination at the final station is \(W=M+\rho\omega\), so \(W/\gamma=-\sigma_j h_j/(2G_j)+O(r)\). The standard terminal derivative \(x'=-N_yW/L\) gives \(x'=V_j+O(r)>0\) without any loss at the poles. Position estimates follow from \(Q+\rho E\), with its signs from the normalized ordinate. This constructs the raw regular terminal graph before making any unsupported assumption about its own curvature.

## 4. Curvature recurrence and the physical rightward normal

By induction an earlier own terminal has \(k_i/b\to \sigma_i\,2A_i c_i/h_i^2\) uniformly on its shrinking-to-zero polar boxes, equivalently with error bounded by a fixed multiple of \(r_i\). At the actual earlier visit by target \(j\) its \(D/r\) tends to \((1-M_i/A_j)G_j\) and its abscissa speed to \(1-M_i/A_j\). Therefore the exact reflection formula
\[
 C^+=-C^-+2D\,k_i x'/(1+\mathrm{slope}_i^2)
\]
gives, with the appropriate alternating signs,
\[
 \frac{\sigma_j C_j}{br\,G_j/A_j}
 =\frac{A_j^2}{3}
 -\sum_{i=2}^{j-1}\frac{4A_i(A_j-M_i)^2}{A_j h_i^2}c_i+O(r)
 =c_j+O(r).
\]
Earlier evaluations occur at their actual relay phases \(u=O(r)\), hence \(r_i=O(r)\); the stated errors remain uniform after finitely many stages. In particular \(c_j>0\) selects the strict physical curvature. From the exact terminal relation,
\[
 \frac{k_j}{b}
 =(1+\mathrm{slope}_j^2)\frac{C_j/(br)}{2(R_j/r)x'}
 \ \longrightarrow\ \sigma_j\,\frac{2A_j c_j}{h_j^2}.
\]
For the raw slope in this formula, \(-N_x/N_y=O(b)\) already follows from the same deflated normal: at either pole \(N_x/(r\gamma^2)\) has zero leading value after the telescope, so \(N_x=O(r^2\gamma^2)=O(b^2)\); in the central sector this follows from ordinary normalized convergence with \(O(r)\) error. No circularly inferred curvature bound is used.

The initial rightward normal at the exact axial branch has \(N_x/b^2\to h_j^2/2\). Its slope divided by \(b\) consequently starts at \(-\sigma_j h_j/2+O(b)\). On the whole actual phase interval,
\[
 \left|\frac{\mathrm{slope}_j(t)-\mathrm{slope}_j(0)}b\right|
 \le \int_0^{|t|}\left|\frac{k_j}{b}\right|\,|x'_j|\,dt
 =O(|t|).
\]
Thus \(N_x/b^2=- (\mathrm{slope}_j/b)(N_y/b)=h_j^2/2+O(r)>0\) after shrinking the physical upper bound on \(r\). The curve has genuinely correct signed support and all requisite old tangent contacts; this completes the inductive estimates. Every new owner phase interval may be cut down to a fixed positive one independent of small \(b\) because all coefficient margins are uniform as \(r\to0\), not just for bounded \(t/b\). Finally choose their common positive \(\delta_N\), and then a small enough \(a\) for all finite margins.

The standard actual finite adjacent selection and signed-copy arguments now apply on \(0\le t\le\delta_N\) (the common actual vertical axial first germ and ordered earlier-focus markers are unchanged). For each fixed list this makes the ratio \(\delta_N/(A_N b)\) diverge. It does not produce any fixed positive X cap: \(A_N b\to0\) with N fixed. To use this in a cofinal cross, one would still have to balance the decreasing \(\delta_N\), positive guard and smallness constants, and an increasing X list while \(A_N b\) stays bounded away from zero. No such balance is proved here.
