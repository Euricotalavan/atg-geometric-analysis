# The actual first-homology coinvariants of a regular cover of an integral homology sphere equal its deck Schur multiplier

## 1. Genuine integral-cover transgression (R566)

Let \(V\to M\) be any actual connected finite regular cover of closed connected oriented three-manifolds, with actual full deck group \(Q\), where the genuine base \(M\) is an integral homology sphere. Then the actual integral first-homology deck coinvariants satisfy
\[
                     H_1(V;\mathbb Z)_Q\cong H_2(Q;\mathbb Z).
\]
Here the left side is the quotient of the genuine \(H_1(V;\mathbb Z)\) by all differences \(q x-x\). The right side is the Schur multiplier of the actual finite deck group, not an assumed homology group of its cover. In particular this coinvariant quotient is finite, even if the actual first homology of \(V\) has a free part.

Use the genuine free-cover Cartan–Leray sequence in homology [Brown, (5.5), physical p.33](https://pi.math.cornell.edu/~kbrown/papers/cohomology_hangzhou.pdf#page=33):
\[
 E^2_{i,j}=H_i(Q;H_j(V;\mathbb Z))\Longrightarrow H_{i+j}(M;\mathbb Z).
\]
The genuine low-degree edge sequence is
\[
 H_2(M;\mathbb Z)\to H_2(Q;\mathbb Z)\xrightarrow{d_2}
 H_1(V;\mathbb Z)_Q\to H_1(M;\mathbb Z)\to H_1(Q;\mathbb Z)\to0.
\]
Indeed the bottom-row \((2,0)\) entry has only the \(d_2\) to \((0,1)\) as a possible differential; its kernel survives as the image of the degree-two base edge map. The \((0,1)\) entry has only that incoming differential, so its cokernel embeds as the actual degree-one filtration. The remaining quotient of that filtration is the degree-one bottom row. Actual integral homology of \(M\) makes its two displayed homology terms zero, proving the isomorphism. It also gives perfection of \(Q\), as alternatively follows from the actual fundamental-group quotient. Cohomological annihilation by group order has its homological counterpart (Brown Corollary 3.4, physical p.22); finite bar chain groups are finitely generated in each degree, so \(H_2(Q;\mathbb Z)\) is finite. This is the integral analogue of the [actual defining-prime invariant edge theorem](poincare-r03-an-actual-integral-homology-sphere-with-full-psl-two-deck-quotient-has-a-precise-defining-prime-invariant-module.md), without supposing the cover is itself a rational homology sphere.

## 2. Exact actual PSL-two coinvariant roster

For the genuine full deck group \(Q=\operatorname{PSL}_2(\mathbb F_q)\), \(q\ge4\), this gives
\[
 H_1(V;\mathbb Z)_Q\cong
 \begin{cases}
 C_2,&q=4,\\
 0,&q\text{ even},\ q\ge8,\\
 C_6,&q=9,\\
 C_2,&q\text{ odd},\ q\ne9.
 \end{cases}
\]
For the primary multiplier input use [Steinberg, *Generators, Relations and Coverings of Algebraic Groups, II*, Theorem 1.1 and §2, physical pp.1–2](https://www-users.cse.umn.edu/~reiner/REU/REU2019notes/steinberg-covering-groups.pdf#page=1), printed 527–528. Its simply connected split algebraic type \(A_1(q)\) is \(\operatorname{SL}_2(\mathbb F_q)\); for \(q\ge4\) its multiplier is zero except \(C_2\) at \(q=4\), \(C_3\) at \(q=9\). If \(q\) is even the centre is trivial and the projective group is this group. If \(q\ge5\) is odd, the genuine group extension is
\[
 C_2\longrightarrow \operatorname{SL}_2(\mathbb F_q)\longrightarrow
 \operatorname{PSL}_2(\mathbb F_q).
\]
Both groups are perfect by the upper/lower-unipotent commutator proof in the [actual finite-field theorem, §3](poincare-r03-the-actual-finite-field-psl-two-deck-action-has-an-exact-nontriviality-threshold-and-homology-rank-bound.md#3-true-three-manifold-quotient-and-the-dimension-bound), which works for the special-linear group itself using a diagonal with \(a^2\ne1\). The genuine central-extension homology five-term yields
\[
 H_2(\operatorname{SL}_2(q);\mathbb Z)\to H_2(\operatorname{PSL}_2(q);\mathbb Z)
              \to C_2\to0.
\]
At \(q\ne9\) the first term vanishes by the primary theorem. At \(q=9\), over \(\mathbb Z[1/2]\) the homology of the finite central kernel \(C_2\) vanishes in positive degrees by averaging, and the actual group-extension homology sequence (equivalently the Lyndon–Hochschild–Serre spectral sequence) identifies the localized degree-two homology of the two groups. Thus the full \(C_3\) primary component of the first group maps injectively, and the extension displayed has multiplier of order six. As this is abelian it is cyclic. This gives all four rows with no assumed recognition of an arbitrary closed group manifold.

If \(V\) is supplied to be a rational homology sphere, the displayed actual quotient divides the finite order of its genuine \(H_1(V;\mathbb Z)\). If \(V\) has a free part, the asserted finite quotient still exists exactly, but no inference about divisibility of its torsion order alone is made. ∎