# Small integral instanton cones give an actual opposite-lid trefoil defect register

Let \(Y\) be an actual oriented integral homology sphere, and \(K\subset Y\) an actual knot of positive Seifert genus \(g\) and irreducible compact exterior. Write \(r=\dim I^\#(Y)\), \(a=2g-1\), and in the indicated Li–Ye orientation put \(S=\sum_{-g<s<g}\dim H(A_s)\) for the actual integral bent complexes. For every integer \(0<u<a\), the dimension of the actual surgery at slope \(-u\) is
\[
 \boxed{\quad\dim I^\#(Y_{-u}(K))
         =S+r(a-u)-2\,\operatorname{rank}D^{\rm gap}_u,\quad}
\]
where \(D^{\rm gap}_u\) is the actual middle-slot map to the \(a-u\) target slots numbered \(u-g+1,\ldots,g-1\). Here each target has dimension \(r\). The [large integral/rational formula](poincare-r03-the-direct-rational-instanton-cone-gives-exact-large-ranks-and-the-complete-nonzero-rank-formula-in-the-l-space-ray-case.md) gives \(S+r(u-a)\) when \(u\ge a\). In particular if the actual source is an integral instanton L-space, then at every \(u>0\) in this fixed orientation
\[
              S-a\ \le\ \dim I^\#(Y_{-u}(K))-u .
\]
No assumption that the knot is fibred or has already admitted an L-space surgery is entered in this estimate.

For the supplied actual simply connected-original \(S\)-injected nonexceptional order-five Seifert residue, let \(N/v\) be the true signed right-hand trefoil comparator of the actual opposite, as in the [actual drilled cone-fibre theorem](poincare-r03-the-actual-order-five-seifert-opposite-is-a-non-l-space-trefoil-surgery-with-third-cone-order-at-least-eight.md). Put
\[
   \kappa=\begin{cases}-v,&v<0,\\ v-N,& v>N.\end{cases}
\]
These are the only two ranges in that residue, so \(\kappa\ge1\). Choose the orientation of the actual original for which its actual alternate coefficient is \(-5N\), write \(g\) for the actual restoring-core genus in that orientation, and define \(d=(S-a)/2\). Then
\[
     0\le d\le5\kappa,\qquad a\ge5N,\qquad
     a-5N\ge 5\kappa-d .
\]
There are at most \(5\kappa\) middle grades in which \(H(A_s)\) has dimension greater than one. If \(d=0\), then the restoring core actually admits an instanton L-space surgery at the signed critical coefficient \(-a\), is genuinely fibred, and
\[
                         2g-1=5(N+\kappa).
\]
These are necessary constraints on this supplied, still hypothetical residue. They do not prove that the original is nontrivial or that the opposite has an instanton L-space slope without additional hypotheses.

## 1. Exact finite middle block at small integral coefficient

Use [Li–Ye I, arXiv:2206.10077, Theorem 1.1, physical pp. 2–3](https://arxiv.org/pdf/2206.10077#page=3) in the integral convention already verified for the large formula. In the slot \(s\in\mathbb Z\) its minus projection is to target \(s\) and its plus projection followed by the specified isomorphism is to target \(s+u\), for actual slope \(-u\). The common chain space is supported in grades \([-g,g]\). The source slots \(s\le-g\) are dimension-\(r\) left tails with principal plus isomorphism to \(s+u\); the slots \(s\ge g\) are dimension-\(r\) right tails with principal minus isomorphism to \(s\). The other projection vanishes in the strict tails, and can be present at the endpoint slots \(-g,g\) only. These properties are the genus and tail facts used in the [arbitrary-source critical integral proof](poincare-r03-a-general-large-integral-instanton-l-space-slope-forces-a-rank-one-source-or-the-critical-coefficient.md). The middle sources are exactly the \(a\) grades \(-g<s<g\).

For every positive \(u\) with \(u<a\), the two tail principal target ranges are disjoint:
\[
                   j\le-g+u,\qquad j\ge g.
\]
They leave exactly \(a-u\) successive target slots \(u-g+1\le j\le g-1\). At the left endpoint \(s=-g\), any secondary projection goes to target \(-g\), whose principal left pivot is at \(s=-g-u<-g\). Its other projection is zero because this is a strict tail. At the right endpoint \(s=g\), the secondary projection goes to target \(g+u\) with strict right pivot at that same index \(g+u>g\). Thus as at the critical slope, correct each endpoint source column by the composition of its secondary map with the appropriate principal inverse, in these two strict columns. This removes the secondary projection and does not change the endpoint's principal map. The two corrections are legitimate for every \(u\ge1\), including \(u=1\).

The pivot submap is now exactly an isomorphism from the two tail direct sums to the indicated disjoint part of the target. For every middle source, subtract from its column its components in these covered target slots using these pure tail pivots. This leaves its original projection to the remaining target gap unchanged. Only finitely many middle and endpoint columns require changes, so this gives a true block decomposition on the direct sums in the theorem. On the remaining finite block, source dimension is \(S\), target dimension \(r(a-u)\), and map is the actual projection of the specified middle columns to the gap. Thus its cone on homologies has rank \(\dim\ker D^{\rm gap}_u+\dim\operatorname{coker}D^{\rm gap}_u=S+r(a-u)-2\operatorname{rank}D^{\rm gap}_u\). No chain map or grading comparison has been replaced by a formal surgery analogy.

For \(r=1\), \(\operatorname{rank}D^{\rm gap}_u\le a-u\) gives the lower bound \(S-a+u\). For \(u\ge a\) the established formula gives exactly this bound. As in the cited arbitrary-source large proof, the common chain dimension has the same parity as the ambient rank \(r\), and the homology dimensions of all its actual bent differentials have that same parity. Thus in rank one every middle dimension is odd and at least one. Therefore \(S-a=2d\) for an integer \(d\ge0\), and at most \(d\) of the \(a\) middle grades can have rank greater than one.

## 2. Evaluate the genuine order-five Seifert opposite

The actual restoring exterior here is irreducible and boundary-injected by the actual injected free-handlebody decomposition, so its genus is positive. The true actual original is an integral instanton L-space because its fundamental group is trivial, as in the [actual simply connected-original instanton comparison](poincare-r03-an-actual-injected-root-free-opposite-lid-cannot-have-two-instanton-l-space-sides.md). The [physical four-rim surgery](poincare-r03-two-nonparallel-actual-nonseparating-annulus-rims-give-a-four-rim-surgery-and-a-conditional-sphere-gate.md) makes its genuine alternate the integer of absolute coefficient \(5N\), with filled manifold the actual order-five lens summand connected-summed with the actual \(X_H\). Reversing orientation of the original if necessary makes that coefficient \(-5N\) and does not change the relevant framed instanton dimensions.

The actual \(X_H\), up to orientation, is the genuine \(N/v\) surgery on the known right-hand trefoil. The latter has a positive instanton-L-space slope (its actual \(+5\) lens filling), genus one, and integral instanton-L-space source. Therefore the [complete signed rational rank formula](poincare-r03-the-direct-rational-instanton-cone-gives-exact-large-ranks-and-the-complete-nonzero-rank-formula-in-the-l-space-ray-case.md#3-actual-coherent-chain-computation-at-every-nonzero-rational-slope) gives rank \(Q+|P-Q|\) at its actual coefficient \(P/Q\) in lowest terms with \(Q>0\). For \(v<0\), substitute \(P=-N,Q=-v\); for \(v>N>0\), substitute \(P=N,Q=v\). In both cases the result is \(N+2\kappa\). The framed instanton Künneth formula for the actual two summands therefore gives
\[
                       \dim I^\#(Y_{-5N}(\rho))=5N+10\kappa.
\]
The general estimate in §1 proves \(d\le5\kappa\) and the middle-grade count.

For clarity the actual pure geometric lower genus bound \(5N\le a\) does not assume that \(X_H\) is an L-space. Indeed the simply connected-original root-free cap theorem supplies the actual roots condition independently, and the true all-residue no-\(\sigma\)-annulus theorem excludes the two-hit reducing sphere exceptional alternative in Matignon–Sayari. The genuine alternate is reducible since \(N\ge2\). Apply precisely the same lower bound as in the cited instanton comparison §1: the genuine reducing sphere meets the dual core, and the hypothetical two-hit annulus is boundary parallel by the actual no-annulus result; its parallelism together with the two true cap meridians gives a ball bounded by that sphere, a contradiction. Hence \(5N\le2g-1\).

If \(5N<a\), insert \(u=5N\), \(r=1\), \(S=a+2d\) into the exact small-cone formula. Writing \(R=\operatorname{rank}D^{\rm gap}_{5N}\) yields
\[
 R=(a-5N)+d-5\kappa,\qquad
 \dim\operatorname{coker}D^{\rm gap}_{5N}=5\kappa-d .
\]
Since \(R\ge0\), \(a-5N\ge5\kappa-d\) as stated. At equality \(5N=a\) the large exact formula gives \(d=5\kappa\), so the same inequality and the zero gap statement hold. Neither invokes an instanton rank from an arbitrary possible ambient knot.

Finally if \(d=0\), the critical coefficient \(-a\) has rank \(S=a\) by the actual large formula and homology order \(a\), so really is an instanton L-space. Apply the [general instanton threshold and fibering theorem](poincare-r03-a-nonzero-integral-instanton-l-space-surgery-over-any-integral-instanton-l-space-forces-the-genus-threshold-and-fibering.md) and the ensuing coherent-chain exact rational rank formula in this same orientation. At the true alternate \(5N\le a\) it now has dimension \(2a-5N\). Equating that with the genuine target rank \(5N+10\kappa\) gives \(a=5(N+\kappa)\). This special implication does not assert that \(d\) vanishes in the actual residual branch.
