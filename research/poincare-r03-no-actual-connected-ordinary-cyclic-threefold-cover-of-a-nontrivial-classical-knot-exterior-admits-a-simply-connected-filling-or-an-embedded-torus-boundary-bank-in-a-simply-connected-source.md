# No actual connected ordinary cyclic threefold cover of a nontrivial classical knot exterior admits a simply connected filling or an embedded torus-boundary bank in a simply connected source

**R694 portable exact obstruction.** Let \(L=S^3\setminus\operatorname{int}N(\kappa)\) be the actual exterior of a nontrivial tame oriented knot \(\kappa\) in the already known classical 3-sphere. Let \(\pi:P\to L\) be the genuine connected ordinary regular cover with cyclic deck group of order three. Then no ordinary Dehn filling of the actual one torus boundary of \(P\) has trivial fundamental group. Consequently \(P\) cannot be a genuine compact codimension-zero submanifold of any closed oriented simply connected 3-manifold \(Q\) with a collared boundary. In particular the result applies when \(Q\) is the supplied irreducible hypothetical nonknown source in the fixed simple-threefold geometric contact problem. The proof uses independent gauge-theoretic nonabelian representations for the specific classical-knot surgeries and cyclic-threefold branched cover, not the general Poincaré conjecture or its geometrization consequence.

Actual lower solid-torus-side application: if a genuine embedded lower torus in the known classical sphere has a branch-free side \(L\) and its full upper inverse is a connected cyclic threefold ordinary bank \(P\) in a simply connected source, then **that lower side \(L\) is a solid torus**, not a nontrivial classical knot exterior. This uses the standard classical embedded-torus alternative, verified below; it does not say that the other lower side is a solid torus, that the upper complementary bank is known, or that a genuine meridian of low seam cost exists. In particular the result is separate from the earlier actual \(b=t=4\) core closure, which already supplied the marked meridional filling.

## 1. The actual peripheral cover and its integral first homology

Write \(\mu,\lambda\) for the true based preferred meridian and longitude of \(\kappa\) on \(\partial L\). Thus the integral abelianization of \(G=\pi_1(L)\) is \(\mathbb Z\) with \(\mu\) taking value 1 and \(\lambda\) taking value 0. Write \(\ell:G\to\mathbb Z\) for it. The actual surjective deck character \(\chi:G\to C_3\) necessarily factors through this abelianization. After choosing a generator of the *deck group* and retaining the original geometric orientation of \(\mu\), it is \(\ell\) modulo 3. In particular the upper boundary is connected (the boundary group sees the whole deck group), and its true boundary covering lattice is
\[
      \pi_*\pi_1(\partial P)=\langle 3\mu,\lambda\rangle
        \subset \pi_1(\partial L)=\mathbb Z^2.
\]
Let \(m,l\) be the actual oriented primitive upper slopes mapping to \(3\mu,\lambda\) respectively. They form an integral basis, with signs chosen using the oriented boundary cover; here a notation such as \(3\mu\) for an integral torus class is distinct from three unrelated curves. The based element in \(N=\ker\chi=\pi_1(P)\) corresponding to \(m\) is \(\mu^3\). Basepoint changes conjugate the elements and do not change any meridian normal closure.

The actual longitude \(l\) is zero in \(H_1(P;\mathbb Z)\). To see this geometrically, take a genuine connected oriented Seifert surface for the classical knot, truncated to a proper surface \(F\subset L\) with boundary the preferred longitude. The linking homomorphism is intersection with this oriented surface in \(L\). Every closed loop in \(F\) has zero linking because it can be moved a small distance to one normal side of the two-sided \(F\), disjoint from \(F\); the same holds for its boundary by a boundary collar. Thus the restriction of the characteristic covering to \(F\) is trivial. Its full inverse is three actual connected properly embedded copies, each mapping homeomorphically to \(F\); each boundary is one actual longitude lift oriented as \(l\). In particular any one provides the integral null-homology, not only a mod-three relation.

The homomorphism \(\ell/3:N\to\mathbb Z\) takes \(m\) to 1. Hence \([m]\) generates a direct summand of the integral first homology:
\[
 H_1(P;\mathbb Z)=
       \mathbb Z[m]\oplus T,\qquad
 T=\ker(\ell/3\text{ on }H_1(P;\mathbb Z)).
\]
Filling along \(m\) is the genuine cyclic threefold meridional branched cap \(\Sigma_3(\kappa)\) of the known classical sphere. Indeed on the peripheral lattice the canonical local cap \((z,s)\mapsto(z^3,s)\) matches \(3\mu,\lambda\) in the disk and circle directions. By van Kampen and abelianization, \(T\cong H_1(\Sigma_3(\kappa);\mathbb Z)\). No finiteness of \(T\) and no particular Alexander polynomial is needed in this argument.

For any genuine primitive upper filling slope \(\alpha=a m+b l\), with \(\gcd(a,b)=1\), ordinary Dehn filling kills its integral first homology class and adds no new generator. Consequently, writing \(Y=P(\alpha)\),
\[
 H_1(Y;\mathbb Z)\cong
 (\mathbb Z/a\mathbb Z)\oplus T
\]
where \(a=0\) means the infinite summand \(\mathbb Z\). If \(\pi_1(Y)=1\), necessarily \(|a|=1\) and \(T=0\). Since a slope is unoriented, choose the sign of the representative of \(\alpha\) so \(a=1\); this replaces both coefficients by their negatives if necessary. Therefore every putative simply connected filling has the *actual* slope
\[
                  \alpha=m+b l,\qquad b\in\mathbb Z .
\]
It projects to \(3\mu+b\lambda\). This is not automatically a primitive lower slope.

## 2. Exact ordinary and branched extensions for that slope

Use the surgery convention that the primitive lower slope \(p\mu+q\lambda\) has coefficient \(p/q\), with \(q=0\) the meridional filling. Denote the actual lower filled manifold \(L(\beta)\) when filling along a primitive lower slope \(\beta\). We distinguish the two divisibility cases.

**(a) \(3\nmid b\).** The lower class \(\beta=3\mu+b\lambda\) is primitive. Its character \(\chi(\beta)\) vanishes. Complete it to an oriented integral torus basis \(\beta,\nu\). Since \(\chi\) is surjective on the torus and is zero on \(\beta\), \(\chi(\nu)\) generates \(C_3\). The actual upper subgroup in this basis is generated by \(\beta,3\nu\), and \(\alpha\) is the primitive upper meridian mapping to \(\beta\).

Attach a lower genuine solid torus with meridian \(\beta\) and longitude \(\nu\). Its actual connected ordinary threefold solid-torus cover, wrapping the circle coordinate three times and preserving the disk coordinate, has boundary subgroup \(\langle\beta,3\nu\rangle\). The classification of based ordinary coverings identifies its boundary with the actual marked boundary of \(P\). Gluing gives a genuine unbranched connected degree-three cyclic covering
\[
                     Y=P(\alpha)\longrightarrow L(\beta).
\]
This does not require realization of any proposed map of the unknown closed source: \(P(\alpha)\) is the usual abstractly filled manifold, which is unique up to a homeomorphism fixing \(P\) when its meridian is prescribed. Thus if \(Y\) is simply connected, the exact sequence of this connected ordinary regular covering gives
\[
                     \pi_1(L(\beta))\cong C_3.
\]
In particular the lower surgery \(3/b\) would have cyclic fundamental group.

**(b) \(3\mid b\).** Write \(b=3k\). Now the primitive lower slope is \(\beta=\mu+k\lambda\) and the projected upper meridian is \(3\beta\). Complete \(\beta\) to the basis \(\beta,\lambda\). The actual boundary subgroup is generated by \(3\beta,\lambda\). The genuine standard degree-three cyclic cap \((z,s)\mapsto(z^3,s)\) along the disk coordinate identifies the actual boundary subgroup and gives the branched extension of the covering over \(L(\beta)\), branched on the new lower core. The actual slope is still the same \(\alpha\), not three times an upper primitive loop.

Algebraically, \(N=\ker\chi\) and the based lifted rim \(\alpha\) corresponds exactly to \(\beta^3\) in \(N\). Thus simply connectedness would imply
\[
           N/\langle\!\langle\beta^3\rangle\!\rangle_N=1.
\]
In the lower \(\pi_1(L(\beta))=G/\langle\!\langle\beta\rangle\!\rangle_G\) the element \(\beta\) and hence the entire displayed normal closure in \(N\) is killed. This kills all of \(N\). The further residual quotient is \(C_3\) with the generator \(\chi(\beta)\) killed, since \(\chi(\mu+k\lambda)=1\). It follows that
\[
                     \pi_1(L(\beta))=1.
\]
For \(k\ne0\) the corresponding lower classical-knot surgery coefficient is exactly \(1/k\). For \(k=0\) it is the original known lower sphere, and the actual upper filling is the original cyclic branched closure \(\Sigma_3(\kappa)\).

## 3. Primary independent representation obstructions, covering every integer \(b\)

(1) P. B. Kronheimer and T. S. Mrowka, *Dehn surgery, the fundamental group and SU(2)*, primary authors' PDF https://people.math.harvard.edu/~kronheim/hrpthree.pdf, Theorem 1, PDF p.1, explicitly establishes that for a nontrivial knot in \(S^3\), every rational surgery coefficient \(r\) with \(|r|\le2\) gives a fundamental group admitting a noncyclic-image SU(2) representation, hence is itself noncyclic. Independently checked actual indexed Theorem 1 lines 7–10. Their introduction explicitly contrasts this result with the unproved-at-the-time geometrization assertion about fundamental group \(\mathbb Z/2\); the proof on actual PDF pp.14–15 uses the taut foliation on zero surgery, symplectic embedding, nonzero Donaldson invariants and holonomy perturbation contradiction. Thus this is not an invocation of any identification theorem for an unknown homotopy sphere.

This rules out case (a) whenever \(|b|\ge2\) because \(|3/b|\le3/2\). It also rules out case (b) whenever \(k\ne0\) because \(|1/k|\le1\). The supposition of a cyclic lower group in (a), and the supposition of a trivial lower group in (b), each contradict the same precise theorem.

(2) John A. Baldwin, Zhenkun Li, Steven Sivek and Fan Ye, *Small Dehn surgery and SU(2)*, Geometry & Topology 28(4) (2024), 1891–1922, DOI 10.2140/gt.2024.28.1891; publisher primary https://msp.org/gt/2024/28-4/gt-v28-n4-p07-p.pdf (published Theorem 1.2 on introductory printed pages 1891–1892, corresponding indexed PDF p.4), full authors' preprint primary https://arxiv.org/pdf/2110.02874 (Theorem 1.2 printed p.1). The theorem precisely establishes a nonabelian-image SU(2) representation for 3-surgery on every nontrivial classical knot. Orientation reversal and taking the mirror knot give the same conclusion for coefficient -3: surgery on the mirror at coefficient 3 is the orientation reverse of coefficient -3 on the original. Fundamental groups are unaffected by this orientation choice.

The actual authors' proof, reopened at preprint p.16 (Section 5 proof of Theorem 1.2, lines 892–920) and publisher indexed PDF p.20, proceeds by their Proposition 3.2 to an actual branched double cover of the explicit known lens \(L(3,2)\), over a primitive knot, and computes its instanton Floer knot rank using Theorem 4.1. The rational genus detection Theorem 5.1 forces a genus-zero fibered exterior, which is literally a solid torus, contradicting the non-Seifert-fibered conclusion of Proposition 3.2. That proposition uses the specific classical fibered genus-two knot monodromy and doubly periodic known-sphere quotient with unknot, not a classification of all manifolds of cyclic fundamental group. The proof outline on preprint p.2 and Section 2 give the gauge and surface dynamics argument; the hyperbolicity of that **classical fibered knot exterior** is reduced in Baldwin–Hu–Sivek primary arXiv:2105.12102 Lemma 3.2 to excluding the satellite case by its specific Alexander polynomial and genuine fibered winding-one pattern. The standard classical hyperbolization of fibered non-satellite, non-torus knot exteriors and mapping-class trichotomy used there is independent of the general Poincaré theorem; no recognition of a closed simply connected unknown source enters. The particular lens-space conclusion from a solid-torus exterior and the primary Wang–Zhou 1992 cyclic symmetry theorem are likewise in the already specific classical/known model.

This rules out the two residual ordinary-cover cases \(b=1,-1\) in (a). The lower group was forced to be \(C_3\), which cannot admit a nonabelian image.

(3) Aliakbar Daemi, Nobuo Iida and Christopher Scaduto, *Rank three instantons, representations and sutures*, primary https://arxiv.org/pdf/2402.10448 ; authors' PDF https://www.math.miami.edu/~cscaduto/papers/rank3.pdf . Theorem 1.2, printed p.2, supplies a nonabelian-image SU(3) representation of the knot group of any nontrivial knot in an integral homology sphere with the meridian mapping to \(\operatorname{diag}(1,\zeta,\zeta^2)\), \(\zeta=e^{2\pi i/3}\). Here the lower integral homology sphere is the already known classical sphere. The exact proof of this theorem on printed p.36 uses the taut minimal genus Seifert decomposition of its irreducible knot exterior and rank-three sutured instanton nonvanishing (Corollary 5.19), implying KHI rank at least two, then the representation conclusion of Daemi–Xie Corollary 5.32. Independently reopened the latter primary https://arxiv.org/pdf/1701.00571, printed pp.74–75: if there were no nonabelian representation with the prescribed meridional holonomy, there would be only three nondegenerate abelian flat critical points, forcing the relevant invariant subspace to have dimension at most one; Proposition 5.33 supplies the rank comparison. These are the same primary conditions used in the independent exact \(b=t=4\) core obstruction, but here no such contact chart is required.

For \(k=0\) in (b), \(\beta=\mu\) and \(\pi_1(Y)=N/\langle\!\langle\mu^3\rangle\!\rangle_N\). The representation supplied by this theorem kills \(\mu^3\), so its restriction to \(N\) factors through \(\pi_1(Y)\). If \(Y\) were simply connected, that restriction would be trivial. The entire representation would then factor through the cyclic quotient \(G/N=C_3\), in contradiction to its nonabelian image. This rules out the final \(b=0\) case. It is the direct rank-three obstruction and does not use Smith for an unknown homotopy sphere.

Thus all integer \(b\) are impossible. We have proved the stated no-simply-connected-filling conclusion for every genuine connected cyclic-threefold ordinary cover of a nontrivial classical knot exterior, independently of the geometry of any proposed embedding.

## 4. Actual torus-boundary embedding would give a genuine simply connected filling

Suppose now that such a \(P\) is embedded as an actual compact codimension-zero submanifold in a closed oriented simply connected source \(Q\), with smooth or piecewise-linear collared boundary. Denote the actual closure of the complementary side by \(V\). Since \(\partial P\) is the single connected torus and \(Q\) is connected, \(V\) is connected with the same one boundary torus: every complementary component must meet this torus and a collar on its outside is connected. Use a fixed basepoint on that torus.

The actual boundary inclusion of the lower nontrivial classical knot exterior \(L\) is \(\pi_1\)-injective. One elementary proof is the classical Loop theorem: if not injective there is a genuine proper compression disk with essential boundary on the torus. Cutting along its product gives a sphere boundary on the connected residual exterior (the open torus cut along one essential annulus is connected, and no component of the compact residual can have empty boundary). The two sides of the resulting embedded locally flat sphere in the **known** \(S^3\) are ordinary balls. Thus \(L\) would be a true solid torus obtained by restoring one ordinary 1-handle. Together with the lower knot tubular torus this gives the standard genus-one classical splitting, since the two primitive meridians have absolute intersection one by the integral first homology of the known sphere. Its core knot is the unknot, contrary to the hypothesis. This is the usual boundary incompressibility of a nontrivial classical knot exterior, with no classification of an unknown source. The Loop theorem used here and below is the classical embedded-disk theorem in its boundary-component form: an essential loop in a boundary component nullhomotopic in the 3-manifold yields a proper embedded disk with essential boundary in that component. For example primary proof exposition J. Stallings, *Group Theory and Three-Dimensional Manifolds*, §2A, https://webhomes.maths.ed.ac.uk/~v1ranick/papers/stallings1.pdf; it is a pre-Poincaré theorem.

The finite ordinary cover of \(L\) transfers this injectivity to \(\partial P\to P\) by the commutative square of covering maps and their injective fundamental-group maps. If also \(\partial V\to V\) were injective, van Kampen and the ordinary injective amalgam normal form would inject \(\pi_1(\partial P)=\mathbb Z^2\) into \(\pi_1(Q)\), a contradiction. Thus the Loop theorem supplies a genuine proper embedded disk \(D\subset V\) with essential simple rim \(\alpha\subset\partial V=\partial P\). This is an actual primitive upper slope.

Thicken \(D\) by a genuine \(D^2\times[-1,1]\) collar in \(V\), attaching along \(\partial D^2\times[-1,1]\) to \(P\). The enlargement \(P'=P\cup N(D)\) has sphere boundary: the remaining annulus on the torus is capped by the two actual disk faces. The complementary closure \(V'\) is the actual cut of \(V\) and is connected, because the residual annulus on the old boundary together with the two disk faces is a single connected sphere, each component must have a boundary face, and there can be no closed residual component of the connected old \(V\). Thus the sphere separates \(Q\) into the two actual compact manifolds \(P'\) and \(V'\).

Cap each side abstractly by an ordinary known 3-ball along this sphere. The resulting closed manifold on the \(P'\) side is exactly \(Y=P(\alpha)\): filling by the prescribed solid-torus meridian admits the relative handle description as the just attached 2-handle and the final 3-ball, since cutting the solid-torus cap along its meridian disk is a ball. In particular it has the same peripheral marking. Van Kampen applied to the separating sphere exhibits
\[
 \pi_1(Q)\cong
 \pi_1(P')*\pi_1(V')\cong \pi_1(Y)*\pi_1(\widehat V').
\]
Since the left group is trivial, the factor \(\pi_1(Y)\) is trivial. This is already impossible by Sections 1–3. Notice that irreducibility of \(Q\) is not required for this contradiction. If it is supplied, one may additionally say that one actual side of that sphere is a known ball, so \(P(\alpha)\) is either the original source (when \(V'\) is an actual ball), or a known 3-sphere (when \(P'\) is an actual ball after capping); this additional observation is not used to decide which side, or to recognize an unknown homotopy sphere.

## 5. Exact lower embedded-torus consequence

Suppose a genuine locally flat embedded lower torus \(T\subset S^3\) divides the known sphere into the actual connected compact sides \(L,E\), and assume the supplied actual branch-free full inverse \(P=p^{-1}(L)\) is connected with the ordinary \(C_3\) regular covering structure over \(L\). It has a single boundary torus whenever the lower side is a classical knot exterior as above, since its peripheral meridian is necessarily surjective. If instead \(L\) is a solid torus, the same is true by surjectivity on the longitude of that solid torus. There is no branch point or singularity on this actual collared boundary by hypothesis.

For completeness the standard embedded-torus alternative in the *known* classical sphere follows by the very same amalgam and Loop-theorem reasoning: both inclusions of its torus group cannot be injective into the two sides since the ambient group is trivial. A genuine compressing disk in one lower side cuts off the connected sphere-boundary piece as in §4. In the known classical sphere that cut piece is a ball, by the classical locally flat sphere theorem/Schoenflies separation of the known sphere. Restoring the ordinary 1-handle makes that side a genuine solid torus. If \(L\) were not a solid torus, it follows that its opposite side \(E\) is a solid torus and hence is an actual tubular solid torus of its tame classical core knot \(\kappa\). The complement \(L\) is its genuine nontrivial classical knot exterior; if the core were an unknot its exterior would itself be a solid torus. The ordinary cyclic-threefold exterior obstruction just proved would then rule out its given actual embedded inverse \(P\) in the simply connected source. Therefore \(L\) is necessarily a solid torus.

The argument applies to any actual branch-free connected cyclic-threefold lowest-threshold exterior torus bank once those geometric hypotheses are separately verified. It does not assume this geometry occurs for every possible contact row and does not assert a low-cost meridian, a decrease of the primary contact count, or the recognition of the entire source from a solid-torus lower side alone. QED.
