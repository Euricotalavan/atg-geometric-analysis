# A genuine hyperbolic genus-five or six denominator-four finite SU(2)-cyclic filling has six exact signed resultant rows

## 1. Actual hypotheses and the integral unit condition

Let \(J\) be a genuine knot of genus \(h=5\) or \(6\) in a closed oriented SU(2)-cyclic integral homology sphere. Suppose its actual exterior \(X\) is hyperbolic, and a genuine reduced preferred slope \(p/4\) has finite fundamental group and is SU(2)-cyclic. Mirror the true pair so \(p>0\). Then the actual monic Alexander polynomial \(t^h\Delta_J(t)\), primitive stable-degeneracy mark \(m\mu+\lambda\), and actual upper-half Levine–Tristram half-jumps must be one of the following rows. Signs are ordered by increasing angle, in the signature convention of the signed equation below.
\[
\begin{array}{c|r|r|l|l}
 h&p&m&t^h\Delta_J(t)&\text{half-jumps}\\\hline
 5&67&17&\Phi_{12}\Phi_{14}&\texttt{----+}\\
 6&77&19&\Phi_6\Phi_{12}\Phi_{18}&\texttt{-----+}\\
 6&79&20&\Phi_{10}\Phi_{20}&\texttt{-----+}\\
 6&81&20&\Phi_{10}\Phi_{20}&\texttt{-----+}\\
 6&83&21&\Phi_{21}&\texttt{-----+}\\
 6&85&21&\Phi_{21}&\texttt{-----+}
\end{array}
\]
These are exact survivors of the specified necessary tests, not claimed surgery realizations. In the [actual winding-two cable classification](poincare-r03-every-genuine-toroidal-finite-su-two-cyclic-surgery-is-an-actual-marked-winding-two-cable-with-one-jsj-torus.md) these are the only possible rows for an actual hyperbolic inner companion of genus five or six.

The genuine finite SU(2)-cyclic rank-minimality argument and [actual rational rank ray](poincare-r03-a-nonzero-rational-instanton-l-space-surgery-over-rank-one-determines-the-entire-signed-rank-ray-and-alexander-threshold.md) give the true once-bordered fibre, the genus-equals-degree alternating unit Alexander polynomial with exponents \(h,h-1\) in its positive support, and \(p/4\ge 2h-1\). The [actual stable-degeneracy theorem](poincare-r03-an-actual-hyperbolic-rank-minimal-fibre-over-su-two-cyclic-has-a-genus-bound-on-every-finite-surgery-slope.md) gives \(1\le |b|<a\le4h-2\), \(\gcd(a,b)=1\), and \(|4a-pb|\le1\) in the real preferred basis. Here \(b>0\) because \(p,a>0\); \(b\ge3\) would give \(pb-4a\ge4(2h-1)\); and \(b=2\) makes \(a\le4h-3\) by primitivity, giving \(2p-4a\ge4\). Thus \(b=1\), \(a=m\), and actual reduction of \(p/4\) gives
\[
 2h-1\le m\le4h-2,\qquad p=4m+\eta,\quad \eta\in\{-1,1\},
 \qquad m=2h-1\ \Longrightarrow\ \eta=1 .
\]

It is essential here that the actual ordinary full cyclic cover of the recipient has *integral* homology sphere homology, not just vanishing rational first homology. The [actual finite SU(2)-cyclic group theorem](poincare-r03-an-actual-finite-three-manifold-group-with-only-cyclic-su-two-images-is-cyclic-without-any-homology-parity-guard.md) makes the actual filled group \(C_p\), so this cover is simply connected. Its restriction to \(X\) is the genuine \(p\)-fold time cover of the bundle, with monodromy \(H^p\) on the page. The true boundary cover has basis \((\mu^p,\lambda)\), and the real lift of \(p\mu+4\lambda\) is the primitive meridian \(\mu^p+4\lambda\). The core class of the filling solid torus surjects onto \(C_p\): if \((x,y)\) represents a dual slope, then \(py-4x=\pm1\), so \(x\) is a unit modulo \(p\). Hence the cover attaches a single genuine solid torus with the stated meridian. The lifted page boundary \(\lambda\) is zero in first homology, while \(\mu^p\) projects once to the free time quotient. In the mapping-torus homology sequence, this actual cap kills precisely that free generator (any torsion offset does not affect the quotient). Thus the full filled cover has
\[
 H_1\cong\operatorname{coker}(H^p-I),\qquad
        |\operatorname{Res}(t^h\Delta_J(t),t^p-1)|=|\det(H^p-I)|=1 .
\]
This is an integral calculation on the actual ordinary cover, not a branch identification or lens-space recognition. In particular the true polynomial does not vanish at any \(p\)-th root.

## 2. Exact signed certificate and exhaustion

The old Casson invariant is zero since the actual old integral homology sphere is SU(2)-cyclic. Write \(D=\Delta_J''(1)/2\). The [actual root-regular odd signed surgery equation](poincare-r03-a-genuine-knot-of-alternating-alexander-degree-at-most-five-in-any-casson-zero-integral-homology-sphere-has-an-exact-compact-representation-slope-screen.md#1-degree-controls-the-signature-envelope-even-when-genus-is-larger), before its separate degree bounds, gives \(4D=-\frac18\sum_{\zeta^p=1}\sigma_J(\zeta)\). At an upper unit root angle \(x\in(0,1/2)\) with signed half-jump \(e\), the genuine normalized signature is zero near angle zero and changes by \(2e\). By conjugation symmetry, its contribution to the full sum is \(2eC\), where \(C=p-1-2\lfloor px\rfloor\). Thus the exact weight equation is \(\sum eC=-16D\). For a simple angular root \(e=\pm1\). The only multiple real-root case in the tested Sturm polynomials is exactly the genus-six support \(6541\), with one double root \(y=t+t^{-1}=1\), equivalently the double angle \(x=1/6\) in the upper half. A signature half-jump at multiplicity two is bounded by two in absolute value and is even: its size is bounded by the Hermitian nullity, at most the order of vanishing of the determinant, and its parity is the change of the determinant sign. Therefore the replay counts two coincident unit slots (giving \(-2,0,2\)), a safe exhaustive allowance.

The [immutable exact replay](poincare-r03-actual-denominator-four-finite-cyclic-companion-signature-resultant-replay.js), exported as \(\texttt{run()}\), tests all eight supports in genus five and all sixteen in genus six. For each descending positive support \(d_1>\cdots>d_s\), with \(s_i=(-1)^{i-1}\), it makes
\[
 P(y)=1-2\sum_i s_i+\sum_i s_i R_{d_i}(y),\quad
 R_0=2,\quad R_1=y,\quad R_{j+1}=yR_j-R_{j-1},\quad
 D=\sum_i s_i d_i^2 .
\]
The standard signed Sturm sequence of \(P\) and exact rational cuts determine the number of upper roots in each interval between actual sampled angles, not approximations to their angles. In the double-root row the exact terminal Sturm divisor is \(y-1\); divide once, verify the remainder sequence on the resulting square-free polynomial, and restore the second counted slot at the exact rational angle \(1/6\). The replay first detects true sample resonances by exact division of the ordinary polynomial by \(\Phi_d\) for all \(d>1\) dividing \(p\), with \(\Phi_d\) constructed integrally from \(t^d-1\). The sole detected resonance is \(p=63,\Phi_{21}\), forbidden by the actual integral unit condition.

For the remaining samples, the true \(y_j=2\cos(2\pi j/p)\), \(1\le j\le (p-1)/2\), is enclosed using Machin's identity \(\pi=16\arctan(1/5)-4\arctan(1/239)\) and alternating series rational bounds. The program proves both endpoint arguments are below the lower bound for \(\pi\) before using monotonicity of cosine. Its Taylor bounds for cosine use the 22-term lower and 23-term upper sums at rational endpoints within \((0,\pi)\); the tail is alternating with decreasing magnitudes at these orders. Each endpoint Sturm variation is evaluated exactly; the replay checks that no enclosing interval contains a root and no endpoint is a root. Thus the counts, floors and exhaustive signed weight equation are certified without floating-angle comparisons. The exact absolute resultant on each signed survivor is computed by fraction-free Bareiss determinant, on multiplication by \(t^p-1\) in the integral basis of \(\mathbb Z[t]/(t^h\Delta)\). Every exact division and all four displayed surviving cyclotomic labels are checked.

There are \(152\) genus-five root-regular checks and \(367\) genus-six root-regular checks, and before the unit-resultant and isolated-block filters there are respectively \(3\) and \(9\) signed survivors. The extra genus-five row \(p=73\) has resultant \(192721\); the extra genus-six rows \(p=69,75,81\) with support \(6521,652,6532\) have resultants \(16,256,49\), respectively. The extra genus-six row \(p=87\) has resultant \(57659535376\). The genus-six \(p=81\) row with support \(652\) has resultant one and is kept.

The remaining extra genus-five \(p=59\) row is rejected by the [actual integral \(\Phi_{12}\) signature parity theorem](poincare-r03-an-actual-integral-symplectic-phi-twelve-block-forces-opposite-signature-jumps-and-resolves-the-two-short-icosahedral-sign-rows.md). Its actual \(\Phi_{12}\) block is isolated from \(\Phi_{14}\): modulo \(\Phi_{12}\), \( (1+t)\Phi_{14}(t)=1+t^7=1-t\), and \(1\pm t\) are both units since \(\Phi_{12}(\pm1)=1\). The angular order of the roots is \(1/14,1/12,3/14,5/14,5/12\); the actual signs at indices \(2,5\) must be opposite, not the all-negative row at \(p=59\). The \(p=67\) row passes this exact test. No such integral isolation is assumed for the other factors. Exhausting the exact signed registers yields precisely the displayed six necessary rows. ∎