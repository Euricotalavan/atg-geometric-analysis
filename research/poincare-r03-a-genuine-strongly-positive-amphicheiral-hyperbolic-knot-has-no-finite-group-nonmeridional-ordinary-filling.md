# A genuine strongly positive amphicheiral hyperbolic knot has no finite-group nonmeridional ordinary filling

**R571 — actual arbitrary integral homology-sphere source, no rank or compact-image condition on the old source.** Let \(K\) be an actual smooth knot in a closed oriented integral homology sphere \(Q\). Supply an actual smooth orientation-reversing involution of \(Q\) preserving \(K\) and acting freely on its actual core. Suppose its genuine exterior \(X\) is hyperbolic. Then **every actual nonmeridional Dehn filling of \(X\) has infinite fundamental group**. The original meridional filling is excluded from this assertion; no recognition of \(Q\), no compact-representation assertion, and no corresponding statement about arbitrary branched covers is made.

## 1. Two genuine finite caps would have slopes \(+1,-1\) and even Casson invariants

The [actual free-core orientation-reversal theorem](poincare-r03-a-genuine-smooth-isolated-negative-knot-involution-has-automatic-peripheral-signs-and-smooth-double-branch-lifts.md) gives signs \((-,+)\) on the true preferred meridian \(\mu\) and longitude \(\lambda\): a free involution on the core circle preserves its orientation, while the true normal disk orientation reverses. The genuine meridian is preserved as an unoriented slope, and the primitive longitude is the actual homological kernel. There is no extra framing term. Thus an actual primitive \(p\mu+q\lambda\) cap yields an orientation-reversed partner cap at \(-p\mu+q\lambda\), by actual filling extension. If \(q\ne0\) and \(p=0\) the recipient already has \(H_1=\mathbb Z\) and cannot have finite group. If both \(p,q\ne0\), the two actual slopes are distinct and have geometric distance \(2|pq|\). [Boyer–Zhang, *A proof of the finite filling conjecture*, Theorem 1.1, printed pp.88–89](https://www2.math.ethz.ch/EMIS/journals/NYJM/jdg/p/2001/59-1-4.pdf#page=2) bounds the distance of any two such finite slopes of the **actual hyperbolic one-torus exterior** by three. Hence only \(|p|=|q|=1\) is possible. We use the portable Theorem 1.1, not an assumption that \(Q\) is a recognized sphere in their special amphicheiral application.

Let \(Y_+=X(\mu+\lambda)\) and \(Y_-=X(\mu-\lambda)\) be these true integral homology-sphere recipients. The actual orientation reversal of \(Q\) gives \(\lambda_{\rm Casson}(Q)=0\). By the [actual arbitrary-IHS Hartley–Kawauchi theorem, §3](poincare-r03-an-actual-strong-positive-knot-involution-over-an-integral-homology-sphere-doubles-the-rational-alexander-module.md), the actual normalized Alexander polynomial has the form
\[
                         \Delta_K(t)=F(t)^2,\qquad
                  F(t)\in\mathbb Z[t^{\pm1}],\quad F(1)=1,\quad F(t)=F(t^{-1}).
\]
Consequently \(F'(1)=0\) and
\[
          \tfrac12\Delta_K''(1)=(F'(1))^2+F(1)F''(1)
                              =F''(1)\in2\mathbb Z,
\]
since every Laurent monomial contributes its integer exponent times that exponent minus one, an even integer including for negative exponents. The [Casson knot surgery formula in an actual integral homology sphere, stated in Meilhan, §1, physical pp.1–2](https://www-fourier.ujf-grenoble.fr/~meilhan/Casson.pdf#page=1) gives
\[
                   \lambda_{\rm Casson}(Y_\pm)
                     =\lambda_{\rm Casson}(Q)\pm\tfrac12\Delta_K''(1).
\]
Both true recipients thus have even Casson invariant.

## 2. The new actual dual is a forbidden half-integral rank-one cap

If \(Y_\pm\) both have finite groups, the [actual pre-recognition finite-IHS Floer theorem](poincare-r03-an-actual-finite-group-integral-homology-sphere-has-framed-instanton-rank-one-or-three-before-any-closed-manifold-recognition.md) gives \(\lvert\lambda_{\rm Casson}(Y_\pm)\rvert\le1\) and framed instanton rank one or three, with rank three forcing absolute Casson invariant one. Therefore the actual even Casson values both vanish, and \(\dim_{\mathbb C}I^\#(Y_\pm)=1\). This uses only the finite abstract homology-sphere group register and genuine Floer computation of that theorem; neither actual manifold is identified by its fundamental group.

Use the **actual** core \(K_+\) of the filling solid torus in \(Y_+\). Its drilled exterior is the original genuine \(X\). Its meridian is \(\mu'=\mu+\lambda\); its preferred longitude is \(\lambda'=\lambda\), up to the common orientation convention, because this is the surviving primitive kernel of \(H_1(\partial X)\to H_1(X)\) and the two indicated slopes intersect once. In this true basis the other filling curve is \(\mu'-2\lambda'\), of absolute slope \(1/2\). This is a genuine rational instanton L-space filling of the dual in the actual framed-rank-one integral homology sphere \(Y_+\). The true dual exterior \(X\) is irreducible and boundary-incompressible by hyperbolicity. In particular the actual genus \(g(K_+)\) is positive: a Seifert disk would compress that exterior boundary along its actual longitude. The [portable rational rank-one threshold theorem, §3](poincare-r03-a-nonzero-rational-instanton-l-space-surgery-over-rank-one-determines-the-entire-signed-rank-ray-and-alexander-threshold.md) for such a genuine knot requires the absolute slope to be at least \(2g(K_+)-1\ge1\). The actual \(1/2\) contradicts it. This proves the claimed finite-filling veto without requiring any Floer rank information about the supplied original \(Q\). \(\square\)