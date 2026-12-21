# R125: Three off-axis marks together with the four arms of a hyperbolic cross

## Result and scope

In the curvature \(-1\) hyperbolic plane, let \(O\) be the origin, and put \(X_\pm,Y_\pm\) at distance \(1\) on the four signed arms of two perpendicular geodesics. Put \(D_i\) at polar radius \(r_i\) and angle \(\arccos c_i\) measured from \(X_+\), in the positive \(Y\) half-plane. We take
\[
 (r_1,c_1)=(1/5,1/\sqrt2),\qquad r_2=1/5,\qquad c_3=3/10,
\]
and specify \(c_2\simeq-0.7699961954241,\ r_3\simeq0.1789938288399\) by the exact root below. These eight marks have **all 28 distances** in one spectral realization, using the same finite field in both relative selections and the final point attachments. This is a tuned finite configuration. It is not an extension of a frozen R123 full-price system, a closure theorem for arbitrary convex gluing, or a realization of the full hyperbolic plane. The finite geometry is interval-certified, not formalized in Lean.

Define
\[
 H(r,s,z)=\operatorname{arcosh}(\cosh r\cosh s-z\sinh r\sinh s),
 \qquad k=2-H(1,1,0).
\]
Thus \(H\) is the hyperbolic distance where \(z\) is the cosine of the angle at \(O\).

## 1. One Euclidean precursor for the six marks \(O,X_\pm,D_1,D_2,D_3\)

In the old plane put \(O=(0,0)\) and the two \(X\)-gates \(P_\pm=(\pm t,0)\). For a mark \((r,c)\), write
\[
 b_\pm=1+r-H(r,1,\pm c), \quad B=b_++b_-, \quad
 \rho=\frac B2+\frac{b_+b_-}{2t-B},\quad
 x=\frac{(b_+-b_-)(2(t+\rho)-B)}{4t},\quad
 y=\sqrt{\rho^2-x^2}.
\]
Put \(Q=(x,y)\) and \(\lambda=r-\rho\). These formulas result from requiring the cap distances to be \(t+\rho-b_\pm\): their squared difference determines \(x\); their squared sum determines \(\rho\). With both cap distances positive, the squared identities give the exact distances without a sign ambiguity. For each of the three inputs denote the resulting data by \((Q_i,\rho_i,\lambda_i)\).

Let \(F=(F_{12},F_{13},F_{23})\) in the variables \((t,c_2,r_3)\), where for \(i<j\),
\[
 F_{ij}=\lVert Q_i-Q_j\rVert+\lambda_i+\lambda_j
  -H\bigl(r_i,r_j,c_ic_j+\sqrt{1-c_i^2}\sqrt{1-c_j^2}\bigr).
\]
Use the cube of radius \(10^{-9}\) in the infinity norm, centered at the exact decimal tuple
\[
 x_0=(0.766464403969957,-0.7699961954241038,0.17899382883989987).
\]
The checker uses the rational matrix
\[
 C=\begin{pmatrix}
 48.60798872&4.01057037&-14.39814514\\
 -938.02577302&-299.35556641&1074.70122574\\
 392.14322426&-133.48499185&-116.156525
 \end{pmatrix}
\]
and proves \(\lVert CF(x_0)\rVert_\infty<2.10\cdot10^{-13}\) and \(\sup\lVert I-C\,DF\rVert_\infty<8.25\cdot10^{-5}\) on the box. Therefore \(x\mapsto x-CF(x)\) is contractive and maps this box into its interior. The derivative bound also makes \(C\,DF(x)\) invertible, hence \(C\) invertible. The unique fixed point in the box is an exact zero of \(F\). Here \(0<t<1\), \(y_i>0\), and
\(\lambda_1>2.74367\cdot10^{-5}\), \(\lambda_2>3.5783\cdot10^{-7}\), \(\lambda_3>1.87762\cdot10^{-4}\).
Appending \(1-t\) at each \(X\)-gate and \(\lambda_i\) at each \(Q_i\) would already give the six-mark metric. We **do not append any tails yet**: both \(Y\) selections must take their physical probes from one common Euclidean plane.

## 2. The two finite fold controllers

For \(Y_\epsilon\), where \(\epsilon=+1\) or \(-1\), use local coordinates \((x,-\epsilon y)\) relative to the original plane. Set
\[
 (s_+,d_+)=(0.98,0.32),\qquad
 (s_-,d_-)=(0.9999731761658691,0.06465868826996997).
\]
In either local chart put \(A=(0,-d)\) and place the physical preimage of the new label at \(Z=(0,s-2d)\). The desired cap distances to the old foci \(P_+,P_-,Q_1,Q_2,Q_3\), written \(F_i\) in these local coordinates, are respectively
\[
 L_+=L_-=s+t-k,\qquad
 L_{Q_j}=H(r_j,1,\epsilon\sqrt{1-c_j^2})-(1-s)-\lambda_j .
\]
The center and apex distances are \(s\) and \(s-d\).

For each of the five old foci \(F_i\), consider the ellipse
\[
 \mathcal E_i:\quad E_i(p):=\lVert p-F_i\rVert+\lVert p-Z\rVert=L_i .
\]
Choose the lower-branch point \(q_i\) on this ellipse with abscissa in the following table. All entries are exact decimals.
\[
\begin{array}{c|rr}
 &Y_+\text{ copy}&Y_-\text{ copy}\\\hline
 P_+&0.49581374933080324&0.693913620907852\\
 P_-&-0.4889858795566491&-0.6773738853873279\\
 Q_1&0.10522562924234724&0.10999054167153158\\
 Q_2&-0.11383361098474713&-0.1231093090284976\\
 Q_3&0.04051350218141181&0.03943049245244614
\end{array}
\]
For replication, the lower branch and its derivative are elementary. Write \(m=(F_i+Z)/2\), \(u=(F_i-Z)/\lVert F_i-Z\rVert\), \(v=J u\) with \(J\) rotation by \(+\pi/2\), and \(a=L_i/2,\ b=\sqrt{L_i^2-\lVert F_i-Z\rVert^2}/2\). Put \(U=au,\ V=bv,\ R_x=\sqrt{U_x^2+V_x^2}\),
\[
 \beta=\frac{U_xU_y+V_xV_y}{R_x},\quad \gamma=\frac{ab}{R_x},
 \quad p=\frac{x-m_x}{R_x}.
\]
The ordinate and graph derivative are
\[
 m_y+\beta p-\gamma\sqrt{1-p^2},\qquad
 \frac{\beta+\gamma p/\sqrt{1-p^2}}{R_x}.
\]
These follow by expressing the ellipse as \(m+U\cos\theta+V\sin\theta\) and solving for the two branches at fixed \(x\). The checker verifies every radical is strictly positive.

Let \(K_\epsilon=\operatorname{conv}\{A,q_1,\ldots,q_5\}\). Include the horizontal line through \(A\) as row zero and the lower tangent to \(\mathcal E_i\) at \(q_i\) as row \(i\). If row \(i\) is \(y=\ell_i(x)\), the checker verifies all 30 off-diagonal slacks \(\ell_i((q_j)_x)-(q_j)_y\) (with \(q_0=A\)) are strictly positive: more than \(6.65\cdot10^{-7}\) in the positive local selection and \(1.294\cdot10^{-6}\) in the negative one. Thus \(K_\epsilon\) lies in the lower half-plane of every row. Also \(F_i,Z\) lie strictly above row \(i\), with all vertical slacks greater than \(0.0812\).

For \(p\in K_\epsilon\), the convex gradient inequality for \(E_i\) at \(q_i\) gives \(E_i(p)\ge E_i(q_i)=L_i\): the lower half-plane is the outward half-plane of the ellipse at that contact. Equality is attained at \(q_i\). This is valid even though \(q_i\) is an exposed vertex of the controller. In particular the reflected segment is not a fictitious affine line: \(F_i,Z\) lie strictly on the same exterior side of the supporting line, and \(\nabla E_i(q_i)\) is the sum of the two nonzero unit arrival vectors. Their tangent components cancel and their normal components have the same positive magnitude. Reflecting \(Z\) through that line turns \(F_i q_i Z\) into a straight segment with \(q_i\) strictly between the endpoints. The two arms are nonzero and the crossing belongs to \(K_\epsilon\).

For the center, \(K_\epsilon\subseteq\{y\le-d\}\) with \(A\) in the controller. Reflect \(Z\) in \(y=-d\) to \((0,-s)\). The triangle inequality gives length at least \(s\) for every route from \(O\) through this lower half-plane to \(Z\), with equality at \(A\). Also \(|Z-A|=s-d>0\). Thus every prescribed route is an exact minimum over \(K_\epsilon\).

## 3. One spectral point, not two separately priced folds

Predeclare in one Euclidean physical host the old labels, both six-vertex controllers (including their apices), and both physical folded \(Z\)-labels. Each selection uses one abstract copy of its \(Z\); the controller labels themselves are shared. The pure Euclidean prices of the initial physical host are exact. Apply [Chessa v4, Theorem 23](https://hexagonmath.org/pdf/2612.02196v4) to the seven required mixed wires for each selector (five old foci, \(O\), and the corresponding \(A\)). It gives joint asymptotic twist rates from the seven exact minima just proved; its minimization over the convex hull does not demand a positive-length face at a contact. The apex wire is a shared-controller leg and has its direct Euclidean price.

Use the same-field relative extraction detailed in [R123](R123-seven-marks-two-off-axis-directions.md#one-price-witness-not-two-separate-choices), using [Chessa 2612.04680 v1, §§6.1–6.3, Lemmas 9–11](https://hexagonmath.org/pdf/2612.04680v1#page=12) and the joint product as in Chessa v4. In the first selection preserve all full physical-host prices and add \(W_+\). In the second, the old host includes \(W_+\); preserve this **full** old price table. The mixed slots for the second selector all lie in the retained original flat; \(W_+\) has dimension \(1\) in these mixed tests. Thus the planar theorem is used only on the actual flat and the relative extraction uses the actual old width, not the width of a fictitious Euclidean realization of the enlarged host. This is the same finite composition as in R123. No simultaneous two-permutation equality is assumed.

For each sign, the selected equalities
\(d(O,W_\epsilon)=s_\epsilon\), \(d(A_\epsilon,W_\epsilon)=s_\epsilon-d_\epsilon\), and \(d(O,A_\epsilon)=d_\epsilon\) force \(A_\epsilon\in[O,W_\epsilon]\) in the CAT(0) spectral hull. In global physical coordinates \(A_+=(0,+d_+),A_-=(0,-d_-)\) are on opposite sides of \(O\) in the retained original flat. Hence the two cap geodesics concatenate with angle \(\pi\); local-to-global gives \(d(W_+,W_-)=s_++s_-\).

Finally use the genuine point-gluing theorem [Grenfell, Theorem 10.1](https://hexagonmath.org/pdf/2612.03435v1) to attach intervals of lengths \(1-t\) at \(P_\pm\), \(\lambda_i\) at \(Q_i\), and \(1-s_\pm\) at \(W_\pm\), preserving the old geometry and its prices up to the shared physical normalization. The seven tails are positive. The initial six marks account for 15 distances, the two new \(Y\) marks contribute twelve more, and their mutual axial length is \(2\). This gives all 28 exact hyperbolic distances at one common scale in a single spectral point.

The [canonical BigInt interval replay](../experiments/atg-r125-three-off-axis-full-two-fold-q54.mjs) uses only outward rational bounds, with scale \(10^{54}\); it proves strict geometric inequalities and contraction bounds. The exact equalities follow from the fixed point, ellipse, and geodesic arguments, not from residual intervals that contain zero.

An [independent controller construction](../experiments/atg-r125-three-off-axis-both-controller-IVT-q54.mjs) uses minimum continuity under a moving convex hull to add the third off-axis wire in each fold while keeping five mandatory contacts. It uses the same certified planar calibration, but not the ellipse-tangent controllers above.
