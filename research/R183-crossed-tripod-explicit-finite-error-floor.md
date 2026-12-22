# Explicit finite crossed-tripod obstruction to Euclidean page trees

This is a finite quantitative companion to the independently obtained cofinal obstruction R183b. It supplies a prescribed finite menu and a uniform positive absolute error floor without compactness, arbitrary dimensions included. It concerns actual Euclidean **separating** pages in a tree, not arbitrary spectral spaces or overlapping/cyclic chart selections.

Let X be the ordinary \(\ell_2\) product of two three-ray metric tripods. Let \(P\) be any complete CAT(0) space with a tree of closed convex Euclidean pages, with the genuine separator property: deleting one page separates every pair of distinct resulting tree branches, so that any joining path hits that page. Each mark can be assigned to a page actually containing it. Exact prices are not used. We construct one finite X menu that has no approximation in any such P to the following absolute error:
\[
 s=1/50,\quad \delta_*=1/400=s/8,\quad
 g_*=2\delta_*^2=1/80000,\quad
 \theta=g_*/1000=1/80000000,\quad
 \mu=\theta/4,\quad \epsilon=\theta^2/600.
\]
The number of samples is conservative; no optimal tolerance or size is asserted.

## 1. The prescribed finite menu

Write \(U_i(r),V_j(r)\) for radius r on arm i of the first tripod and arm j of the second. Include the nine marks \(p_{ij}=(U_i(1),V_j(1))\), axis marks \(A_i=(U_i(2),0), B_j=(0,V_j(2))\), and outer corners \(Q_{ij}=(U_i(2),V_j(2))\). Subdivide by endpoint-inclusive arclength meshes of gaps at most μ the product-geodesic segments \(A_iB_j,\ A_iQ_{ij},\ B_jQ_{ij}\), for all i,j; on each diagonal \(A_iB_j\) also include \(p_{ij}\), its exact midpoint. Let L denote this finite initial list of points.

For each ordered pair a,b of points of L whose projections have **positive radii in different arms** in either factor, include the true product-geodesic fraction \(m_t(a,b)\) with \(t=u_1/(u_1+u_2)\) where \(u_1,u_2\) are their radii in that factor. Include both fractions if warranted by both factors. These finitely many extra comparison labels mark the true branch-center fractions; they need not themselves be mesh points for the graph. The entire final menu lies in the product of the two radius-2 truncated tripods, of diameter \(4\sqrt2< R=6\).

## 2. An exact comparison budget for near-flat labels

Suppose the named distances have absolute error at most e in an arbitrary CAT(0) approximant. For any marked true fraction m at parameter t on [a,b] of length D, its approximate image lies within
\[
 \sigma(e)=\sqrt{\tfrac32 R e+e^2}
\]
of the actual t-fraction on [\(\widehat a,\widehat b\)]. Apply squared convexity to the image of m and expand the endpoint upper squares \((tD+e)^2,((1-t)D+e)^2\); use \(d(\widehat a,\widehat b)^2\ge D^2-2De\). The bound before simplifying is \(6t(1-t)De+e^2\).

For a closed convex Euclidean page F and three target labels a,b,c with images within v of F, project all three to F. Each of the first three edge distances changes from its target by at most \(e+2v\). The flat t-fraction between the first two projections is within v of the ambient t-fraction between the original images, by CAT(0) joint distance convexity. Its distance to the third projected point therefore differs from \(d_X(c,m)\) by at most \(r=e+2v+\sigma(e)\). The flat squared identity gives
\[
 G(a,b,c;t):=(1-t)d_X(a,c)^2+t d_X(b,c)^2
   -t(1-t)d_X(a,b)^2-d_X(c,m)^2
 \ \le\ \tfrac94 r(2R+r).
\]
Here the absolute coefficient sum is at most 9/4. This applies to exact named fractions regardless of degeneracies of the projected triangle.

But if a,b,c use all three arms in one factor with radii \(u_1,u_2,u_3>0\), the marked branch-center fraction in that factor gives strict one-factor gap
\[
 4u_1u_2u_3/(u_1+u_2).
\]
Indeed distances to the third arm are \(u_1+u_3,u_2+u_3,u_3\), with the first two endpoints mutually \(u_1+u_2\) apart. The other factor gap is nonnegative by CAT(0), so this lower bounds G. For unit marks the gap is 2. If all these three radii are at least \(\delta_*\), it is at least \(g_*=2\delta_*^2\), since \(u_1u_2/(u_1+u_2)\ge\delta_*/2\).

In particular at e≤ε one has \(e+\sigma(e)<\theta\). If v=s then \(r<3s\) and the upper gap bound is <2. Thus at most four p_{ij} can be within s of F: any five use three distinct arms in one factor, giving a forbidden triple. If v=θ then \(r<3\theta\) and the upper gap bound is less than \(82\theta<g_*\). Thus among all the L-labels within θ of F, the positive projection radii at least \(\delta_*\) represent at most two of the three arms in each factor. This is where the extra comparison fractions, not just the rail mesh, are needed.

## 3. The finite route contradiction

Assume a tree-page approximant exists to error ≤ε. Choose a centroid page F for the nine unit marks' assigned pages. Each off-page branch has at most four of the nine marks. Since at most four of the nine images are within s of F, choose two unit marks farther than s in different branches. Give the first of those branches positive sign and every other branch negative sign. Signed distance \(b\) to F on the full marked set is 1-Lipschitz in the approximant: across opposite branches every path hits F, and the same-side statement is ordinary distance-to-set. Its absolute value is actual distance to F. If a label lies in F its sign is immaterial.

Each of the two selected unit marks has an axis endpoint of its own diagonal \(A_iB_j\) with the **same sign and magnitude at least \(s/2\)**. Otherwise, in each mesh half from that mark toward its corresponding axis endpoint either the endpoint itself has magnitude ≤s/2 or a change of sign supplies a mesh point of magnitude ≤μ+ε<s/2, by the 1-Lipschitz bound and max mesh gap. Call the two chosen mesh points q,q′. The unit mark is a true interior fraction on their target segment; it is already a named point, so it is within \(\sigma(e)\) of the corresponding approximant geodesic fraction. That fraction is within s/2 of F by convexity of distance-to-F. Thus its image has distance \(<s\) to F, contradiction. We have obtained opposite robust signs at two possibly different axis tips.

By §2 choose an omitted x arm i₀ and omitted y arm j₀ not represented among near-F L-labels at radii at least \(\delta_*\). If a robust tip is \(A_i\), follow the two rail meshes \(A_iQ_{i,j_0}B_{j_0}\). In the initial part with y radius <\(\delta_*\), the magnitude at the starting tip \(≥s/2\) and Lipschitz comparison to it give the original sign and magnitude \(≥s/2-\delta_*-\epsilon>\theta\). After that point every sample on both legs has y on the omitted arm at radius ≥\(\delta_*\), so it cannot be within θ of F at all. Adjacent mesh values cannot switch signs because their metric distance is at most \(\mu+\epsilon<2\theta\). Thus the sign arrives unchanged to \(B_{j_0}\). If a tip is \(B_j\), the corresponding rails \(B_jQ_{i_0,j}A_{i_0}\) bring its sign to \(A_{i_0}\). Finally \(A_{i_0}Q_{i_0,j_0}B_{j_0}\) connects these two possible terminal tips through meshes having at least one omitted-factor radius fixed at 2, so the entire terminal route stays outside the θ band and has one sign. This contradicts the two robust opposite signs.

This proves a single finite explicit error floor for the full genuine Euclidean-separator tree class. It still does not exclude simultaneous prices obtained by nonflat controllers, cycles or overlaps which remove the actual separator.
