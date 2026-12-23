# A short filling packet gives an exponential marked roster and logarithmic original-order bound

On the actual genus-\(g\ge2\) level of an integral or rational homology sphere splitting, suppose a normalized smooth negatively curved metric admits a true normal generating packet for its common kernel with lengths at most \(R\), \(R\ge1\), and ordinary systole one. Then **all** marked free classes of length at most \(R\) (not only primitive classes) number at most \(C_g e^{C_gR}\). The bound uses the area supplied by a genuine filling mixed-basis subset of the short packet, and is not claimed for arbitrary metrics of unbounded area. As a consequence, if the actual original closed group has finite order \(q\), then
\[
                         J_{\rm ng}\ \ge\ c_g\log(q+1)
\]
for a genus-dependent positive \(c_g\). This improves the [previous explicit order growth](poincare-r03-finite-original-group-order-forces-growing-short-normal-generation-width.md); it is a lower condition and supplies no universal upper bound in the simply connected case.

## 1. Actual small disk areas and the bounded-degree net

Choose \(m=g^2-1\) true packet classes spanning the rational degree-two mixed quotient, replace them by primitive roots, and use their genuine filling graph, as in [the marked full-cutoff compactness, §1](poincare-r03-the-actual-short-normal-generation-ratio-attains-its-infimum-in-a-marked-npc-limit.md) and its [rational transfer, §1](poincare-r03-finite-original-group-order-forces-growing-short-normal-generation-width.md). The actual inset disks give total area at most \((mR)^2/\pi\).

Small metric balls admit a different estimate independent of \(R\). For any point and \(r<1/4\), the actual closed ball is isometric with inherited distances to the corresponding ball in the real smooth universal Hadamard plane: the chosen lifts are within \(r\) of the lifted center, and another deck comparison has distance at least \(1-2r>2r\) by ordinary systole one. Thus the sphere of radius \(r\) is a genuine smooth radial circle, bounding a smooth embedded disk. Its length \(P(r)\) has derivative equal to its integrated geodesic curvature by first variation of radial circles. By Gauss–Bonnet
\[
                P'(r)=2\pi-\int_{B(r)}K\,dA .
\]
The actual curvature is nonpositive and \(-\int_\Sigma K\,dA=4\pi(g-1)\). With \(P(0)=0\) and the derivative of disk area equal to \(P(r)\), integration gives
\[
          \pi r^2\ \le\ \operatorname{Area} B(r)\ \le\ (2g-1)\pi r^2
          \qquad (0<r<1/4).
\]

Set \(\epsilon=1/32\), and choose a maximal \(\epsilon\)-separated net of actual points. Its balls of radius \(\epsilon/2\) have disjoint interiors, so the total number of points is at most
\[
                 V_g(R)=\left\lceil {4m^2R^2\over\pi^2\epsilon^2}\right\rceil .
\]
Join net points at distance at most \(3\epsilon\) by one specified actual minimizing path for each unordered pair, and allow keeping the same point as a step of length zero. All neighbor balls of radius \(\epsilon/2\) for a fixed net point lie in its ball of radius \(7\epsilon/2<1/4\), and are disjoint in their interiors. The small-disk estimates give at most
\[
                              D_g=49(2g-1)
\]
neighbor choices including the vertex itself. Neither the local curvature nor a cone angle for a singular metric is estimated pointwise; here the ball proof is strictly in the smooth approximating metrics with their normalized true systoles.

## 2. The net walk retains the exact free class

For any actual loop of length at most \(R\), subdivide into \(j\le\lceil R/\epsilon\rceil+1\) successive arcs of length at most \(\epsilon\), with repeated initial/terminal point counted at the same net point. Choose a net point at distance at most \(\epsilon\) from every subdivision point and join the two by an actual short path. Successive net points are at distance at most \(3\epsilon\) and therefore joined in the specified graph. A path consisting of one old subarc, the two short connections, and the reversed net edge is an actual loop of length at most \(6\epsilon<1\). Such a loop is null by actual ordinary systole one. Thus each old subarc agrees rel endpoints with the path through the two chosen net points. On concatenating the endpoint paths cancel, giving the same actual free class as the recorded closed net walk. The class is thereby specified by the initial net point and its finite successive choices in one fixed actual graph; closed walks are a subset of those counted. So the number of actual free classes at this cutoff is at most
\[
             E_g(R)=V_g(R)\sum_{j=1}^{\lceil R/\epsilon\rceil+1}D_g^j .
\]
There is no star-of-a-vertex shortcut assumption or change of old marking in this argument. In particular \(\log E_g(R)\le C_g(1+R)\) for \(R\ge1\).

Now apply the actual finite-index rank formula from the [finite original order theorem, §2](poincare-r03-finite-original-group-order-forces-growing-short-normal-generation-width.md). A normally generating packet must have at least \(q(g-1)^2+2g-2\) distinct free classes up to inverses, since their true classes generate \(K/[G,K]\). Choose a smooth negative normalized marked competitor with cutoff \(R=J_{\rm ng}+1\). The exact exponential roster bounds that rank, giving \(\log(q+1)\le C'_g(J_{\rm ng}+2)\). Since any full normal generating packet in this nontrivial \(K\) has length cutoff at least the ordinary systole, \(J_{\rm ng}\ge1\); absorb the additive constant to obtain the claimed logarithmic bound. The same improved roster can replace the primitive roster size in the [finite-cone comparison, §2](poincare-r03-bounded-short-normal-generation-has-an-explicit-primitive-roster-and-a-finite-cone-optimum.md): after true primitive-root replacement there are no more generating classes than this total bound, so its identical short-arc argument gives at most \(\binom{E_g(R)(\lfloor2R\rfloor+1)}2\) negative atoms for an optimum with \(J_{\rm ng}<R\). No optimality of these constants is asserted.