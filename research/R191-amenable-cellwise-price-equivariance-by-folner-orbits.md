# Amenable cellwise full-price equivariance without a bounded-orbit condition

**Theorem.** Fix a field. Let \(B\) be a complete separable geodesic metric space in which every nondegenerate finite geodesic segment extends to a complete line; a complete smooth Hadamard manifold is an example. Let \(Z\) be a fixed complete separable metric spectator. Suppose every finite probability-weighted squared-distance power of \(B\), **jointly with this same** \(Z\) and one separate separable infinite-dimensional real Hilbert factor \(H\), actually has one compatible full price over the fixed field. Let an abstract discrete amenable group \(G\) act by actual isometries on \(B\); specifically use the right Følner property stated below. We do not require a bounded orbit, a fixed point, or even a proposed isometry-invariant starting price.

There is one chosen compatible full price on
\[
                   Y=Z\times_2 L^2(\Omega;B)\times_2 H
\]
for a standard atomless probability space \(\Omega\), invariant under every **finitely valued measurable pointwise** \(G\)-map on its \(B\)-valued coordinates. It can simultaneously be chosen invariant under the strong orthogonal group of the separate true Hilbert factor. Its restriction to the actual constant maps gives one \(G\)-invariant chosen full price on \(Z\times_2 B\times_2 H\). The statement is about existence, not arbitrary retention of a given full source or spectator price. It claims no convergence-in-measure action of arbitrary unbounded \(G\)-valued functions on metric \(L^2\). The finite-valued invariance is sufficient for exact reflective sign cubes.

## 1. Genuine rearrangement prices and exact finite orbit embeddings

For each nonempty finite subset \(F\) of \(G\), equip it with uniform probability and use the genuine product
\[
     Y_F=Z\times_2 L^2(\Omega\times F;B)\times_2 H .
\]
As in the [diffuse weighted-power theorem](R191-equivariant-price-selection-by-diffuse-metric-powers.md), its finite test placements can be approximated by joint simple \(B\)-valued maps on one common finite step partition, leaving the actual \(Z,H\)-coordinates unchanged. The exact step-function metric comes from a single given fixed-field weighted-power price. Fixed-field finite-menu transport gives the actual full \(Y_F\) metric price. Since \(\Omega\times F\) is standard atomless, the weak measure-preserving rearrangement group is extremely amenable by [Giordano–Pestov, Thm. 4.2](https://arxiv.org/pdf/math/0405288#page=18). The action on this exact metric \(L^2\) is continuous (approximate by simple maps; rearrangements are isometries), and the action on compact compatible full price space is jointly continuous by the transport estimate for a fixed finite tensor. Choose one rearrangement-invariant price \(J_F\). If an orthogonal-invariant spare is wanted, the commuting strong \(O(H)\) acts on its nonempty closed fixed-price set, and the same extreme amenability result for the infinite-dimensional real orthogonal group as in the prior diffuse theorem gives one common fixed price. The Z factor is untouched by both groups.

For a fixed reference \(b_*\in B\) and any actual \(f\in L^2(\Omega;B)\), define
\[
                  (\iota_F f)(\omega,g)=g f(\omega).
\]
Finite F makes this an actual \(L^2\) map even when \(G b_*\) is unbounded, since \(d_B(g f(\omega),b_*)\le d_B(f(\omega),b_*)+d_B(g b_*,b_*)\). Its pair distances are **exactly** those of f, since every g is an isometry and the normalization on F is a probability. Together with the untouched \(Z,H\) coordinates this is a genuine isometric embedding of Y. Pull back \(J_F\) to one physical price \(P_F\) on Y. No rescaling is fitted or inferred during this operation.

## 2. A collapse on the mismatched cells controls full tensor prices

Let \(h:\Omega\to G\) be finitely valued and measurable, and let \(T_h f(\omega)=h(\omega)f(\omega)\). Its metric action is an isometry of actual Y, and it maps \(L^2\) to itself since h has finitely many values. Suppose \(F\) is right Følner for them to tolerance \(\varepsilon\), in the precise sense
\[
                   \frac{|\{g\in F:gh_0\notin F\}|}{|F|}
                              \le\varepsilon
                  \quad\text{for every value }h_0\text{ of }h.
\]
For each \(h_0\) choose a permutation \(\pi_{h_0}\) of F that equals \(g\mapsto gh_0\) whenever \(gh_0\in F\), by matching the remaining complements arbitrarily. Then \((\omega,g)\mapsto(\omega,\pi_{h(\omega)}(g))\) is an actual measure-preserving rearrangement. The image of an \(\iota_F(T_h f)\) agrees with this rearranged \(\iota_F f\) on all matched cells. The only discrepancy occurs on
\[
                       U=\{(\omega,g):gh(\omega)\notin F\}.
\]
In each \(\omega\)-fibre the mass of U is at most \(\varepsilon\).

For any fixed finite nonzero tensor with B-map slots \(f_i\), simultaneously collapse the B coordinates of all its placements on U to one common profile in either of the two configurations. In the first configuration use \(gh(\omega)b_*\); in the rearranged second configuration use \(\pi_{h(\omega)}(g)b_*\). Leave all coordinates outside U and all \(Z,H\) positions unchanged. The squared displacement of the i-th slot relative to its own uncollapsed configuration is in either case exactly
\[
     \int_U d_B(f_i(\omega),b_*)^2\,d(\mu\times{\rm unif}_F)
              \le \varepsilon\,\|d_B(f_i,b_*)\|_{L^2(\Omega)}^2 .
\]
This bound is independent of all large displacements of \(g b_*\) or of the group values used by h. By [EGT finite-site transport (2.2)](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf), the two collapses together cost at most
\[
            2\sqrt\varepsilon\sum_i
                         \log_2(\dim_i)\,\|d_B(f_i,b_*)\|_{L^2(\Omega)}
 \tag{2}
\]
in absolute difference of their full physical tensor prices. Repeated sites and fusions are covered by the same transport bound, without choosing alternative characters.

The **two collapsed tuple prices are exactly equal**. On each of the finitely many possibilities for \((h(\omega),g)\) in U, connect its two common collapsed B points along a complete genuine line of B, with affine parameter sending them to time 0 and time 1; if equal, keep that common value constant. Use exactly that same motion for all tensor slots on the given cell. Outside U there is no motion, and the spectator and spare are fixed. At each finite time this is an actual \(Y_F\) placement: the moving profiles have finitely many values, and the remaining B values come from the existing \(L^2\) placements. Each slot travels on a genuine synchronized complete geodesic of \(Y_F\) (possibly constant); between two times its squared \(L^2\) difference is the squared time difference multiplied by the finite integral of the squared physical cell speeds. All slot-to-slot distances are constant throughout, because on U the values coincide for all slots at every time. Thus the full tensor price is convex in the common time by EGT joint geodesic price convexity and bounded above on the **whole real line** by transport to any one of the slots, whose wire distances to the other slots remain fixed. A real convex function bounded above on the entire line is constant. This proves equality at times 0 and 1. This step uses actual geodesic extendibility of B, not just a segment or an unbounded hypothetical price.

The original rearrangement of the second configuration did not change \(J_F\). Combining this with (2) proves the full-price estimate
\[
    |P_F(T;T_h f_i)-P_F(T;f_i)|
       \le 2\sqrt\varepsilon\sum_i
                         \log_2(\dim_i)\,\|d_B(f_i,b_*)\|_{L^2(\Omega)} .
\]
The same \(P_F\) works for every tensor and every h obeying its stated finite Følner condition. No only-wire or expectation comparison was substituted for these tensor values.

## 3. One actual fixed-scale limit and scope

Use a directed right Følner net \(F\) over finite group-value constraints with \(\varepsilon\downarrow0\); this exists for a discrete amenable group. For a countable group one can equivalently use a sequence along increasing finite constraints. All the \(P_F\) are prices on the **same exact metric Y over the same field and the same physical scale convention**. The compact fixed-metric full price space from the earlier diffuse theorem gives a convergent subnet (or an ultralimit along all constraint tails). Its limit is one genuine compatible price on Y. For any fixed finite tensor and any given finitely valued h, the error estimate tends to zero on the directed tail for that finite set of group values. Hence this one limit is invariant under all the required cellwise isometries; no common approximation bound across all tensors is needed. Orthogonal invariance in the spare persists if selected at every stage. Restriction to constants gives the announced \(G\)-invariant source.

In a topological continuous isometric action, invariance of the constant-copy price under any dense **abstract discrete amenable** subgroup extends to its topological closure by the uniform placement transport bound. This is not a statement that every dense subgroup of an amenable topological group is amenable. For example the usual horospherical translations and positive height dilations of real \(\mathbb H^d\) form an abstract solvable group; since the reselected weighted powers of \(\mathbb H^d\) are genuinely admitted, the theorem supplies one compatible price invariant under this horospherical solvable subgroup (and the optional independent Hilbert orthogonal group). It does not infer full nonamenable hyperbolic isometry-group invariance. Likewise finitely many angular-translation graph reflections of a translation-invariant smooth plane yield an abelian-by-finite group to which the finite-cell theorem applies, without pretending it is a compact stabilizer.
