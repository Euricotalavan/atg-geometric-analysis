# Zero contact forces the original source sphere in the actual simple threefold knot-cover row

R696, Seat6, 2026-12-28. Exact topological proof, not a finite ribbon argument. Uses only the classical lower sphere, 1968 Waldhausen universal-cover embedding theorem, tame Schoenflies, van Kampen, ordinary covering-space lifting, and the prior Cappell–Shaneson branch-linking congruence. No 3-dimensional Poincaré recognition theorem, geometrization, Smith conjecture, or assumption that a simply connected compact source with spherical boundary is a ball.

## 1. Statement and actual hypotheses

Let (p:Q\to S^3) be an actual connected simple threefold PL (or tame smooth) branched covering of the known classical lower sphere, branched along one tame knot (K); the ordinary monodromy has transitive image (S_3). The full inverse (p^{-1}(K)=R\sqcup J) consists of the ramified index-two knot (R) and the singleton (unramified index-one) knot (J), each mapping homeomorphically onto (K). Assume (Q) is a closed connected orientable simply connected 3-manifold. Suppose an actual embedded closed known ball (B\subset Q) contains the literal embedded spanning disk (\Delta) of (R), with (\Delta\subset\operatorname{int}B), and that its tame boundary sphere \(\Sigma=\partial B\) is disjoint from the complete inverse branch locus (equivalently the actual singleton contact number is zero, since (R\subset\operatorname{int}B)).

Then (Q\cong S^3). The argument applies to every such ball, not just a selected generic or minimum one. In particular there is no actual zero-contact pair at the primary known-ball minimum in the simply connected nonknown-source row.

## 2. The singleton knot is wholly inside the ball

Simply connected closed orientable (Q) is an integral homology sphere, by (H_1(Q;\mathbb Z)=0), Poincaré duality and the universal coefficient theorem. Thus the classical oriented linking number \(\lambda=\operatorname{lk}_Q(R,J)\) is defined; in particular it equals the signed intersection \(\Delta\cdot J\). The exact Cappell–Shaneson linking congruence for the irregular threefold reflection cover of a knot, applied to this mod-two homology sphere, gives \(\lambda\equiv 2\pmod 4\), up to orientation sign (same residue). This is the already audited primary theorem and hypotheses in:

`research/poincare-r03-every-actual-leaf-one-hit-bridge-slide-has-its-exact-linking-cost-and-cannot-singly-be-a-simple-threefold-homology-sphere-replacement.md` @13:30:57.028585Z, §1, exact 3-fold specialization of Cappell–Shaneson with (R) index two and (J) index one. It is not a conjectural obstruction or a conclusion from (R) alone.

By connectedness of (J) and (J\cap\Sigma=\varnothing), the entire (J) lies inside (B) or outside (B). If outside, \(\Delta\cap J=\varnothing\) gives \(\lambda=0\), impossible. Therefore
\[
R\sqcup J\subset\operatorname{int}B.
\]
It is essential here to exclude the alternative (J) outside; merely knowing (R\subset B) would not put the complementary manifold into the ordinary covering space.

## 3. Branch-free simply connected exterior and the genuine ordinary cover

Set (X=Q\setminus\operatorname{int}B). It is compact connected with tame boundary \(\partial X=\Sigma\cong S^2\). Connectedness follows, for example, by joining any points in (Q) by an arc and replacing each excursion into the known ball by a path along its connected sphere collar, or by separation of its one connected boundary and connectedness of (Q). Using two open collar enlargements of (B) and (X), whose overlap retracts to \(\Sigma\), van Kampen identifies \(\pi_1(Q)\cong\pi_1(X)\) because (B) and \(\Sigma\) are simply connected. Hence \(\pi_1(X)=1\). This equality does NOT itself recognize a 3-ball.

By §2, (X\) embeds as a compact codimension-zero submanifold of the true ordinary covering manifold
\[
M=Q\setminus (R\sqcup J)\quad\xrightarrow{\ p\vert_M\ }\quad N=S^3\setminus K.
\]
This is an unbranched connected threefold cover: transitive ordinary monodromy ensures connectedness (also both inverse knots are codimension two in connected (Q)). It is not the branched image (p(X)) that is required to embed. In general (p(X)) need not be embedded or injective under (p\).

Let \(\widetilde M\to M\) be its universal covering. Since (X) is path connected, locally path connected and simply connected, the actual inclusion (\iota:X\hookrightarrow M\) has a lift \(\widetilde\iota:X\to\widetilde M\) after choosing one lift of a basepoint. It is injective: if two points have equal lifts, applying the covering projection gives their equal images under the inclusion. Since (X) is compact and \(\widetilde M\) Hausdorff, it is an embedding. Because covering projections are local homeomorphisms, all local submanifold charts of (X\subset M), including its boundary collar, lift to genuine local charts; thus the lifted (X) is a tame compact codimension-zero submanifold.

Composition of the universal covering with the finite ordinary covering gives a universal covering of (N); equivalently by universal-cover uniqueness both have the same universal covering up to covering isomorphism over (N). This uses standard covering theory of connected manifolds. No assertion about the fundamental group of a cyclic branched filling is needed.

## 4. A classical tame knot complement has its universal cover embedded in an open Euclidean three-ball

Let (E=S^3\setminus\operatorname{int}\nu K) be the classical compact exterior formed using a genuine closed tubular solid-torus neighborhood \(\nu K\). It is a compact connected orientable PL 3-manifold with boundary one torus, so it is not a ball. It is irreducible: any embedded tame sphere in its interior is disjoint from \(\nu K\), and in the known classical lower sphere tame Schoenflies gives two actual ball sides. The connected \(\nu K\) lies entirely on one side, so the other ball is contained in (E). This is a use of Schoenflies in an already known (S^3), not in (Q).

Primary pre-Poincaré source:
Friedhelm Waldhausen, *On irreducible 3-manifolds which are sufficiently large*, Annals of Mathematics (2) 87 (1968), 56–88. Original paper PDF:
https://www.maths.gla.ac.uk/~mpowell/Waldhausen-Irreducible3ManifoldsSufficiently-1968.pdf
Exact statements read in the printed article:
- p.59, Lemma 1.1.6(a): an irreducible manifold with nonempty boundary that is not a ball contains an incompressible surface (indeed with nonzero boundary homology class as stated there).
- p.59, Definition 1.1.7: sufficiently large means irreducible, not a ball, and admitting an incompressible surface.
- p.86, §8, Theorem 8.1: for a compact connected orientable PL irreducible sufficiently large 3-manifold, its universal cover admits an embedding into the unit ball of Euclidean three-space. The theorem has a stronger image condition; only the embedding is used here. The primary text was verified; OCR drops the overbars in the image condition, which is deliberately unused.

Thus (E) meets each literal hypothesis of Theorem 8.1, directly by Lemma 1.1.6(a). This applies also to the unknot (solid-torus exterior). In particular no appeal to modern geometrization or to a possibly circular characterization of arbitrary knot groups is necessary.

To apply the compact-manifold theorem to (N), the punctured normal disk fibers in \(\nu K\setminus K\) form a torus collar, so radial stretching identifies (N\cong\operatorname{int}E). More explicitly, the product end \(\partial E\times[0,\infty)\) of (N) and a half-open inner boundary collar of (E) can be identified by a monotone homeomorphism of their collar parameters. The interior inclusion into (E) induces an isomorphism on fundamental groups by a collar push, so the interior of the universal cover \(\widetilde E\) is the connected universal cover of \(\operatorname{int}E\). Via ordinary-cover uniqueness, \(\widetilde M\cong\operatorname{int}\widetilde E\).

Waldhausen supplies an embedding \(f:\widetilde E\hookrightarrow D^3\subset\mathbb R^3\). Its restriction to \(\operatorname{int}\widetilde E\) is an embedding of a boundaryless 3-manifold into \(\mathbb R^3\); invariance of domain makes its image open. Since that image is in the closed unit ball, it actually lies in the open unit ball. Regardless of the behavior of (f) on the remaining boundary, this restriction is a homeomorphism onto an open subset of \(\mathbb R^3\), so it preserves the local flatness and collar of the actual lifted (X). We do not need to claim surjectivity onto the open ball.

## 5. Recognize the literal compact complementary bank by Schoenflies in known Euclidean space

The composite embedding gives a compact connected codimension-zero (Y\subset\mathbb R^3\), homeomorphic to (X), with locally flat boundary one sphere. Local flatness follows from §§3–4, not from a general arbitrary embedded wild sphere claim. Tame Schoenflies in known \(\mathbb R^3\) recognizes the closure of the bounded component of \(\mathbb R^3\setminus\partial Y\) as a 3-ball. The actual (Y) is this closure: its nonempty interior is contained in the union of the two complementary components; within each component it is both open and closed, since the complete topological boundary of the compact codimension-zero (Y) is \(\partial Y\). Therefore it contains an entire component, and compactness excludes the unbounded component. Taking its closure and using that (Y) contains its complete boundary gives equality with the bounded ball. Hence (X\cong D^3\).

The original decomposition (Q=B\cup_\Sigma X) now glues two known balls along their actual full sphere boundaries. Any gluing homeomorphism of (S^2) extends over a ball (Alexander trick), giving (Q\cong S^3\).

## 6. Exact scope and consequence

This proves the zero-contact recognition for the actual connected simple threefold branched cover of a classical knot with one literal disk-bounding ramified knot, simply connected source, and known ball containing that disk with boundary disjoint from both inverse branch knots. It is not a claim about all compact simply connected three-manifolds with spherical boundary; crucially the actual (X) embeds into the universal cover of a classical knot exterior. It does not assert that positive contact can always be lowered, and does not establish any bound on the branch complexity without separate actual minimum analysis.

Combined with separately audited nonexistence of positive two- and four-contact primary minima, this excludes (b=0,2,4) in the actual fixed-projection simply connected nonknown-source row, so any such row must have contact number at least six. That last combined statement depends on the independent positive-minimum proof; the present zero-contact theorem stands alone.
