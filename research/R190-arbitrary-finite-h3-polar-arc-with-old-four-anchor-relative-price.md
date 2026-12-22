# Arbitrarily many H³ polar-arc tips with four genuine old anchors in one relative price

Fix a finite field admitted by R185 and an already genuinely compatibly priced old \(\mathbb H^2\times_2 H\) with a wide real Hilbert factor. Let o be any point of its actual unscaled old base, and fix a genuine old geodesic through o. For **any finite** distinct real numbers \(s_1,\ldots,s_m\), there is an exact curvature-\(-1\) H³ distance roster under one relative price retaining the **entire given old product price**, as follows:

* Four old target anchors are the actual old geodesic marks at \(\pm r_1,\pm r_2\), with two distinct positive radii to be chosen.
* In the target complete H² plane perpendicular to that geodesic through o, the m new labels have common actual polar radius \(\tau\) and angles \(\theta_i=s_i/\sinh\tau\) about the direction of an old-base normal.
* All old/old, old-anchor-to-tip and tip/tip distances are exact. All tips are genuine fresh marks in one registered pure product, outside the old native product.

Here **first** take a sufficiently large \(\tau\) depending on the finite arc roster, **then** an old radius r sufficiently large for that \(\tau\), then choose \(r_1,r_2\) close to that r. This does not give arbitrary prescribed old radii, a fixed target arc with all meshes, or center-to-tip target distance wires. For \(m\ge3\) the tips and old anchors span the target H³ because 3 distinct points of a genuine circle in its H² plane are not geodesically collinear, and the old line is perpendicular to that plane.

## 1. Strict limiting Gram and bounded real circumradii

Use the exact H² polar formula within the perpendicular plane, and set \(\mathcal F(v)=\operatorname{arsinh}(\sqrt v)^2\). The squared tip table is
\[
 \Delta^\tau_{ij}
 =4\mathcal F\left(\sinh^2\tau\,
               \sin^2\frac{s_i-s_j}{2\sinh\tau}\right)
 \ \longrightarrow\
 \Delta^\infty_{ij}=4\mathcal F\left((s_i-s_j)^2/4\right)
\]
entrywise as \(\tau\to\infty\). The limiting table is **strictly conditionally negative** on nonzero real coefficients summing to zero. Here is a direct proof, without relying on an unspecified general circle-kernel theorem. Differentiation and integrating the derivative of arsinh give
\[
 \mathcal F'(v)=\frac{\operatorname{arsinh}\sqrt v}{\sqrt v\sqrt{1+v}}
 =\int_0^1 (1+v)^{-1/2}(1+t^2v)^{-1/2}\,dt .
\]
The formula extends at zero. The elementary gamma integral for \((1+cv)^{-1/2}\) (c≥0) writes this as a positive Laplace mixture \(\int e^{-a v}\,d\mu(a)\) with probability mass on \(a>0\): one can use \(a=A+t^2B\), with independent shape-\(1/2\), rate-1 gamma variables \(A,B\), and independent uniform t. In particular \(A>0\) almost surely. Integrating from zero gives \(\mathcal F(v)=\int (1-e^{-av})\,d\mu(a)/a\); each integrand is at most v, so the finite quadratic sums are justified.

For each a>0, the Gaussian matrix \(\big(e^{-a(s_i-s_j)^2/4}\big)\) is strictly positive definite on this distinct finite roster. Indeed factor out \(e^{-a s_i^2/4}\) on rows and columns, and expand \(e^{a s_i s_j/2}\). Its quadratic form is a positive sum of squares of the weighted moments \(\sum_i c_i e^{-a s_i^2/4}s_i^k\); vanishing of the first m moments forces \(c=0\) by the Vandermonde determinant. Thus whenever \(\sum_i c_i=0\) and \(c\ne0\), the constant part of \(\mathcal F\) cancels and the negative integral of these positive Gaussian quadratic forms is strictly negative. This proves the claim.

For \(m\ge2\), take the anchored Euclidean Gram
\[
 Q^\tau_{ij}=\tfrac12(\Delta^\tau_{i1}+\Delta^\tau_{j1}-\Delta^\tau_{ij}),
 \qquad 2\le i,j\le m .
\]
At the limit it is strictly positive definite by the preceding conditional sign (append \(c_1=-\sum_{i\ge2}c_i\)). Hence \(Q^\tau\) is strictly positive definite for sufficiently large \(\tau\). Realize it by independent actual vectors \(v_2,\ldots,v_m\), with \(v_1=0\). Their circumsphere center is the unique vector in their span satisfying \(\langle c,v_i\rangle=\|v_i\|^2/2\). Its squared radius is \(d^{\mathsf T}(Q^\tau)^{-1}d\), \(d_i=Q^\tau_{ii}/2\). In particular the radii are **uniformly bounded** for all sufficiently large \(\tau\) by some finite \(M\) depending only on the finite \(s_i\) roster. No positivity condition for an infinite collection or arbitrary scale is used here. For \(m=1\) use the one zero vector and radius zero.

## 2. The old registered fibre can supply the necessary common physical tip norm

Use the actual relative fibre attachment and the divided-difference radial parameters \(h(\tau),z(\tau)\) of the [two-ring relative theorem](R190-two-concentric-h3-anchor-circles-and-two-same-foot-tips.md). At the equal-radius diagnostic \(r_1=r_2=r>0\), for \(D=D(r,\tau)=\operatorname{arcosh}(\cosh r\cosh\tau)\) the exact diagonal formulas are
\[
     h_{\rm diag}=D\coth D\,\tanh r-r>0,\qquad
     z_{\rm diag}=D\sinh\tau/\sinh D>0 .
\]
For each fixed \(\tau>0\), \(h_{\rm diag}\to\log\cosh\tau\) as \(r\to\infty\): \(D=r+\log\cosh\tau+O(e^{-2r})\) and \(\coth D\,\tanh r=1+O(e^{-2r})\). Choose \(\tau\) sufficiently large that the positive Gram and its finite uniform radius bound hold and \(\log\cosh\tau>M+1\). Next take a sufficiently large finite r so that \(h_{\rm diag}>M\). Next take **distinct** \(r_1,r_2\) sufficiently close to that r. The true divided differences and positive square root are continuous through equal radii, so the actual fitted parameters have \(h>M,\ z>0\), and satisfy exactly
\[
                 \sqrt{(r_j+h)^2+z^2}
                   =\operatorname{arcosh}(\cosh r_j\cosh\tau),\quad j=1,2 .
\]
No large-radius asymptotic equality has been used as a pricing equality.

Center the true finite Hilbert tip vectors of §1 at their common circumcenter. Their norm is their real common radius \(R_\tau\le M\). Append to every vector the same coordinate \(\sqrt{h^2-R_\tau^2}\) in one new normal direction. This preserves every mutual distance and gives a single finite real Gram placement \(V_i\) of common norm h in the old factor perpendicular to one selected axial unit direction \(e_0\). A wide H supplies these finitely many actual dimensions.

## 3. One relative book and all genuine target wires

In the old P use the actual decomposition with factor axis \(\mathbb R e_0\) and transverse base \(\mathbb H^2\times e_0^\perp\). The proven R185 complete Euclidean-fibre relative gluing adds one registered pure copy over the literal axis at \((o,0)\) in that transverse base, retaining the whole old P with its original full price. Use the actual new tips \((o,z e_0+V_i)\) in that one pure page. They are truly new because \(h>0\) is their positive true distance to the shared fibre in the intrinsic book.

In the target hyperboloid, every H³ tip at radial distance \(\tau\) in that perpendicular plane has first spatial component zero along the old geodesic; the two old anchor radii thus have true mixed distances \(\operatorname{arcosh}(\cosh r_j\cosh\tau)\) independent of any angles. The actual book formula yields the very same \(\sqrt{(r_j+h)^2+z^2}\) to both old signs at each radius. The old anchors have their native H² distances; the fresh pure axial coords are all z, so the \(V_i\) distance table supplies all exact tip-to-tip rows. The old P and the fresh page's inherited full price are retained together. The construction does not assign the old center-to-tip wire to its target value \(\tau\); the choices above depend on the finite roster and do not assert a fixed cofinal H³ continuum.

**Review status.** Independent review passed on the strict limiting Gram, bounded circumradii, order of choosing radii, and one relative registered fibre price. Not Lean-formalized.
