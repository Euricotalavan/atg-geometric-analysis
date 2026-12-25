# A finite integral homology sphere group forces framed instanton rank at most three without sphere recognition

For every actual closed oriented integral homology three-sphere \(M\) with finite fundamental group,
\[
             \boxed{\ \dim_{\mathbb C}I^\#(M)\in\{1,3\}.\ }
\]
In particular any actual integral homology sphere with framed instanton rank at least five has infinite fundamental group. This group-only implication does not recognize the underlying manifold as a spherical space form or assume that finite fundamental group forces the instanton L-space condition.

## Proof

The [group-only finite homology-sphere theorem](poincare-r03-a-finite-integral-homology-three-sphere-group-is-abstractly-trivial-or-binary-icosahedral-without-sphere-recognition.md) gives \(G=\pi_1(M)=1\) or \(G\cong2I\) abstractly. The [finite-group representation and Casson argument, §1](poincare-r03-an-actual-injected-opposite-lid-with-two-l-space-sides-forces-infinite-original-group-without-sphere-recognition.md#1-a-group-only-casson-bound-for-finite-integral-homology-spheres) proves that there are at most two conjugacy classes of actual honest irreducible \(SU(2)\) representations of \(G\), and proves
\[
                   H^1(M;\mathfrak{su}(2)_{\operatorname{Ad}\rho})=0
\]
for every one. Recall the latter point explicitly: degree one twisted cohomology identifies here with group cohomology because the actual universal cover is simply connected. Average any one-cocycle over the finite \(G\) in characteristic zero to express it as a coboundary. The abstract-center projectivization argument there for \(2I\) bounds the actual number of inequivalent irreducible representations, independent of any geometric realization of \(G\).

Use first Floer's original, **unframed** instanton homology \(I(M)\) of an integral homology sphere. The original [Floer ICM address, *Elliptic Methods in Variational Problems*, printed pp.93–95 / physical pp.181–183, equations (20), (25), and Theorem 3](https://www.mathunion.org/fileadmin/ICM/Proceedings/ICM1990.1/ICM1990.1.ocr.pdf#page=182) describes the actual flat critical set as \(\operatorname{Hom}(\pi_1(M),SU(2))/SU(2)\); the irreducible critical points are nondegenerate when the displayed twisted first cohomology vanishes. In that case it is the ordinary nondegenerate irreducible critical set, without the trivial connection, that generates its original chain complex. Transversality for its trajectories is part of this original construction; no new critical-point count for a degenerate representation space is used. In our finite-group setting the homology therefore satisfies
\[
                        \dim_{\mathbb C} I(M)\le 2.
\]
For a trivial group the original irreducible chain set is empty. This is the ordinary Floer group, not a claimed chain-level count for the framed group, in which an irreducible orbit can have positive dimension.

Now use the exact [Scaduto, *Instantons and odd Khovanov homology*, §9.3, physical p.55](https://arxiv.org/pdf/1401.2093#page=55). Frøyshov's reduced \(\widehat I(M)\), with its absolute \(\mathbb Z/8\)-grading, is obtained in grades \(0,4\) by quotients of the ordinary homology, in grades \(1,5\) by subgroups (over \(\mathbb C\) subspaces), and in the other grades by leaving those groups unchanged. Thus \(\dim\widehat I(M)\le\dim I(M)\le2\). The same paragraph supplies the degree-four isomorphism on the actual reduced groups, with \(v=u/2\) in that source's normalization, and \((v^2-16)^m=0\) for some \(m\). Equivalently its introduction, physical p.2, recalls \((u^2-64)^m=0\) over characteristic zero. In either convention the degree-four map is invertible. Hence the actual dimensions in grades \(j,j+4\) agree, and
\[
                \sum_{j=0}^3\dim\widehat I_j(M)
                  =\tfrac12\dim\widehat I(M)\le1 .
\]

Finally [Scaduto's Theorem 1.3, physical p.2](https://arxiv.org/pdf/1401.2093#page=2) is explicitly for any manifold with \(H_1(M;\mathbb Z)=0\) and coefficients in any field of characteristic not two. It gives
\[
 I^\#(M)\cong
 \ker\left(u^2-64\,\big|\,\bigoplus_{j=0}^3\widehat I_j(M)\right)
       \otimes H_*(S^3;\mathbb C)\ \oplus\ H_*(\mathrm{pt};\mathbb C)
\]
as graded vector spaces. The kernel dimension is zero or one. Since the two displayed ordinary homology factors have ranks two and one respectively, the desired rank belongs to \(\{1,3\}\).

The proof uses only finite-group classification at the abstract level, honest representation counts, and the actual unframed-to-framed theorem. In particular it avoids any application of a framed Morse–Bott count outside its proved hypotheses, or of a three-manifold geometrization or recognition theorem to the actual closed \(M\).
