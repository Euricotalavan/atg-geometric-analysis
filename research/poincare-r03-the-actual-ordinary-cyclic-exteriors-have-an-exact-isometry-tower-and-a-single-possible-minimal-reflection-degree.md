# The actual ordinary cyclic exteriors have an exact isometry tower and a single possible minimal reflection degree

**R569 — genuine finite covers of one marked exterior; orientation reversal is not inferred from a lattice reflection.** Let \(X\) be the exterior of an actual knot in an oriented integral homology 3-sphere, with complete finite-volume hyperbolic interior. Use the actual ordinary degree-\(m\) cyclic exteriors \(X_m\) and the actual cusp basis \(\mu_m,\lambda_m\), projecting to \(m\mu,\lambda\). On one marked base horotorus let \(u,v\) be the translations of \(\mu,\lambda\), and put \(\kappa=2\langle u,v\rangle/|v|^2\), independently of horotorus height. Write \(\mathcal I(Y)\) and \(\mathcal I^+(Y)\) for the full and orientation-preserving isometry groups of the complete hyperbolic interior of the genuine \(Y\). Then for **every** \(m\ge1\), actual lifting and descent give
\[
        1\longrightarrow C_m\longrightarrow \mathcal I^+(X_m)
           \longrightarrow \mathcal I^+(X)\longrightarrow1 .
\]
For orientation-reversing isometries, if \(\kappa\) is irrational none of the actual \(X_m\) has one. If \(\kappa=a/b\) is in lowest terms, \(b>0\), an actual \(X_m\) has an orientation-reversing isometry **if and only if**
\[
                 b\mid m\qquad\text{and}\qquad
                 X_b\text{ has an orientation-reversing isometry}.
\]
In the same rational case for every \(b\mid m\) the actual intermediate cover gives an exact sequence of full isometry groups
\[
       1\longrightarrow C_{m/b}\longrightarrow \mathcal I(X_m)
          \longrightarrow \mathcal I(X_b)\longrightarrow1 .
\]
The arithmetic test does not assert that \(X_b\) has the required symmetry. There is no restriction on the actual first Betti number of \(X_m\) or \(X_b\).

## 1. The actual longitude and the orientation-preserving sequence

Let \(\alpha_X:\pi_1(X)\to\mathbb Z\) be the genuine meridian degree, and \(\alpha_m=\alpha_X/m\) on the actual mod-\(m\) kernel. It takes \(\mu_m\) to \(1\). An actual Seifert surface for the knot lifts because its loops have zero degree: push each into its product collar disjoint from the spanning face used to calculate algebraic intersection. One lift has its actual boundary equal to \(\lambda_m\), which is therefore integrally null-homologous in \(X_m\). It follows that the unique rational peripheral kernel line of \(H_1(\partial X_m;\mathbb Q)\to H_1(X_m;\mathbb Q)\) is \(\mathbb Q\lambda_m\), even when \(H_1(X_m;\mathbb Q)\) is larger than a line.

Every isometry preserves the true unique cusp and its rational kernel line. On the actual lifted horotorus its affine action has an orthogonal lattice linear part: in the upper half-space model, a lift fixing the cusp point acts by an affine similarity, and preservation of its cusp lattice \(\langle mu,v\rangle\) forces scale one by covolume. This affine torus action is faithful. Indeed a lift of an isometry acting trivially there may be adjusted by a cusp translation to act identically on its horosphere and hence on upper half-space. The actual deck subgroup on this horotorus consists of translations by \(ju\) modulo \(\langle mu,v\rangle\), \(j\in\mathbb Z/m\). An orientation-preserving isometry has orthogonal linear part \(\pm I\) since it preserves the \(v\)-line. Its affine action conjugates translation by \(u\) to translation by \(\pm u\). By faithfulness, it normalizes the actual deck subgroup, and descends to an orientation-preserving isometry of \(X\). Every orientation-preserving isometry of \(X\) lifts to the complete cover: the degree map comes from \(H_1(X;\mathbb Z)=\mathbb Z\) and its mod-\(m\) kernel is characteristic. The kernel of descent is exactly the genuine deck group. This gives the first sequence.

## 2. Reflection descends to the minimal allowed degree and lifts back

For an orientation-reversing isometry \(g\) of \(X_m\), its linear part acts on \(v\) by \(\varepsilon=\pm1\) and on the perpendicular line by \(-\varepsilon\). Thus the upstairs meridian vector \(m\,u\) (the vector of \(\mu_m\), not \(\mu\)) maps to \(-\varepsilon (m\,u)+\varepsilon m\kappa v\), which requires \(m\kappa\in\mathbb Z\) in the actual lattice. This rules out irrational \(\kappa\) and forces \(b\mid m\) in the rational case.

In the rational case let \(b\mid m\). Whenever an actual orientation reversal \(g\) exists, it sends the actual translating subgroup \(D=C_m\) to \(D'\) generated on the marked horotorus by translation by \(u-\kappa v\), with the same possible overall sign. A translation \(ju\) lies in \(D'\) exactly if
\[
   ju \equiv j'(u-\kappa v)\pmod{\langle mu,v\rangle},
   \qquad\text{equivalently }j'\equiv j\pmod{m},\quad b\mid j'.
\]
Therefore \(D\cap D'=\langle bu\rangle=C_{m/b}\) in the faithful actual cusp action. Since \(g^2\) is orientation preserving, it normalizes \(D\), so \(g\) exchanges \(D,D'\) and normalizes their intersection. The quotient by this intersection is precisely the actual ordinary \(X_b\), and \(g\) gives its genuine orientation-reversing isometry. Orientation-preserving isometries already normalize \(D\), whose subgroups are characteristic, so they also descend through the degree-\(m/b\) stage. This proves descent for the full group and identifies its kernel.

For lifting back, use the primitive integral class \(\alpha_b\in H^1(X_b;\mathbb Z)\) above. Rational or real transfer for the actual finite regular cover \(X_b\to X\) gives
\[
           H^1(X_b;\mathbb R)^{C_b}=\mathbb R\alpha_b .
\]
Every orientation-preserving isometry of \(X_b\) normalizes \(C_b\) by §1, hence preserves this line. If \(h\) is orientation reversing, set \(C_b'=hC_bh^{-1}\). These two groups commute elementwise: both act by cusp translations, which commute, and the actual cusp action is faithful. Consequently \(C_b'\) acts on the displayed invariant line. Each of its cusp translations acts trivially on \(H_1(\partial X_b)\), so it must fix \(\alpha_b\) on that line, as seen by the evaluation \(\alpha_b(\mu_b)=1\). Pulling back by \(h\) now shows \(h^*\alpha_b\) is \(C_b\)-invariant, and hence lies on the same real line. All resulting scalars for actual isometries are \(\pm1\), since the integral class is primitive and the automorphism and its inverse preserve integral cohomology. This proves preservation of the true degree line even at Alexander-root resonance, without assuming the full cohomology is one-dimensional.

The actual cover \(X_m\to X_b\) has group obtained by reducing \(\alpha_b\) modulo \(m/b\). Its kernel is preserved by every actual isometry of \(X_b\) by the preceding argument, so all lift isometrically. This proves surjectivity of the full descent, and lifts any actual orientation reversal of \(X_b\) to every multiple of \(b\). It finishes all the exact assertions. ∎