# The actual marked cone holonomy has an exact odd-order central lift and covered spin register

**R569 — genuine holonomy, not an arbitrary projective character.** Keep the true oriented integral homology-sphere Heegaard setting and actual separating level exterior \(X\) of the [all-real-angle marked cone theorem](poincare-r03-every-actual-nonzero-numerator-pared-separating-cone-cap-has-the-full-real-angle-interval-through-pi.md). For a supplied true primitive slope \(\beta=a\mu+b\lambda\), \(a\ne0\), let \(\rho_\theta:\pi_1X\to PSL_2(\mathbb C)\) be the holonomy of that actual cone deformation, \(0\le\theta\le\pi\), with \(\theta=0\) the complete metric. Choose its continuous \(SL_2(\mathbb C)\) lift \(\widehat\rho_\theta\) whose complete meridian has trace \(+2\). In the actual marking,
\[
 \operatorname{tr}\widehat\rho_\theta(\beta)=
                  2(-1)^b\cos(\theta/2).
\]
At every integer order \(e\ge2\), at \(\theta=2\pi/e\), its actual orbifold meridian relation has the exact central sign
\[
                    \widehat\rho_\theta(\beta)^e
                         =(-1)^{eb+1}I.
\]
The genuine projective holonomy of the actual order-\(e\) orbifold admits a lift as a representation of that orbifold group to \(SL_2(\mathbb C)\) **if and only if \(e\) is odd**. When \(e\) is odd and \(a\) is odd, exactly one of the two exterior lifts descends; when \(e\) is odd and \(a\) is even, both descend. For \(e\) even neither does.

For every actual ordinary degree-\(m\) primitive cap \(\alpha=p\mu_m+q\lambda_m\) covered by the integral cone theorem with \(p\ne0\) and \(e=\gcd(m,|q|)\ge2\), the smooth hyperbolic manifold cover has a genuine \(SL_2(\mathbb C)\) holonomy lift whose conjugacy class is invariant under its entire actual cyclic deck group. One obtains it by restricting the just-normalized exterior lift and applying the explicit degree-sign correction below. No uniqueness of the manifold lift when its first homology has two-torsion, no arbitrary compact-image claim, and no order-one or preferred-zero cone result.

## 1. Actual complete signs and continuous meridional trace

The true complete exterior metric has its usual \(SL_2(\mathbb C)\) lift (also in the proof of [Kojima, Corollary 2, physical p.2](https://arxiv.org/pdf/math/9809034#page=2)). The two actual lifts differ by a homomorphism to the central signs. Since the actual knot exterior has \(H_1(X;\mathbb Z)=\mathbb Z\) on the true \(\mu\), there are precisely two such lifts, and twisting by the meridian-degree character modulo two changes the sign of the trace at \(\mu\). Choose the unique one of trace \(+2\). The actual preferred \(\lambda\) is the boundary of the genuine two-sided orientable one-cuff injected face \(F\) supplied by the original pared level. [Calegari, *Real places and torus bundles*, Corollary 2.4, physical p.7](https://arxiv.org/pdf/math/0510416#page=7), gives trace \(-2\) on that actual boundary in **every** complete lift (its proof uses the relative Stiefel–Whitney evaluation on the genuine incompressible surface, the parity of its Euler characteristic, and the actual peripheral sign). This is an exact preferred-mark sign, not a PSL trace normalization.

The complete peripheral lifts commute and have the same fixed eigenline, since the complete peripheral projective holonomy is the actual rank-two parabolic cusp group. Their signed eigenvalues are \(+1\) on \(\mu\) and \(-1\) on \(\lambda\). Hence the actual based word \(\beta=\mu^a\lambda^b\) has complete trace \(2(-1)^b\), including negative exponents.

Kojima's actual constant-topological-type deformation from the cone metric to the complete nonsingular part gives a continuous path of holonomy representations with this actual peripheral marking (his [§7.5 and proof of Corollary 2, physical p.33](https://arxiv.org/pdf/math/9809034#page=33)). Lift this path starting at the chosen complete lift: take continuous lifts of each matrix in a finite generating list, through the double covering \(SL_2\to PSL_2\). Each relator's matrix is a continuous path in \(\{I,-I\}\), and starts at \(I\); hence all lifted matrices obey the real group relators throughout. This proves existence of the stipulated actual continuous lift, not just individual liftability.

At positive cone angle the actual word \(\beta\) is the meridional loop around the marked singular core, whose projective holonomy is a rotation of angle \(\theta\) (up to inversion if the meridian orientation is reversed). Its two possible \(SL_2\) lifts have traces \(\pm2\cos(\theta/2)\), since either has eigenvalues \(\pm e^{i\theta/2},\pm e^{-i\theta/2}\) with the same sign. For \(0<\theta<\pi\) these traces are nonzero, so continuity pins the sign to \((-1)^b\) from the complete endpoint. The equality extends to \(\theta=\pi\) by continuity. The eigenvalue calculation for positive angles gives, at \(\theta=2\pi/e\),
\[
    \widehat\rho_\theta(\beta)^e
     =\operatorname{diag}\bigl((-1)^{eb}e^{i\pi},
                              (-1)^{eb}e^{-i\pi}\bigr)
     =(-1)^{eb+1}I
\]
up to conjugation, including \(\theta=\pi,e=2\). In this endpoint case the elliptic meridian has distinct eigenvalues \(\pm i\), and its square is \(-I\) for either lift.

## 2. Actual orbifold and smooth-cover lift tests

The true orbifold group kills exactly the real word \(\beta^e\) in the genuine exterior presentation, by the [actual marked orbifold gluing](poincare-r03-every-actual-nonzero-numerator-cone-filling-of-a-pared-separating-level-has-a-geometric-marked-core-above-order-one.md). A lift of the orbifold holonomy restricts to an exterior lift and hence is one of the two just considered. The other exterior lift multiplies each matrix by \((-1)^{\phi(g)}I\), where \(\phi\) is the actual meridional degree. It changes the sign of \(\widehat\rho_\theta(\beta)^e\) by \((-1)^{ea}\). If \(e\) is even the first sign is \(-1\) for either parity of \(b\) and the twist cannot change it. If \(e\) is odd and \(a\) is odd the twist changes the sign, giving precisely one descending lift. If \(e\) is odd and \(a\) is even, primitivity forces \(b\) odd, so the normalized central value already equals \(I\), and the twist leaves it equal to \(I\). In that case both lifts descend. These are all possibilities; positive existence needs only killing that actual word, and the two actual lifts remain different because the exterior group surjects onto the orbifold group. This proves the claimed exact central-lift test.

Now take an actual ordinary degree-\(m\) cap \(\alpha=p\mu_m+q\lambda_m\) with primitive \((p,q)\), \(p\ne0\), and \(e=\gcd(m,|q|)\ge2\). Its genuine projection is \(mp\mu+q\lambda=e\beta\), so \(eb=q\) in the preceding formula. Its actual exterior covering subgroup is \(G_m=\ker(\phi\bmod m)\). Restrict \(\widehat\rho_{2\pi/e}\) to \(G_m\): on the genuine attached word it is \((-1)^{q+1}I\). If \(q\) is odd, this already kills that word. If \(q\) is even, then \(p\) is odd; multiply the restricted representation by the actual central character
\[
               \epsilon_m(g)=(-1)^{\phi(g)/m}I,\qquad g\in G_m.
\]
This is defined by an integer because \(g\) belongs to the actual covering subgroup, and it changes the filling word's sign by \((-1)^p=-1\), so the resulting representation kills it. Thus either the restriction itself or its specified correction descends to the genuine smooth cap group. Its projectivization is the faithful hyperbolic holonomy of that actual orbifold cover from the preceding theorem, so this is a true \(SL_2\) lift of the smooth metric, in its actual filled marking.

Finally \(G_m\) is normal in the actual exterior group, and \(\epsilon_m\) is invariant under conjugation by that group, since the integer degree is conjugacy invariant. For any element \(g\) of the base exterior inducing a deck transformation, conjugation on \(G_m\) is intertwined by \(\widehat\rho_{2\pi/e}(g)\) with the same restricted possibly twisted matrix assignment. The real filling relation is respected by the actual deck action of the cap. Hence these intertwiners give the deck-invariant conjugacy class of the descended genuine lift, including the full meridional branched case. This does not assert that the deck action itself lifts to an order-\(m\) action in \(SL_2\), nor contradict the even-order obstruction for the actual orbifold group. ∎