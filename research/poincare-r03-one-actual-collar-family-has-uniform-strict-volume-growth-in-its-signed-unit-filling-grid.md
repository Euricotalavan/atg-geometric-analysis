# One actual collar family has uniform strict volume growth in its signed unit-filling grid

Use the actual three-cusp collar family \(N,\delta,a,c_k=T_\delta^k(a)\) of the [marked parent theorem](poincare-r03-one-actual-three-cusp-collar-link-and-all-its-nonmeridional-middle-unit-partial-fills-are-hyperbolic.md). Write \(W(k,q)\) for the actual original-level \(\mu_k+q\lambda_k\) filling at a signed \(q\ne0\), and \(W(k,\infty)=E(c_k)\) when the middle cusp is left unfilled (this symbol is not the preferred-zero slope). By the [uniform hyperbolic theorem](poincare-r03-every-nonmeridional-unit-filling-of-one-late-actual-old-level-twist-family-is-hyperbolic-uniformly-in-the-signed-denominator.md), these are hyperbolic for all sufficiently late \(|k|\), simultaneously for all such \(q\).

There are constants \(K,Q\) and \(b>0\), depending on this one actual parent, with the following properties. For either sign \(\epsilon\), every \(n\ge K\), and **all** signed \(q\ne0\) (also \(q=\infty\)),
\[
  \operatorname{Vol}W(\epsilon(n+1),q)-\operatorname{Vol}W(\epsilon n,q)\ \ge\ b n^{-3}.
\]
For all \(|k|\ge K\), every sign \(\eta\), and \(m\ge Q\), also
\[
  \operatorname{Vol}W(k,\eta(m+1))-\operatorname{Vol}W(k,\eta m)\ \ge\ b m^{-3}.
\]
In particular the same tail threshold distinguishes the exteriors and gives pairwise distinct unit fillings on every fixed-\(q\) signed \(k\)-ray, now uniformly in \(q\). On each fixed-sign quadrant beyond the two thresholds, increasing either magnitude strictly increases volume. No comparison is made across signs, or between pairs for which the two magnitudes change in opposite directions. No numerical value of the constants or conclusion for the meridional original is asserted.

## 1. One real-analytic volume near the genuinely complete three-cusp parent

Use the actual three marked cusp pairs with labels \(-,+,a\). The physical two outer slopes are \((1,k),(1,-k)\), and the middle is \((1,q)\). These are the actual simultaneous outer restoration and middle-slope markings from the uniform theorem, not an unrelated choice of three logarithm coordinates.

Use [Neumann–Zagier, §4 and Lemma 4.1, physical pp. 15–16](https://people.mpim-bonn.mpg.de/zagier/files/doi/10.1016/0040-9383%2885%2990004-7/fulltext.pdf#page=15). With the genuine meridional logarithms \(u=(u_-,u_+,u_a)\) as near-complete holomorphic parameters, the genuine longitudinal logarithms satisfy \(v_j(u)=u_j\tau_j(u)\), with \(\tau_j(0)\ne0\). In an oriented Euclidean cusp basis \(\tau_j(0)\) is its upper half-plane modulus. If an actual signed marking uses the opposite orientation, transform the corresponding logarithms and slope coordinates together; the pairing \(p_j u_j+q_jv_j\) is unchanged when expressed in that transformed basis, and the actual ratio still has nonzero imaginary part. We use the actual markings in the following equations.

For complex parameters \(x,y\) near zero solve
\[
 \begin{aligned}
  x u_-+v_-(u)&=2\pi i x,\\
  x u_+-v_+(u)&=2\pi i x,\\
  y u_a+v_a(u)&=2\pi i y .
 \end{aligned}
\]
At \(x=y=0,\ u=0\), the derivative in \(u\) is the diagonal matrix of \(\tau_-(0),-\tau_+(0),\tau_a(0)\), all nonzero. The holomorphic implicit function theorem gives a single holomorphic \(u(x,y)\) on a neighborhood of \((0,0)\), with value zero there. On a sufficiently small neighborhood, none of the factors \(\tau_j(u)\) vanishes. Thus \(x=0\) makes both outer cusps exactly complete (\(u_-=u_+=0\)), and \(y=0\) makes the real middle cusp exactly complete (\(u_a=0\)). For \(x=1/k\ne0,\ y=1/q\ne0\), dividing gives the three actual coefficient equations \(p_j u_j+q_j v_j=2\pi i\) with the stated signed pairs. The [generalized surgery identification, equation (32), physical p. 16](https://people.mpim-bonn.mpg.de/zagier/files/doi/10.1016/0040-9383%2885%2990004-7/fulltext.pdf#page=16) makes these the actual hyperbolic fillings whenever the signed pairs are primitive integers; parameter zero leaves the relevant cusp ends exactly complete. This applies on both signed real rays. No hyperbolic *manifold* is asserted at arbitrary real pairs with nonintegral coefficients.

[Neumann–Zagier, §1, physical p. 2](https://people.mpim-bonn.mpg.de/zagier/files/doi/10.1016/0040-9383%2885%2990004-7/fulltext.pdf#page=2) gives the real-analytic volume interpolation in these \(u\) coordinates, agreeing with the true volumes at the actual hyperbolic partial or complete fillings. Composing it with \(u(x,y)\) gives a real-analytic function \(V(x,y)\) on an open real neighborhood of zero. Its values at \((0,0),(0,1/q),(1/k,0),(1/k,1/q)\), for sufficiently large nonzero integers in the displayed inverses, are respectively \(\operatorname{Vol}N,\operatorname{Vol}N_q,\operatorname{Vol}E(c_k),\operatorname{Vol}W(k,q)\). Nothing is inferred from a volume attached to a nonintegral coefficient except regularity of this auxiliary function.

## 2. Vanishing first derivatives on both axes and uniform negative second derivatives

Fix any sufficiently large integer \(q\ne0\) and use the true partial hyperbolic parent \(N_q\). Its own marked two-cusp [Neumann–Zagier 1A, physical p. 1](https://people.mpim-bonn.mpg.de/zagier/files/doi/10.1016/0040-9383%2885%2990004-7/fulltext.pdf#page=1) gives
\(V(1/k,1/q)-V(0,1/q)=O_q(k^{-2})\) as \(|k|\to\infty\), using exactly the outer slopes \((1,\pm k)\) in that **fixed** parent. Because the real derivative of the analytic \(V\) exists at \(x=0\), this reciprocal sequence already proves \(V_x(0,1/q)=0\). Then the analytic function \(y\mapsto V_x(0,y)\) vanishes identically on an interval about zero, since \(1/q\) accumulates at zero through genuine integer surgeries. For fixed sufficiently large integer \(k\ne0\), apply 1A instead to the true one-cusped \(E(c_k)\), filling its actual middle torus at \((1,q)\); this proves \(V_y(1/k,0)=0\), and the same analytic identity argument gives \(V_y(x,0)=0\) for all sufficiently small real \(x\). No uniform bound on the errors in these individual parents was assumed.

At \((0,0)\) itself, use 1A in the one fixed three-cusp \(N\). With the middle parameter \(\infty\), the two actual normalized cusp quadratics give \(V(0,0)-V(1/k,0)=C_x k^{-2}+O(|k|^{-3})\), where \(C_x=\pi^2(Q_-(0,1)^{-1}+Q_+(0,1)^{-1})>0\). With the two actual outer parameters \(\infty\), it gives \(V(0,0)-V(0,1/q)=C_y q^{-2}+O(|q|^{-3})\), with \(C_y=\pi^2 Q_a(0,1)^{-1}>0\). The \(Q_j\) here are the actual horotorus length-square divided by its area in \(N\), not the variable quadratics from the preceding partial parents. Since the first derivatives vanish, these subsequential limits identify the real second derivatives as \(V_{xx}(0,0)=-2C_x\) and \(V_{yy}(0,0)=-2C_y\).

Continuity now yields a closed small real rectangle about zero and a constant \(c>0\) on which \(V_{xx}\le-c\) and \(V_{yy}\le-c\). For each fixed \(y\) in this rectangle, \(V_x(0,y)=0\) and integration of \(V_{xx}\) shows that \(V(\epsilon t,y)\), as a function of \(t>0\) in the rectangle, has derivative at most \(-ct\), for either sign \(\epsilon\). Consequently the volume gain when \(x=\epsilon/n\) moves to \(\epsilon/(n+1)\) is at least
\[
             \frac c2\left(\frac1{n^2}-\frac1{(n+1)^2}\right)
             \ \ge\ \frac{c}{4n^3}.
\]
This is uniform in the real \(y\) of the box, so gives the first claimed bound for \(q=\infty\) and all sufficiently large \(|q|\). The identical integration in \(y\) yields the second bound in the full late grid, uniformly in both signs of the original \(k\). Finally, there are only finitely many remaining signed nonzero unit denominators. At each, the [independent fixed-parent strict finite-difference proof](poincare-r03-one-actual-fixed-collar-twist-ray-gives-pairwise-distinct-exteriors-and-fixed-reciprocal-fillings.md) has positive leading coefficient \(2C_q n^{-3}\) and an \(O_q(n^{-4})\) error for both signs of \(k\). Enlarge \(K\) and decrease \(b>0\) over these finitely many thresholds and positive coefficients to finish the uniform estimate. Thus the two-axis conclusion uses actual uniform local control from \(N\), not differentiation of separate fixed-parent error terms.
