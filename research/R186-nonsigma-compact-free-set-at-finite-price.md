# A non-sigma-compact actual free set of a finite controller over a fixed finite field

This is a counterexample to deductions of properness or sigma-compactness merely from finite S, actual joint freeness, and a uniform bound on binary diagonal widths. It is **not** a nonflat tripod × Hilbert optimizer with a wide shadow: its ambient is a real tree, where the tree-median shadow argument still applies in products. No particular mixed tripod selector is claimed.

## 1. The genuine old tree and its full price

At a common O, attach three closed arms of length one with endpoints \(X_1,X_2,X_3\). Also attach a rooted infinitely branching tree \(\mathcal B\) with root O: its vertices at level k are all finite words of length k in \(\mathbb N\), and a generation-k edge (from level \(k-1\) to level \(k\)) has length \(2^{-k}/3\). Take the real-tree metric completion including branch edges and all infinite leaves. A rooted ray has total length \(1/3\). The tree is separable, since rational edge points of all finite edges are a countable dense set. Its completed metric is a real tree (completion of a real tree is a real tree; here common prefixes also explicitly describe every additional leaf and all joining geodesics).

Fix any one finite field. Give this *whole* old real tree the compatible actual minimum-width price of [Grenfell, *Shared-label prices*, Theorem 1.1](https://hexagonmath.org/pdf/2612.03435v1#page=1): on every finite A in the same one full price,
\[
 W(A)=C(A):=\max_{p\in\Delta(A)}\,2\sum_{i,j\in A}p_i p_j\,d(i,j).
\]
This is not an independent minimum picked on each subset. The source theorem supplies full price compatibility, not only separate metric character existence.

## 2. The entire extra noncompact tree is genuinely free

Use the finite controller \(S=\{O,X_1,X_2,X_3\}\). If \(a_i\) is the weight of \(X_i\), the energy on these marks is \(\sum_{i=1}^3 4a_i(1-a_i)\) (one cut per unit arm, and mass at O allowed). It is maximized at \(a_i=1/3\), mass 0 at O, giving \(W(S)=8/3\). For example each arm contributes a concave function with initial derivatives \(4/3\) at \(a_i=1/3\), while the branch point's derivative in this cut expression is zero; these are the simplex optimality inequalities.

For any \(z\in\mathcal B\setminus\{O\}\) let \(a=d(O,z)\le1/3\). Its add-on fourth edge at O contributes \(4a\,p_z(1-p_z)\) to that same energy on \(S\cup\{z\}\). This is the exact tree calculation: each edge cut of length l contributes \(4l p_{\rm side}(1-p_{\rm side})\), and the single z-branch has total length a. At the proposed law \(p_{X_i}=1/3,\ p_O=p_z=0\), the derivatives at the three active coordinates are \(4/3\), the O derivative is 0, and the z derivative is \(4a\le4/3\). Concavity of the sum makes this law maximizing also on the enlarged simplex. Hence \(W(S\cup\{z\})=W(S)\); all z in the entire actual bounded tree \(\mathcal B\) are free. The threshold is sharp if an exterior test ray continues beyond \(1/3\), since then one can perturb positive mass from an \(X_i\) to z and the directional derivative \(4a-4/3\) is strictly positive. The same proof works on any exterior rooted real subtree of depths bounded by \(1/3\).

It follows from intersecting submodularity over S that every finite collection of these actual free labels has width at most \(8/3\) in this same fixed price. This is a statement of actual simultaneous free widths, not a packing argument.

## 3. The closed boundary already obstructs sigma-compactness

The sphere of depth \(1/3\) in \(\mathcal B\) is exactly its infinite-word boundary. Any Cauchy sequence with depth tending to \(1/3\) stabilizes every finite prefix, so no additional points at this depth appear on completion. This sphere is closed in the full old spectral tree (it is closed in the closed subtree \(\mathcal B\)), with metric
\[
 d(\omega,\omega')=\tfrac23\,2^{-j}
\]
for distinct words agreeing in a longest common prefix of length j. The resulting topology is Baire space \(\mathbb N^\mathbb N\). Every compact subset there has empty interior: no nonempty basic cylinder is compact, since its further next-coordinate cylinders give an open cover with no finite subcover. By the Baire category theorem the complete infinite-word boundary is not sigma-compact. If the actual free locus of S were sigma-compact, its closed boundary subset would be as well. Contradiction.

This is a separable ordinary real-tree example over one fixed finite field. There is no complete wide Euclidean factor of the exhibited free geometry; the example does not supply a positive Hilbert shadow, does not approximate a crossed tripod, and does not conflict with any of the product median/Tverberg bounds.
