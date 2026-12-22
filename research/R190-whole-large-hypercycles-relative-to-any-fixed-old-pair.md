# Every fixed old pair feeds whole sufficiently distant hypercycles

Work over an admitted fixed finite field as in [R185 relative whole-factor-fibre gluing](R185-relative-product-fibre-star-and-all-mixed-metric-rows.md). In an actual already compatibly priced old \(P=\mathbb H^2\times_2 H\) with separable infinite-dimensional Hilbert factor, fix a true old base geodesic \(L\) through \(o\) and **any prescribed** pair \(L(\pm r)\), \(r>0\). Then for every sufficiently large \(t\) one compatible relative extension retaining all of \(P\) realizes the whole target \(\mathbb H^3\) hypercycle from the [small-height hypercycle theorem](R190-whole-hypercycle-relative-to-fixed-old-anchors.md), with both exact old-anchor profiles. In the perpendicular target H² through \(o\), its foot line is at distance \(s=\operatorname{arcosh}(\cosh t/\cosh r)\) from \(o\); use the whole signed hypercycle of height \(t\) on the same side as \(o\). All fresh labels live in one fresh actual flat factor fibre at one fixed positive transverse height. No center-to-hypercycle rows or unrelated old spectator mixed geometry are asserted.

The proof constructs one true stationary Hilbert orbit for the entire unbounded curve at each large finite \(t\). A finite-menu approximation or unverified closure of whole curves is not used.

## 1. Normalized target and exact cost to control

Fix \(r>0\) and let \(A=\cosh^2t\to\infty\) with \(t>r\). For actual normalized parameter \(\xi=\sqrt A\,u\), where \(u\) is true foot longitude, put
\[
 v_A(\xi)=A\sinh^2(\xi/(2\sqrt A)),\quad
 a_A=(\sinh^2t-\sinh t\sqrt{\sinh^2t-\sinh^2r})/2,\quad
 F(z)=\operatorname{arsinh}(\sqrt z)^2 .
\]
Then \(a_A\to a_\infty=\sinh^2r/4>0\). The pure squared target difference is \(4F(v_A(\xi-\zeta))\), and either mixed squared distance is \(4F(v_A(\xi)+a_A)\), by the exact formulas of the small-height theorem.

Let \(G_A(\xi)=4F(v_A(\xi))-\xi^2/A\), \(q_A(\xi)=4(F(v_A(\xi)+a_A)-F(v_A(\xi)))\), and \(Q_A=\widehat q_A\), with \(\widehat f(k)=(2\pi)^{-1}\int e^{-ik\xi} f(\xi)d\xi\). Section 2 below shows
\[
 G_A(\xi)=\int_{\mathbb R}(1-\cos k\xi)\,\rho_A(k)\,dk,\qquad
 \rho_A(k)=\widehat{G_A''}(k)/k^2\quad(k\ne0).
\]
By exactly the Hilbert translation in the small-height theorem, using linear coordinate \(\xi/\sqrt A\) and the real sine/cosine factors of \(\rho_A\), the needed native norm is
\[
 \|W_A(\xi)\|^2
   =4F(v_A(\xi)+a_A)-4F(a_A)+J_A,
 \qquad J_A=\tfrac12\int_{\mathbb R} Q_A(k)^2/\rho_A(k)\,dk.
 \tag{1}
\]
All pure squared differences are \(4F(v_A(\xi-\zeta))\); \(\xi\mapsto W_A(\xi)\) is one norm-continuous Hilbert orbit as soon as these integrals converge. Therefore the only budget needed for exact relative point-fibre attachment is
\[
                         4F(a_A)-J_A>r^2.
 \tag{2}
\]

## 2. Uniform Fourier density lower bound in all frequencies

For the unscaled line parameter \(u\), the [all-offset R189 CND theorem](R189-equidistant-h2-leaf-positive-definite-laplacian-hilbert-correction.md), §5, expresses
\[
 4F(A\sinh^2(u/2))-u^2
    =4\int_1^A P(\beta\sinh^2(u/2))\,d\beta/\beta,
 \qquad P(v)=vF'(v).
\]
Each integrand is CND and has a CND summand \(\tfrac12 L_0(u)\), \(L_0(u)=2\log\cosh(u/2)\): its audited radial Laplacian decomposition has literal constant \(1/2\) and a PD remainder, and the radial inverse used there sends these to the stated terms. Thus the unscaled CND kernels are monotone in A in the CND order, and contain the CND term \(2\log A\,L_0\). Their actual second derivatives are integrable, as are two further derivatives, by the explicit identity used below. As in the small-height theorem, finite differences of the zero-mass quadratic form show that taking the second derivative of each stated CND difference gives PD, so the Fourier densities of the differences are nonnegative. In particular ordering persists for the unscaled densities \(\rho_A^{\rm orig}(K)\). Scaling gives
\[
  \rho_A(k)=\sqrt A\,\rho_A^{\rm orig}(\sqrt A k),\qquad
  \rho_A(k)\ge \frac{2\log A}{k\sinh(\pi\sqrt A\,k)}.
 \tag{3}
\]
These densities represent the squared increments by integrating \(1-\cos\), as follows by taking two derivatives and matching even initial data. Integrability in this procedure is as in the small-height theorem.

We prove a sharper high-frequency lower bound independent of A. For \(p>0\), set \(j_p(x)=(1+p\sinh^2(x/2))^{-1}\). For \(p\ge1\) write \(2/p-1=\cos\theta\) with \(0\le\theta<\pi\); for \(p<1\) write \(2/p-1=\cosh \sigma\). For \(K>0\) the exact transforms are
\[
 \widehat j_p(K)=\frac1{\sinh(\pi K)}
 \begin{cases}
 \cot(\theta/2)\sinh(K\theta),&p\ge1,\\
 \coth(\sigma/2)\sin(K\sigma),&p<1.
 \end{cases}
 \tag{4}
\]
The endpoint at \(\theta=0\) has numerator \(2K\). For verification, substitute \(z=e^x\) in the transform of \((\cosh x+\cos\theta)^{-1}\), factor the denominator as \((z+e^{i\theta})(z+e^{-i\theta})\), and apply \(\int_0^\infty z^{w-1}/(z+c)dz=\pi c^{w-1}/\sin(\pi w)\) to the partial fraction difference. The factors are off the negative real cut; absolute convergence of the difference extends the initial strip \(0<\Re w<1\) through \(w=1-iK\). This yields \(2\pi\sinh(K\theta)/(\sin\theta\sinh\pi K)\) before transform normalization. The factor \(2/p=1+\cos\theta\) produces \(\cot(\theta/2)\). For the real distinct denominator roots \(-e^\sigma,-e^{-\sigma}\), the same partial fractions give the second line (equivalently \(\theta=i\sigma\)).

If \(A\ge10\), set \(\theta_A=\pi-2\arcsin(1/\sqrt A)\). For \(K\ge\sqrt A\), (4) gives
\[
                         \widehat j_p(K)\le\widehat j_A(K)
                                    \quad(0<p\le A).
 \tag{5}
\]
Indeed on \(0<\theta\le\theta_A\), the logarithmic derivative of the upper numerator in (4) is \(K\coth(K\theta)-1/\sin\theta>0\). For \(\theta\le\pi/2\), use \(\sin\theta\ge\tanh\theta\), by differentiating \(\operatorname{artanh}(\sin\theta)\), and \(\tanh\theta\ge\tanh(K\theta)/K\). For \(\pi/2\le\theta\le\theta_A\), use \(K\sin\theta\ge K\sin\theta_A\ge2\sqrt{1-1/A}>1\). In the other branch of (4) the absolute numerator is at most \(2K+1\), by \(\coth(\sigma/2)\le1+2/\sigma\) and \(|\sin(K\sigma)|\le\min(1,K\sigma)\). The \(p=A\) numerator is at least \(\sinh(\pi K/2)/K>2K+1\) because \(\theta_A\ge\pi/2\), \(\cot(\theta_A/2)=(A-1)^{-1/2}\ge K^{-1}\), and \(K\ge\sqrt{10}\). The final inequality follows at \(K=\sqrt{10}\) from \(\sinh4>24\), and \(\sinh(\pi K/2)/[K(2K+1)]\) strictly increases there (log derivative \(>\pi/2-2/K>0\)).

The exact second derivative in the scaled variable is
\[
 G_A''(\xi)=\frac{2(A-1)}A
                  \left(\frac1{1+v_A}-\frac{v_AF'(v_A)}{1+v_A}\right).
\]
Use the elementary integral
\[
 F'(v)=\int_0^\infty\frac{dw}{2v+1+\cosh w},
\]
verified by the substitution \(z=\tanh(w/2)\), or evaluation as
\(\operatorname{arcosh}(1+2v)/\sqrt{(1+2v)^2-1}\). With \(C=1+\cosh w>2\) and \(\beta=2/C\), the second summand's integrand is
\[
 \frac{v_A}{(1+v_A)(C+2v_A)}
     =\frac{j_{\beta A}(\xi/\sqrt A)-j_A(\xi/\sqrt A)}{C-2}.
\]
Exchange the Fourier transform and the \(w\) integral: the original integrand is nonnegative on the real axis and its \(w\)-integral is bounded by \(F'(v_A)\in L^1(d\xi)\), since \(v_A\ge\xi^2/4\). For \(|k|\ge1\), (5), at \(K=\sqrt A|k|\), makes that second summand's Fourier transform nonpositive. Thus
\[
 \rho_A(k)\ge c\,e^{-9|k|/4}/k^2\quad (A\ge10,\ |k|\ge1)
 \tag{6}
\]
with an absolute \(c>0\). In detail \(\sqrt A\widehat j_A(K)=\sqrt{A/(A-1)}\,\sinh(K\theta_A)/\sinh(\pi K)\), whose prefactor and exponential ratio give the bound, since \((\pi-\theta_A)\sqrt A=2\sqrt A\arcsin(1/\sqrt A)\le2\sqrt{10/9}<9/4\).

For \(\sqrt{10/A}\le|k|\le1\), use CND monotonicity comparing \(A\) to \(A_*=Ak^2\in[10,A]\). Then
\(\rho_A(k)\ge\sqrt{A/A_*}\rho_{A_*}(1)\ge c'/|k|\) by (6). For \(0<|k|<\sqrt{10/A}\), (3) gives a uniform positive floor because \(\sqrt A |k|\le\sqrt{10}\), \(\log A\ge\log 10\), \(|k|\le1\). Thus (6) together with \(\rho_A(k)\ge c''>0\) for \(0<|k|\le1\) is the promised uniform lower bound.

## 3. Dominated convergence of the entire translation cost

Fix \(b=3/2\). For \(|\operatorname{Im}\xi|\le b\) and real \(0\le z\le a_A\), the arguments \(v_A(\xi)+z\) avoid the cut of \(F'\) at \((-\infty,-1]\). At \(\operatorname{Re}\xi=0\) this follows from \(v_A(\xi)\ge-b^2/4>-1\); elsewhere with nonzero imaginary coordinate its imaginary part is nonzero, and at real \(\xi\) the argument is nonnegative. The compact real parts have a uniform fit off the cut including the limit \(v_\infty(\xi)=\xi^2/4\). At large \(x=|\operatorname{Re}\xi|\), \(\Re v_A(\xi)\ge c x^2-C\) uniformly for \(A\ge10\), from the cosine and cosh formula. In this right sector the elementary formula for \(F'\) then gives a bound \(C_r(1+\log(1+x^2))/(1+x^2)\), uniformly in the entire strip and in \(z\). This bound is integrable on each horizontal line. From \(q_A=4\int_0^{a_A}F'(v_A+z)dz\), contour shift therefore gives
\[
 |Q_A(k)|\le C_r e^{-3|k|/2},\qquad
 Q_A(k)\to Q_\infty(k)
   :=\left[4\big(F(\xi^2/4+a_\infty)-F(\xi^2/4)\big)\right]^\wedge(k)
\]
pointwise by real-axis \(L^1\) dominated convergence. The explicit second derivative formula in §2 also has uniform integrable real-axis logarithmic-over-quadratic tails because \(v_A\ge\xi^2/4\). Hence \(G_A''\to [4F(\xi^2/4)]''\) in \(L^1\), and \(\rho_A\to\rho_\infty\) pointwise off \(k=0\). The high and low density bounds justify dominated convergence of \(Q_A^2/\rho_A\): at high frequency a dominating envelope is \(C_r k^2 e^{-3|k|/4}\), and at low frequency it is constant. All \(J_A\) converge to \(J_\infty=\tfrac12\int Q_\infty^2/\rho_\infty\), as finite actual Hilbert translation costs.

To compare to geometry, use the verified [horocycle Bernstein representation](R190-whole-horospherical-roster-relative-to-fixed-old-anchors.md). Write \(F(s)=\int(1-e^{-\lambda s})\nu(d\lambda)\); for the real Gaussian density \(\gamma_\lambda(k)\) of variance \(\lambda/2\), define
\[
 m(k)=\int\gamma_\lambda(k)\nu(d\lambda),\qquad
 m_a(k)=\int(1-e^{-\lambda a_\infty})\gamma_\lambda(k)\nu(d\lambda).
\]
Then \(\rho_\infty=4m\) and \(Q_\infty=4m_a\) (the characteristic cosine transform gives both identities; \(\int k^2 \gamma_\lambda(k)dk=\lambda/2\) justifies differentiating the pure increment formula). For \(k\ne0\), \(m(k)\) is positive and finite, directly from \(\nu(d\lambda)=\mu(d\lambda)/\lambda\) with \(\mu\) the probability in that construction and the Gaussian density at fixed \(k\ne0\). Weighted Cauchy–Schwarz and Tonelli give
\[
 J_\infty
   =2\int m_a(k)^2/m(k)\,dk
   \le2\int(1-e^{-\lambda a_\infty})^2\nu(d\lambda)
   =4F(a_\infty)-2F(2a_\infty).
\]
But \(2F(2a_\infty)=2\operatorname{arsinh}(\sinh r/\sqrt2)^2>r^2\) by the strict concavity used for the complete horocycle. This proves (2) for every sufficiently large finite \(A\), with \(r\) fixed, not via a selection of exceptional \(A\)'s.

## 4. Actual relative continuum

Use (1) in the genuine relative R185 source of the small-height theorem: reserve one actual transverse \(e_\perp\), the whole feature's separable Hilbert span in \(E\), and an orthogonal pad direction \(e_*\) in \(E\). Attach one registered fresh copy along the actual whole fibre \(\{(o,0)\}\times E\), retaining the original full price. Choose fixed \(h>0\) small enough that \(b_*^2=4F(a_A)-J_A-(r+h)^2>0\). At each parameter \(\xi\) use the actual fresh \((o,h e_\perp,W_A(\xi)+b_*e_*)\). Formula (1) makes the old-anchor squared distance \((r+h)^2+\|W_A(\xi)\|^2+b_*^2=4F(v_A(\xi)+a_A)\); pure squared distances are the exact feature differences. This establishes all rows of the stated fixed entire curve in one relative price, at the originally prescribed \(r\). No assertion is made for all intermediate finite \(t\).


**Review status.** Independent full analytic review passed on Fourier normalization, low/high density bounds, dominated shift-cost convergence and the one exact relative fibre source. Not Lean-formalized.
