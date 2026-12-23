# Full smooth NPC stationarity gives a marked arclength stress potential

Keep the actual original strongly irreducible Heegaard marking and its \(L_K/\sigma\), and now require \(g\) to be a smooth nonpositively curved local minimum among **all** smooth nonpositively curved metrics on the marked surface, not just its conformal class. Fix one actual shortest common-kernel geodesic \(c\). There is a probability measure \(P\) on the actual ordinary systoles \(\mathcal S\) such that, with their arclength barycenter \(\nu\), the Green potential \(u\) of \(\mu_c-\nu\) satisfies the distribution identity
\[
 \nabla^2_g u=\mu_c\,n_c^\flat\otimes n_c^\flat
    -\int_{\mathcal S}\mu_\alpha\,n_\alpha^\flat\otimes n_\alpha^\flat\,dP(\alpha).
\]
Here \(n_\gamma\) is the true unit normal to the corresponding parameterized geodesic, and the product with its normalized arclength is the pushforward from the parameter circle, including every physical visit. The continuous \(u\) has its global minimum throughout \(U=\{K_g<0\}\). In particular \(u\) is affine in a local Euclidean chart on any flat open set off both actual arclength supports. This is a necessary condition, not smooth attainment or an impossibility assertion.

## 1. Smooth directions with genuine nonpositive curvature

As in [one-sided conformal stationarity](poincare-r03-a-smooth-npc-ratio-optimizer-has-a-wholly-flat-marked-complementary-face.md), fix a smooth nonnegative bump \(\beta\) of unit \(g\)-area integral supported in \(U\). For an arbitrary smooth symmetric covariant tensor \(h\), let \(\widehat g_t=g+t h\) for small signed \(t\). The classical curvature linearization in our Laplacian sign is
\[
 A_h=\left.\frac d{dt}K_{\widehat g_t}\right|_{0}
       =\tfrac12\big(\operatorname{div}\operatorname{div}h
                   -\Delta_g\operatorname{tr}_g h-K_g\operatorname{tr}_g h\big).
\]
Indeed the scalar-curvature variation is the two divergence terms less \(\langle h,\operatorname{Ric}\rangle\), and on a surface scalar curvature is \(2K_g\) and \(\operatorname{Ric}=K_g g\). Choose the mean-zero solutions
\[
 \Delta_g f_h=-A_h+\left(\int_\Sigma A_h\,dA_g\right)\beta,\qquad
 \Delta_g v=-1+\operatorname{area}_g(\Sigma)\,\beta .
\]
In particular \(h\mapsto f_h\) is real linear. The zero integrals use the old smooth area form; they are not a Taylor approximation to an equation with the varying area form.

For any smooth \(f\) feasible for the earlier one-sided conformal cone, take
\[
                  g_t=\exp\big(-2t(f_h+f)-2Dt^2v\big)\widehat g_t .
\]
There is a fixed compact subset of \(U\) containing \(\operatorname{supp}\beta\) and the exceptional set for \(f\). On its complement, the expression whose sign determines the curvature is
\[
 K_{\widehat g_t}
       +t\Delta_{\widehat g_t}(f_h+f)+Dt^2\Delta_{\widehat g_t}v
       =K_g+t\Delta_g f+O(t^2)+Dt^2(-1+O(|t|)).
\]
All error bounds are uniform on the compact surface: Taylor-expand the smooth curvature family, and use smooth coefficient dependence of the Laplacian applied to the fixed smooth functions. The first displayed \(O(t^2)\) is independent of \(D\). Choose \(D>0\) larger than twice its bound, then choose \(|t|\) so small that the final \(O(|t|)\) has absolute value less than \(1/2\). For \(t\ge0\) this is nonpositive on that complement; on the fixed compact subset of \(U\), strict old curvature persists by smooth convergence. If \(f=0\), the same proof works for both signs. Hence one can make all these actual marked variations, with initial tensor \(h-2(f_h+f)g\). If one fixes total area, rescale each metric by a constant; neither curvature sign nor the ratio changes.

## 2. One common measure for all signed tensor tests

The actual systole envelope from the [two-sided conformal proof](poincare-r03-a-smooth-npc-ratio-optimizer-requires-an-open-flat-region-and-a-marked-arclength-potential.md), §1, extends to a smooth metric path with initial tensor \(H\) by the uniform length expansion on rectifiable curves with first integrand \(H(T,T)/2\); its proof by actual nearby shortest geodesics and their smooth ODE limits is unchanged. On the parametrized geodesic \(\gamma\), put
\[
                    a_{h,f}(\gamma)=
                  \int_\gamma \left(f_h+f-\tfrac12 h(T_\gamma,T_\gamma)\right)
                                      \,d\mu_\gamma .
\]
Thus the right derivative of the log ordinary systole along the variation in §1 is \(-\max_{\alpha\in\mathcal S}a_{h,f}(\alpha)\), and the old \(c\) path has log length derivative \(-a_{h,f}(c)\). As before, the old path ratio is a true upper bound on \(L_K/\sigma\) nearby, equal at \(g\), so
\[
                        a_{h,f}(c)\le\max_{\alpha\in\mathcal S}a_{h,f}(\alpha).
\]
Finite nonnegative combinations of these tests are again tests of this form: sum the tensors and use the linear \(f_h\) and the cone of feasible \(f\). By the same compact convex-hull versus translated orthant separation and weak closed finite intersection proof as in the one-sided theorem, one probability \(P\) satisfies \(a_{h,f}(c)\le\int a_{h,f}(\alpha)\,dP(\alpha)\) for all tests. In particular the \(h=0\) tests are exactly the old one-sided conditions, so the same \(P\) gives the continuous potential \(u\ge C_0\), with \(\Delta_g u=\mu_c-\nu\) and \(u=C_0\) throughout \(U\). The tests \((h,0)\) and \((-h,0)\) give equality for every smooth \(h\).

Write \(M\) for the signed tangential arclength tensor
\[
 M=\mu_c\,T_c^\flat\otimes T_c^\flat
        -\int_{\mathcal S}\mu_\alpha\,T_\alpha^\flat\otimes T_\alpha^\flat\,dP(\alpha).
\]
The signed tests give
\[
 \tfrac12\langle M,h\rangle
 =\int_\Sigma f_h\,d(\mu_c-\nu)
 =\int_\Sigma u\,\Delta_g f_h\,dA_g
 =\int_\Sigma (C_0-u) A_h\,dA_g .
\]
Here integration of tensors means contraction with \(g\), and the last equality uses \(\int u\beta\,dA_g=C_0\). Distributional integration by parts in the three terms of \(A_h\), with arbitrary \(h\), yields
\[
 M=-\nabla^2_g u+(\Delta_g u)g+K_g(u-C_0)g .
\]
The last term vanishes pointwise: either the curvature is zero or the potential equals \(C_0\). Using \(\Delta_g u=\mu_c-\nu\) and \(g-T^\flat\otimes T^\flat=n^\flat\otimes n^\flat\) along each actual trace gives the claimed normal-tensor identity. On a Euclidean open chart off both supports the distributional Hessian is zero, so the continuous potential is affine there. No claim is made for regions containing an uncountable family of ordinary systole traces or for singular NPC limit metrics.
