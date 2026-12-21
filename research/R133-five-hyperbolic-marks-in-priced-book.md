# R133. Five hyperbolic marks in the genuine priced three-page book

Fix a finite prime field and [the single compatible three-page book price from R132](R132-compatible-three-page-price-tangent.md). Write a page in polar coordinates \((r,\alpha)\) from the center O on the shared spine, with \(r>0\) and \(0<\alpha<\pi\); thus its horizontal coordinate is \(r\cos\alpha\) and its height is \(r\sin\alpha>0\). The two-point distance is the Euclidean cosine-law distance at angle \(|\alpha-\gamma|\) if the sites are in the same page, and at cosine \(\cos(\alpha+\gamma)\) if they are in different pages, by actual two-page unfolding. These are wire lengths in one compatible price. No new relative selection or tail is used below.

## Four marks; independently variable radii in the obtuse case

Let \(r_i>0\) and let \(D_i\) be three hyperbolic-plane marks at radius \(r_i\) from O, with shorter polar angle \(\theta_{ij}\in(0,\pi]\) between distinct directions. Write \(\beta_{ij}\) for the Euclidean comparison angle at O:
\[
\cos\beta_{ij}
=\frac{r_i^2+r_j^2-d_{\mathbb H}(D_i,D_j)^2}{2r_i r_j}.
\]
Suppose the three comparison angles satisfy strict triangle inequalities. Put
\[
\alpha_i=\tfrac12(\beta_{ij}+\beta_{ik}-\beta_{jk}).
\]
Then \(0<\alpha_i<\pi\): positivity uses the strict triangle inequalities, and \(\alpha_i+\alpha_j=\beta_{ij}\le\pi\). Place the three marks in three distinct pages at \((r_i,\alpha_i)\). Each center wire is \(r_i\), and each cross-page cosine gives exactly the prescribed comparison angle. Thus all six distances are correct in the single fixed book price.

For three strictly interior marks in different pages this test is also necessary. Their comparison angle is \(\min(\alpha_i+\alpha_j,2\pi-\alpha_i-\alpha_j)\), the length of the shorter angular path via one of the two directions of the spine. The sum of such paths from \(i\) via \(k\) to \(j\) is strictly larger than the direct \(ij\) angle: if the same spine direction is used, it incurs twice the positive distance from \(k\) to that direction; if different spine directions are used, the route costs more than \(\pi\). Thus the angular triangle inequalities are strict. No embedding into the boundary of a page is asserted by this criterion.

One unconditional case is any three directions whose shorter angular distances are all at least \(\pi/2\), with **arbitrary independent positive radii**. Indeed let \(t=\sin^2(\theta_{ij}/2)\). Hyperbolic cosine law gives
\[
\cosh d_{\mathbb H}(D_i,D_j)=(1-t)\cosh(r_i-r_j)+t\cosh(r_i+r_j).
\]
The map \(x\mapsto\cosh\sqrt{x}\) is strictly convex on \(x\ge0\) by its power series with positive quadratic coefficient. Jensen gives \(d_{\mathbb H}^2\ge(r_i-r_j)^2+4r_i r_jt\), strictly when \(0<\theta_{ij}<\pi\). Thus \(\beta_{ij}\ge\theta_{ij}\), strictly except a possible antipodal pair. Each sum of two comparison angles is then \(>\pi\), since with three distinct directions at most one pair is antipodal; the third angle is at most \(\pi\). In particular radii \(1,2,3\) and directions \(0,2\pi/3,4\pi/3\) give an exact unequal-radius fixture. The three comparison angles for this example all exceed \(2\pi/3\), so it cannot embed in any real Hilbert space: for three Euclidean unit vectors the angle triangle inequality via an antipode bounds the sum of the three pairwise angles by \(2\pi\).

Another unconditional case is any three distinct directions at the **same** radius \(r>0\), whether obtuse or not. In this case the angle transform is
\[
f(\theta)=2\arcsin\!\left(\frac{\operatorname{arsinh}(\sinh r\sin(\theta/2))}{r}\right),
\qquad 0\le\theta\le\pi.
\]
It is strictly increasing, with \(f(0)=0\), \(f(\pi)=\pi\), and is strictly concave. To see the last assertion, set \(u=\operatorname{arsinh}(\sinh r\sin(\theta/2))\) and \(G(z)=\operatorname{sech}^2\sqrt z\). Differentiating on \(0<\theta<\pi\) gives
\[
f'(\theta)^2
=\cosh^2 r\,\frac{G(u^2)-G(r^2)}{r^2-u^2}.
\]
For \(z=t^2>0\), \(G'(z)=-\operatorname{sech}^2t\,\tanh(t)/t\) is strictly increasing: both positive factors are decreasing, and \(\tanh(t)/t\) decreases since \(\tanh t-t\operatorname{sech}^2t>0\) for \(t>0\). Thus \(G\) is strictly convex, the displayed negative secant strictly decreases as \(u\) increases, and \(f'>0\) strictly decreases. Strict concavity from zero gives \(f(a)+f(b)>f(a+b)\) for \(a,b>0\) with \(a+b\le\pi\). If \(a+b>\pi\), reduce a positive argument so the sum is exactly \(\pi\) and apply strict increase and the previous inequality to get \(f(a)+f(b)>\pi\). Applying these inequalities to the ordinary circular angle distances proves the required strict triangle inequalities for the transformed angles.

## Five marks; one page holds two terminals

Take a radius \(r>0\) with \(\sinh(2r)>18r\), for example \(r=3\). Keep the equal-radius transform \(f\) above. Consider
\[
F(\theta)=f(2\theta)+f(\pi/2-\theta)+f(\pi/2+\theta),
\qquad 0\le\theta\le\pi/2.
\]
We have \(F(0)=2f(\pi/2)<2\pi\) and \(F(\pi/2)=2\pi\). To see that \(F\) exceeds \(2\pi\) just to the left of \(\pi/2\), the first-order slope at zero is \(f'(0+)=\sinh r/r\). For the other endpoint, at \(\theta=\pi-\varepsilon\) the inner variable is
\[
u=r-\tanh(r)\varepsilon^2/8+O(\varepsilon^4).
\]
Using \(\arcsin(1-v)=\pi/2-\sqrt{2v}+O(v^{3/2})\) gives \(f'(\pi-)=\sqrt{\tanh r/r}\). The expansion of the arcsine also follows by inverting \(1-\cos x=x^2/2+O(x^4)\). Hence
\[
F(\pi/2-\varepsilon)
=2\pi+\bigl(\sinh r/r-3\sqrt{\tanh r/r}\bigr)\varepsilon+o(\varepsilon)
>2\pi.
\]
The coefficient is positive exactly when \(\sinh(2r)>18r\) (square the positive terms). At \(r=3\) even the first two positive terms of \(\sinh 6\) give \(6+6^3/6=42\), and including \(6^5/120>12\) gives \(>54\). The intermediate value theorem now gives a root \(F(\theta)=2\pi\) in \((0,\pi/2)\). It is unique there because \(F\) is strictly concave and one endpoint \(\pi/2\) is already a root.

Use the four hyperbolic polar directions \(+\theta,-\theta,+\pi/2,-\pi/2\), all at radius \(r\). Abbreviate
\[
a=f(2\theta),\quad b=f(\pi/2-\theta),\quad d=f(\pi/2+\theta),\qquad
A=(b+d-\pi)/2,\quad B=(\pi+b-d)/2.
\]
Here \(a+b+d=2\pi\) and \(0<b<d<\pi\). Hence \(A=(\pi-a)/2>0\), \(B=(\pi+b-d)/2<\pi/2\), \(B-A=\pi-d>0\), and \(A+B=b\). Put the first two marks in page 1 at bearings \(A,\pi-A\), respectively. Put the positive and negative \(\pi/2\) marks in pages 2 and 3, at bearings \(B,\pi-B\) respectively. All page heights are strictly positive. The same-page smaller angle is \(\pi-2A=a\). The four other angles between those two marks and the last two are \(b,d,d,b\): the corresponding bearing sums are \(b,d,2\pi-d,2\pi-b\) up to order. The last two bearing angles sum to \(\pi\), yielding wire length \(2r\) as required for the hyperbolic antipodal pair. The four O-to-terminal wires are \(r\). This checks all ten distances.

These five marks do not embed isometrically in any real Hilbert space. In a Hilbert realization the last two directions must be opposite because their distance is \(2r\) and both distances to O are \(r\). The comparison angles from either one of the other marks to that opposite pair would then sum to \(\pi\), but their sum is \(b+d=2\pi-a>\pi\). This finite result uses a genuine three-page spectral host; it does not extend the earlier unit-cross fixture or claim a spectral realization of the whole hyperbolic plane.
