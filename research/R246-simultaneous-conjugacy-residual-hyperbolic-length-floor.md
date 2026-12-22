# R02: the actual simultaneous-conjugacy hexagon residual requires \(L>(76/25)\pi\)

Work at curvature \(-1\), let \(L\) be the actual common-kernel systolic length, and assume the true ratio-free simultaneous conjugacy inverse-hexagon residual from [the marked orbit](R241-simultaneous-conjugacy-residual-is-one-marked-orbit.md). The following uses the actual hyperbolic projection and its complementary regions, not an artificial genus-two completion. In particular the two triangular cuffs are essential. This rules out the residual if the same selected hyperbolic metric has \(L\le (76/25)\pi\); it does not assert such a metric exists.

## 1. Edges, disk faces and the exterior angles

Normalize the actual signed word to
\[
 (+1,-6,+4,-1,+3,-4,+5,-3,+2,-5,+6,-2).
\]
At each vertex \(i\), write \(\theta_i\in(0,\pi)\) for the oriented interior angle from the positive outgoing tangent to the negative outgoing tangent in the rotation used by the positive deck-label convention. The four sectors in order are \(\theta_i,\pi-\theta_i,\theta_i,\pi-\theta_i\). The following circuits can be checked either by following successor of the arriving half-edge in the rotation \((\mathrm{out}(+i),\mathrm{out}(-i),\mathrm{in}(+i),\mathrm{in}(-i))\), or directly from the earlier ribbon runner. A bracket after a circuit lists its vertices in visit order; the sign at a vertex is the label of the incident half-edge whose interval is travelled into that corner.
\[
\begin{array}{c|l}
 \text{hexagon}   & (1,-6),(6,-2),(2,-5),(5,-3),(3,-4),(4,-1)\\
 \text{quad }1 &(-6,4),(-4,3),(-3,2),(-2,6)\\
 \text{quad }2 &(-6,1),(-1,3),(-3,5),(-5,6)\\
 \text{quad }3 &(-1,4),(-4,5),(-5,2),(-2,1)\\
 \text{triangle }1 &(1,-2),(2,-3),(3,-1)\\
 \text{triangle }2 &(4,-6),(6,-5),(5,-4)
\end{array}
\]
Here each pair is one directed edge of the projected \(c\), between its numbered visits in either direction. Reaching \(-i\) and leaving \(+i\), or vice versa, describes the same physical vertex and the corner turn. The six projected vertices are distinct because a triple site would give a supported directed coordinate ratio, excluded in this branch. Thus each of these face circuits is a simple piecewise geodesic polygonal circle (distinct vertices within each circuit); the two triangle vertex sets are disjoint. The true four null faces are the hex and three quads: their \(\Phi\)-nullities, the fact each uses a proper subset of edges and hence is shorter than \(L\), and the exterior disk caps were proved in [the actual carrier note](R232-hexagon-conjugacy-prototype-carrier-and-genus-two-replacement.md). Equivalently their piecewise geodesic circuits themselves bound the disk on the face side. The null disks cannot include the rest of the connected graph on their other side without making \(c\) trivial. They lift as genuine simple disk polygons to \(\mathbf H^2\).

All hexagon corners and both triangles' corners are the \(\pi-\theta_i\) sectors. The three quads use each \(\theta_i\) exactly twice in aggregate. The three quad perimeters use each of the twelve projected geodesic segments exactly once: six hexagon edges are used on their other side, and the six others lie on the two triangular boundaries. Write \(A\) and \(P_{\rm hex}\) for the area and perimeter of the actual hex, \(P_{\rm out}\) for the sum of both triangular perimeters, and \(\Theta=\sum_i\theta_i\). Gauss–Bonnet and edge counts give
\[
 A=\Theta-2\pi,\quad \sum_{j=1}^3 A_{\rm quad,j}=6\pi-2\Theta=2\pi-2A,
 \quad P_{\rm hex}+P_{\rm out}=L=\sum_{j=1}^3 P_{\rm quad,j}.
\]
So \(0<A<\pi\).

## 2. The two peripheral annular bands and a strict perimeter lower bound

Use the geodesic polygonal representatives of the two triangular cuffs to name the closure of the actual exterior \(C\). Along an open edge the exterior locally has a geodesic half-disk, and at a triangle vertex its interior sector is \(\pi-\theta_i<\pi\). Therefore every lift component of \(C\) in the hyperbolic plane is closed and locally convex, hence convex by [Bux–Witzel, closed local convexity theorem](https://arxiv.org/abs/1211.1871). One can also use the elementary proper-length proof here: a minimizing path in the connected closed component exists by compactness of a bounded competitor family; it is ambient geodesic locally by local convexity, hence is the hyperbolic geodesic globally.

Fix one triangular cuff, a lift of it and the hyperbolic deck translation \(z\) that traces it once. Its actual axis lies in the convex lift of \(C\) (take limits of the segments joining \(z^{-n}p,z^np\)). The axis is disjoint from the lifted polygon boundary. A transverse contact would exit the convex region, a corner contact cannot contain both rays in a sector of angle less than \(\pi\), and a contact tangent to an open edge would force the whole axis along that edge until the next strict corner, likewise impossible. The projected axis and given polygonal circle are therefore disjoint embedded essential curves in the actual cyclic hyperbolic cylinder \(\mathbf H^2/\langle z\rangle\) and bound a compact annulus. The annular side of the polygon boundary is its \(C\)-side, because that is the side containing the axis. Gauss–Bonnet with the boundary orientation of this annulus (bottom boundary geodesic) gives its area \(B=\sum\theta_i\) over that triangle's vertices.

Global Fermi coordinates on the cylinder have metric \(dr^2+\cosh^2r\,d\ell^2\), where \(\ell\) is periodic of period \(\ell_z\). The primitive \(\sinh r\,d\ell\) for oriented area vanishes on the axis and has pointwise norm \(|\tanh r|<1\). Stokes therefore gives \(B<\operatorname{length}(\text{polygon})\), strictly by compactness. In fact one has \(\operatorname{length}(\text{polygon})\ge\sqrt{\ell_z^2+B^2}\) by applying the Euclidean triangle inequality to the two components \(d\ell,\sinh r\,d\ell\), whose norm on each tangent is \(\cosh r\,|\ell'|\le|\gamma'|\). Summing the two strict elementary inequalities yields \(P_{\rm out}>\Theta\).

## 3. Uniform threshold

Apply the classical [hyperbolic-plane isoperimetric inequality](https://newton.kias.re.kr/~choe/inventiones.pdf#page=1), \(p\ge F(a)=\sqrt{a^2+4\pi a}\), on the actual hex and each actual quad. The function \(F\) is concave on the nonnegative line and \(F(0)=0\), so \(F(x)+F(y)\ge F(x+y)\) for \(x,y\ge0\). Consequently
\[
 L> 2\pi+A+F(A),
 \qquad L\ge F(2\pi-2A).
\]
Let \(x=A/\pi\in(0,1)\). If \(x\ge9/50\), the increasing first bound yields
\[
 L/\pi> (109+\sqrt{1881})/50>76/25
\]
since \(1881>43^2\). If \(x\le9/50\), the decreasing second bound yields
\[
 L/\pi\ge\sqrt{5781}/25>76/25
\]
since \(5781>76^2\). No asserted upper bound on the actual systole, new two-hit cancellation, or reduction for longer systoles enters the argument.
