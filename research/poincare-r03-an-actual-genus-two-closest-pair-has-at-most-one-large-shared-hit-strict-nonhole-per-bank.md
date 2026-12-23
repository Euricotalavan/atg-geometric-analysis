# An actual genus-two closest pair has at most one large shared-hit strict nonhole per bank

Fix a genuine closest pair \(a,b\) of nonseparating opposite meridians in an actual genus-two splitting of distance at least three. There is an absolute \(L\) and at most one actual once-holed torus \(Y_A\) (up to original ambient isotopy) with the following property: for every connected essential strict complexity-one nonannular domain which is **not** an \(A\)-disk hole but which the old \(a\) hits, its coefficient \(d_Y(P,Q)\le L\) for **every** genuine meridional pants pair \(P\ni a,Q\ni b\), unless \(Y=Y_A\). The exceptional domain, if present, contains the actual \(a\) in its solid-torus arm, has true separating \(A\)-meridional boundary, and every original shortest \(a\)-to-\(b\) path has its first interior vertex in the complementary actual once-holed torus. The symmetric statement gives at most one exceptional \(Y_B\). Thus among shared-hit strict nonholes of either bank there are at most two absolute exceptions for these retained original rims, uniformly over their pants completions. This is not an upper bound on either exceptional coefficient, not a statement for old-rim-missed domains, and does not require a hypothesis on the closed group.

## 1. The only candidates are genuine split arms containing the same \(a\)

If \(Y\) is an \(A\)-nonhole, there is a genuine \(A\)-disk rim missing it. Then the genuine opposite \(b\) hits it: otherwise an essential interior vertex of \(Y\) would be disjoint from both those opposite rims, giving distance at most two. In the hit case both original projections are therefore nonempty and
\[
                         d_Y(P,Q)\le d_Y(a,b)+4
\]
from the two genuine projected pants simplex diameters. In genus two a strict nonannular proper domain of complexity one is \(S_{0,4}\) or \(S_{1,1}\). The [actual strict nonhole localization](poincare-r03-genus-two-strict-nonholes-have-exact-first-vertex-localization.md) already bounds the four-holed case. In the remaining once-holed case, beyond a universal threshold the boundary \(e=\partial Y\) is a true separating \(A\)-disk, \(a\) is contained in its actual \(Y\)-side solid-torus arm, and every original closest path has its first interior vertex in the opposite actual arm. One can take the underlying \(d_Y(a,b)\) above the same threshold to invoke this fact, because \(a,b\) remain projections of every such completion.

## 2. Two distinct genuine split arms cannot both be large

Suppose \(Y,Y'\) are two differently marked once-holed candidates above that threshold. Both contain \(a\), so they cannot be the two opposite sides of a common boundary. Distinct separating curves in a closed genus-two surface cannot be disjoint: in either complementary once-holed torus of the first, an essential nonperipheral curve is nonseparating in the original level. Thus their genuine boundary curves intersect, their domains overlap, and both boundary projections \(\pi_Y(\partial Y')\), \(\pi_{Y'}(\partial Y)\) are nonempty. Both genuine boundary curves miss the same actual \(a\). Consequently
\[
 d_Y(a,\partial Y')\le2,\qquad d_{Y'}(a,\partial Y)\le2
\]
by the true disjoint-curve projection estimate (including the actual Farey subsurface convention). For any actual completion \(Q\ni b\) take a clean marking with this base. The overlapping-domain Behrstock inequality applies on the same original level to these two named domains and that marking, and hence to the single shared projecting cuff \(b\) by containment of its projections. In the usual diameter convention it gives a universal \(B_0\) with
\[
                  \min\{d_Y(b,\partial Y'),d_{Y'}(b,\partial Y)\}\le B_0
\]
(see [Clay–Leininger–Mangahas, Proposition 3.5, physical p. 10](https://arxiv.org/pdf/1007.1129#page=10)). The preceding two estimates make at least one of \(d_Y(a,b),d_{Y'}(a,b)\) at most \(B_0+2\). Taking \(L\) at least the old localization threshold plus four and \(B_0+6\) proves uniqueness for the entire family of completions. Nothing here changes, or assumes a result about, the shared-hit holes or any other old-rim projection.