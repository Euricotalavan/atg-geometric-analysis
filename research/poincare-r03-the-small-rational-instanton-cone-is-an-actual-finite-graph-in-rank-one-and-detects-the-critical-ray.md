# The small rational instanton cone is an actual finite graph in rank one and detects the critical ray

Let \(Y\) be any actual oriented integral homology sphere and \(K\subset Y\) an actual knot of positive Seifert genus \(g\) and irreducible compact exterior. Set \(a=2g-1,\ r=\dim_{\mathbb C}I^\#(Y)\), and \(S=\sum_{-g<s<g}\dim H(A_s)\) in the actual Li–Ye orientation. For relatively prime positive integers \(u,v\), the dimension of the actual filling at slope \(-u/v\) is determined by a finite middle block when \(u<va\):
\[
 \boxed{\quad \dim I^\#(Y_{-u/v}(K))
 = vS+r(va-u)-2\,\operatorname{rank}D^{\rm gap}_{u,v}.\quad}
\]
If \(r=1\), the middle block has an exact graph interpretation, and for every \(u,v>0\) in lowest terms one has
\[
 \boxed{\quad \dim I^\#(Y_{-u/v}(K))
 =u+v(S-a)+2c_{u,v},\quad}
\]
where \(c_{u,v}\ge0\) is the number of unanchored path components defined in §2 below, with \(c_{u,v}=0\) if \(u\ge va\). This uses the actual graded maps of the signed rational cone, not merely the ranks of an unspecified chain model. The necessary data for the rank-one formula are the dimensions of the bent homologies and the ranks of their two genuine projections and of the pair of projections. No scalar value of the actual rational isomorphism between target summands is needed.

In particular, for an actual integral instanton L-space source, **without an assumption of any previously known L-space surgery**, every negative rational filling satisfies
\[
                  \dim I^\#(Y_{-u/v}(K))-u\ \ge\ v(S-a).
\]
If any such filling is an instanton L-space, then \(S=a\), the actual \(-a\) integer filling already is an instanton L-space, the stated sign is the unique rational L-space ray, and the actual restoring knot fibres. This provides a direct rational-to-critical proof not requiring any intermediate cabling argument.

## 1. Exact rational elimination even when the endpoint blocks are wider than the shift

Use [Li–Ye II, Theorem 3.9 and Proposition 3.8, physical pp.24–25](https://arxiv.org/pdf/2209.11018#page=25), with the actual centred grading lattice proved in [the direct rational cone calculation, §1](poincare-r03-the-direct-rational-instanton-cone-gives-exact-large-ranks-and-the-complete-nonzero-rank-formula-in-the-l-space-ray-case.md). In its integer translated indexing set \(k(n)=\lfloor n/v\rfloor\). The actual map on homologies is from the direct sum of \(H(A_{k(n)})\) to the direct sum of \(H(B^-_{k(j)})\). A source column \(n\) has two possible components:
\[
     \pi^-_{k(n)}\ \text{to }j=n,\qquad
     \Xi_{u/v,n}\pi^+_{k(n)}\ \text{to }j=n+u.
\]
The second displayed identification is an isomorphism \(\Xi_{u/v,n}\) following the actual plus projection, as in the cited theorem. Every target slot has dimension \(r\), and the middle source interval has \(va\) slots. In particular the even denominator case still has exactly \(v\) slots over each integral bent grade by the centred-lattice proof in the cited predecessor.

Write \(L=v(1-g)-1,\ R=vg\). The left-tail sources \(n\le L\) have principal isomorphisms to \(n+u\); the right-tail sources \(n\ge R\) have principal isomorphisms to \(n\). Their other projections can occur only at the endpoint blocks \(k(n)=-g\) and \(k(n)=g\) respectively, since the common chain space is supported in \([-g,g]\). The strict tails are already pure pivots. For \(0<u<va\) the two principal target ranges \(j\le L+u\) and \(j\ge R\) are disjoint, leaving the exact gap
\[
                         J=[L+u+1,R-1]\cap\mathbb Z,\qquad |J|=va-u .
\]

In the left endpoint block, order its finitely many indices \(n\) increasingly. The secondary projection of column \(n\) goes to target \(n\), whose principal left source is \(n-u<n\). If \(n-u\) is in the same endpoint block, its column has already been made pure by this order; if it is outside that block, it is a strict pure left tail. Thus subtract the composition of the actual secondary map at \(n\) with the inverse of that previously pure principal left pivot. This removes the secondary component and preserves the principal isomorphism at \(n+u\), because the correcting pure column has no component there. The right endpoint block is corrected in decreasing order: its secondary projection at column \(n\) goes to target \(n+u\), whose right principal source is \(n+u>n\), already pure by the same argument. The ranges of these two corrections are disjoint. This handles \(u<v\) as well as \(u\ge v\): no assertion that an endpoint's first correcting column is always in a strict tail is needed.

The corrected pivot restriction is an actual isomorphism onto the two covered target ranges. Remove the covered components of all \(va\) middle columns by these pure pivots. All corrections involve only finitely many columns on the actual direct sums, so this is an invertible algebraic block reduction, not a formal infinite inverse. No projection of a middle column to a gap target is changed. In the remaining gap block, \(D^{\rm gap}_{u,v}\) is precisely the projection of the original middle columns onto the slots \(J\). The source dimension is \(vS\); the target dimension is \(r(va-u)\). The dimension of the homology of the ordinary cone on these homologies is the sum of kernel and cokernel dimensions, giving the asserted formula.

For \(u\ge va\) no gap calculation is necessary: the exact formula in [the direct large rational proof, §2](poincare-r03-the-direct-rational-instanton-cone-gives-exact-large-ranks-and-the-complete-nonzero-rank-formula-in-the-l-space-ray-case.md) is \(vS+r(u-va)\). Together these formulas cover every positive magnitude in this *fixed* orientation, including denominator one. They do not identify the bent complexes after reversing the orientation.

## 2. The exact graph and its anchored and unanchored components

Assume \(r=1\) and \(0<u<va\). At each \(j\in J\) make one vertex, whose vector coordinate is the genuine one-dimensional target slot. For each middle source \(n\), keep just its two components whose target indices lie in \(J\). If neither lies in the gap then it makes no relation. If exactly one can be retained, anchor that vertex if and only if its actual projection is nonzero.

If both target indices \(n,n+u\) lie in \(J\), consider the actual combined map to their two one-dimensional coordinates. There are four possibilities:
* rank zero: no relation;
* rank one with exactly one nonzero coordinate projection: anchor that nonzero vertex;
* rank one with both coordinate projections nonzero: insert a single edge between \(n\) and \(n+u\);
* rank two: anchor both these vertices.

In the last case the two-dimensional image is the whole two-coordinate target, not just one chosen vector; hence both individual basis vectors are indeed in the image. In the rank-one two-coordinate case its image is the span of \(c e_n+d e_{n+u}\) in chosen target bases, with \(c,d\) both nonzero. This is a single identification up to a nonzero scalar. Because there is only one source with a given slot index \(n\), the graph of two-coordinate edges is a simple subgraph of the paths of step \(u\) in the finite integer interval \(J\). In particular there are no cycles, multiple edges or loops. Rank-two cases are treated by anchors, not by introducing a fictitious additional relation along an edge.

On each connected path of this graph its successive nonzero edge relations identify all its vertex coordinates up to nonzero scalars. As there is no cycle, these relations are independent and their quotient is exactly one-dimensional. If at least one vertex is anchored, the individual coordinate relation then kills the entire component. If no vertex is anchored, exactly one cokernel direction survives. The images from different graph components have disjoint support, so if \(c_{u,v}\) is the number of unanchored components (including isolated unanchored vertices), then
\[
                  \dim\operatorname{coker}D^{\rm gap}_{u,v}=c_{u,v}.
\]
This gives
\[
\begin{aligned}
 \dim I^\#(Y_{-u/v}(K))
 &=vS+(va-u)-2\bigl((va-u)-c_{u,v}\bigr)\\
 &=u+v(S-a)+2c_{u,v}.
\end{aligned}
\]
The case \(u\ge va\) agrees by setting \(c_{u,v}=0\) in the large formula. Rank and which coordinate projections vanish are invariant under postcomposition with the actual one-dimensional isomorphism \(\Xi_{u/v,n}\). Consequently the required ranks and vanishing data come from the indicated genuine integral bent-grade homologies and their two projections. There is no assertion that the individual coefficients of the isomorphism are canonically normalized.

## 3. Direct critical ray consequence in rank one

When \(r=1\) each actual bent homology has odd dimension, because it is the homology of the common chain space of the ambient rank-one construction and each chain differential changes the dimension by an even number; see [the arbitrary-source integral argument](poincare-r03-a-general-large-integral-instanton-l-space-slope-forces-a-rank-one-source-or-the-critical-coefficient.md). Thus \(S\ge a\). The actual filled homology order at the primitive finite rational slope is \(u\). If the actual negative rational filling is an instanton L-space, its dimension is \(u\). The rank formula just proved forces \(S=a\), regardless of whether the coefficient magnitude was initially assumed bigger or smaller than the genus threshold.

At the actual integer coefficient \(-a\), the critical large formula gives dimension \(S=a\). Its homology order is \(a\), so it is indeed an instanton L-space. By the [general integral threshold and fibering theorem](poincare-r03-a-nonzero-integral-instanton-l-space-surgery-over-any-integral-instanton-l-space-forces-the-genus-threshold-and-fibering.md), the genuine knot fibres and the now-critical chain is coherent in precisely this orientation. In that chain the middle projections are both zero; for \(u<va\) all gap vertices are isolated unanchored components by §2 and \(c_{u,v}=va-u>0\). Thus the hypothesized L-space rational slope must have \(u\ge va\). For the other sign, the coherent-chain calculation of [the direct rational predecessor, §3](poincare-r03-the-direct-rational-instanton-cone-gives-exact-large-ranks-and-the-complete-nonzero-rank-formula-in-the-l-space-ray-case.md) gives \(va+|u-va|\) for signed \(u\ne0\), strictly greater than \(|u|\) when \(u<0\); all slopes in the indicated magnitude ray \(u/v\ge a\) have dimension \(u\). Reversal gives the corresponding statement for a supplied positive L-space slope. This deduction uses neither a Heegaard Floer theorem nor arbitrary ambient sphere recognition.
