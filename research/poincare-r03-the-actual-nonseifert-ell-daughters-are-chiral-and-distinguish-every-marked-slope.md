# The actual non-Seifert ell daughters are chiral and distinguish every marked slope

Use the fixed genuine flat order-five two-cusp parent \(V\) and the literal inner filling slope \(\ell\). In the original signed outer basis \((\mu,\sigma)\), the closed manifolds
\[
M_{u,v}=V(u\mu+v\sigma,\ell),\qquad u>0,\quad \gcd(u,v)=1,\quad (u,v)\ne(1,1),
\]
are chiral and pairwise nonhomeomorphic even without orientation or markings. In fact **every** primitive outer slope in this supplied inner-\(\ell\) branch gives a different unoriented manifold: the remaining two slopes give respectively the reducible \(\sigma\)-closure and the irreducible Seifert \(\mu+\sigma\)-closure. We do not claim chirality of those two closures here.

## 1. The surviving actual \((3,4)\)-piece fixes orientation and both slopes of its boundary

By the [complete outer-closure calculation](poincare-r03-the-actual-flat-order-five-ell-branch-has-exactly-one-seifert-outer-filling.md), each listed non-Seifert \(M_{u,v}\) is irreducible and has exactly one JSJ torus. Its two genuine pieces are the fixed \(Q\) over the disk with cone orders \(3,4\) and the filled \(U_{u,v}\) over the Möbius band, with a single cone of order \(u\) when \(u\ge2\). Keep the shared actual torus generators \(x,h\) from the [embedded JSJ marking](poincare-r03-the-actual-flat-order-five-ell-stage-has-one-marked-seifert-jsj-torus.md). On \(Q\) the signed relations are \(z^3=y^4=h\), \(x=zyh^{-1}\), and the actual torus is \(\langle x,h\rangle\). On \(U_{u,v}\) the group, with that same torus, is
\[
\langle x,q,s\mid qxq^{-1}=x^{-1},\ [s,x]=1,\ s^u x^{u-v}=1\rangle,
\qquad h=sq^2.
\]

A homeomorphism of two such closed manifolds can be isotoped to carry their unique tori and respective cut pieces to one another. It cannot exchange the kinds of pieces. The group of \(Q\) has infinite centre \(\langle h\rangle\) and is not virtually abelian (its quotient \(C_3*C_4\) is not virtually abelian). For \(u\ge2\), the quotient of the group of \(U_{u,v}\) by the infinite normal cyclic \(\langle x\rangle\) is \(C_u*\mathbb Z\), whose centre is trivial. A central element must therefore be in \(\langle x\rangle\), and conjugation by \(q\) inverts it, forcing that element to be trivial. For \(u=1\), the group of \(U_{1,v}\) is the virtually abelian Klein-bottle group. Neither possibility is the group of \(Q\).

Apply the exact [old \(Q\)-side sign test](poincare-r03-the-actual-flat-order-five-ell-stage-is-chiral-and-fixes-every-surviving-slope.md#1-the-actual-one-boundary-jsj-piece-fixes-the-orientation) to the restriction on the fixed \(Q\), after identifying its two supplied copies in their original marks. Its central fibre and boundary basis must be sent to \(h^\epsilon\) and \(x^\epsilon h^j\), with a common \(\epsilon=\pm1\). For completeness, cubing the image of \(z\), and comparing the \(C_3\)-abelian coordinate of \(x\) modulo the centre, force the two signs equal precisely as in that test. Moreover \(H_1(Q)=\mathbb Z a\) with \(z=4a,\ y=3a,\ h=12a,\ x=-5a\). As the image of \(h\) forces \(a\mapsto\epsilon a\), comparing the image of \(x\) yields \(12j=0\), so \(j=0\). Thus the true shared torus action is exactly \(\epsilon I\), not a triangular shear. Its orientation determinant is \(+1\); the orientation sign of a homeomorphism of the compact \(Q\)-piece equals its boundary sign, by its relative fundamental class. Hence any homeomorphism between these manifolds has positive orientation sign in their orientations inherited from the common \(V\). This proves chirality.

## 2. The old shared boundary reads the actual outer slope in twisted integral cohomology

On the genuine \(U_{u,v}\), let \(w\) be its sign character induced by conjugation on the infinite normal cyclic subgroup \(\langle x\rangle\): \(w(x)=w(s)=+1\) and \(w(q)=-1\). It is also the actual fibre-orientation character. A homeomorphism as in §1 carries the marked \(x\) to \(x^\epsilon\) on the true shared boundary, up to a single basepoint conjugation, so carries this normal cyclic and this character to the corresponding ones on the other piece. Their local coefficient groups \(\mathbb Z_w\) can therefore be compared; the arbitrary overall sign of a coefficient identification is irrelevant for the image subgroup below. The character is trivial on the shared torus, since \(h=sq^2\).

Identify \(H^1(U_{u,v};\mathbb Z_w)\) with crossed homomorphisms modulo principal ones (degree one suffices; this does not need an asphericity assertion). A crossed homomorphism \(F\) to this signed additive \(\mathbb Z\) obeys \(F(ab)=F(a)+w(a)F(b)\). Write \(X=F(x)\), \(S=F(s)\). The inversion and commute relations impose no further constraint: the first has \(F(qxq^{-1})=-X=F(x^{-1})\), and the second has the trivial signs on both factors. The filled relation is precisely
\[
uS+(u-v)X=0.
\]
Conversely every such \((X,S)\), with arbitrary \(F(q)\), defines a crossed homomorphism by those actual relations. Also \(F(q^2)=F(q)-F(q)=0\), so \(F(h)=S\). Principal crossed homomorphisms vanish on both \(x\) and \(h\). Therefore on the actual torus dual coordinates to \((x,h)\) the restriction image is exactly
\[
\operatorname{im}\bigl(H^1(U_{u,v};\mathbb Z_w)\longrightarrow H^1(\partial U_{u,v};\mathbb Z)\bigr)
       =\mathbb Z\,(u,v-u);
\]
the vector is primitive since \(\gcd(u,v)=1\).

The true torus map of §1 acts by a common sign, which leaves such an integral line unchanged. Naturality of restriction and of the coefficient system then gives equality of these lines for any homeomorphic daughters. Taking the unique primitive vector with first coordinate positive gives \(u=u'\) and \(v-u=v'-u'\), hence \(v=v'\). That equality is precisely equality of the original unoriented primitive outer slopes, with the sign fixed by \(u>0\). Finally the two excluded slopes are intrinsically distinguished from each other and from these graph daughters by the actual reducible and irreducible Seifert types in the complete outer-closure calculation.
