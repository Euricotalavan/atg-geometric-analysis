# R25 — Fixed-system seam existence is not determined even by the full cyclic words

There are two diagrams of \(S^3\) with the same genus-two splitting type, the same A cut system, and the same two conjugacy classes in the free group of \(A\), namely the original generators \(a,b\). For one diagram an R21 seam disjoint from the displayed A-meridians exists. For the other no such seam exists. This is an obstruction to word-only rules for the **fixed-system** query, not for arbitrary changes of A disks. It is a paper proof from classical tools, independently reviewed but not formalized in Lean.

## Start with YES; keep the A side fixed

Use the dual-system example of [R24](R24-changing-disk-system-control.md), with A disks having boundaries \(\alpha_1,\alpha_2\), B curves \(\beta_1,\beta_2\), and a separating A-meridian \(s\). The \(\alpha_i\) are disjoint from \(s\), and each \(\beta_i\) meets \(s\) twice, with alternating pins. With the induced A marking the B words are \(a,b\). In the curve graph of the genus-two boundary, each of the four curves is at distance at most two from \(s\): directly for the A curves, and for \(\beta_i\) via the *other* A curve, since the original systems are geometrically dual.

Choose a boundary pseudo-Anosov \(f\) extending over \(A\), for example via [Carvalho, Example 2.1 and Proposition 2.2](https://arxiv.org/pdf/math/0403051#page=7). For a large power let \(c=f^N(s)\). It is still a separating disk boundary in \(A\), and [Masur–Minsky, Proposition 3.6](https://arxiv.org/pdf/math/9804098#page=14) permits \(d_{\mathcal C}(s,c)>4\). Thus \(d_{\mathcal C}(c,\alpha_1)>2\), \(c\) intersects both A-meridians, and \(b_i:=i(c,\beta_i)>0\) for both \(i\). The A system is fixed from now on.

## A uniform intersection bound for all allowed seams

Use geodesic representatives on a closed hyperbolic surface, and put \(K=\alpha_1\cup\alpha_2\cup c\). The graph \(K\) is connected. It fills: an essential boundary of a small regular neighborhood could be represented disjointly from both \(\alpha_1\) and \(c\), contradicting their curve-graph distance greater than two. Each remaining neighborhood boundary bounds a disk on its exterior, since the connected neighborhood contains essential curves and cannot lie on the disk side. Its complementary faces are therefore disks. In the universal cover, components of the complement of the lifts of \(K\) are intersections of half-planes of hyperbolic geodesics, hence convex.

Let \(\delta\) be *any* candidate separating curve disjoint from \(\alpha_1,\alpha_2\). Its geodesic representative meets \(c\) in \(n=i(c,\delta)>0\) points and breaks into \(n\) geodesic pieces in the open faces. It cannot meet a corner of \(K\), because all such corners lie on the A-meridians. For each \(i\) let \(M_i\) be the maximum number of pieces of the fixed geodesic \(\beta_i\) in any open face. Lift each face to its convex disk. Each \(\delta\)-piece intersects a given \(\beta_i\)-piece there at most once. Crossings missed by this count can only be common points on an open \(c\) edge; there are at most \(n\) of these. It follows that
\[
i(\beta_i,\delta)\le (M_i+1)i(c,\delta).
\]
In particular the bound is uniform over \(\delta\), not an estimate for one chosen seam.

## Turn every fixed-A candidate into NO without changing its free words

Replace the B curves by \(T_c^t(\beta_i)\) for one integer \(t\) with \(|t| b_i\ge M_i+4\) for both \(i\). The twist estimate of [Farb–Margalit, Proposition 3.4](https://euclid.nmu.edu/~joshthom/teaching/ma589/farbmarg.pdf#page=88) and the uniform bound give
\[
i(T_c^t(\beta_i),\delta)
\;\ge\; |t| b_i i(c,\delta)-i(\beta_i,\delta)
\;\ge\; 3\,i(c,\delta)>2
\]
for every \(\delta\) in the fixed-system search domain and both \(i\). Therefore no seam passes the target intersection requirement.

The disk twist about \(c\) extends over \(A\), so applying it to the B attaching diagram leaves the ambient manifold and splitting type unchanged. Its effect on based \(\pi_1(A)\) is the identity for a basepoint outside the supporting disk bicollar. Indeed both end disks of the bicollar are fixed pointwise by the final twist. Split a transverse based loop in the interior into subarcs at these disks. Each modified subarc has the same endpoints within a three-ball \(D^2\times I\) and is homotopic to its original relative to those endpoints. This is a loopwise homotopy proof, not a claim of an ambient isotopy fixing the boundary. Consequently the free conjugacy classes of the two B curves remain \(a,b\). The word data and even the signed matrix cannot distinguish the YES and NO instances.

If the A system is also moved by the same disk twist, the original seam is transported to a YES witness. Thus the result isolates *why* a fixed-system geometry checker cannot be replaced by group words, while leaving the changing-system problem open.

**Uniform power for this seed.** Since \(\beta_i\) meets the displayed \(\alpha\)-system only once, its total number of open-face pieces is at most \(b_i+1\), even if a corner combines two intersections. Thus \(M_i\le b_i+1\). Both \(c\) and any separating candidate \(\delta\) have even positive intersection with each curve that meets them: here \(b_i\ge2\) and \(n\ge2\). Taking \(|t|=3\) in the conservative bound gives \((2b_i-2)n\ge4\), already enough to exclude a seam. The required disk \(c\) was constructed by a sufficiently large pseudo-Anosov iterate; we did not compute a numeric iterate or draw it.
