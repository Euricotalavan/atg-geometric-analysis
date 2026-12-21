# R98 — Both axes can take a fourth radius just above 3

**Theorem.** In curvature-\(-1\) hyperbolic space, take the origin and the signed sites of radii \(1,2,3,3+\varepsilon\) on two perpendicular axes. For **every sufficiently small positive** \(\varepsilon\), the resulting 17 sites have all 136 distances in a single scaled tensor spectral point, under the same geometric price inputs and admitted finite prime fields as [R90](R90-thirteen-mark-cross.md).

Each \(\varepsilon\) gets its own selected price point. No explicit upper endpoint of the interval, fourth radius 4, simultaneous continuum, or whole-plane embedding is asserted here. A separate exact check below covers the explicit fourth radius 3.000001.

## 1. Give the earlier controller an edge on which a contact can slide

Use R90's first chart and the same rational \(U,V,t_X,t_Y\), its circle branch, and its first three controller angles. In the registered \(AB\) frame of R90, replace the second-stage angles by the following exact rational degrees:
\[
  W-C:348.54666^\circ,\qquad
  \text{reflected-contact ray for }P_1:174.54909^\circ,\qquad
  \text{ellipse phases for }P_2,P_3:100.22196^\circ,\ 93.34795^\circ .
\]
Here \(X=X_3\) and \(Y=W=Y_3\). Recompute all contact loci with exact R90 formulas. The first reflection lies inside its intended finite edge; all earlier strict support tests still hold.

Write \(G_3\) for the outward normal at \(P_3\) of the \(X,Y\) distance-sum ellipse. Take the unit tangent \(e\) obtained by rotating \(G_3/|G_3|\) clockwise by a quarter turn. Enlarge the second shared controller by \(P_3\pm .001e\). Every other original support test has strictly positive dot product with these two new vertices (by the certificate below); at \(P_3\) the two new dots vanish exactly, by tangency. Thus all the original desired distances remain exact. The segment through \(P_3\) is an exposed supporting edge, and both unfolded points \(X,Y\) are strictly on its exterior side.

Write \(\mathcal R\) for reflection across this supporting line. For all \(p,q\) sufficiently close to \(X,Y\) in their respective charts, the old cross-controller detour is
\[
 D(p,q)=|\mathcal R(p)-q|.
\]
Indeed reflection gives a lower bound for every route via any point of the enlarged controller, which lies on the opposite side. The reflected straight line crosses the relative interior of the tangent edge at the baseline, by ellipse tangency. Its crossing stays in the interior for all sufficiently close \(p,q\), and supplies the exact route. This removes the strict-vertex lock of [R96](R96-local-frozen-portal-lock.md).

## 2. Calibrate each positive arm exactly

At either terminal \(A=X\) or \(A=Y\), use the orthonormal frame whose first direction is the old outgoing axial direction \(e_A\), with positive quarter-turn as the second. Choose the following unit vector directions in that frame, in exact degrees:
\[
\begin{array}{c|rrrr}
 & w & d_1 & d_2 & d_3\\ \hline
 X &14.0989284 &9.9596081&8.6037419&8.6239712\\
 Y &13.8662872 &10.2035655&8.447419&\theta
\end{array}
\]
The slider \(\theta\) runs over the closed interval \([8.1943372,8.1945372]\).

Let \(b_i(p)\) be the old distance profile from the opposite-axis site of radius \(i\) to the point \(p\) near \(A\). These profiles are intended exact mixed wires in the earlier relative selection. At \(X\) the first two are a fixed tail through \(E_3\) plus the last planar leg, and the direct \(Y_2\) distance. At \(Y\) the first two use the fixed contacts \(P_1,P_2\), including the earlier reflected \(X_1\) path for \(P_1\). Their strict support conditions persist locally. The third profile at each terminal is \(D(\cdot,Y)\) or \(D(X,\cdot)\), respectively. In particular all three profiles are smooth, with unit gradients \(g_i\) at \(A\). At \(X\) their directions are from \(E_3,Y_2,\mathcal R(Y)\); at \(Y\) from \(P_1,P_2,\mathcal R(X)\).

Put the new folded tip at \(A+\varepsilon w\). Set the contact at \(p_i=A+\varepsilon(w-\lambda_i d_i)\), with \(\lambda_i\) chosen to solve
\[
 b_i(p_i)+\varepsilon\lambda_i=h(3+\varepsilon,i).
\]
After dividing the difference by \(\varepsilon\) this equation extends smoothly at zero. With \(\beta_i=\partial_s h(3,i)\), its exact limiting root is
\[
 \lambda_i(0)=\frac{\beta_i-g_i\cdot w}{1-g_i\cdot d_i}.
\]
Both numerator and denominator are uniformly positive; the latter is the derivative with respect to \(\lambda_i\) at zero. The implicit-function theorem, on the compact slider interval, therefore gives positive finite roots for all sufficiently small \(\varepsilon>0\), continuously in \(\theta\), with convergence to the limiting roots uniform. Equivalently the equations are exact Euclidean ellipse-ray equations in their local smooth profiles.

Each cap's controller is the convex hull of \(A\) and its three contacts. The limiting support normals, after dividing position differences by \(\varepsilon\), are \(e_A-w\) at \(A\) and \(g_i-d_i\) at \(p_i\). The [directed certificate](../experiments/check-r98-seventeen-limits.mjs) verifies the old chart constraints, tangent geometry and strict limiting support. In the \(X\) cap the minimum is above \(9.935\times10^{-8}\); in the \(Y\) cap it is above \(2.752\times10^{-7}\) uniformly across 64 closed slider cells. All strict inequalities persist for small positive \(\varepsilon\), including for the extra guards below whose old directions differ infinitesimally from the calibrated old directions.

## 3. Tune the last mixed distance

Let \(r,s\) be the third contacts of the \(X,Y\) caps. The candidate new cross distance equals the two terminal legs plus \(D(r,s)\). The terminal legs cancel from its error after using both exactly calibrated one-arm distances. Its error is therefore precisely
\[
 D(r,s)-D(r,Y)-D(X,s)+D(X,Y)
 -
 \bigl[h(3+\varepsilon,3+\varepsilon)-2h(3+\varepsilon,3)+h(3,3)\bigr].
\]
Let \(\xi,\eta\) be the two limiting scaled displacements of \(r,s\). The first rectangle divided by \(\varepsilon^2\) converges to the mixed Hessian of \(D\) on \(\xi,\eta\), uniformly: express it as a double integral of the Hessian of the norm along the small rectangle. This avoids needing second-order estimates on either \(\lambda_i\). Equivalently, for
\(F(t,p,q)=|p-P_3-te|+|q-P_3-te|\), set
\[
 \mu=F_{tt}(0,X,Y)>0,\qquad a_X=F_{tp}(0,X,Y)[\xi],
 \qquad a_Y=F_{tq}(0,X,Y)[\eta].
\]
The stationary equation on the tangent edge gives the mixed derivative \(-a_Xa_Y/\mu\), since \(F\) itself has zero direct mixed derivative in \(p,q\). The reflected formula and the stationary calculation agree.

The certificate verifies \(\mu(-h_{st}(3,3))\) is approximately \(5.78510992\times10^{-8}\) and has strict interval separation from both endpoint products: \(a_Xa_Y\) is greater than \(7.9524\times10^{-8}\) at the lower slider endpoint and less than \(3.5234\times10^{-8}\) at the upper. Thus the divided error limits \(-a_Xa_Y/\mu-h_{st}(3,3)\) have opposite signs. For every sufficiently small positive \(\varepsilon\) the actual finite error also has opposite endpoint signs. By continuity choose one slider value giving error exactly zero.

## 4. Select the prices together, then copy the axes

Fix the geometry at the slider value just obtained. Include all needed physical folded sites and short probes in the finite retained charts before the corresponding relative selections, as in R90. The following prescriptions implement the metric argument using the joint wire-product bound in each applicable folded Euclidean chart and the relative finite selection of R81/R90. The old nonplanar host never needs to be an entire Euclidean page.

1. In the first selection retain \(Y_1\) to the first \(X\)-side contact through \(E_3\), and \(X_1\) to the retuned \(P_1\) through the original first controller's interior reflection.
2. In the second selection add the three exact reflected mixed wires \(r\leftrightarrow Y,\ X\leftrightarrow s,\ r\leftrightarrow s\). Include the three actual crossings as shared labels on the tangent edge, without changing its convex hull. Add the \(X_2\)-to-second-\(Y\)-contact route via \(P_2\). For the first \(Y\)-side contact, price a short guard at \(P_1\), from the old germ of \(X_1\to P_1\) toward that contact, to concatenate the old reflected path. This support approaches the already strict support for the old \(P_1\to Y\) direction.
3. In the \(X\)-cap selection add the axial guard, the calibrated mixed prescriptions (with guards for past legs), and **two** short guards at \(r\): one for the route from \(Y\) and one for that from \(s\), using their respective old reflected crossing germs. The second one prices a complete new \(X\)-tip-to-\(s\) path.
4. In the \(Y\)-cap selection add the analogous axial and calibrated mixed guards, with **two** short guards at \(s\) for the old \(X\) and the new \(X\) tip. Their old germs are the actual last pieces in the retained cap. The latter route supplies the tuned mixed distance, not just a bound.

All of the short lengths can be chosen proportional to \(\varepsilon\) with a small positive multiplier: the new scaled legs have positive lower bounds and the old legs have positive baseline lengths. The strict support tests survive the small differences in incoming guard directions. Each guard gives exact local continuation by triangle equality, hence global geodesicity in the CAT(0) hull. The two new axial distances and all seven additional cross-axis distances are consequently the exact hyperbolic target. One selected spectral point gives the nine positive-quadrant sites, not separate points for each support.

The true original initial angle at the off-spine \(O\) remains obtuse. The same projection and evenness arguments as R90 let one copy each outer endpoint, in sequence with the full prescribed priced seam. Canonical priced hulls transport all their intermediate arclength marks. There are now 17 sites and 136 distances at the one resulting scale. The geometric pricing proof is not fully Lean-formalized; the previously verified reflection sublemma covers only its stated hypotheses.

## Explicit instance: \(\varepsilon=10^{-6}\)

The [standalone finite replay](../experiments/check-r98-explicit-3p000001.mjs) proves the same theorem for the explicit common fourth radius \(3.000001\), without inferring the size of the qualitative interval above. It evaluates the exact ellipse-ray formula at this \(\varepsilon\), using outward BigInt intervals at scale \(10^{-54}\). The \(\theta\) interval is covered by 1024 closed cells. Every cell certifies the strict finite supports of the two caps, the extra guards for the actual mixed path, the old reflected crossing and upstream supports, and the required short-arm lengths (\(\varepsilon/10\) probes). The three actual reflection crossings stay strictly inside the added tangent edge across the whole slider. The residual at the lower endpoint is in \((-3.801781201359,-3.801781201357)\,10^{-17}\), and at the upper endpoint in \((3.605795571377,3.605795571380)\,10^{-17}\). Thus interval arithmetic certifies the two opposite signs and the intermediate value theorem gives an exact root; it does not just round a small residual to zero. An independent calculation at scale \(10^{-60}\) checked the same explicit instance with a different slider cover.

## Lean check of the final scalar step

[The Mathlib file](https://github.com/Euricotalavan/atg-geometric-analysis/blob/f9cec959dbd3bb2d059f7f4c487a37505c3a2cea/lean-analysis/R98Rectangle.lean) formalizes exactly two auxiliary facts in an abstract normed additive group: cancellation of the two calibrated arm lengths in the rectangular difference, and existence of a slider making the remaining scalar equality exact, given continuity and the endpoint bracket. [Pinned Lean 4.19 CI](https://github.com/Euricotalavan/atg-geometric-analysis/actions/runs/50771537776/job/156675193390) verified both, with transitive axioms `propext`, `Classical.choice`, `Quot.sound` only. Neither the geometric guard construction, the mixed-Hessian limit, numerical interval certificate, nor spectral price extraction is formalized there.
