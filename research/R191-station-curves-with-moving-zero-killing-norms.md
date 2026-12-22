# Station curves with moving zero Killing norms

**Theorem.** Keep the actual native \(B\), fixed-field weighted-power and eligible spectator/reserve assumptions of the [noncommuting amenable Killing-curve theorem](R191-noncommuting-amenable-killing-curves-by-native-tubular-projection.md). Thus \(B\) is a complete finite-dimensional smooth Hadamard manifold, and a finite-dimensional Lie group \(G\), abstractly amenable, acts smoothly by native isometries. Let \(\xi:\mathbb R\to\mathfrak g\) be any smooth curve, with \(F(p,v)=|K_{\xi(v)}(p)|\), now allowed to vanish on arbitrary varying fixed loci. Put on \(B\times\mathbb R_v\) the length pseudometric from norm/metric absolutely continuous paths, with speed
\[
                      \sqrt{|\dot p|_B^2+F(p,v)^2|\dot v|^2}.
\tag{1}
\]
Its metric quotient and completion have one compatible price over the same field, jointly with the actual \(C\) and a separate wide Hilbert reserve; separately every finite weighted power with those same factors has a compatible price. The completed metric quotient is CAT(0). The exact identifications in the quotient are \((p,v)\sim(p,w)\) if and only if \(F(p,\cdot)\) vanishes on the whole interval between \(v,w\). No old full price is prescribed, and the conclusion does not require even geodesic extension in the resulting singular space.

## 1. A true orthogonal regularization and uniform phase cost

For \(\epsilon>0\), put \(F_\epsilon(p,v)=\sqrt{F(p,v)^2+\epsilon^2}\). The geometric source is \(B\times_2\mathbb R_z\), with the genuine smooth action of the actual amenable \(G\times(\mathbb R,+)\). Enlarge the Lie-algebra curve by the fixed infinitesimal translation \(\epsilon\,\partial_z\); its native norm is exactly \(F_\epsilon\). Every required weighted power of \(B\times_2\mathbb R_z\) with \(C\) and separate reserve is a genuine restriction of the given weighted \(B\)-power with two orthogonal pieces of its actual Hilbert reserve. The \(\epsilon\)-target is smooth complete, since bounded paths have bounded native \(B\) coordinate and phase derivative controlled by the positive lower bound \(\epsilon\). In fact it is exactly \(Y_\epsilon\times_2\mathbb R_z\), with \(Y_\epsilon=(B\times\mathbb R_v,g_B+F_\epsilon^2\,dv^2)\). The existing noncommuting theorem applies to this entire actual regularized source and all needed weighted powers, so restriction to \(z=0\) yields genuine jointly priced complete CAT(0) approximants. This is an addition of an actual orthogonal Killing field, not a numerical perturbation of separate wires.

For phases \(v_0\le v_1\) on any fixed endpoint pair, first clamp a competing phase path to \([v_0,v_1]\), then replace it by its running maximum. The result is absolutely continuous. Almost everywhere where it differs from the original phase its new derivative is zero; on the equality set their derivatives agree almost everywhere. These facts follow from the absolutely continuous variation bound for the running maximum and the fact that an absolutely continuous difference has derivative zero almost everywhere on its zero level set. Keeping the native \(p(t)\) path unchanged therefore does not increase (1), even though \(F\) depends on phase; the coefficient at a genuinely changed phase multiplies zero. The phase has exact total variation \(v_1-v_0\). Reverse time for the opposite orientation or use the constant phase for \(v_0=v_1\). Both comparisons also work for the regularized coefficient.

Pointwise on such curves, the Euclidean norm inequality bounds the increase in speed upon regularizing by \(\epsilon|\dot v|\), since \(0\le F_\epsilon-F\le\epsilon\). Thus for every pair
\[
                     0\le d_\epsilon-d_0\le\epsilon |v_1-v_0|.
\tag{2}
\]
In particular all finite menus converge simultaneously with one common actual witness at each \(\epsilon\), keeping actual spectator and Hilbert coordinates. The weighted product comparison follows by the reverse triangle inequality for the squared product norm. Use same-field directed finite-menu closure, then the metric completion. For the metric assertion alone take a pointed CAT(0) limit of the actual regularized models; the quotient embeds isometrically, and its closure is CAT(0): it has approximate midpoints because the quotient is a length space, then CN forces those midpoints to converge to the ambient ones. A closed subset containing its ambient midpoints is convex. This does not require the zero-lapse metric itself to be smooth or geodesic before completion.

## 2. Identifications and a sufficient completeness criterion

Native base distance is always a lower bound, so zero distance implies equal base \(p\). If \(F(p,t)=0\) on the phase interval, its literal fixed-\(p\) traversal has zero length. Conversely consider competitors from \((p,v_0)\) to \((p,v_1)\) with lengths tending to zero. They can be taken phase-monotone by §1, and base traces lie in native balls about \(p\) with radii tending to zero. For any such radius \(\eta\) they have length at least
\[
                  \int_{v_0}^{v_1}\min_{d_B(q,p)\le\eta} F(q,t)\,dt.
\]
This is just integration of the weighted monotone phase speed; it also follows by composing with the antiderivative of the continuous minimum function. The coefficient on the compact phase interval converges uniformly to \(F(p,t)\) by continuity and properness of \(B\). Thus \(F(p,\cdot)\) must vanish on the whole interval. There are no other identifications.

One sufficient completeness criterion on the quotient itself is that, on every fixed compact native base ball \(K\), \(\int\min_{p\in K} F(p,t)\,dt\) diverges to each phase end. In this case a bounded-length route from a fixed mark has a bounded native base ball and bounded phase range by the same integral lower bound. This applies to any representatives of zero-equivalent points, using a zero-cost motion between representatives. A Cauchy sequence therefore has a subsequence converging in the product coordinate topology, by properness of \(B\). Local coordinate convergence implies warped metric convergence: move along the native \(B\) segment at fixed phase and along the bounded vertical coefficient at the limiting \(p\). The entire Cauchy sequence converges to that quotient point. No assertion of completeness prior to completion is used without a sufficient hypothesis.

## 3. A singular complete three-dimensional example with no collapse

In native \(B=\mathbb R^2_{x,y}\) use its actual planar Euclidean motions, an abstractly amenable group because translations and rotations are abelian up to a finite extension. At phase \(v\) choose unit angular speed generator for rotation about \(c(v)=(v,0)\), specifically \(K_v=(-y,x-v)\); its native norm is \(F(x,y,v)=\sqrt{(x-v)^2+y^2}\). The complete actual length metric on all of \(\mathbb R^3\) with degenerate coefficient
\[
                       dx^2+dy^2+\big((x-v)^2+y^2\big)\,dv^2
\]
has one compatible price with the genuine reserve. At any fixed \((x,y)\), its lapse vanishes at at most one phase, so no labels collapse. On any bounded native base ball the minimum of \(F\) is at least \(|v|-M\) for a ball-dependent constant \(M\), proving the direct completeness criterion. The smooth region off the zero locus has a mixed sectional curvature \(-1/F^2\): at fixed \(v\), the native Hessian of distance to \(c(v)\) in the unit perpendicular direction is \(1/F\), and the mixed curvature is the negative Hessian divided by \(F\).

At a zero-locus point \(x=v=a,y=0\), the pointed metric tangent is nevertheless Euclidean of dimension three. Under \(x=a+\delta X,\ y=\delta Y,\ v=a+\sqrt\delta\, V\) and metric scaling by \(1/\delta\), the new squared speed is
\[
              dX^2+dY^2+\big((V-\sqrt\delta\,X)^2+\delta Y^2\big)dV^2 .
\]
On bounded coordinate boxes the lapse differs from \(|V|\) by at most \(\sqrt\delta\sqrt{X^2+Y^2}\). Using monotone clipped phase paths as in §1, bounded pair distances keep the native base trace in a common bounded band and the phase variation bounded by the pair's phase span. Hence the distances converge uniformly on all fixed coordinate boxes to the length metric with lapse \(|V|\), isometric to ordinary Euclidean metric under \(V\mapsto V|V|/2\). Rescaled bounded-length competitors based at the origin have bounded \(X,Y\) and bounded \(V\) uniformly for small \(\delta\), because their phase lapse is at least \(|V|-\sqrt\delta M\), with \(M\) controlled by their base lengths. Conversely bounded native coordinate boxes lie at uniformly bounded rescaled distance by fixed-base/phase paths. These bounds turn the uniform box comparison into the pointed metric tangent assertion. This example is metric curvature degeneration with varying stabilizers, not a smooth warped embedding of a full hyperbolic fibre or arbitrary singular CAT(0) admission.
