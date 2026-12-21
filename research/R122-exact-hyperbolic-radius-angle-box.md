# A two-parameter family of exact six-point hyperbolic tables

Let \(X_\pm,Y_\pm\) be the four signed unit-radius marks on two perpendicular geodesics through \(O\) in the hyperbolic plane of curvature \(-1\). Let \(D\) have radius \(r\) and initial angle \(\phi\) from the positive \(X\)-ray toward the positive \(Y\)-ray. For every
\[
 r\in[.2498,.2502],\qquad c=\cos\phi\in[.7069,.7073],\qquad 0<\phi<\pi/2,
\]
all fifteen wire distances occur in one common-scale spectral configuration. The result is under the planar pricing and same-field hypotheses in [R121](R121-exact-six-mark-hyperbolic-diagonal.md). The spectral point may depend on the two parameters; no single spectral point realizing the union of the configurations is asserted.

## Four off-axis distances

Define, for \(w\) in the positive first quadrant directional range,
\[
 H_\pm(r,w)=\operatorname{arcosh}\big(\cosh1\cosh r\mp w\sinh1\sinh r\big),\qquad
 b_\pm(r,w)=1+r-H_\pm(r,w).
\]
Write \(b_{X,\pm}=b_\pm(r,c)\) and \(b_{Y,\pm}=b_\pm(r,\sqrt{1-c^2})\). In the old planar gate equations of R121, use
\[
 B=b_{X,+}+b_{X,-},\quad C=b_{X,+}^2+b_{X,-}^2,\quad
 t_Y=\frac{k(t_X-k/2)}{t_X-k},\quad
 \rho=\frac{t_XB-C/2}{2t_X-B},
\]
\[
 \xi=A(b_{X,-},t_X),\quad \eta=-A(b_{Y,+},t_Y),\quad
 A(b,t)=1-b/\rho-b/t+b^2/(2t\rho).
\]
The scalar equation is \(G(t_X,r,c)=\xi^2+\eta^2-1=0\). These are the only changes in the old gate setup. The equation for \(\rho\) still forces \(A(b_{X,-},t_X)=-A(b_{X,+},t_X)\). The signs of \(t_X+\rho-b_{X,\pm}\) and \(t_Y+\rho-b_{Y,+}\) are positive, giving the three correct old \(D\) wires rather than just their squares. The positive \(D\) tail is \(r-\rho\).

In the R121 triangle only the second circle radius changes: replace \(\delta\) by \(\rho-b_{Y,-}\) and take the radius \(s+\delta\), with \(s=.99\) as before. The other circle remains radius \(s+t_X-k\). Use the same oriented intersection branch, downward triangle of half-width \(.25\), and horizontal apex support. The two right-edge crossings remain strictly inside the edge, so the R121 reflection identities give all five new wires through precisely this one triangle. Take the controller using [Chessa, version 4, Theorem 23 and Corollary 28](https://hexagonmath.org/2612.02196v4), and attach the five point tails using [Grenfell, Theorem 10.1](https://hexagonmath.org/pdf/2612.03435v1#page=21), as in R121. The older ten wires and the five new ones are exact at the resulting common scale.

## What is certified

The input is a single closed three-variable box, consisting of the displayed \(r,c\) rectangle and \(t_X\in[.79082,.79119]\). The computation is a covering enclosure for **every** input in that box, not a grid or sampled search. At the \(t_X\)-faces, the brackets give, uniformly in \(r,c\),
\[
 G(.79082,r,c)<-.00003295,\qquad G(.79119,r,c)>.00003838,
 \qquad \partial_{t_X}G>.47723711.
\]
This yields a unique exact interior root for each parameter pair. The branch is smooth locally by the implicit function theorem, and the unique branches agree on overlaps. This smoothness refers only to the Euclidean certificate data, not to the chosen spectral points.

The checker also encloses the \(D\) tail above \(.00087639\), the positive reflection denominator \(s-q\) above \(.00330887\), and the two right-edge contact abscissas in \((.18479058,.24388958)\) and \((.00844577,.02199488)\), respectively. It checks all remaining circle, height, and positive-tail conditions explicitly.

The checker uses outward integer interval arithmetic at scale \(10^{54}\). Every smooth expression carries an interval for its value on the box, an interval for its value at a rational center, and intervals for all three partial derivatives on the box. The value interval is tightened by intersecting it with the centered mean-value enclosure
\[
 f(\mathbf x_0)+\sum_i[\partial_i f]_{\rm box}\,([x_i]_{\rm box}-x_{0i}).
\]
This is valid by integration along a straight segment in the input box. The derivative updates are the ordinary product, quotient, and chain rules; the derivatives for \(\cosh\) and \(\operatorname{arcosh}\) are evaluated on positive branches with denominators checked. The same mean-value enclosure with the third coordinate difference fixed gives the two uniform face bounds. Exact cosh bounds use a positive Taylor series with a geometric remainder; arcosh bounds are obtained by monotone inversion. The finite arithmetic checker [`atg-r122-off-axis-two-parameter-box-q54.mjs`](../experiments/atg-r122-off-axis-two-parameter-box-q54.mjs) does not use a root approximation as a metric equality or assert Lean formalization.
