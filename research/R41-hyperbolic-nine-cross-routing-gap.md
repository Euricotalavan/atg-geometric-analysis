# R41: A nine-point hyperbolic metric model and a strict routing gap

This note studies the cross in the hyperbolic plane of curvature \(-1\) with center \(o\), two perpendicular axes, and marks at signed coordinates \(\pm1,\pm2\) on each axis. It does not realize the cross by a single Strassen spectral point, nor rule out such a realization.

## A metric realization

Write \(h_{ab}=\operatorname{arcosh}(\cosh a\cosh b)\) for the distance between points of radii \(a,b\) on different axes. This follows from the Lorentz inner product. On an axis the distance is the difference in signed coordinates. The 36 distances comprise 20 including the center or lying on one axis, and 16 between the axes, of types \(h_{11},h_{12},h_{22}\) with multiplicities \(4,8,4\).

Put
\[
x=(h_{11}^2-2)/2,\quad y=(h_{12}^2-5)/2,\quad z=(h_{22}^2-8)/2.
\]
Let \(R,S=(y\pm\sqrt{y^2-xz})/x\). Set \(L^2=x(R-2)(S-2)\), \(v=L+L/(R-2)\), \(w=L+L/(S-2)\), and \(\mu=(v^2+w^2)/2\), with \(L>0\). Rational interval checks give \(R\in(3.967,3.970)\), \(S\in(2.748,2.752)\), \(L<.465\), \(v<.702\), \(w<1.088\), hence \(\mu<1\). To reproduce the brackets, use the Taylor series for \(\cosh u\) through degree 36 on \(0\le u\le4\); the remainder is bounded above by \(u^{38}/(38!(1-16/(39\cdot40)))\). Inverting monotonic brackets gives \(h_{11}\in(1.5133740065,1.5133740067)\), \(h_{12}\in(2.4444289498,2.4444289500)\), \(h_{22}\in(3.3419024481,3.3419024483)\); propagate these through the formulas above.

Form four trees, one for each sign matching between the two axes' signed rays and each assignment of speeds \((v,w),(w,v)\). Two matched rays share a trunk of length \(L\) from the root, then separate; the other matched pair has its own trunk. Put the marks at their radius times their assigned speed. Scale each tree metric by \(1/2\). Add a plane with its usual cross of signed coordinates \(\pm1,\pm2\), scaled by \(\sqrt{1-\mu}\), and use the Euclidean product distance. The trees contribute \(\mu\) times the squared signed-coordinate difference along each axis. Between axes the tree contribution is
\[
\mu(a^2+b^2)+(va-L)(wb-L)+(wa-L)(vb-L).
\]
Writing \(p=v-L,\ q=w-L\), we have \(pq=x,\ 2v-L=Rp,\ 2w-L=Sq\). The last two terms are accordingly \(2x,(R+S)x,2RSx\), or \(2x,2y,2z\). The scaled plane supplies the remaining \(1-\mu\) of the Euclidean squared distance. This proves every required metric equality. It does not prove an \(\ell_2\)-product rule for the spectral realization of these particular factors.

## One genuine spectral control

Set \(H=h_{22}\), \(t=(4-H)/(2-\sqrt2)\); thus \(1.12<t<1.13\). Take a planar cross of radius \(t\), and attach a separate segment of length \(2-t\) at each end. The one-point gluing theorem ([Grenfell, Theorem 10.1](https://hexagonmath.org/pdf/2612.03435v1#page=21)) gives a genuine spectral space, including the original price system on each component. Keep its outer four marks as the fixed spectral data. Their opposite distances are 4 and adjacent distances \(H\). The full shared-label price on these four marks is \(s=2H\): the core diamond contributes half its perimeter, and the four tails add \(4(2-t)\). The closed convex hull is that diamond with the four tails. At radius 1 the cross distances are \(\sqrt2\) for two inner points and \((2-t)+\sqrt{1+t^2}\) for an inner point and an outer point on the other axis. Both are strictly below \(h_{11},h_{12}\), respectively. In particular, even preserving every axis distance and the shared center, upper bounds on the mixed distances alone are insufficient.

## Exact routing bound, and a higher assisted price

On the marked graph use the eight consecutive axial edges and the 12 cross edges with at least one inner endpoint. Give each cross edge capacity 1 and buy axial capacity at unit cost. A routed copy from outer terminal to outer terminal is rewarded by its fixed outer distance. The maximum net reward of independent fractional routes is \(12H-16\). In fact each cross edge can serve its own outer-to-outer path by appending an axial edge at each inner endpoint. Conversely assign dual lengths 1 to axial edges, \(H-2\) to inner--inner cross edges, and \(H-1\) to inner--outer cross edges. Every path of at least four edges costs at least 4; paths of two edges cost at least \(H\) and can only be shorter than 4 for adjacent terminals (two axial edges only give an immediate return). A three-edge path containing an inner--outer edge costs more than 4. If a three-edge path contains no such edge, it starts and ends with outer axial edges; the middle must be an inner--inner edge to join distinct terminals, for cost \(H\). No terminal pair is connected by a single graph edge. Thus each path's reward is at most its dual cost, and the 12 cross capacities contribute \(4(H-2)+8(H-1)\) after subtracting axial costs.

The same upper bound holds for independent lanes each carrying one shared label on a connected support, allowing more than two terminal taps in a lane. Take a spanning tree of each support, traverse it twice and shortcut to a cyclic order of its terminal taps. By the preceding path inequalities, the tour in the terminal metric costs at most twice the lane's dual length. The universal half-tour bound for shared-label prices ([Grenfell, (1.2)](https://hexagonmath.org/pdf/2612.03435v1)) therefore pays for the lane. Sum over independent lanes. This argument is not an upper bound for arbitrary local contractions.

For a fixed integer resource let \(U\) be the product of the 12 binary mixed wires and \(A_e\) the four binary outer--inner axial wires. Take \(T=U^{\otimes4}\otimes\bigotimes_e A_e^{\otimes11}\). Normalize the fixed outer spectral point by \(s\). Denote its logarithmic assisted value on \(T\) by \(b(T)\), in base 2. At \(\lambda=11/4\) the network location minimum ([Zhou, v3, Theorems 3.14 and 3.19](https://arxiv.org/pdf/2611.38525v3#page=57)) gives \(s b(T)/4=\min F_\lambda\). Here \(F_\lambda\) sums the 12 mixed distances plus the four tethers of weight \(\lambda\). This application uses the true spectral wedge hull, not the abstract product from the first section.

The objective is convex on the product of four copies of the CAT(0) hull. Its minimizer set is nonempty, closed, convex and invariant under the dihedral action that acts on points and permutes labels. Project the all-center tuple onto this set. Equivariance of the unique projection and the reflection fixing each axis force the minimizer to use a common oriented axial coordinate \(u\). Replacing negative \(u\) by \(|u|\) lowers the tethers and preserves mixed distances. For \(0\le u\le t\),
\[
F_\lambda(u)=4\lambda(2-u)+4\sqrt2\,u+8(2-t+\sqrt{u^2+t^2}).
\]
On \([t,2]\) the function is affine with slope \(16-4\lambda>0\). Put \(c=(\lambda-\sqrt2)/2\in(0,1/\sqrt2)\). The unique minimum in \([0,t]\) occurs at \(u=t c/\sqrt{1-c^2}\). Consequently
\[
s b(T)/4-11=27-8t(1-\sqrt{1-c^2})>24.6496>12H-16.
\]
For example, \(t<1.13,\ c<.67,\ \sqrt{1-c^2}>.74\) give the first strict bound, and \(H<3.342\) gives \(12H-16<24.104\). The assisted value after cost is about \(24.70150\), while the routing bound is about \(24.10283\).

The strict gap and the definition of the assisted value imply that some finite power and local auxiliary covectors beat the independent routing and copying upper bound. The resource \(T\) is explicit; neither the power nor the covectors are given here. The gap is on the existing point-glued control, not on a hypothetical hyperbolic realization.

For this fixed \(T\) there is also a sharper comparison. Per base \(U\), buy \(11/4\) units of capacity on each outer tether and none on the center edges. The exact lane optimum **before cost** is \(7H+10\). Assign dual lengths \(a=H-2\) to the four outer tethers, \(b=4-H\) to the four inner--inner mixed edges, and \(2\) to the eight inner--outer mixed edges. A path using at least two inner--outer mixed edges pays at least 4. A path using exactly one must use another terminal's tether; it pays at least \(2+a=H\) between adjacent terminals and needs an additional \(b\) between opposite terminals because it must switch axes back. A path using none needs both tethers and one or two inner--inner edges, paying at least \(2a+b=H\) or \(2a+2b=4\). The same doubled-tree argument bounds copy lanes. The dual total is \(11a+4b+16=7H+10\).

For equality, use every inner--inner edge for a full adjacent-terminal path; route \(3/8\) of each inner--outer edge to the adjacent terminal via a tether, then join the remaining \(5/8\) with the corresponding edge from the opposite outer terminal at the same inner mark. Each tether carries \(2+2(3/8)=11/4\); the resulting eight partial adjacent routes and four partial opposite routes supply \(3H+10\), in addition to the \(4H\) of the first paths. Hence, in the same units as above, the fixed-resource optimum after cost is \(7H-1\), about \(22.39332\).

**Next question.** In the hull of a single outer spectral point with the prescribed pair metric, can the two opposite geodesics have the same midpoint and all 12 prescribed mixed distances at the forced quarter marks? The metric construction, the point-glued control and the routing gap do not answer that question. The [Lean 4.19 CI audit](https://github.com/Euricotalavan/atg-geometric-analysis/actions/runs/50644685418/job/156272483717) verifies the linear routing identities and strict rational comparisons conditional on the stated enclosures. All four theorems report only `propext` and `Quot.sound`. An independent script checks the endpoint bounds on 1,458 relaxed and 516 fixed-resource simple paths. Neither check formalizes the hyperbolic or spectral-geometric arguments.
