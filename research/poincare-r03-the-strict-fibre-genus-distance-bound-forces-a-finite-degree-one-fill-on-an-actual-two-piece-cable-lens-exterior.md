# The strict fibre-genus-distance bound forces a finite degree-one fill on an actual two-piece cable lens exterior

Supply the [genuine two-piece cable lens exterior and finite-transfer theorem](poincare-r03-a-genuine-two-piece-cable-lens-exterior-has-an-exact-outer-section-and-inner-meridian-finite-filling-test.md): \(X=C\cup R\), with actual outer cable cone order \(d\ge2\), inner disk-base two-cone orders \(a,b\ge2\), actual injected interface, and genuine lens slope \(f\) of order \(p\ge2\). All actual Seifert and torus marks remain fixed. Further suppose that \(X\) has its true primitive surface fibration with connected one-boundary fibre of positive genus \(g\). This is automatically supplied if its actual primitive lens core has knot-instanton rank \(p\) by the [genuine primitive Floer-simple theorem](poincare-r03-a-genuine-primitive-instanton-floer-simple-core-has-an-exact-cyclic-gap-rank-recipe-at-coprime-distances.md#1-actual-meridional-grades-and-the-genuine-fibre).

For an actual degree-one slope \(\xi\) write \(v=\Delta(f,\xi)>0\). Then the purely numerical strict inequality for this **already genuinely fibred and marked cable geometry**
\[
                              (2g-1)v<p
\]
implies that the actual closed filling is the known sphere or the known Poincaré sphere, as marked by the exact inner transfer of the preceding theorem. In particular, if the supplied primitive lens core really has knot-instanton rank \(p\), the framed-instanton-rank-one degree-one fillings are **exactly** the actual finite-group degree-one fillings of that theorem. This is genuine geometric sufficiency in the supplied two-piece cable case, not sufficiency of a rank screen on arbitrary exteriors. It uses no assumption of knot-instanton minimality for the new inner lens comparator.

## 1. The true horizontal degree and genus

Write \(\phi=\phi_X\) for the actual primitive bundle degree, and use the actual regular fibres \(h_C,h_R\). Neither fibre can have zero degree. Indeed either true Seifert piece has an injected group in \(\pi_1(X)\) by the genuine torus amalgam. Its regular fibre has infinite order and is central. The fibre quotient is respectively \(C_d*\mathbb Z\) or \(C_a*C_b\), with a commutator of the two free-factor generators of infinite order (its alternating cyclically reduced word has length four, including for two order-two generators). Lift those generators and take their actual group commutator. It has degree zero since \(\phi\) is abelian, and its projection still has infinite order. If the regular fibre had degree zero as well, it and this true commuting commutator would generate \(\mathbb Z^2\) inside the actual free surface-fibre kernel of \(X\): their independence follows by projecting to the base quotient and then using the infinite regular fibre. This is impossible in a free group. Hence put
\[
                   D=|\phi(h_C)|>0,\qquad E=|\phi(h_R)|>0.
\]
In particular the cone relation at the true outer cable gives \(d\mid D\).

The true genus is computed from these actual degrees, not from an unknown exterior having the same group. On each real pants circle product obtained after removing its genuine exceptional solid tori, the character is represented by a circle map of the base with the prescribed actual section degrees, whose directed sum is zero, plus the nonzero character on its actual fibre circle. The real boundary values can be taken linear in collars of the actual section-fibre bases. Each genuine cone meridian has degree zero; its actual core has nonzero degree, so each circle map extends over its actual cone solid torus as that nonzero multiple of the genuine core angle, agreeing with the product map on its true attaching collar. At the interface the two linear maps have precisely matching degree rows under the actual gluing matrix. A genuine torus homeomorphism in this prescribed matrix class is isotopic to its linear representative, so we may use the linear matching collars by an actual collar isotopy with the peripheral marking unchanged. Constants in the two maps can be adjusted on the matching collars. The resulting map to the circle is a proper submersion (also on the external boundary); on the product regions the nonzero fibre coefficient gives submersion, and on the cone solid tori it is the core-coordinate map. Thus it gives a genuine horizontal surface bundle representing the same actual primitive character. Its fibre is connected by primitivity of \(\phi\), and has one boundary by the genuine boundary degree surjectivity of the supplied bundle. Its free fibre-group rank, hence genus, is that of the supplied bundle because both are the kernel of the same actual character.

In the two genuine pieces this horizontal fibre covers the orbifold bases with total degrees \(D,E\), respectively: a regular fibre circle has exactly the absolute number of points given by its degree. This holds also if the horizontal intersection with a single piece is disconnected, summing across its actual components. The annulus-one-cone orbifold has Euler characteristic \(-1+1/d\), and the disk-two-cone orbifold has Euler characteristic \(-1+1/a+1/b\). Joining the true horizontal components along their boundary circles changes no Euler characteristic. Therefore
\[
           N:=2g-1=D(1-1/d)+E(1-1/a-1/b)\ \ge\ D/2.
\]
The last inequality holds even if the two old inner orders are initially both two, since the second summand is nonnegative. No coprimeness of \(a,b\) is assumed here.

## 2. Strictness forces a regular outer cap and transfers the inequality

By the genuine preceding cable theorem, the supplied actual lens slope is either the outer fibre or a genuine outer section.

If \(f=h_C\), then \(D=p\) and the strict inequality \(Nv<p\), together with \(N\ge D/2\), gives \(v<2\). Its actual degree-one \(\xi\) is therefore a genuine section (distance one from the actual fibre).

If \(f\) is a genuine section, use its true basis with \(h_C\) and orient \(f\) with degree \(p\). Orient \(\xi=u f+z h_C\) with \(u>0\), since a pure fibre slope has degree divisible by \(d\ge2\). Here \(|z|=v\). The actual degree equation gives
\[
                  pu\le Dv+1\le 2Nv+1\le 2p-1.
\]
The final inequality uses strictness and the integrality of \(Nv\). Thus \(u=1\), again making the actual \(\xi\) a genuine section of the outer cable. This proves the required regular cap in both cases without invoking rank sufficiency for that cap.

Now apply the exact meridian transfer of the preceding genuine cable theorem at this actual section \(\xi\). Filling \(\xi\) is the true \(R(m_\xi)\), an integral homology sphere by the actual degree-one condition. As the preceding theorem proves for any such admissible actual section (irrespective of finiteness), \(H_1(R)=\mathbb Z\), the actual cone orders \(a,b\) are coprime, and \(\phi|_{\pi_1(R)}\) has image \(d\mathbb Z\), with \(E=d ab\). The normalized inner character \(\phi/d\) has a genuine horizontal bundle with connected one-boundary fibre (construct it as in §1; on its real boundary the degree-one inner slope gives surjectivity). Put
\[
                              N_R=ab-a-b\ge1.
\]
Its true fibre genus satisfies \(2g_R-1=N_R\). The already established genus identity becomes
\[
                             N=dN_R+\frac{d-1}{d}D.
\]

For the fibre-comparator case, the genuine preceding theorem gave \(p=d=D\). Thus \(N=dN_R+d-1\ge2d-1>d\), contradicting the strict inequality for any positive \(v\). There is therefore no strict candidate in this genuine fibre-comparator case.

For the section-comparator case, \(f,\xi\) are both actual sections. Their difference, after orienting their two section coefficients alike, is a true multiple of \(h_C\) of absolute value \(v\). Their absolute degrees are respectively \(p,1\), hence \(p=Dv\pm1\). The strict inequality becomes
\[
                         (dN_R-D/d)v<\pm1 .
\]
The coefficient in brackets is an integer, as \(d\mid D\). Since \(v\) is a positive integer and the right side is at most one, it follows that \(dN_R\le D/d\), i.e. \(D\ge d^2 N_R\). Consequently
\[
                            N\ge d^2 N_R,qquad
                          N_R d^2v\le Nv<p.
\]

In the true inner basis \((s_i,h_C)\) of the cable interface, the preceding exact section-cap meridian formula is \(m_n=d s_i-(dn+e)h_C\). Applying it to the two actual outer sections differing by \(v\) shows that their actual **inner** meridians \(m_f,m_\xi\) have geometric distance \(d^2v\), by their actual determinant. The former is precisely the actual inner lens comparator of order \(p\), since the true \(C(f)\) is a solid torus. The latter is the already actual degree-one inner filling slope. Thus the strict genus inequality has transferred:
\[
                              N_R\Delta(m_f,m_\xi)<p .
\]
No assumption whatsoever of minimal inner knot-instanton rank has been made in this step.

## 3. The inner actual Seifert cap is finite, and the rank equivalence

The true disk-base two-cone inner piece \(R\), with \(H_1(R)=\mathbb Z\) and its actual genuine lens comparator \(m_f\), satisfies the [generic genuine Seifert lens theorem, §§1–2](poincare-r03-a-supplied-seifert-lens-exterior-has-an-exact-marked-sphere-and-poincare-degree-one-filling-roster.md). In particular \(m_f\) is a section, \(|\deg_R(h_R)|=ab\), and \((m_f,h_R)\) is a true peripheral basis. Write the actual inner slope \(m_\xi=u' m_f+z' h_R\) with \(u'>0\); it cannot be pure fibre as its inner degree is one. Its actual distance \(|z'|=d^2v\). The genuine degree equation and the transferred strict inequality give
\[
               p u'\le ab|z'|+1
                    \le \frac{ab(p-1)}{N_R}+1
                    <\frac{abp}{N_R}.
\]
The final strict step uses \(N_R<ab\). This is the spherical inequality \(1/u'+1/a+1/b>1\) on the **true** inner cone orders. If \(u'=1\) the actual cap is the regular genuine sphere fill. If \(u'\ge2\), its triangle quotient is perfect because this genuine cap is an integral homology sphere; the three cone orders are pairwise coprime and the displayed spherical inequality gives exactly \(2,3,5\). The previously verified actual normalized cone gluing identifies the positive or negative genuine Poincaré model. Thus the asserted finite actual fill has been proved using only the strict inequality and the supplied true cable geometry.

If the original actual primitive lens core has knot-instanton rank \(p\), the [strict exact rank-one theorem](poincare-r03-the-strict-genus-distance-inequality-is-an-exact-rank-one-filling-test-for-an-actual-primitive-floer-simple-core.md) makes its actual rank-one condition equivalent to the strict inequality. The argument just given proves finiteness in that case. Conversely every finite actual degree-one fill has already been shown in the actual generic cable transfer theorem to be a known sphere or Poincaré model, each having framed rank one (for the finite spherical Seifert model see [Alfieri–Baldwin–Dai–Sivek, Corollary 1.4](https://arxiv.org/pdf/2010.03800#page=2)). This proves the claimed equivalence with no general finite-group recognition or inner knot-instanton hypothesis. In particular the previously verified actual outer finite section list is the exact rank-one list for this supplied geometry, independently of a relative Heegaard genus bound.
