# A genuine smooth isolated negative knot action admits an invariant even-genus Seifert surface

**R569 — genuine invariant spanning geometry, not an assertion about minimum genus.** Let \(Y\) be a supplied closed oriented integral homology sphere, \(K\) an actual smooth knot, and \(\tau\) a supplied smooth orientation-reversing involution preserving \(K\), free on \(K\), with isolated actual fixed set in \(Y\). Then \(K\) has an actual smooth connected oriented Seifert surface \(F\) which is invariant under \(\tau\), on which \(\tau\) preserves orientation, and which contains exactly one of its actual isolated fixed centers. In particular this genuine invariant surface has **even** genus. Its actual quotient under the restricted involution is an oriented once-bordered surface of genus \(g(F)/2\), with one interior branch point of order two. This is existence of an invariant spanning surface; no minimal-genus property and no occurrence of the supplied symmetry for an arbitrary knot are asserted.

## 1. Actual meridional circle map with an equivariant preferred boundary phase

Use the [genuine smooth preferred tube construction](poincare-r03-a-genuine-smooth-isolated-negative-knot-involution-has-automatic-peripheral-signs-and-smooth-double-branch-lifts.md) and a slightly extended invariant exponential collar of its exterior \(E\). In the genuine product tube, with actual preferred framing, the map is
\[
        \tau(\theta,z)=(h(\theta),a(\theta)\overline z),
        \qquad \deg h=1,\qquad \deg a=0 .
\]
In particular \(h\) is free on the actual core and preserves its orientation. The actual \(\tau\) sends the primitive meridional degree \(\phi:\pi_1 E\to\mathbb Z\) to its negative. Choose one actual fixed center \(y_0\) off the tube, one genuine preimage in the actual infinite cyclic cover \(\widetilde E\), and the unique true lift \(U\) fixing that preimage. The square of \(U\) is a deck transformation fixing it, hence \(U^2=1\); and \(Ut=t^{-1}U\) for the actual positive meridional translation \(t\).

Take a genuine smooth circle-valued map \(g_0:E\to S^1\) representing \(\phi\), with boundary value the actual meridional phase \(z/|z|\) on the invariant extended collar. This can be arranged directly: a smooth representative of the integral class exists by the map-to-circle interpretation of \(H^1\); its actual boundary restriction has the same winding as the marked meridional phase on the true torus, because the actual preferred longitude has degree zero. Their ratio is nullhomotopic and has a smooth real logarithm, which gives a collar homotopy to that phase. Extend it in product form on a smaller actual collar. No boundary coordinate has been declared preferred merely from a phase convention. Let \(f_0:\widetilde E\to\mathbb R\) be a genuine real lift of this map; it satisfies \(f_0(t x)=f_0(x)+1\). Define
\[
             f(x)=\frac{f_0(x)-f_0(Ux)}{2}.
\]
The actual relation \(Ut=t^{-1}U\) gives \(f(t x)=f(x)+1\), and \(U^2=1\) gives \(f(Ux)=-f(x)\). Consequently its actual circle-valued descent \(g:E\to S^1\), \(g=e^{2\pi i f}\), represents the true meridional degree and obeys
\[
                             g(\tau x)=\overline{g(x)}.
\]

The genuine lifted boundary collar has coordinates \((\theta,r)\), with real meridional phase \(r\in\mathbb R\) and deck translation \(r\mapsto r+1\). Here \(f_0=r+\text{constant}\), since \(g_0\) is the chosen product phase on the connected covering collar. The actual \(U\) has form \((\theta,r)\mapsto(h(\theta),A(\theta)-r)\), where \(A\) is a smooth real periodic lift of the argument \(a(\theta)\) divided by \(2\pi\), with the integer shift appropriate to the genuine choice of \(U\). Such a periodic lift exists because the true \(a\) has winding zero. The identity \(U^2=1\) gives the actual equality \(A(h(\theta))=A(\theta)\), not just a congruence. Thus on that collar
\[
                     f(\theta,r)=r-A(\theta)/2.
\]
On the actual boundary torus the level \(g=1\) is consequently one smooth graph of the meridional phase \(r=A(\theta)/2\bmod1\), in the genuine preferred longitude class since \(A\) is periodic. It is regular there and product in the radial collar. In the actual tube the radial annulus \((\theta,\rho)\mapsto(\theta,\rho e^{\pi i A(\theta)})\) joins that graph to \(K\); it is invariant under \(\tau\), directly from \(a=e^{2\pi i A}\) and \(A(h(\theta))=A(\theta)\). This is the actual spanning annulus, not an abstract longitude identification.

The original isolated fixed set consists of two genuine centers \(y_0,y_1\) by the [actual all-degree fixed-center theorem](poincare-r03-every-actual-cyclic-branch-of-a-smooth-isolated-negative-knot-action-has-exactly-two-fixed-centers-for-each-negative-lift.md). Our map satisfies \(g(y_0)=1\), because \(f=0\) at its fixed preimage. Choose a preimage \(x_1\in\widetilde E\) of \(y_1\); write \(Ux_1=t^a x_1\). Then \(f(x_1)+a=-f(x_1)\), so \(g(y_1)=(-1)^a\). The genuine descended lift in degree two fixes the chosen preimage of \(y_0\), and the exact opposite-center parity of that fixed-center theorem says \(a\) is odd. Thus \(g(y_1)=-1\); each reflection-fixed target value has exactly one actual original center over it.

## 2. A true equivariant regular level

We can make \(1\in S^1\) a regular value of the actual equivariant \(g\), without changing its boundary phase, its integral meridional class, or the two indicated center values. Here is the smooth perturbation argument. At the genuine center \(y_0\), an averaged metric supplies local coordinates with \(\tau\) equal to \(x\mapsto-x\). In a short target arc around \(1\), use the actual real logarithm taking \(g(y_0)\) to \(0\). Equivariance makes this logarithm an odd smooth function of the local coordinates. Add to it a small linear function times a smooth radial even bump supported in this actual ball. This remains odd, and the linear perturbation can be chosen so its derivative at \(y_0\) is nonzero. It is therefore a submersion on a smaller neighborhood of \(y_0\). The center \(y_1\) has value \(-1\), and a sufficiently small invariant neighborhood of it stays away from the level \(1\); leave it unchanged. The true boundary phase is a submersion in the genuine product collar and is left unchanged as well.

On the remaining compact region all source points are in the free locus of the actual involution. Cover that region by finitely many pairs of small charts \(V_i,\tau(V_i)\) with \(V_i\cap\tau(V_i)=\varnothing\), chosen away from still smaller protected neighborhoods of the centers and actual boundary. Choose finitely many real smooth functions \(\eta_i\) supported on these chart pairs, odd under \(\tau\), so at every point in the remaining compact region at least one is nonzero. To construct one such function, take a bump on \(V_i\) nonzero at the chosen point, and subtract its \(\tau\)-pullback on the disjoint companion chart. Compactness gives a finite set, with supports disjoint from the smaller protected neighborhoods. Perturb by the family
\[
                     g_{\mathbf c}(x)
             =g(x)\exp\!\left(2\pi i\sum_i c_i\eta_i(x)\right).
\]
This family remains genuinely equivariant and homotopic to \(g\) by scaling the coefficients. On the region where the chosen functions span the target tangent, the family map is a submersion in parameter directions. Ordinary parametric transversality (or Sard applied to the projection of its \(1\)-level to parameter space) makes \(1\) regular there for almost every sufficiently small \(\mathbf c\). The neighborhood of \(y_0\) and the boundary collar where the old map was a submersion retain that property in the overlapping transition region for sufficiently small \(C^1\) change; the actual neighborhood of \(y_1\) stays away from value \(1\) for sufficiently small change. These conclusions can be ensured on compact closures of slightly smaller such neighborhoods, and outside them the finite chart-pair construction applies. Hence a genuine sufficiently small parameter works globally, with the exact centers and boundary phase still fixed. This constructs an actual equivariant regular level without a general equivariant transversality assumption at an isolated point.

## 3. The actual connected spanning component and its genus

The genuine level \(g_{\mathbf c}^{-1}(1)\) is now a compact smoothly embedded cooriented orientable surface in the actual exterior with exactly one boundary circle, the preferred phase graph of §1. It may have additional closed components. Its unique connected component \(F_E\) containing the boundary graph is invariant under \(\tau\), since the graph is invariant and unique. On this regular level, the induced map on its tangent-plane orientation preserves orientation: \(\tau\) reverses the ambient orientation, while equivariance with the circle reflection reverses the coorientation of the actual regular level. Their two signs cancel. The action on the unique boundary is free because the true boundary projection to the core is equivariantly a homeomorphism onto the free core action. The only possible fixed point on \(F_E\) is \(y_0\), the one actual center at this target value.

Apply the elementary branched Euler characteristic calculation for a compact orientable surface with a smooth orientation-preserving involution whose boundary is free. An interior isolated fixed point has local tangent action \(-I\) in an invariant metric; thus the quotient is a surface with an ordinary order-two branch point there. Triangulating the quotient with these points as vertices gives
\[
                 \chi(F_E)=2\chi(F_E/\tau)-r
\]
where \(r\) is the actual number of fixed points. The connected oriented \(F_E\) has one boundary, hence odd Euler characteristic. Therefore \(r\) is odd, and since \(r\le1\), the component contains precisely \(y_0\). Its genuine quotient is an oriented surface with one boundary as well. Writing their respective genera \(g_0,h_0\) gives
\[
                  1-2g_0=2(1-2h_0)-1,\qquad g_0=2h_0 .
\]
Finally attach the actual invariant radial annulus constructed in §1. The regular level is product in the collar, so the gluing is smooth (or is rounded there equivariantly). Its other boundary is the actual \(K\). This produces a genuine smooth connected oriented Seifert surface \(F\) of the same even genus, with its single actual interior fixed center and free boundary action. The annulus adds no genus or fixed points. This proves the asserted invariant spanning geometry, not a claim about an invariant minimizer or evenness of the actual minimum Seifert genus. \(\square\)
