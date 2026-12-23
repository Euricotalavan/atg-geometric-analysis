# Exact relative disk chord tables, including a strict two-factor trap

Let \(X=R_A\times R_B\) be an actual product of marked free roses, with one chosen midpoint in each oriented petal of either factor. Let \(D\) be an oriented disk with fixed product boundary map \(f_\partial\). Assume factor midpoint visits on \(\partial D\) are finite and transverse and no two occur at the same boundary point. Record their actual cyclic tape with each factor, named generator, and sign. We count the interior square-center inverse sites of transverse extensions to \(D\), entrywise by the two generator names. The discussion concerns this fixed marked boundary and counts in this one disk.

## 1. Exact finite physical compiler

For each factor, list all noncrossing perfect matchings of its tape subsequence, pairing only opposite signs of the same named generator. The two lists are independent. For a pair of matchings, draw all its chords in a strictly convex disk chart. For each color pair \((i,j)\) count the pairs of an A chord of color \(i\) and a B chord of color \(j\) whose four endpoints alternate. This is its chord table. Every actual transverse extension has a table dominating at least one chord table entrywise; and every chord table is attained by an actual transverse extension with the original boundary values. Consequently the exact entrywise Pareto minima and every optimal nonnegative weighted scalar value are the finite chord minima. We do not assert that every arbitrary dominating table is attainable.

For the lower direction, the factor midpoint fibres are proper oriented arc families plus closed curves. Each arc joins signs of opposite type for that color. Arcs in one factor are disjoint, so define a noncrossing matching on all boundary sites. If endpoints of an A and a B arc alternate, any such two actual arcs meet, and at least one of their true crossings is a square-center visit. Distinct pairs of actual arcs do not charge the same transverse point. Extra circle fibres only add sites. This proves the coordinatewise lower bound.

For the upper direction take a convex disk chart with the given circular boundary order. Chords for each single family are disjoint; opposite chords meet precisely when alternating, and then once transversely. Endpoints are all distinct, so there is no shared chord, triple point, or forced coincident root. Use narrow strips around the chords of each factor separately, prescribing the signed normal coordinate into a petal interval about its midpoint. At each boundary mark first match the actual transverse boundary map in a small collar; extend the normal coordinates along the strip with the same coorientation. All the other boundary values and strip sides lie in the rose with its midpoints deleted, a contractible open star. Cap each complementary region into that star, keeping all original boundary values; one can contract a compact truncated subtree and extend by collars. Thus the factor maps have just the prescribed chord fibres and no circle fibres. The two factor maps together attain the claimed table. Since \(\pi_2(X)=0\), any two of these extensions of the fixed boundary map are homotopic rel boundary in \(X\), so this is a real support-disk move on any surrounding marked surface, not a change of its marking.

If the untouched factor has only arc fibres and no circles, one can hold its actual map fixed, not just its tape: its noncrossing arc family is isotopic rel boundary to the straight representatives of its matching. Pull the prescribed new-factor chords back by this disk chart and use the same star construction. Thus the corresponding row or column gives exact single-factor minima for that actual fixed opposite map. The lower bound by row or column still holds if there are additional closed fibres. The same calculation can even retain a deck-square label: lift the based tape to the target product of trees; the endpoints of a matched arc have the same lifted petal edge because all intervening marks of that factor pair internally and freely cancel. An alternating pair therefore has its specified lifted square, not only its projected color pair.

Enumeration is the elementary interval recursion: pair the first remaining endpoint with each available equal-color opposite-sign endpoint which leaves an even number of intermediate endpoints, and recurse independently on the interior and the remaining interval. Count alternations by one endpoint of the other chord lying between the first chord's endpoints. This determines all short tables below by hand or exact integer recursion.

## 2. A neutral unilateral stage can unlock a strict two-factor decrease

Use \(A^\pm=\pm1\), \(B^\pm=\pm2\), with positions indexed from zero. Take the cyclically freely reduced tape
\[
(-2,-2,-1,-1,2,1,-2,1,2,-1,2,1).
\]
The ordered A matchings are
\[
((2,7),(3,5),(9,11)),\qquad ((2,11),(3,5),(7,9)),
\]
and the ordered B matchings are
\[
((0,10),(1,4),(6,8)),\qquad ((0,10),(1,8),(4,6)).
\]
There are no others by the interval recursion. The exact numbers of actual \((A,B)\) sites are
\[
\begin{pmatrix}4&2\\4&4\end{pmatrix}.
\]
Starting at row 1, column 0 (zero-based), neither factor alone can reduce four sites. Changing to row 0 while keeping the actual B map is neutral; subsequently changing to column 1 reduces the total to two. The example concerns partial erasure: no completely center-free map exists with this boundary, since the full tape is already freely reduced and nonempty in the punctured free rose.

## 3. A strict unilateral barrier, even allowing arbitrary intermediate disk maps

Take instead the cyclically freely reduced tape
\[
(-2,-1,-2,-2,1,2,2,2,-1,-2,1,-2,-2,-1,2,2,2,1).
\]
The interval recursion yields exactly these ordered A and B matchings:
\[
\begin{array}{c|l}
A_0&(1,4),(8,10),(13,17)\\
A_1&(1,4),(8,17),(10,13)\\
A_2&(1,10),(4,8),(13,17)\\
A_3&(1,17),(4,8),(10,13)\\
A_4&(1,17),(4,13),(8,10)
\end{array}
\qquad
\begin{array}{c|l}
B_0&(0,7),(2,6),(3,5),(9,16),(11,15),(12,14)\\
B_1&(0,16),(2,6),(3,5),(7,9),(11,15),(12,14)\\
B_2&(0,16),(2,15),(3,5),(6,11),(7,9),(12,14)\\
B_3&(0,16),(2,15),(3,14),(5,12),(6,11),(7,9)
\end{array}
\]
The exact table is
\[
\begin{pmatrix}
6&6&6&6\\
4&6&8&10\\
8&6&8&10\\
6&6&6&6\\
8&6&4&2
\end{pmatrix}.
\]
Start with the actual pair \(A_1,B_0\), attaining four. Every unilateral change of matching needs at least six sites, but \(A_4,B_3\) jointly attains two. Deforming either map while retaining its matching does not avoid this lower bound on the first eventual matching change: every pair of opposite matchings has its invariant alternating-endpoint lower count, including for arbitrary transverse intermediate maps with circle fibres. Thus **any sequence of transverse stages with one factor unchanged at each step**, all with this same outside boundary, must reach at least six before it can attain two. This is sharp: \((A_1,B_0)\to(A_1,B_1)\to(A_4,B_1)\to(A_4,B_3)\) gives values \(4,6,6,2\) using literal chord maps and leaving the unchanged factor map genuinely fixed at each step. There is still no complete erasure, by the freely reduced nonempty tape. No claim is made about the continuity-level crossing count at singular times of a homotopy.

These are exact local maps and, if found as actual support regions in a collapse diagram, the [physical diagram extraction](poincare-r03-square-preimage-stable-core-and-exact-local-pair-cancellation.md) converts a resulting table decrease to a genuine simultaneous diagram improvement. The examples by themselves do not impose the local tape in a strong splitting, preserve the original free bases of the extracted systems, or exclude a global side move affecting the outside of the disk. They identify a real local mechanism and a matching-level obstacle rather than proving the required existence of suitable support in an original simply connected diagram.