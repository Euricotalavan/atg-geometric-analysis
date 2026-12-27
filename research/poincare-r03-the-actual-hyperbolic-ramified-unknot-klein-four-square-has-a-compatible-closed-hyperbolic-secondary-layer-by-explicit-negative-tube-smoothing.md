# The actual hyperbolic ramified-unknot Klein-four square has a compatible closed hyperbolic secondary layer by explicit negative tube smoothing

**R628 — conditional compatible secondary hyperbolicity without Poincaré.** Retain one supplied actual determinant-three ramified-unknot presentation for which the actual ordinary double \(Y\) is closed hyperbolic. Its compatible regular metric makes the three genuine axes in \(X\) disjoint closed geodesics. Form the actual secondary branched double \(W\to X\) along the two exchanged ramified axes \(C_1,C_2\), with true Klein-four action \(\langle z,s\rangle\) and free element \(\tau=zs\), as in [the genuine secondary branched square](poincare-r03-the-actual-determinant-three-ramified-unknot-tower-has-a-marked-klein-four-branched-square-with-a-doubled-source-and-one-free-involution.md). Then \(W\) admits a **single genuine closed hyperbolic metric in which this whole actual Klein-four action is isometric**. In particular the actual free double quotient \(P=W/\tau\) is closed hyperbolic with the compatible pulled-down metric; the actual other quotient \(W/s=Q\#Q\) is a hyperbolic orbifold with the genuine two-component order-two marked branch. This is conditional on hyperbolicity and the disk being present in the supplied original presentation; neither simultaneous global existence of that original geometry nor recognition of \(Q\) is inferred.

## 1. Explicit smooth strictly negative curvature on the real branched cover

Choose small genuine disjoint tubular neighborhoods of the two actual geodesic axes \(C_1,C_2\) in the compatible closed hyperbolic \(X\). Choose the same small radius \(b>0\) for both with their closures disjoint. Outside the two tubes the pullback metric on \(W\) is genuinely ordinary hyperbolic. Near either branch core take actual Fermi coordinates in the hyperbolic geodesic tube,
\[
                  dr^2+\sinh^2r\,d\vartheta^2+\cosh^2r\,du^2 ,
\]
where \(u\) is arclength along the geodesic and \(\vartheta\) is the normal angle in a parallel normal frame. On the new branched double, with \(\theta=\vartheta/2\) of period \(2\pi\), this genuine pulled-back path metric away from the axis is
\[
                   dr^2+4\sinh^2r\,d\theta^2+\cosh^2r\,du^2.
\]
At the true branched core use the radial completion chart $(r\cos\theta,r\sin\theta,u)$ as the new smooth normal atlas: the base radial coordinate $r$ is the square of the old normal radius if the original branched map was written as an ordinary complex square. This change is an explicit radial homeomorphism, smooth away from the core, and defines a smooth structure on the same actual topological $W$; it is compatible with the actual constant angular and longitudinal deck transitions and signs, so all actual actions remain smooth in this atlas. Equivalently one may conjugate by an equivariant radial collar reparametrization to the old smooth atlas, chosen to be the identity outside the tubes. Global normal holonomy is handled by the actual joint angular rotation/longitudinal translation identifying the ends of the Fermi tube; the cover may add a half-turn to the lifted angular holonomy along the core. Either such constant angular transition leaves every radial warped metric below unchanged. No restriction on the original twist angle or tube radius is needed.

We smooth just the angular coefficient. Choose a small \(a\in(0,b)\) such that the two numbers
\[
 A=2\cosh b-\cosh a,\qquad
 B=2\sinh b-\sinh a-(b-a)\cosh a
\]
satisfy \(A>0,\ 0<B<(b-a)A\). Such \(a\) exists: at the limit \(a=0\), \(A=2\cosh b-1>0,\ B=2\sinh b-b>0\), and
\[
 bA-B=2(b\cosh b-\sinh b)>0
\]
since the function in parentheses vanishes at zero and has derivative \(b\sinh b>0\). By continuity the strict conditions persist for sufficiently small positive \(a\).

There is a smooth strictly positive function \(h\) on \([a,b]\), agreeing with \(\sinh r\) near \(a\) and with \(2\sinh r\) near \(b\), for which
\[
                \int_a^b h(r)\,dr=A,\qquad
                \int_a^b(b-r)h(r)\,dr=B .
\]
For a completely explicit existence argument, first choose such a positive \(h_0\) with arbitrarily small total mass by using very narrow genuine endpoint collars and a very small positive value in the middle connected by smooth positive interpolations (keep the two indicated exact endpoint formulas). For sufficiently small mass, the residual required mass \(A_1=A-\int h_0\) is positive and the residual mean
\[
 m_1=\frac{B-\int(b-r)h_0}{A_1}
\]
lies strictly between zero and \(b-a\). Choose two smooth nonnegative integral-one bumps in the open interval with disjoint short supports, outside the chosen endpoint collars, and with their weighted means for the function \(r\mapsto b-r\) on opposite sides of \(m_1\). Their positive weights are the two unique positive coefficients whose sum is \(A_1\) and weighted sum is \(A_1m_1\), because \(m_1\) lies strictly between these means. Add them to \(h_0\). This constructs the claimed strictly positive \(h\) with exact two moments.

Set \(f(r)=\sinh r\) for \(0\le r\le a\), and on \([a,b]\) put
\[
                f(r)=\sinh a+(r-a)\cosh a
                       +\int_a^r(r-t)h(t)\,dt .
\]
Its initial value and derivative agree with \(\sinh r\); because \(h=\sinh r\) near \(a\), uniqueness of integration shows equality on an actual collar there, not just two matched derivatives. The two moments give \(f'(b)=2\cosh b,\ f(b)=2\sinh b\). As \(h=2\sinh r\) near \(b\), backward integration gives exact equality with \(2\sinh r\) in an actual collar there as well. Extend by \(2\sinh r\) outside \(b\). All jets thus agree at both splices. On \(r>0\) the actual function satisfies \(f>0,\ f'>0,\ f''>0\), from its positive initial data and derivative \(h>0\), or the two explicit endpoint formulas.

On each real branched tube replace the pullback metric with
\[
                  g=dr^2+f(r)^2d\theta^2+\cosh^2r\,du^2 .
\]
Near \(r=0\) this is the ordinary smooth hyperbolic Fermi metric with period \(2\pi\), so the actual core has smooth normal charts rather than an angle singularity. At the outer collar it is exactly the original pullback. On \(r>0\), the curvature operator in the orthonormal radial/angular/longitudinal planes is diagonal; the three entries of the twice-warped product, by its elementary connection formula, are
\[
       -\frac{f''}{f},\qquad -\frac{(\cosh r)''}{\cosh r}=-1,\qquad
       -\frac{f'}{f}\tanh r.
\]
All are strictly negative. Thus every two-plane has strictly negative sectional curvature, including the inner standard collar and exterior. This supplies an actual smooth strictly negatively curved metric on the compact \(W\), with no appeal to a merely formal conical metric or to irreducibility of an arbitrary aspherical three-manifold. It also realizes the real Klein-four action isometrically in this auxiliary metric: \(z\) is a normal half-turn on each branch tube, \(s\) lifts the genuine hyperbolic isometry exchanging the two axes, and on the actual Fermi charts these preserve \(r\) and act by constant longitudinal/angle shifts and their allowed sign reversals. Use the same \(f\) on the two genuine exchanged tubes; all angular holonomy and these isometries preserve the displayed metric. Outside they were ordinary local isometries already. The free quotient \(P\) also obtains the actual auxiliary negative metric.

## 2. Pre-Poincaré irreducibility and compatible true hyperbolic geometry

The Riemannian Cartan–Hadamard theorem for this actual complete negative metric identifies its universal cover diffeomorphically, by an actual exponential map, with \(\mathbb R^3\). This is stronger than just contractibility, and supplies the required noncircular irreducibility. Indeed any actual embedded sphere in \(W\) lifts homeomorphically to an embedded sphere in this \(\mathbb R^3\). In the smooth or PL category the classical Schoenflies theorem makes its bounded side an actual ball. Distinct deck translates of the sphere are disjoint (the sphere's ordinary covering preimages are disjoint and each maps homeomorphically); a deck transformation preserving that component would be identity. Two corresponding bounded balls with disjoint boundaries either have disjoint interiors or one is strictly contained in the other, by separation in \(\mathbb R^3\). Their volumes are equal because deck transformations are isometries, ruling out strict containment. Therefore the lifted ball projects injectively to an actual ball bounding the original sphere in \(W\). The identical reasoning works for the freely covered recipient \(P\). No implication 'aspherical implies irreducible' for arbitrary three-manifolds was used.

The negatively curved compact manifold has no subgroup \(\mathbb Z^2\) in its genuine fundamental group. For instance every nonidentity deck transformation has a geodesic axis (minimize a nontrivial closed free homotopy class in the compact quotient and lift), unique in strictly negative curvature, and any commuting element preserves the same axis, where it acts by translation if it commutes with a nonzero translation. The translation action is faithful because a deck map fixing a point is identity, and discrete by properness, so this centralizer is cyclic. This is also the classical Preissmann argument. The group is infinite and not virtually cyclic, since its universal cover is \(\mathbb R^3\), its closed aspherical oriented manifold is a \(K(\pi,1)\) with nonzero third integral homology, and a finite-index cyclic group would give a compact oriented cover with impossible third group homology. There is thus no essential torus in either actual irreducible manifold.

Now use the pre-Poincaré cyclic-isotropy action theorem of Boileau--Porti, *Geometrization of 3-orbifolds of cyclic type*, Astérisque 272 (2001), Corollary 1, printed p.5; author preprint 1998, physical PDF p.3, https://arxiv.org/pdf/math/9805073#page=3. It states that a compact orientable irreducible three-manifold of Euler characteristic zero with a finite positive smooth group action having nontrivial cyclic stabilizer type admits an invariant family of incompressible tori and invariant geometric pieces. The supplied actual entire Klein-four action on this \(W\) has exactly the disjoint two-axis fixed sets of \(z,s\) and free \(zs\); hence all its nontrivial stabilizers are cyclic of order two, and the action is positive smooth (indeed auxiliary isometric). The manifold is closed orientable irreducible, so has Euler characteristic zero, and atoroidal by the preceding strict negative metric. The actual invariant torus family is therefore empty. The theorem gives a single genuine invariant closed geometric structure. It is hyperbolic: the nonhyperbolic closed geometries have finite or virtually cyclic group or contain a rank-two abelian group, by the classical geometry classification (the Seifert cases have the fibre/another infinite direction unless finite or virtually cyclic). All of those alternatives are excluded by the group argument above. This is a genuine hyperbolic metric preserved by **the same full action** on \(W\). Its actual free isometric quotient \(P\) is consequently hyperbolic and its other two genuine order-two quotients are compatibly marked hyperbolic orbifolds. In particular the quotient by \(s\) has actual ordinary underlier \(Q\#Q\) and its genuine two branch circles, by the preceding topological theorem. It need not be a hyperbolic manifold underlier, and no sphere-recognition statement is made. \(\square\)
