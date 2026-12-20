# R45: Identical outer shared-label prices do not determine the inner cross

Write \(L=h_{11}\), \(J=h_{12}\), \(H=h_{22}\) for the hyperbolic cross of radius parameters 1 and 2 in [R41](R41-hyperbolic-nine-cross-routing-gap.md), and put \(K=4-H\). We construct genuinely different spectra with the same four outer pair distances, common scale, and all outer shared-label subset prices. Neither gives the inner hyperbolic cross.

## Genuine distinct anchors

For \(A,B\in(0,2]\), put the four vertices of a Euclidean diamond at \((\pm A,0),(0,\pm B)\). Attach an interval of length \(2-A\) at each horizontal vertex and \(2-B\) at each vertical vertex. A zero-length interval is simply omitted. The one-point gluing theorem of [Grenfell, Theorem 10.1](https://hexagonmath.org/pdf/2612.03435v1#page=21) gives one compatible spectral system. Put
\[
G(a,b)=a+b-\sqrt{a^2+b^2}.
\]
The four outer adjacent distances are \(H\) exactly when \(G(A,B)=K\), and the opposite distances are 4. The two midpoint positions coincide at the center of the diamond. For any subset of at least two outer vertices, the shared-label price is half the shortest closed tour in the outer metric. Indeed this is the planar half-perimeter on the corresponding core subset, plus each selected tail once. The scale on all four is \(2H\). Thus all these prices are constant on the family.

The closed hull is the diamond with its four tails. By [Zhou, v3, Theorem 3.15(2) and Lemma 3.18](https://arxiv.org/pdf/2611.38525v3#page=56), its prices and distances are determined by the full outer spectrum, and adding marks on the existing opposite segments preserves the scale. At radii \(r,s\) on distinct axes their distance here is
\[
r+s-G(\min(r,A),\min(s,B)).
\]
This follows by splitting the path into the two tail segments, when present, and the straight segment in the core.

In the symmetric anchor \(A=B=t=K/(2-\sqrt2)>1\), the two radius-1 marks have distance \(\sqrt2\). Another anchor is \((A_0,2)\), with
\[
 A_0=\frac{K(4-K)}{2(2-K)}\in(0.8,1).
\]
It gives distance \(M=1-A_0+\sqrt{1+A_0^2}\approx1.473407>\sqrt2\) for the same marks. The two mixed radius-1–radius-2 distances are \(H-1\) and \(1+M\), in one order or the other. Consequently these are two distinct full outer spectral points even though all their outer shared-label prices agree. In fact the distinct anchored spectra form a continuum: as \(A\) ranges from \(A_0\) to \(t\), take \(B=K+K^2/[2(A-K)]\ge t\). The distance from the radius-2 horizontal point to the radius-1 vertical point is \(3-G(A,1)\), strictly decreasing with \(A\). This distinguishes every member by uniqueness of the anchored hull, even though the shared-label subset data remain fixed.

## A sharp restricted error bound

Since \(G\) is strictly increasing in each positive argument, \(A,B\ge A_0\), and at least one cap exceeds 1 since \(G(1,1)<K\). Thus \(M\) is the largest possible inner–inner distance in the family, attained at \((A_0,2)\) or its reflection; it is still less than \(L\). Moreover, equality of the two mixed types forces \(A=B\). When both caps are at least 1 the two deficits are \(G(1,B)\) and \(G(A,1)\); when \(A<1<B\) one of the deficits is \(K\) and the other is strictly smaller. The swapped case is the same.

The best possible supremum discrepancy on the 36 marked pairs in this family is exactly \(L-\sqrt2\). If both caps are at least 1, the inner–inner discrepancy already equals that value. If one cap is below 1, a mixed distance is \(H-1\), with error \(J-H+1>L-\sqrt2\). At the symmetric anchor the mixed error \(J-(2-t+\sqrt{1+t^2})\) is smaller than \(L-\sqrt2\), and the remaining pairs are exact. These comparisons follow, for example, from the rational enclosures in R41 with \(t\in(1.12344,1.12345)\): the three positive errors are approximately \(0.0991604,\ 0.1025265,\ 0.0638359\), respectively.

## Scope: finite trees of Hilbert blocks

The same bound applies to any finite tree of convex Hilbert blocks glued along single points giving the four outer distances and actual common midpoint. Indeed all four rays from the center must start in the same block: two rays starting in distinct components at the center give cross distance 4, and the four forbidden cross pairs form a connected bipartite graph. A ray leaving that block never re-enters it. Opposite rays within each axis have opposite directions. The axes cannot be collinear because then one cross pair would run through the center and have distance 4.

Let \(c\in(-1,1)\) be the inner product of the two positive unit directions in the initial block. Let each ray's positive cap be the radius where it leaves the block, or 2 if it does not leave. Between two differently directed rays the exterior paths attach at distinct points, so the four adjacent deficits are
\[
G_c(a_+,b_+),\quad G_{-c}(a_-,b_+),
\quad G_{-c}(a_+,b_-),\quad G_c(a_-,b_-),
\quad
G_c(a,b)=a+b-\sqrt{a^2+b^2-2cab}.
\]
For \(|c|<1\) this is strictly increasing in \(a,b,c\) at positive radii. If \(c>0\), equality of the first two deficits forces \(a_+<a_-\), while equality of the last two forces \(a_+>a_-\). The inequalities reverse if \(c<0\). Hence \(c=0\); the equal deficits then force the two opposite caps on each axis to agree. This reduces the entire marked table to the two-cap formula. No statement is made for gluing along larger sets, blocks that are not Hilbert, or general spectral hulls.

In particular changing the full outer spectral point really can change interior distances, but the finite Hilbert point-gluing method cannot improve the best worst-pair error. The distinct-anchor comparisons and bounds have independent analytic checks, not Lean formalization. The nine-point spectral realization problem is still undecided.
