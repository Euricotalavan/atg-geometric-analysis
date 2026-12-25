# The actual iterated cable chain transfers the strict degree-one genus test to its terminal Seifert piece

Supply a genuine compact connected oriented irreducible exterior \(X\) with injected single torus boundary, \(H_1(X;\mathbb Z)=\mathbb Z\), and an actual lens filling \(X(f)\) of order \(p\ge2\). Suppose the actual exterior has a genuine primitive surface fibration with connected one-boundary fibre of positive genus \(g\), and has the following supplied geometric chain: along disjoint actual essential tori it is a succession of \(n\ge0\) oriented annulus-base one-cone cable spaces of genuine orders \(d_1,\ldots,d_n\ge2\), followed by a real orientable disk-base two-cone Seifert piece of orders \(a,b\ge2\). All attaching maps and actual port bases are retained; in particular the chain means that the first cable has its only inner port attached to the next actual piece, not an arbitrary graph of Seifert groups.

For any true degree-one slope \(\xi\) on the given outermost boundary put \(v=\Delta(f,\xi)>0\). Then:

* If the actual filling is finite, both actual slopes are true section slopes at every cable stage. Removing the actual solid-torus section caps, the two marked meridians descend to a real degree-one slope \(\xi_*\) and a true lens comparator \(f_*\) of the **same order** \(p\) in the terminal actual disk-two-cone piece. Its true homology is \(\mathbb Z\), \(a,b\) are coprime, and
\[
                   V_*:=\Delta(f_*,\xi_*)=v\prod_{i=1}^n d_i^2.
\]
Its actual filling is either the known standard sphere or the known Poincaré sphere, which identifies the original actual filling of \(X\) by the genuine solid-torus substitutions.
* If instead one only knows the strict inequality \((2g-1)v<p\) on this supplied geometry, both marked slopes again descend through every genuine cable section. They reach the same real finite cap alternatives, and in addition the transferred strict inequality is
\[
                             (ab-a-b)V_*<p .
\]
No inner knot-instanton rank assumption is needed.
* Consequently if the supplied genuine primitive lens core has knot-instanton rank \(p\), its actual framed-rank-one degree-one filling slopes are exactly its true finite-group degree-one filling slopes, by the independently established strict criterion. This does not infer finite group from rank on arbitrary exteriors.

The actual terminal slope makes the following additional exact necessary numerical tests. In the genuine terminal basis \((f_*,h_*)\), where \(h_*\) is the true regular fibre, let \(u=\Delta(\xi_*,h_*)\). It is one in the sphere case, or the missing order \(\ell\) from \(\{2,3,5\}\) in the Poincaré case (the old \(a,b\) are the other two). Then
\[
                             u p=ab V_*\pm1 .
\]
In particular a supplied cable chain of length \(n\) can have a true simply connected degree-one filling only if \(p\ge6\cdot4^n-1\). If its actual \(X\) is non-Seifert, e.g. the genuine chain consists of the canonical JSJ tori, then in this simply connected case \(v=1\) by cyclic surgery, and \(p=ab\prod_i d_i^2\pm1\) exactly. These tests do not assert the existence of the indicated actual chain or any restoring-core placement.

## 1. Actual induction data and the fibre-comparator obstruction

The geometric transfers in the [genuine one-cable finite-transfer theorem](poincare-r03-a-genuine-two-piece-cable-lens-exterior-has-an-exact-outer-section-and-inner-meridian-finite-filling-test.md) use only a genuine injected inner torus and the actual cable structure to the outside of it. The part at issue when iterating them is retaining the hypotheses on the true inner exterior, and excluding the fibre-comparator case even when the inner exterior still has more cable pieces. We give these steps explicitly.

For a current stage write \(X_0=C\cup_T R\), where \(C\) is the outermost actual cable of order \(d\) and \(R\) the remaining actual chain; if it is a terminal piece, end the induction instead. The actual primitive character of \(X_0\) is \(\phi_0\), and its actual lens order is \(p\). Every regular fibre of its actual Seifert pieces has nonzero \(\phi_0\)-degree. Indeed within each genuine cable or disk-two-cone piece the regular fibre is central of infinite order, and the genuine fibre quotient is \(C_d*\mathbb Z\) or \(C_a*C_b\). In either case lift two free-factor generators and take their commutator, whose projection has infinite order and whose degree is zero. If the regular fibre had zero degree as well, their commuting independent subgroup would be \(\mathbb Z^2\) in the real free fibre kernel, impossible. The true piece groups themselves inject in \(\pi_1(X_0)\) by the actual torus amalgams. This is the argument of the [one-cable strict theorem, §1](poincare-r03-the-strict-fibre-genus-distance-bound-forces-a-finite-degree-one-fill-on-an-actual-two-piece-cable-lens-exterior.md#1-the-true-horizontal-degree-and-genus), valid for each of the finitely many supplied pieces.

The true horizontal fibration can be built from these nonzero degrees using the same local pants circle maps, actual cone core-angle extensions and matching actual linear torus collars of that theorem. The total surface Euler characteristic is the sum of the actual horizontal covering contributions from all pieces; gluing along the genuine boundary circles changes no Euler characteristic. In particular with \(D=|\phi_0(h_C)|\) for the outermost real fibre, the actual genus number \(N=2g_0-1\) satisfies \(N\ge D/2\) from this cable's term \(D(1-1/d)\); all other orbifold Euler contributions are nonpositive.

For finiteness, a non-fibre outer slope at distance at least two leaves the true inner boundary of the filled cable injected, so it injects into the genuine whole filled group by the still-injected actual \(R\) side. Such a filling has infinite group. The actual outer fibre has degree divisible by \(d\) and cannot be a degree-one slope. Thus a finite degree-one \(\xi_0\) is an actual section. The actual lens comparator \(f_0\) is either the fibre or a section. If starting instead from \(N\Delta(f_0,\xi_0)<p\), the genuine calculation of the one-cable strict theorem gives the same section conclusion for \(\xi_0\): for \(f_0=h_C\) it follows from \(N\ge p/2\), and for a section use the true basis \((f_0,h_C)\), write \(\xi_0=u f_0+z h_C\) with \(u>0\), and obtain \(pu\le D|z|+1\le 2p-1\) by strictness. Thus \(u=1\).

The actual regular section cap of \(\xi_0\) on the cable is a real solid torus, with true inner meridian
\[
                             m_{\xi}=d s_i-(dn_\xi+e)h_C
\]
in the actual cable product marks of the one-cable theorem (the true outer section is \(s_o+n_\xi h_C\)). Its genuine resulting closed fill is \(R(m_{\xi})\). The filled homology is zero, so \(H_1(R)=\mathbb Z\), with \(m_{\xi}\) an actual unit-degree slope for its primitive character. This conclusion does not require \(R\) to be the terminal piece: a torus-boundary compact oriented exterior has first Betti number at least one; killing a single slope can give zero homology only if it has rank exactly one and no torsion, since in rank one the quotient order at nonzero degree is the degree magnitude times the torsion order. The true inclusion gives \(\phi_0(m_\xi)=-d\phi_0(\xi_0)\) by the actual cone and section relations. Hence \(\phi_0|_R\) has image \(d\mathbb Z\). Up to an overall sign its division by \(d\) is the true primitive character \(\phi_R\) on the actual \(R\).

Every regular fibre of the remaining actual chain has nonzero \(\phi_R\)-degree because the same was true under \(\phi_0\). The same horizontal map construction therefore supplies a genuine bundle of \(R\) representing this primitive degree; the fibre is connected, and it has a single boundary because its actual boundary image contains the degree-one \(m_\xi\). Its genus is positive: at a terminal piece this follows from its two coprime cone orders and boundary injection; with any remaining cable there is already a strictly negative Euler contribution from that cable, and the terminal two-cone contribution is nonpositive. Thus write \(N_R=2g_R-1\ge1\). The actual horizontal fibre contributions in \(X_0\) over \(R\) are multiplied by \(d\), giving the exact recursion
\[
                             N=dN_R+D(1-1/d).
\]
This proves the full inner genus normalization from actual degree images without an inner Floer hypothesis.

If \(f_0=h_C\) were the cable fibre, the exact genuine group calculation by killing it on the exterior remains
\[
                         \pi_1(X_0(f_0))=C_d*\pi_1(R(h_C)).
\]
Hence \(p=d\) and \(R(h_C)\) is simply connected, so \(h_C\) is a true unit-degree slope on \(R\) (this also follows from \(\phi_0(h_C)=\pm d\)). For strictness, the preceding identity now gives \(N=dN_R+d-1\ge 2d-1>p\), an immediate contradiction.

For an actual finite cap instead, \(m_\xi\) is a true degree-one slope with \(\Delta(m_\xi,h_C)=d\), by the explicit actual inner formula. Keep \(\mu_R=h_C\) as that genuine simply connected cap slope of \(R\), and its true preferred longitude \(\lambda_R\), orienting \(\mu_R\) to degree one. Thus \(m_\xi\) has meridional coefficient \(\pm1\) and longitude coefficient of absolute value \(d\). If \(R\) is terminal disk-two-cone, its actual simply connected cap \(\mu_R\) must be a section, since killing the fibre retains a free product and a nonunit actual cone produces a nontrivial triangle quotient. The regular fibre of this real \(R\) is therefore \(A\mu_R\pm\lambda_R\) with \(|A|=ab\ge6\). The slope \(m_\xi\) has fibre distance at least \(ab d-1\ge11\), so the true inner triangle quotient is infinite. If \(R\) still has a cable, its genuine outer fibre has nonzero \(\phi_R\)-degree divisible by that cable order \(d'\ge2\). Therefore the simply connected \(\mu_R\) is not that fibre and must be a real section, since otherwise the next actual interface still injects. In the basis \((\mu_R,\lambda_R)\) its actual regular fibre is \(A\mu_R\pm\lambda_R\), now with \(|A|\ge d'\ge2\) by the nonzero degree. Hence \(m_\xi\) has fibre distance at least \(2d-1\ge3\). Its true filling on that outer cable leaves the next real torus injected, giving infinite group. This contradicts the actual finite hypothesis in either remaining-chain case. No recognition of the simply connected manifold \(R(\mu_R)\) as a sphere was needed for this step.

Thus in either induction hypothesis \(f_0\) must be a genuine section along with \(\xi_0\).

## 2. The actual marked recursion and terminal finite caps

The two genuine section attachments on \(C\) are actual solid-torus caps. They give the true inner meridians \(m_f,m_\xi\), with
\[
       R(m_f)=X_0(f_0),\qquad R(m_\xi)=X_0(\xi_0),\qquad
       \Delta(m_f,m_\xi)=d^2\Delta(f_0,\xi_0).
\]
The last equality is the exact determinant of the two actual section meridian vectors with first coefficient \(d\) and second coefficients differing by \(d\Delta(f_0,\xi_0)\). The filled lens comparator is thus still the actual one of order \(p\). The actual inner fibre and homology hypotheses were verified in §1; the remaining finite chain and its port marks are unchanged.

If starting from finite group, the actual inner closed filling is the same finite-group manifold. If starting from strictness, let \(v_0=\Delta(f_0,\xi_0)\); the true difference of the two outer section vectors gives \(D v_0=p\pm1\) from their actual homological degrees. Substitute in the real genus recursion:
\[
                    (dN_R-D/d)v_0<\pm1.
\]
Since the coefficient is an integer, this gives \(D\ge d^2 N_R\), so
\[
                 N_R\,\Delta(m_f,m_\xi)=N_R d^2 v_0\le Nv_0<p.
\]
This is exactly the required new strict inequality, without any inner knot-instanton calculation. One may now iterate the same proof on this actual shorter chain. At the terminal disk-two-cone piece, the actual lens comparator must be a section, the cone orders are coprime from its now verified \(H_1=\mathbb Z\), and the actual finite case is classified by the [generic genuine Seifert lens roster](poincare-r03-a-supplied-seifert-lens-exterior-has-an-exact-marked-sphere-and-poincare-degree-one-filling-roster.md). In the strict case its true genus number is \(ab-a-b\), and the actual terminal degree equation gives the spherical inequality exactly as in §3 of the one-cable strict theorem, hence the same genuine sphere or Poincaré caps. This argument uses the true horizontal genus and not any assumption of an inner instanton-minimum core.

At every step the same actual closed lens manifold and the same actual closed unit-degree filling have been retained by genuine solid-torus section substitution. Induction over the supplied finite chain now proves both assertions and \(V_*=v\prod_i d_i^2\), including the length-zero case. In the terminal real basis \((f_*,h_*)\) orient the degree-one slope to give positive section coefficient \(u\). Its absolute degree equation uses the actual \(|\deg(h_*)|=ab\), the actual comparator degree \(p\) and \(|z_*|=V_*\); hence \(|up-abV_*|=1\). The terminal cap classification forces \(u=1\) for the sphere or the missing order \(\ell\) for the genuine \(2,3,5\) case. This proves the stated exact arithmetic. In the sphere case, \(ab\ge6\), \(V_*\ge4^n\), so \(p\ge6\cdot4^n-1\). For a genuine non-Seifert outer exterior, actual cyclic surgery gives \(v=1\) in this simply connected case as already established in the [genuine geometric distance router](poincare-r03-a-genuine-lens-comparator-imposes-cyclic-and-finite-filling-distance-screens-on-the-actual-exterior.md).

Finally, if the original genuine lens core is primitive and knot-instanton-minimal, the [exact strict rank-one criterion](poincare-r03-the-strict-genus-distance-inequality-is-an-exact-rank-one-filling-test-for-an-actual-primitive-floer-simple-core.md) makes rank one equivalent to the initial strict inequality. Its finite consequence was proved geometrically above. Conversely every finite filling has now been actually identified with one of the two independently known sphere models, both of framed rank one. This proves the exact rank equivalence for the supplied genuine chain and no arbitrary occurrence claim.
