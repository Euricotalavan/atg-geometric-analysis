# An actual pared-pants assembly has a genus-free cusp-circuit filling bound

Let a connected compact orientable \(3\)-manifold \(X\) be supplied as an **actual** finite gluing of compact oriented blocks \(V\). In each \(V\), suppose the actual annular paring \(P_V\subset\partial V\) makes \((V,P_V)\) a nondegenerate acylindrical pared manifold with **nonempty** incompressible nonparabolic boundary. Suppose that the closures of the nonparabolic faces are all pairs of pants and that they are paired by the specified genuine face homeomorphisms, reversing their induced boundary orientations. Distinct face copies are paired, allowing two face copies in the same block. All nonparabolic faces are paired; each annular-sector end is the indicated boundary circle of exactly one face. These are assumptions on an existing marked cutting and gluing, not on an abstract graph or on unspecified surfaces.

The interior of \(X\) admits a complete finite-volume hyperbolic metric in which the actual seams are simultaneously totally geodesic in the carried marking. Each genuine cusp boundary torus \(T_i\) is an annular circuit; let \(e_i\) be the number of **actual annular sectors** on that circuit. A circuit may pass more than once through the same block, and a sector may join two different punctures of one face. Let \(\ell_i\) be the primitive circle slope of these annuli and let the supplied genuine transverse slope \(\mu_i\) have geometric intersection one with \(\ell_i\). Then
\[
 \widehat{\operatorname{len}}_i(\ell_i)^{-2}\ge \frac{e_i}{4},
 \qquad
 \widehat{\operatorname{len}}_i(p_i\mu_i+q_i\ell_i)^2\ge \frac{e_i p_i^2}{4}.
\]
In particular any nonempty subset \(I\) of primitive fillings with no zero \(p_i\) in that subset is hyperbolic, and has infinite group, whenever
\[
                 4\sum_{i\in I}\frac{1}{e_i p_i^2}\ \le\ \frac{1}{(7.5832)^2}.
\]
There is no genus bound or distinct-vertex requirement, and no hypothesis about the horizontal shears. This proves a criterion for supplied marked assemblies, not a forced decomposition of arbitrary splittings.

## 1. Realize the actual gluings and the true cusp circuits

Apply the [pared geodesic-boundary theorem, Field–Kim–Leininger–Loving, Theorem 2.20, physical PDF pp. 16–17](https://arxiv.org/pdf/2106.15642#page=16) to each supplied pair. Every actual nonparabolic face becomes a complete geodesic thrice-punctured sphere. Each genuine annular paring component becomes the corresponding rank-one annular cusp of that block, with an outward end and its two marked feet. A small horospherical cross-section is a Euclidean strip of positive width modulo the actual primitive translation along its circle direction. This follows by the two vertical boundary lifts through the same parabolic point as in [the three-block construction, §§1–2](poincare-r03-the-actual-marked-theta-drill-splits-geometrically-into-three-two-pants-blocks.md). In particular the two planes bounding the actual strip are distinct even when they project to the same pants: they are the two boundary lifts of the positive-width sector.

Each face gluing can be replaced by the isometry of the same puncture bijection and orientation. Choose one sufficiently small common horocycle length for all feet on each annular circuit. The isometries preserve those horocycles. The replacement preserves the specified topology and peripheral marking: after truncation the difference from the old homeomorphism of compact pants is an isotopy allowing the boundary circles to move in themselves. In each pair apply the correction on just one face copy. The face isotopies in any one block have disjoint face interiors, and their boundary-circle motions extend independently from both ends of each annular sector using disjoint boundary collars there. Extend this isotopy of the block boundary over its actual inward collar. This gives the marked homeomorphism from the original assembly to the isometric assembly; a self-gluing between two distinct face copies uses the very same collar argument. It carries the true \(\mu_i\) rather than choosing a new transverse slope after the fact.

The genuine annular-sector gluing gives a disjoint union of finite circles when each sector is replaced by its transverse interval and the actual paired feet are used. A component can be one sector with ends matched, or many; each sector appears once in its own component. Before that collapse the circle fibres of the annular sections give a circle bundle over this actual circuit. Each such surface is a torus: it is a closed orientable component of the boundary of the oriented assembly, so the circle monodromy preserves its orientation. In particular its circle-fibre class is primitive, with quotient on first homology the integral degree around the actual base circuit. This is the specified \(\ell_i\). The matched strip metrics on that torus, together with the common cusp coordinate above the chosen sections, give a complete rank-two cusp. At each seam the two local hyperbolic metrics agree under reflection in the local geodesic plane. The finitely many compact truncations and complete finite-volume cusp ends fill all of \(X^\circ\) in the carried marking. The volume is the sum of the actual block volumes; no canonical choice of an isometric marking is required.

## 2. Add actual widths around an arbitrary circuit

At an actual \(T_i\), use its chosen common horocycle length \(l_i\) and write the \(e_i\) actual widths as \(w_{i,1},\ldots,w_{i,e_i}\). The [universal sector lemma, §1](poincare-r03-every-geodesic-theta-cusp-has-a-uniform-marked-width-and-a-numerator-filling-bound.md#1-a-geometric-lower-bound-in-the-actual-annular-sector) applies to each one: its proof uses only two distinct actual complete disjoint boundary lifts, and the three coherently based parabolics in the first genuine pants. In particular when a sector returns to the same pants, the other parallel plane is still a **different plane** in the convex universal cover. The translate by the first-plane parabolic is also different and disjoint, as in that proof; neither fact uses distinct projections of the two planes. Hence \(w_{i,j}/l_i\ge1/4\) separately, including a returning sector.

The annuli develop in the actual cyclic order. On a once-around circuit the transverse normal advances add, since consecutive strips lie on opposite sides of their common seam line. It follows that
\[
        r_i:=\sum_{j=1}^{e_i}w_{i,j}/l_i\ge e_i/4.
\]
The signed horizontal displacement of the actual \(\mu_i\), in units of \(l_i\), is some \(t_i\); reversing the orientation of the circuit only reverses its chosen transverse coordinate. A horizontal longitudinal correction does not change the area \(r_i l_i^2\) or the absolute transverse advance of the actual \(\mu_i\). The same Euclidean calculation yields
\[
 \widehat{\operatorname{len}}_i(p_i\mu_i+q_i\ell_i)^2
             =\frac{(q_i+p_it_i)^2}{r_i}+p_i^2r_i .
\]
The displayed bounds follow. For the actual filled subset \(I\), the genuine core link consists exactly of the added cores and its drilled manifold is \(X^\circ\), with all other cusps left complete. The total normalized length is the reciprocal-square sum on precisely \(I\). Apply [Futer–Purcell–Schleimer, Definition 1.3 and Theorem 5.17, physical PDF pp. 6 and 30](https://arxiv.org/pdf/1907.13502#page=30), in their explicit \(7.5832\) filling range. This gives the stated finite-volume hyperbolicity criterion, including partial fillings, without any auxiliary filling on the other true cusps.
