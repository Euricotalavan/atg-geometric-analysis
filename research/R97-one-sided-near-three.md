# R97 — A one-sided fourth radius can approach 3

For **each** sufficiently small \(\varepsilon>0\), there is a single scaled spectral point with all 105 distances on the 15-point cross with \(X\) radii \(1,2,3,3+\varepsilon\) and \(Y\) radii \(1,2,3\), with both signed arms and the common center. The [directed replay](../experiments/check-r97-one-axis-near-three.mjs) also checks one explicit value \(\varepsilon=10^{-9}\). The choices may yield different price points for different \(\varepsilon\); the statement is not a simultaneous realization of a radial interval.

Keep the R90 coordinates and its three appropriate focal exits from [R92](R92-fifteen-mark-unequal-cross.md). In the planar chart at \(X=X_3\), let \(e\) be the outgoing unit axial direction and use the ordered frame \((e,\operatorname{rot}_{\pi/2}e)\). Choose \(w\) at exact angle \(0.24611\) radians and \(d_i\) at angles \(0.17181784782,\ 0.15083374886,\ 0.15174888511\). They are unit vectors. Let \(F_1=E_3,F_2=Y_2,F_3=P_3\), with offsets \(\ell_1=|Y_1-E_3|,\ell_2=0,\ell_3=|Y_3-P_3|\) in the respective old registered charts. These satisfy \(h(3,i)-\ell_i=|X-F_i|\).

Put \(T=X+\varepsilon w\), \(B_i=h(3+\varepsilon,i)-\ell_i\), and choose the three contacts
\[
 Q_i=T-\lambda_i d_i,\qquad
 \lambda_i=\frac{B_i^2-|T-F_i|^2}{2(B_i-(T-F_i)\cdot d_i)}.
\]
Let \(a_i=(X-F_i)/|X-F_i|\) and \(\beta_i=\partial_s h(3,i)\). The directed calculation verifies \(\beta_i-a_i\cdot w>0\) and \(1-a_i\cdot d_i>0\). It follows by expansion at \(\varepsilon=0\) that \(\lambda_i>0\), \(\lambda_i<B_i\) for sufficiently small positive \(\varepsilon\), and
\[
 \frac{\lambda_i}{\varepsilon}\ \longrightarrow\
 r_i=\frac{\beta_i-a_i\cdot w}{1-a_i\cdot d_i}.
\]
The contact satisfies the exact equation \(|Q_i-F_i|+|Q_i-T|=B_i\); the strict \(\lambda_i<B_i\) chooses the positive square-root branch.

Use \(K_3=\operatorname{conv}(X,Q_1,Q_2,Q_3)\). After subtracting \(X\) and dividing locations by \(\varepsilon\), its vertices converge to \(0,w-r_1d_1,w-r_2d_2,w-r_3d_3\). The axial normal is \(e-w\), and the three mixed normals converge to \(a_i-d_i\). The checker gives strictly positive support dot products at all other vertices in this limiting polygon, with minimum greater than \(0.0000057273\). Consequently the actual finite support signs persist for sufficiently small \(\varepsilon\). The older two strict supports at \(F_1,F_3\) persist as the new contacts approach \(X\), so those long paths can be specified exactly in the previous folds.

Repeat the R92 extraction, including the new finite folds and the \(Y_1\to Q_1\), \(Y_3\to Q_3\) prescribed wires **before** selecting the earlier prices. In the last fold select the \(Y_2\)-to-tip wire and three short two-sided guards at \(X,Q_1,Q_3\). Their axial and mixed geodesics concatenate by the exact guard equalities. The two single-endpoint copies apply with respective positive outer radii \(3+\varepsilon\) and \(3\); the old origin angle is unchanged and obtuse. This uses the same admitted finite prime fields and geometric price inputs as R92, not an arbitrary price point chosen beforehand.

At the explicit value \(10^{-9}\) the replay verifies the actual ellipse roots, past and new support signs, and that every required short probe fits. In particular it does not rely on double-precision recognition of very small differences. This construction extends one axis only. The [local-controller obstruction](R96-local-frozen-portal-lock.md) explains why two such simultaneously local extensions of the old fixed geometry cannot just be combined.
