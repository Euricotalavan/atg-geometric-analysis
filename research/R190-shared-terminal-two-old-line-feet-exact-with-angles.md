# One actual new terminal for two old feet, with both initial angles and the terminal angle

Fix an admitted field. Let \(P=B\times_2 H\) be a genuinely compatibly priced product, with \(B\) complete CAT(0), one actual complete base line \(L\), and \(\dim H\ge3\) (the wide admitted product suffices). Its full old price is arbitrary; no invariance of that old price is assumed. Set \(A_\pm=(\pm1,0)\) in the old \(L\times H\). In a target curvature-\(-1\) hyperbolic plane, take the points at signed coordinates \(\pm1\) on a geodesic and the point \(Q_T\) at perpendicular Fermi height \(T>0\) above its middle.

For all sufficiently small positive \(T\), there is one relative price retaining the entire old \(P\) and one actual new point \(Q\) with the two exact selected distances
\[
 d(A_+,Q)=d(A_-,Q)=d_{\mathbb H^2}((1,0),Q_T).
\]
Both actual routes have the target initial tangential component along the old true line, and their actual angle at the common new \(Q\) equals the hyperbolic angle at \(Q_T\). They enter \(Q\) along distinct nonzero last arms in **one registered fresh pure product**, without a common point-glued tail. If \(L\subset B\) is in a smooth native Hadamard plane, the initial angles to all actual directions tangent to that base also match those of the hyperbolic Fermi triangle under the natural identification. Other old-to-\(Q\) distances are unassigned. This is not a common terminal phase plane, and the theorem is not an arbitrary roster result.

## 1. True pure coordinates and exact length

Put \(r=1,\ D=\operatorname{arcosh}(\cosh r\cosh T)\), and
\[
 k=\frac{\cosh T\sinh r}{\sinh D},\qquad
 \lambda=\frac{\sinh T}{\sinh D},\qquad
 \sigma=\frac{\sinh r}{\sinh D}.
\]
The actual initial tangential speed of the unit hyperbolic leg toward its center is \(k\); \(k^2+\lambda^2=1\). At the target apex the cosine of the angle between the legs is \(1-2\sigma^2\) by the hyperbolic cosine rule and \(\cosh(2r)-1=2\sinh^2r\). In a true three-dimensional factor subspace take orthonormal \(e_1,e_2,e_3\). Let
\[
 u_+=e_1,\quad u_-=\cos\delta\, e_1+\sin\delta\,e_2,\quad U=H_0 e_3+\eta e_2,\quad Z=(0,U).
\]
The scalar \(H_0>0\) will move near the symmetric value fixed below; \(\delta,\eta\) will be small positive numbers. The desired initial directions from the old \(A_\pm\) in the actual Euclidean flat \(L\times H\) are \(v_\pm=(\mp k,\lambda u_\pm)\). Since the factor direction is orthogonal to all old base tangents, these have the stated angles. Define the true gate positions
\[
 a_i=\frac{D^2-r^2-\|U\|^2}{2(D-rk-\lambda\langle U,u_i\rangle)},\qquad
 b_i=D-a_i,\qquad
 W_i=A_i+a_i v_i .
\]
On the branches below \(a_i,b_i>0\). The exact identity \(\|Z-W_i\|^2=(D-a_i)^2\) follows by expanding in this real flat, so each real pure arm is positive and totals exactly D. For each i let \(d_i=(A_i-W_i)/a_i=-v_i\) and \(e_i'=(Z-W_i)/b_i\) be the unit two outward arms in one folded chart. Write \(N_i=(d_i+e_i')/2\) and \(J_i=(e_i'-d_i)/2\), which are orthogonal.

## 2. Terminal angle and a strict support baseline

At \(\delta=\eta=0\), both \(a_i\) are \(a=(D^2-r^2-H_0^2)/(2(D-rk))\). Both gates have the same tag, signed line coordinates \(\pm s\) with \(s=r-ka\). The actual angle at folded \(Z\) has cosine \(1-2(s/(D-a))^2\). To match the hyperbolic angle choose
\[
 a_*=\frac{r-\sigma D}{k-\sigma},\qquad
 H_*^2=D^2-r^2-2a_*(D-rk),\qquad H_*>0 .
\]
For small positive T these formulas lie strictly inside \(0<a_*<\min(D,r/k)\), \(H_*^2>0\), and \(kD>r\). Here is an analytic verification. Write \(c=\coth 1\in(1,\sqrt2)\), the upper bound following from \(e^2>6>3+2\sqrt2\). The expansions in \(T^2\) at fixed \(r=1\) give
\[
 \begin{split}
 D&=1+\tfrac12 cT^2+O(T^4),\\
 k&=1-\tfrac12(c^2-1)T^2+O(T^4),\\
 \sigma&=1-\tfrac12 c^2T^2+O(T^4).
 \end{split}
\]
Therefore \(a_*\to c^2-c\in(0,1)\), \(H_*^2/T^2\to c^2(2-c^2)>0\), and \((kD-r)/T^2\to(1+c-c^2)/2>0\). These limits also give \(s>0\) and positive denominators. The true average normal \(N_i\) has outward signed base component of magnitude \((kD-r)/(2(D-a_*))>0\) at the baseline. Because the two gate tags agree there, this gives
\[
 \langle N_i,W_{-i}-W_i\rangle
 =-2s\,(kD-r)/(2(D-a_*))<0
\]
for each i. In particular the normals are nonzero; the tangents \(J_i\) are also nonzero, for instance their signed base components at the baseline have magnitudes \((k+s/(D-a_*))/2\).

At \(\delta=\eta=0\), the derivative with respect to \(a\) of \(s/(D-a)\) is \((r-kD)/(D-a)^2\ne0\), and \(da/dH_0=-H_0/(D-rk)\ne0\). Thus the cosine has nonzero \(H_0\) derivative at \(H_*\). The ordinary scalar implicit-function theorem solves the exact terminal cosine equation for \(H_0\) near \(H_*\) as \(\delta,\eta\) vary independently near zero. All strict signs above persist. Choose sufficiently small \(\delta,\eta>0\) on this actual branch. Now \(a_+\ne a_-\) because the common positive numerator is divided by two different positive denominators, their difference coming from \(\langle U,u_-\rangle-\langle U,u_+\rangle=\eta\sin\delta>0\). Also \(u_+,u_-,U\) are linearly independent. No selection is made at the symmetric baseline, whose tags are not injective.

## 3. One union controller with injective tags and genuine tangent relays

For each i write \(x_i=\pm r\), \(W_i=(s_i,y_i)\). We seek a single affine function \(f(u)=f_0+\mathcal L(u)\) such that \(s_i=f(y_i)\) and the entire short true \(J_i\) tangent through \(W_i\) lies in its graph. These conditions are explicit. A direction is tangent to this graph iff its base increment minus \(\mathcal L\) of its factor increment vanishes. For the difference of our two unit rays this coefficient is
\[
 \frac{-f(U)}{b_i}-\frac{x_i-f_0}{a_i}.
\]
Thus solve the two scalar equations \(x_i=f_0+\gamma a_i/b_i\) for \(f_0,\gamma\), possible since \(a_+/b_+\ne a_-/b_-\). Assign \(\mathcal L(U)=-\gamma-f_0\) and \(\mathcal L(u_i)=(s_i-f_0)/(\lambda a_i)\); the three independent vectors make this one genuine linear functional. Take the union controller to consist of both \(W_i\) and an actual sufficiently short nonzero pure tangent displacement from each \(W_i\) along \(J_i\). All controller positions lie in \(L\times H\) and inside \(x=f(u)\), so its whole Euclidean convex hull \(K\) has injective tags. At its own tangent point \(\langle N_i,J_i\rangle=0\); the opposite gate and its nearby tangent endpoint retain their strict support signs. Hence \(N_i\) is an actual supporting outer normal to the **whole** K at \(W_i\).

Register one fresh copy of the actual old pure product, folding the above marks identically. In both genuine supplied pages put a short positive normal arm from \(W_i\) along \(N_i/\|N_i\|\). The nearest point on K for each is literally \(W_i\), since this normal and the hull lie entirely in the actual common Euclidean \(L\times H\). The R190 injective-base-line exact capacity theorem and R185 common-controller actual-old-port matching therefore give the sum of normal-arm lengths jointly for both contacts, retaining the old full price and registering **one** entire fresh pure price. The resulting two normal rays at \(W_i\) are truly opposite in the CAT(0) extension. The retained shared short \(J_i\)-tangent is real in both true pure planes, and the standard two-half-plane link argument makes the original oblique arms \(d_i=N_i-J_i\) and \(e_i'=N_i+J_i\) genuinely opposite: in the CAT(1) link, the length-\(\pi\) route between normal rays through \(+J_i\) is shortest, and the length-\(\pi\) local arc from \(e_i'\) through \(+J_i\), then the other normal and \(d_i\), is geodesic. Thus \(A_i\to W_i\to Q\) is an actual geodesic, where **the same one** \(Q\) is the fresh copy of \(Z\). Its length is D. No distinct-controller/per-wire substitution is made.

The two final arms lie in one pure fresh flat with the cosine calibrated in §2, so their actual angle is the target angle. Their bow does not hide a common terminal tail. In fact \(Q\) cannot be anywhere in the old full P: if it were, convexity of the actual old product and uniqueness would force both incoming geodesics to be old product geodesics. Their constant-speed Hilbert components would then give the same terminal tag simultaneously as \(D\lambda u_+\) and \(D\lambda u_-\), which are distinct because \(\delta>0\). This argument does not assume that base geodesics cannot branch after their initial shared subsegments. For a smooth base, the genuine old initial arms have projection \(k\) onto the indicated tangent of L, no other base derivative, and orthogonal factor speed \(\lambda\), giving the stated initial angle assertions.

This fixture is a shared-terminal result with genuine initial and final germs, but it only prescribes the two old-to-terminal wires and their chosen angles. In particular, it does not give the distance from every other old point to Q, nor does it imply the strict R185 30-degree full-line attachment.