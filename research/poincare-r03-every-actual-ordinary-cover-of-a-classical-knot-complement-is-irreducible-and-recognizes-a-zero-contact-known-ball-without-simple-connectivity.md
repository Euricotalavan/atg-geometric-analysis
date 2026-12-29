# Every actual ordinary cover of a classical knot complement is irreducible; zero-contact known-ball recognition without simple connectivity

R696, Seat6, 2026-12-28. Portable refinement of the same-author zero-contact theorem @18:35:05.073316Z. The stronger primary universal-cover statement has now been recovered with its exact mathematical symbols from a separate original-paper PDF. We disallow use of the three-dimensional Poincaré theorem or modern geometrization.

**Theorem A.** For any connected ordinary covering of the open complement of a tame classical knot in the known \(S^3\), finite or infinite, every locally flat embedded sphere in that covering manifold bounds a known embedded ball. In particular, a compact connected codimension-zero submanifold with one locally flat sphere boundary is the known ball it bounds. More generally a compact connected codimension-zero submanifold with nonempty connected boundary in such a covering manifold is irreducible.

**Theorem B.** Let a connected oriented simple threefold tame classical knot presentation \(p:Q\to S^3\) have actual ramified index-two knot \(R\) and singleton index-one knot \(J\). Supply an actual embedded known ball \(B\subset Q\) with the entire literal embedded \(R\)-spanning disk \(\Delta\) in its interior. If \(Q\) is an integral homology sphere (more generally a mod-two homology sphere under the very same classical branch-linking congruence below) and its actual sphere boundary misses \(J\), then \(Q\cong S^3\). No simple-connectivity or irreducibility hypothesis on \(Q\) is used.

## 1. Classical primary universal-cover theorem, full exact image condition

Choose a closed tubular neighborhood of the lower tame classical knot \(K\), and write \(E=S^3\setminus\operatorname{int}\nu K\). As in the exact predecessor @18:35:05.073316Z, \(E\) is compact connected orientable PL, non-ball because its boundary is a torus, and irreducible by the tame Schoenflies theorem in the already known lower sphere: any sphere disjoint from the connected solid-torus neighborhood \(\nu K\) has one actual lower ball side disjoint from it. Waldhausen Lemma 1.1.6(a) and Definition 1.1.7 printed p.59 imply that \(E\) is sufficiently large without an additional boundary hypothesis.

F. Waldhausen, *On irreducible 3-manifolds which are sufficiently large*, Ann. Math. (2) 87 (1968), 56–88, Theorem 8.1 printed p.86. The independent Edinburgh original PDF (p.32 in the PDF) is:
https://webhomes.maths.ed.ac.uk/~v1ranick/papers/haken.pdf#page=32
Its extracted primary text preserves the symbols which were obscured in the Glasgow OCR: it supplies an embedding \(f:\widetilde E\to D^3\) whose image contains \(\operatorname{int}D^3\). Here \(D^3\) is the closed Euclidean unit ball, and the exact original right-hand side is \(E^\circ\) (where the paper uses \(E\) for this Euclidean ball). We use the full image condition in this refinement.

By invariance of domain, the restriction of \(f\) to the manifold interior \(\operatorname{int}\widetilde E\) has open image in \(\mathbb R^3\), hence lands in \(\operatorname{int}D^3\). Conversely, any point of \(\operatorname{int}D^3\) has a preimage under \(f\). That preimage is an interior point of \(\widetilde E\): an open neighborhood in \(\operatorname{int}D^3\) lies wholly in the image, and the inverse embedding homeomorphism therefore makes its preimage a manifold-interior chart. Equivalently, the local homology of a manifold interior point is different from that of a boundary point. Thus \(f\) restricts to a homeomorphism of interiors, so
\[
\operatorname{int}\widetilde E\cong\operatorname{int}D^3\cong\mathbb R^3.
\]
As before, \(S^3\setminus K\cong\operatorname{int}E\) by its genuine normal-circle product end, the interior inclusion induces an isomorphism on fundamental groups by collars, and the interior of the universal cover of \(E\) is the connected universal cover of its interior. Every connected ordinary cover \(M\to S^3\setminus K\) therefore has the same universal cover \(U\cong\mathbb R^3\). No statement about the universal cover of arbitrary closed 3-manifolds is used.

## 2. Descending the actual Schoenflies ball through an ordinary covering

Let \(S\subset M\) be any locally flat embedded two-sphere. The universal covering \(u:U\to M\) pulls back \(S\) to a disjoint union of embedded spheres, each mapped homeomorphically onto the actual \(S\) because \(S\) is simply connected. Choose one lift \(\widetilde S\). Since \(U\cong\mathbb R^3\), tame Schoenflies gives the known compact ball \(D\subset U\) with boundary \(\widetilde S\), the closure of the bounded complementary component.

Let \(g\) be a nonidentity element of the deck group of the universal covering \(u\). It cannot preserve \(\widetilde S\) setwise: the covering is injective on \(\widetilde S\), so it would fix each point there and hence be the identity deck transformation. Thus \(g\widetilde S\) and \(\widetilde S\) are disjoint as distinct lifted components. The set \(gD\) is also a compact ball, and therefore is the bounded side of its boundary sphere in \(U\cong\mathbb R^3\). For two disjoint tame spheres the closures of their bounded sides are disjoint or one is strictly contained in the interior of the other. Indeed each boundary lies entirely in one complementary component of the other, and the Jordan-Schoenflies separation gives precisely this disjoint/nested alternative.

Suppose \(gD\subset\operatorname{int}D\). Iterating yields strict nesting \(g^{n+1}D\subset\operatorname{int}(g^nD)\) for all \(n\ge0\). This already rules out finite order of \(g\), independently of any torsion statement. For infinite order, all distinct deck elements \(g^n\) satisfy \(g^nD\cap D\ne\varnothing\), contradicting the proper-discontinuity compact-set property of deck transformations of a covering of manifolds: a compact set meets only finitely many of its translates. The reverse strict containment \(D\subset\operatorname{int}gD\) is excluded by applying the same argument to \(g^{-1}\). Consequently
\[
gD\cap D=\varnothing\qquad(g\ne1).
\]
Every fiber of a universal covering is a single deck orbit. Hence \(u\vert_D\) is injective. By compactness and local covering charts it embeds \(D\) as a genuine tame known ball in \(M\) with boundary the literal original \(S\). This proves irreducibility of \(M\), not merely its vanishing \(\pi_2\). The argument did not suppose the given ordinary covering regular, nor require a finite group action theorem.

Also \(M\) is noncompact, since its covering map is onto the noncompact lower knot complement; a compact domain could not have that image. For a tame embedded ball \(D'\subset M\), \(M\setminus D'\) is connected: paths can be adjusted to avoid the ball, using its connected sphere collar; the same observation applies to its exterior open component. Thus its boundary separates exactly the open ball interior and the connected noncompact exterior.

If an actual compact connected codimension-zero submanifold \(X\subset M\) has boundary the single sphere \(S\), the just-proved ball \(D'\) must be \(X\). The interior of \(X\) is open and, within each complement component of \(S\), closed, since the complete topological boundary of \(X\) is \(S\). Compactness forbids occupying the noncompact exterior. The nonempty interior therefore occupies the entire open ball. Taking its closure gives \(X=D'\).

For the stated more general irreducibility, let \(Y\subset M\) be compact connected codimension-zero with nonempty connected boundary. Its open exterior is connected by the same collar/path argument using that connected boundary. Every sphere \(S\subset\operatorname{int}Y\) bounds an actual compact known ball \(D'\subset M\). Because \(S\) is disjoint from the open exterior of \(Y\), that connected noncompact exterior lies on the unbounded side of \(S\), i.e. outside \(D'\). Thus the open ball interior is contained in \(Y\), and its boundary already is in \(Y\). It follows that \(Y\) is irreducible.

## 3. Apply to the literal zero-contact known-ball complement

In Theorem B the full inverse branch locus is \(R\sqcup J\). If \(J\) is outside \(B\), the complete embedded spanning disk \(\Delta\) of \(R\) misses the entire \(J\), so the actual branch-linking number is zero. This contradicts the classical Cappell–Shaneson Theorem I (1984, printed p.167), whose exact hypotheses are the actual irregular odd degree dihedral knot cover of a mod-two homology sphere and whose degree-three branch-index-two/index-one linking congruence is \(2\bmod4\). Primary reference and exact actual degree-three marking checked in
\`research/poincare-r03-every-actual-leaf-one-hit-bridge-slide-has-its-exact-linking-cost-and-cannot-singly-be-a-simple-threefold-homology-sphere-replacement.md\` @13:30:57.028585Z §1.
For the general mod-two homology-sphere version, the actual \(R\) is integral-nullhomologous because the literal \(\Delta\) is supplied, so its linking with \(J\) is calculated by this actual integral chain; even in that more general rational-homology case, disjointness gives zero. The branch congruence therefore excludes this alternative just as in the integral homology sphere. Since \(J\) is connected and misses \(\partial B\), it must lie wholly in \(\operatorname{int}B\). The entire inverse branch locus is inside the genuine known ball.

The actual complementary manifold \(X=Q\setminus\operatorname{int}B\) is compact connected with its one actual sphere boundary and lies in the ordinary connected covering manifold
\[
M=Q\setminus (R\sqcup J)\longrightarrow S^3\setminus K.
\]
By Theorem A, this literal \(X\) is a known ball, without any use of \(\pi_1(X)\). The original \(Q=B\cup_{\partial B}X\) is thus the union of two known balls along their actual sphere boundaries, so Alexander's trick gives \(Q\cong S^3\).

## 4. Positive-contact and further scope

If the genuine actual known ball contains \(R,\Delta\), but its boundary meets \(J\) transversely in \(2k>0\) points, the exterior \(X\) contains \(k\) genuine proper \(J\) intervals (no extra closed component, since \(J\) is one circle with contact points). Delete pairwise disjoint small closed tubular interiors of those intervals, including their \(2k\) actual endpoint disks on the boundary. The resulting compact actual tangle exterior \(Y\) has a single connected boundary, obtained by puncturing the original sphere at the endpoint disks and joining the paired boundary circles by the \(k\) genuine lateral annuli. It lies in the ordinary cover \(M\). Theorem A shows this actual \(Y\) is irreducible. This alone does not show that \(X\) is a ball, its intervals trivial, or any positive primary contact minimum is reducible; such deductions need genuine further tangle data. In particular we do not replace a proper \(J\) interval by a branch-free disk without proof.

The main zero-contact recognition is stronger than its simply connected predecessor. The independently established all-positive-two/four exclusion in the simply connected nonknown primary minimum row now combines with either zero-contact proof to give \(b\ge6\) in every supplied actual such minimum, not arbitrary forcing of that branch presentation into a low-contact row.
