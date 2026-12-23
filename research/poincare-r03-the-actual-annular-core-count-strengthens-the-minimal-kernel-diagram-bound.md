# The actual annular core count strengthens the minimal kernel-diagram bound

Use an actual genus-\(g\ge2\) integral homology-sphere Heegaard splitting of distance at least three, and a nontrivial actual common-kernel class \(c\). In a genuine generic trace having no contractible comparison circle from two distinct parallel dual edges, let \(q\) count ordinary double points, \(J\) be its simple reference dual skeleton, and \(m\) count doubled actual adjacencies. Then the following holds:
\[
\begin{array}{ll}
 m>0: & q-m\ge2g-3,\quad \beta_1(J)\ge4g-4,\quad
                q\ge2g+\lceil4\sqrt{g-1}\rceil,\\[2mm]
 m=0: & q\ge2g+2+\lceil4\sqrt g\rceil .
\end{array}
\]
The no-contractible-comparison condition holds in a generic minimum-self-intersection representative, by [the actual dual comparison theorem](poincare-r03-a-filling-common-kernel-class-has-one-two-contact-cuff-and-a-large-actual-dual-skeleton.md), §2. Consequently the weaker universal numerical bound \(2g+\lceil4\sqrt{g-1}\rceil\) holds for every generic representative, and the stronger second row holds for every representative if \(c\) has no essential two-contact curve at all. The rank and doubled-bundle estimates are for the stated diagram, not asserted for arbitrary nonminimal charts that have contractible comparisons.

## 1. Cut the actual doubled comparisons and count the core vertices

Apply the cited comparison theorem to this diagram. At most one essential two-contact class \(b\) occurs. Any actual parallel bundle has size at most two: when three edges occur, two comparison vectors are \([b]\) modulo two and their difference would be the zero vector of the third essential comparison. It follows that the \(m\) embedded comparison circles, one per doubled bundle, can all be drawn disjointly within the actual dual 1-skeleton charts after smoothing its face vertices. In detail, distinct bundles share at most one face, and endpoints of the respective comparison chords inside that face are nonalternating by the zero mod-two intersection of the two isotopic circles. Draw the pairwise nonalternating chord pairs in each cut-open actual disk face, then use the original primal edge crossings. Thus each primal edge dual to a doubled adjacency is cut exactly once, and every other primal edge is untouched. All resulting sectors of the old disk faces are disks (disjoint proper chord subdivisions).

Suppose \(m>0\). The genuine cut along these \(m\) parallel nonseparating circles has \(m-1\) annuli and one component \(U\) of genus \(g-1\) with two boundary rims. Every component has two boundary rims and exactly four actual boundary contacts with the cut trace, two on each rim. Each boundary contact follows a proper half-edge to an actual original crossing in that component: no segment of a primal edge has two cut points, and no cut point is itself a crossing. Therefore every annular piece contains at least one actual crossing. In \(U\) let \(q_U\) be the number of actual crossing vertices and \(a_U\) the number of full uncut primal edges, with loops counted as edges and twice at a vertex. The only other trace edges are the four cut half-edges. Thus
\[
     4q_U=2a_U+4,\qquad a_U=2q_U-2.
\]
Use the union of the cut trace with the two actual boundary rims for the cell count in \(U\). It has \(q_U+4\) vertices and \(a_U+4+4\) edges (four boundary edges along the two subdivided rims); its complementary 2-cells are the disk patches of the cut-open original faces. Writing \(f_U\) for their number and using Euler on \(U\) gives
\[
                        f_U=q_U+4-2g.
\]
This count permits arbitrary loops, repeated face incidences, and multiple uncut edges. At least two actual patches occur: near an interior point of one of the half-edges its two local sides lie in different original face colours, so a path in \(U\) avoiding the cut trace cannot join them. Thus \(q_U\ge2g-2\). Counting at least one vertex from each of the \(m-1\) annuli proves \(q\ge q_U+m-1\ge 2g+m-3\).

## 2. The actual face and edge totals give the bounds

There are \(v=q+2-2g\) actual face vertices. The full dual has \(2q\) edges, and exactly \(m\) of them are removed in making \(J\), so
\[
                 \beta_1(J)=2q-m-v+1=q-m+2g-1 .
\]
The first row's bound \(4g-4\) follows from §1. Since \(J\) is a genuine simple bipartite graph, \(\beta_1(J)\le\lfloor(v-2)^2/4\rfloor\), and \(v\ge 2\). The resulting inequality \(v-2\ge4\sqrt{g-1}\) gives the first numerical row.

If \(m=0\), the whole actual dual graph is already simple and bipartite. Therefore \(2q\le\lfloor v^2/4\rfloor\), equivalently \(8q\le(q+2-2g)^2\). Put \(x=q-2g=v-2\ge0\). This is \((x-2)^2\ge16g\). Since the lower branch \(x\le2-4\sqrt g\) is negative, \(x\ge2+4\sqrt g\), giving the second numerical row. If no actual two-contact curve exists then every bundle in a minimum diagram must be a singleton, by the no-contractible comparison property and filling parity. Otherwise either numerical row still gives the stated universal weaker bound for the minimum, and hence for every generic representative. No curvature choice, primitivity, or metric convergence is used.