# R156g: exact axial launch constraints for arbitrarily many serial optical banks

This theorem concerns a specified serial folded model. The actual axial tips are in increasing order at radial lengths \(x_1<x_2<\cdots\) on one geodesic; in physical folded coordinates the respective horizontal foci are \(F_i=(-\log\cosh x_i,0)\). An adjacent extension passes through the preceding tip in its actual planar layer before crossing the next controller. All axial ray heights at the interfaces are nonzero. Whenever the new bank must contain its actual signed decaying tail (abscissa tends to \(+\infty\), height tends to zero on the same side as the axial contact), its inward normal at the axial contact must have strictly positive horizontal component. This is a geometric necessity for that fixed model, not a general spectral or finite-configuration necessary condition. No pricing sufficiency or mixed-distance construction is inferred from passing an axial test.

## 1. Exact half-angle propagation

Set \(s_i=x_{i+1}-x_i>0\), \(d_i=\log\cosh x_{i+1}-\log\cosh x_i\in(0,s_i)\). Measure the outgoing axial direction after tip \(F_i\) from the negative horizontal and put \(q_i=\tan(|\theta_i|/2)>0\), dimensionless, and \(z_i=-\log q_i\). Let \(e_i=(-\cos\theta_i,\sin\theta_i)\) be the unit direction, including its signed vertical component. The next actual interface on that ray has point \(P=F_i+r e_i\), where \(r+|P-F_{i+1}|=s_i\) gives the exact unsquared branch
\[
 r=\frac{s_i^2-d_i^2}{2(s_i+d_i e_{i,x})},\qquad 0<r<s_i.
\]
For the new outgoing unit ray \(e_{i+1}=(F_{i+1}-P)/(s_i-r)\), the vertical sign reverses. Writing \(k=d_i/s_i\), the quotient \(|e_{i+1,y}|/(1-e_{i+1,x})\) is
\[
 \frac{r\,|\sin\theta_i|}{s_i+d_i-r(1+\cos\theta_i)}
 =\frac{1-k}{1+k}\,\frac{1}{q_i}.
\]
Consequently
\[
 q_iq_{i+1}=\frac{s_i-d_i}{s_i+d_i},\qquad
 z_i+z_{i+1}=2\beta_i,\qquad
 \beta_i=\operatorname{atanh}(d_i/s_i)\in(x_i,x_{i+1}).
\]
The inward terminal gradient is the difference \(e_i-e_{i+1}\). Its vertical sign is that of the signed axial contact, and its horizontal component is
\[
 N_x=\tanh z_{i+1}-\tanh z_i .
\]
It is rightward iff \(z_i<\beta_i\). If \(N_x<0\), far abscissae violate the axial halfplane, while at \(N_x=0\) the far signed heights tending to zero violate the horizontal halfplane at the nonzero axial height. This proves exactly the asserted tail necessity.

## 2. Finite launch test, accumulation and quantitative loss of margin

Let \(S_1=0,\ S_{i+1}=2\beta_i-S_i\). Then \(z_i=(-1)^{i-1}z_1+S_i\). The strictly rightward **axial** guard sequence exists precisely when its odd-index upper bounds \(z_1<\beta_i-S_i\) and even-index lower bounds \(z_1>S_i-\beta_i\) have nonempty intersection. This describes the axial launch interval; satisfying it does not automatically place an arbitrary pre-existing first chart at that launch. Every pair of consecutive rightward guards already requires
\[
 2\beta_i-\beta_{i+1}<z_i<\beta_i.
\]
Thus two consecutive guards can constrain the launch to an interval of width at most \(g_i=\beta_{i+1}-\beta_i\), irrespective of the number of earlier controllers.

If \(x_i\uparrow R<\infty\) and all guards are rightward, then \(\beta_i\uparrow R\) and \(z_i\uparrow R\). The positive increments \(h_i=z_{i+1}-z_i\) satisfy \(h_i+h_{i+1}=2g_i\) and \(h_i\to0\). Therefore
\[
 v_i=\sum_{j=i}^{\infty}(-1)^{j-i}g_j,\qquad
 h_i=2v_i,\qquad z_i=\beta_i-v_i .
\]
This series is absolutely convergent since the \(g_j\) telescope. Its strict positivity for every \(i\) is necessary and sufficient for the infinite **axial** rightward sequence, and in that case the opening \(z_1=\beta_1-v_1\) is unique. Indeed \(v_i+v_{i+1}=g_i\) gives the exact recurrence and strict signs. The same inequalities imply \(0<N_x\le h_i<2g_i\), so no single uniform positive transverse guard margin survives finite accumulation. For an unbounded sequence \(x_i\to\infty\), \(z_i>\beta_{i-1}>x_{i-1}\) for \(i\ge2\), and hence \(N_x<2e^{-2x_{i-1}}\) at the extension from \(i\) to \(i+1\). These are quantitative obstructions to a uniform margin, not impossibility of arbitrarily many contours or of choosing fresh cofinal controllers.

For the actual R147 axial layout, retained by R154g/R155h, the folded \(X_4\) direction has \(z_4=4.23136222\ldots\). The appended radius \(b\) has rightward axial guard iff \(\beta(4,b)>z_4\). The average of the strictly increasing \(\tanh\) on \([4,b]\) strictly increases with \(b\), so the exact interval replay at \(b=4.5048,\ 4.5049\) brackets the unique threshold. In particular a fifth radius \(b\le4.5048\) cannot retain this axial prefix **and** carry the required same-bank decaying tail. This conclusion does not rule out adding such a radius on a compact \(Y\) window without a tail, or reselecting the old axis.

## 3. A genuinely feasible infinite axial launch in the same focus law

For contrast take \(x_i=A+(i-1)\ell\) with \(\ell>0\), \(e^{-2A}\le1/2\), and \(e^{-2A}<\ell(1-e^{-2\ell})/8\). Write \(r_i=e^{-2x_i}\), \(c=e^{-2\ell}\), \(J_i=\log((1+r_i)/(1+c r_i))\), and \(\delta=\frac12\log(2\ell/(1-c))\). Then \(s_i-d_i=J_i\), and
\[
 \beta_i=x_i+\delta+\varepsilon_i,\qquad
 \varepsilon_i=\frac12\log(1-J_i/(2\ell))
                +\frac12\log(r_i(1-c)/J_i).
\]
The integral of \(1/(1+t)\) from \(cr_i\) to \(r_i\) gives \(J_i\in[r_i(1-c)/(1+r_i),r_i(1-c)]\). Since \(1-c<2\ell\), the two logarithms have opposite signs and their signed half magnitudes are bounded by \(r_i/(2(1-r_i))\) and \(r_i/2\) respectively. Thus \(|\varepsilon_i|\le r_i\). Launch with \(z_1=x_1+\delta-\ell/2\), and compare the exact recurrence to \(z_i^{(0)}=x_i+\delta-\ell/2\). The alternating error accumulation satisfies \(|z_i-z_i^{(0)}|\le 2e^{-2A}/(1-c)<\ell/4\); therefore every \(z_{i+1}-z_i>\ell/2\). This proves an infinite realizable sequence of strict **axial** rightward signs, though their actual horizontal normal components still tend to zero.

The exact replay establishes a real start for \(A=2,\ell=1\) using one unpriced first interface. Let \(e=(-\tanh z_1,\operatorname{sech} z_1)\), choose final pre-focus arm \(r=.01\), and set \(p_1=F_1-r e\) (here \(F_1=-\log\cosh 2\)). Solve the first interface \(Q=(0,y)\), \(y>0\), by \(y+|Q-p_1|=A-r\). The exact positive \(y\) is \(((A-r)^2-|p_1|^2)/(2(A-r-p_{1,y}))\) and the other physical arm is positive. At \(Q\) and \(p_1\) use the actual gradients from successive unit directions: the replay certifies both rightward signs and the proper alternating vertical signs. Singleton controllers at the axial points, sequentially appended in the genuine folded charts, then implement the exact axial lengths by the branch in §1. The example certifies that the axial sign system is not inherently inconsistent for infinitely many radii. It is not a simultaneous mixed-price realization of an infinite cross.

The numerical threshold and explicit starting geometry are reproducible in the [directed checker](../code/atg-r156-serial-axial-half-angle-threshold-q54.mjs) (`node code/atg-r156-serial-axial-half-angle-threshold-q54.mjs`); the recurrence and infinite estimates are analytic.

The proof and the directed numerical thresholds were independently reviewed; this is not a Lean formalization.
