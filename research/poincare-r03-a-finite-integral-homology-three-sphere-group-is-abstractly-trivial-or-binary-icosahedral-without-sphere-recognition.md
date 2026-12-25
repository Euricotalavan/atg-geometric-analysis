# A finite integral homology three-sphere group is abstractly trivial or binary icosahedral, without sphere recognition

## 1. A group-only reduction

Let M be an actual closed connected oriented integral homology three-sphere, and suppose G=π_1(M) is finite. No spherical geometry or recognition of M or its universal cover is assumed.

The finite universal covering p:U→M is an actual closed connected oriented three-manifold, with the lifted orientation. By simply connectedness H_1(U;Z)=0. Poincaré duality and the universal coefficient theorem give H_2(U;Z)=H^1(U;Z)=0; H_0(U;Z)=H_3(U;Z)=Z. Thus U is an integral homology three-sphere, **not asserted to be a standard sphere**. The deck action of G on U is free and orientation preserving. Equivalently, a finite lifted cellular chain complex gives the exact sequence of G-modules

\[
 0\longrightarrow {\mathbb Z}\longrightarrow C_3(U)
 \longrightarrow C_2(U)\longrightarrow C_1(U)
 \longrightarrow C_0(U)\longrightarrow {\mathbb Z}\longrightarrow 0.
\]

Here the end modules are trivial and the cellular chain modules are finite free Z[G]-modules. Splicing the displayed extension gives a four-periodic resolution of the trivial module; in particular the group's cohomological period divides four. Also G_ab=H_1(M;Z)=0, so G is perfect.

The precise finite periodic-group classification needed is stated in M. Mecchia and B. Zimmermann, *On finite simple and nonsolvable groups acting on homology 4-spheres*, Introduction, physical p.1, https://arxiv.org/pdf/math/0507173#page=1 : by the Zassenhaus–Suzuki classification, a nontrivial finite perfect periodic group is SL(2,l) for a prime l≥5, and its cohomological period is lcm(4,l−1) (their cited Sjerve and Swan sources). The same paragraph explicitly specializes this to free actions on integral homology three-spheres; its scope is not restricted to already recognized standard spheres. Here l−1 divides four, giving l=5. Consequently

\[
  \boxed{G\cong 1\quad\text{or}\quad G\cong \mathrm{SL}(2,\mathbb F_5)=2I.}
\]

The theorem concerns the **abstract finite group only**. In particular |G| is 1 or 120. No conclusion that U=S³, or that M is a known spherical manifold, is drawn from the calculation. The result uses ordinary duality and a finite group theorem, not Poincaré recognition, geometrization, or a spherical space-form theorem.

## 2. Scoped use in marked three-dimensional charts

If in addition π_1(M) has no nontrivial SU(2) representation and is finite, it is trivial: the usual binary icosahedral subgroup of SU(2) is isomorphic to SL(2,F_5). More generally an actual obstruction excluding the abstract group 2I in a supplied chart excludes every **nontrivial finite** original fundamental group in that chart. It does not by itself exclude the infinite original group or recognize the simply connected original manifold. Any proof requiring an actual homeomorphism to the Poincaré homology sphere (e.g. marked Seifert, Floer, or surgery comparison) must still obtain that homeomorphism separately by its own genuine geometric hypotheses.