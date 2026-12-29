# The genuine fixed-cover boundary-compatible classes have exact meridian parity index in the relative ramified bank-extension group

> **R714 publication record.** At least two independent readers and the project integrator reviewed this exact scoped proof. Original author-status wording is retained as a drafting record. Historical timestamp-only references are supplied predecessor results, not an assertion that this file independently proves every predecessor. No general Lean verification is claimed.

**R714 compact marked derivative.** Supply the same actual connected simple-threefold trivial bridge bank \(p:W\to V\), actual upper proper ramified arc system \(\mathcal R\), and its actual boundary endpoint set \(R\) of even cardinality \(2g+4\), with \(g\ge1\). Work in the relative mapping class group of the actual surface \((F,R)\), where \(F=\partial W\); singleton marks are forgotten ONLY in this target. Let \(G\) be the actual extension subgroup consisting of classes with representatives extending as genuine maps of \((W,\mathcal R)\) preserving the arc set, with permutations allowed. Write \(G_0\) for the kernel of its ordinary unmarked forgetful map. Let \(C\subset G\) consist of those relative classes with a genuine compatible boundary representative for the fixed actual \(p|F\); it need NOT be the same representative as the supplied bank extension, and no compatible whole-bank extension is required of that representative. Let \(C_0=C\cap G_0\). Define
\[
L_2=\ker[H_1(F;\mathbf F_2)\to H_1(W;\mathbf F_2)].
\]
Then
\[
                  G_0/C_0\cong L_2,\qquad [G_0:C_0]=2^g.
\tag{1}
\]
The same exact statement holds in the pure subgroup fixing every literal ramified endpoint, and hence each proper ramified arc setwise. If additionally the actual full **ordinary** compatible whole-bank image \(I_p=\mathcal H(W)\) is supplied, then
\[
                            [G:C]=2^g .
\tag{2}
\]
No claim of normality of \(C\) in \(G\), nor an exact index for the genuinely whole-bank compatible relative image, follows from (2). That smaller image has index at least \(2^g\). There is no assertion that prescribed singleton trajectories are controllable.

## 1. The true parity register, now allowing permutations

Use the exact actual pure-bank parity construction @2026-12-29T03:36:58.722812Z13621B,
poincare-r03-every-actual-trivial-ramified-bridge-bank-has-an-ordinary-identity-relative-ramified-extension-group-with-at-least-two-to-the-genus-many-cosets-outside-the-compatible-kernel.md.
For \(h\in G_0\) take a genuine ordinary isotope \(h_t\) from identity to a relative representative. Its trajectory of the unordered actual endpoint set is an actual configuration loop. The sum of its endpoint paths is a cycle over \(\mathbf F_2\), even if individual paths are not loops. As in the cited proof, changes of ordinary isotope add the sum of the evaluation paths of an identity-based loop of surface homeomorphisms. Every such single-point evaluation has the same ordinary homology, and the total number of points is even. Changes by relative isotope give constant endpoint tracks. Composition gives addition because the ordinary class is identity, with relabeling of the summand paths harmless. Thus the parity \(\omega_2(h)\) is a well-defined homomorphism on \(G_0\).

The previously proved image containment remains true for actual arc-set permutations. Extend the ordinary isotope to \(H_t\) over the genuine \(W\), and compare its terminal map to a genuine actual pair extension \(f\) with the identical literal boundary map. For each actual proper arc \(a\in\mathcal R\), choose a boundary closing path \(\gamma\). Comparing the image loops \(H_1(a+\gamma)\) and \(f(a+\gamma)\) gives \([H_1(a)+f(a)]=0\) in \(H_1(W;\mathbf F_2)\): their boundary path images agree and both maps induce identity on ordinary \(H_1(W)\), the latter via surjectivity of boundary homology. Sum over all actual arcs. Since \(f\) preserves the actual arc set, their sum is unchanged modulo two. The actual sum of their swept singular chains consequently identifies the total endpoint trajectory as zero in \(H_1(W)\). Hence \(\omega_2(G_0)\subseteq L_2\). The true pure single-endpoint meridian point-push generators in the cited note already realize a basis of \(L_2\) inside \(G_0\); in particular the parity map is onto both for unordered and pure extension groups.

For every relative class in \(C_0\) use its genuine compatible ordinary-identity representative. The exact R676 theorem
poincare-r03-the-actual-simple-threefold-boundary-lifting-kernel-projects-onto-the-entire-even-total-ramified-surface-braid-subgroup.md
formula (1), asserts its actual total integral trajectory is even for any chosen ordinary isotope. Thus \(C_0\subseteq\ker\omega_2\).

## 2. Even parity is enough for a compatible boundary representative

This converse uses the FULL nonabelian image in that same R676 formula, not merely the homology image. Let \(h\in G_0\) have parity zero. Choose its actual ordinary isotope \(h_t\) and the genuine unordered configuration loop \(t\mapsto h_t(R)\). Its total integral homology is even, since ordinary \(H_1(F;\mathbf Z)\) is free and its reduction modulo two is exactly the parity. Therefore R676 realizes this **same entire configuration braid class** by an actual compatible ordinary-identity upper endpoint \(h'\) and actual ordinary isotope \(h'_t\) on the same fixed \(p|F\). Its induced permutation of \(R\) is identical to that of \(h\).

We check the marked mapping class conclusion without assuming uniqueness of ordinary isotopes, so genus one is harmless. Evaluation of a surface homeomorphism at the unordered finite set is a locally trivial bundle onto a neighborhood of any configuration in the actual configuration space: use disjoint small coordinate disks around the distinct points, and supported translations/point pushes moving each to nearby points. These local sections varying continuously yield the usual isotopy lifting for moving finite marked points. Homotoping two configuration loop representatives relative their endpoints therefore gives the same component of the fiber (the ramified-set stabilizer in the ordinary identity component) under the connecting path-lift map: lift the homotopy of paths from identity, using the local sections on small patches and keeping the initial lift fixed. Any two lifts of the same path differ by a continuous path in the identity-starting fiber after composing one inverse with the other. Thus the two actual terminal homeomorphisms belong to the same relative-set mapping class. Equivalently their difference is connected to identity through maps fixing the actual finite set throughout, and since its terminal permutation is trivial this is a pointwise-\(R\) isotope. This is about actual configuration braids, not an inference from equal trajectory homology alone.

Consequently the class of \(h\) has the genuine compatible boundary representative \(h'\), so lies in \(C_0\) by its original actual bank-extension property. If \(h\) was pure, so is \(h'\). We have proved \(C_0=\ker\omega_2\), which gives (1) in both groups. This converse does not assert that the particular compatible \(h'\) extends as an actual compatible whole-bank map. The original class's ordinary relative bank extension is supplied separately; moving that extension by a relative boundary isotope only gives an ordinary pair map, not a compatible one.

## 3. Pass from ordinary identity to all ordinary bank classes

Supply the exact full ordinary compatible whole-bank theorem, as compactly synthesized in
poincare-r03-every-actual-connected-simple-threefold-trivial-bridge-bank-has-the-entire-ordinary-handlebody-mapping-class-image-by-genuine-compatible-lower-tangle-maps.md
@2026-12-29T03:38:19.771894Z10497B.
For any \(g'\in G\), its ordinary unmarked class extends over \(W\), hence is in \(\mathcal H(W)=I_p\). Choose a genuine actual compatible whole-bank map with this ordinary class, and take its relative-\(R\) boundary class \(c\in C\). Such a compatible whole-bank map preserves the actual proper ramified arc set, so it really belongs to \(G\) as well. Then \(g'c^{-1}\in G_0\). Thus \(G=G_0 C\), and the ordinary left cosets of \(C\) in \(G\) are exactly indexed by the left cosets of \(C\cap G_0=C_0\) in \(G_0\). Equation (1) proves (2). This argument uses actual ordinary image surjectivity only, not a pure relative image assertion.

The index in (2) concerns the relative class subgroup admitting boundary-compatible representatives AND ordinary pair extensions, possibly different representatives. The truly compatible whole-bank relative subgroup is contained in it and may have larger index. This gives a precise obstruction over ordinary identity and a sharp boundary-only index, but does not solve the needed marked two-bank comparison or force an actual same-source low-contact presentation.

**Status:** author derivative, independent whole review needed, including exact full braid R676 and actual parity ball precursor. No source recognition.