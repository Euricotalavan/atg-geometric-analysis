# R01: the commuting translate square and a guarded weak reduction

**Status:** independently reviewed within the stated hypotheses; no general Poincaré proof or Lean formalization is asserted.

This is a structural lower-stage result for the common-kernel shortest-geodesic approach. It gives a falsifiable exact restriction on Gauss words and an additional sufficient weak-reduction pattern with arbitrarily many extra crossings outside a specified guard. It does **not** establish the required move for every strongly irreducible decomposition, a bound on support size, or an alternate Poincaré proof.

## Setup and hypotheses

Use a closed oriented Heegaard surface \(\Sigma\) of genus \(g\ge2\) with some hyperbolic metric. Write \(\Phi=(\alpha,\beta)\) for its two handlebody epimorphisms, \(K=\ker\Phi\), and \(X=\widetilde\Sigma/K\). When the ambient three-manifold is simply connected, the common-kernel foundation identifies the deck group with the full \(G=F_g\times F_g\) and ensures \(K\ne1\). For the lemma, it is enough that the relevant actual regular covering has a shortest noncontractible closed geodesic \(c\) of length \(L\), with stabilizer trivial, and that distinct deck translates of its image meet at most once. These are the source properties from the [common-kernel foundation](R192-common-kernel-systole-and-signed-intersections.md). In particular \(c\) embeds in the cover. Give \(c\) an orientation, and write \(C_g=g c\) with its translated orientation.

For \(I(u)=c\cdot C_u\ne0\), let \(p_u\in c\) denote the unique intersection. Then \(p_u=u p_{u^{-1}}\), and \(I(u^{-1})=-I(u)\). Under the double-point convention, the two visits of the projected crossing are the actual parameters of \(p_u,p_{u^{-1}}\) on the reference \(c\). For multiply visited projected points, a chord always means the chosen two **distinct reference parameters** associated with that deck label. Strict alternation requires four distinct parameters, not four distinct projected sites. We use the usual oriented intersection sign: first tangent and then second tangent. All deck transformations preserve the covered surface orientation.

## 1. Missing diagonals forbid alternating chords

Let \(s,t\) be nonidentity **commuting** deck elements with \(I(s),I(t)\ne0\) and \(s\notin\{t,t^{-1}\}\). Assume both diagonals are absent:
\[
                  I(st)=I(s^{-1}t)=0 .
\tag{1}
\]
Then the two visit pairs \((p_s,p_{s^{-1}})\), \((p_t,p_{t^{-1}})\) cannot alternate around the reference \(c\). No separate generic-double hypothesis is needed for this clause.

Indeed consider the four actual translated geodesics, in the cyclic order
\[
                       C_1,\quad C_s,\quad C_{st},\quad C_t .
\]
They are distinct since \(s,t,s^{-1}t,st\ne1\). Successive crossings exist by the labels \(s,t,s^{-1},t^{-1}\); for the third use \(st s^{-1}=t\). The two opposite pairs are disjoint by (1) and the at-most-one-crossing property. Thus the four corner points are distinct: any merged successive corners would give an opposite-pair hit. The appropriate starting and ending parameters **on the reference \(c\)** of the four arcs are respectively
\[
 \underbrace{p_t\to p_s}_{C_1},\qquad
 \underbrace{p_{s^{-1}}\to p_t}_{C_s},\qquad
 \underbrace{p_{t^{-1}}\to p_{s^{-1}}}_{C_{st}},\qquad
 \underbrace{p_s\to p_{t^{-1}}}_{C_t}.
\tag{2}
\]
They form the ordered cyclic itinerary \(p_t,p_s,p_{t^{-1}},p_{s^{-1}},p_t\) on \(c\) when rearranged by their matching endpoints. If the two chord pairs alternate, those four distinct parameters occur in this order in precisely one of the two orientations around \(c\). Take all four actual native arcs (2) in that one direction, all forward or all backward. Their total length is **exactly** \(L\), since the four reference intervals form a once-around partition of the reference circle. No equidistance of intersections is being assumed here.

The piecewise geodesic resulting in \(X\) is simple: each arc is embedded, adjacent supporting geodesics meet only at their one corner, and opposite ones are disjoint. Its four signed exterior turns have signs
\[
                        I(s),\ I(t),\ -I(s),\ -I(t).
\tag{3}
\]
Using all backward arcs negates both tangent vectors at every corner and does not change their determinant sign. Each turn has absolute value strictly below \(\pi\), by transversality, so the absolute total of the four signed turns is strictly below \(2\pi\) (two positive and two negative). Were the simple polygon contractible, its lift to the hyperbolic universal cover would be a simple closed geodesic polygon; the disk Gauss–Bonnet formula requires absolute signed turn sum \(2\pi+\mathrm{area}>2\pi\). This is a contradiction. A noncontractible polygon of length \(L\) is also impossible, because rounding a transverse corner in a sufficiently small disk gives a strictly shorter loop in its nontrivial homotopy class. Hence alternation under (1) is forbidden.

## 2. Two alternating positive labels force a signed product, even with ambient triple points

Now assume \(I(s)=I(t)=+1\) and the two visit pairs alternate. No genericity hypothesis is required. Then
\[
                   I(st)=-1 .
\tag{4}
\]
More precisely, in the reference-circle orientation chosen in (2), the product visits have the strict positions
\[
             p_{st}\in(p_t,p_s),\qquad
             p_{(st)^{-1}}\in(p_{t^{-1}},p_{s^{-1}}).
\tag{5}
\]
These are open intervals in the chosen orientation, not shortest arcs chosen independently. Thus the positive representative \(u=(st)^{-1}\) of the product crossing also interleaves with both original positive labels. Up to the chosen orientation, the six visits occur in the order
\[
                     t^+,\ u^-,\ s^+,\ t^-,\ u^+,\ s^- .
\tag{6}
\]
All six parameters in (6) are distinct by their strict interval placement, even if other projected visits share some of their locations.

Proof: construct the length-\(L\) square via (2) again. The four corner points are \(p_s,s p_t,t p_s,p_t\). Neighboring corners are distinct by the four distinct parameters in (2); opposite corners are distinct because nonidentity \(t\) and \(s\) act freely at \(p_s\) and \(p_t\). Any triple among these **four particular translates** would equate two of their known adjacent corners, by uniqueness of each adjacent intersection. Thus none exists even if other translates pass through some of these points. If the square had no opposite hit on its **actual chosen arcs**, the previous simple-loop argument would still apply irrespective of intersections elsewhere on its support lines. Thus it has at least one opposite hit, and it must be interior to both involved arcs. At any opposite crossing split the closed walk into the two three-sided loops bounded by that crossing and the two consecutive original corners on each side. The three supporting geodesics in either triangle are distinct and have at most one mutual intersection each; the loops are simple with three transverse corners. Each loop has positive length strictly less than \(L\), so must be contractible by shortestness. In its actual hyperbolic disk lift each of the three exterior turns has magnitude \(<\pi\), and Gauss–Bonnet requires their signed total to have magnitude \(>2\pi\). It follows that **all three signs agree**, since one opposite-signed turn would make the magnitude strictly less than \(2\pi\).

If the opposite arcs were \(C_s,C_t\), one of its triangles retains the two corners \(C_s\to C_{st}\to C_t\), whose signs are \(I(t)=+1\) and \(I(s^{-1})=-1\). That is impossible. Hence the required hit is \(C_1,C_{st}\). Its triangle retaining \(C_1\to C_s\to C_{st}\) inherits two positive turns; the third switch is \(C_{st}\to C_1\), with sign \(-I(st)\) regardless of common forward/backward choice. Therefore it is positive and (4) follows. By (2) the hit has exactly the two reference parameter positions (5). This gives (6). The other opposite intersection may still exist away from the selected square arcs; nothing here excludes that label globally.

## 3. A guarded weak reduction without bounding the total number of crossings

Assume the setup of part 2 and additionally that the two original positive labels are pure in different nontrivial factors, say \(s=(a,1)\) and \(t=(1,b)\) with \(a,b\ne1\). In the orientation of (6), consider only the union of the two **closed** projected arcs traced by the reference intervals
\[
                  [p_t,p_s]\quad\text{and}\quad
                  [p_{t^{-1}},p_{s^{-1}}].
\tag{7}
\]
The label \(u=(st)^{-1}\) has its two visits in their interiors, with the order (6). Impose the following finite guard: **no other projected self-intersection has two visits in these two intervals (a pair in either interval also counts).** Additional crossings with only one visit in the selected arc system are allowed; they do not produce an intersection of two of its retained strands. This guard concerns the selected reference intervals only; other visits at the three selected crossings are allowed if they occur outside the intervals.

Then \(\Sigma\) contains two disjoint essential simple loops of \(\Phi\)-labels conjugate to \(s\) and \(t^{-1}\). To see this, keep only the graph in (7). Its paths from \(t\) to \(s\) cross at \(u\); at \(t\) and \(s\) it has two end strands and these are joined in tiny disjoint disks. Near \(u\) choose the two disjoint smoothing arcs which connect the incoming strands to each other and the outgoing strands to each other. These strands are indeed adjacent in each pair in the cyclic order for the two retained strands at this transverse crossing (positive outgoing, negative outgoing, positive incoming, negative incoming, up to reversal), also when all orientations on the paths are reversed. The two smoothed loops are embedded and disjoint by the guard: one traces the two \(t\)-to-\(u\) pieces, the other the two \(u\)-to-\(s\) pieces, and the three vertex neighborhoods are disjoint. All vertex smoothing choices made are homotopies in small $\Sigma$-disks.

For the actual deck labels, use each negative visit lifted on reference \(c\) as its local reference. A positive visit is then the corresponding translate of that negative reference. An oriented piece of reference \(c\) from a visit with offset \(\gamma_i\) to a visit with offset \(\gamma_j\) has holonomy \(\gamma_i^{-1}\gamma_j\) in these references, by application of the actual starting deck translate to the lifted piece. The first loop can be traced \(t^+\to u^-\), then back along \(u^+\to t^-\), and hence has holonomy \(t^{-1}u^{-1}=s\). The second can be traced \(u^-\to s^+\), then back along \(s^-\to u^+\), and has holonomy \(s u=t^{-1}\). Inverting a component orientation or changing its external basepoint only inverts or conjugates its label, which does not change the relevant factor kernel. Therefore one loop belongs to \(\ker\beta\), the other to \(\ker\alpha\), and both are essential on the surface since their actual deck labels are nontrivial. By the usual Dehn lemma on the respective two handlebodies they bound genuine properly embedded compressing disks. Their boundaries already lie disjointly in \(\Sigma\), giving weak reduction.

Thus any putative strongly irreducible counterexample with an alternating pair of pure positive labels must violate this finite guard: another pair of visits of a projected crossing lies in the two selected intervals. This can be tested on a given labeled ribbon realization; it does not assert that every support contains such a pure pair or has alternating visits.

## Scope and exact role of simple connectedness

The signed square depends essentially on an actual regular covering, global minimality of \(c\), its genus-independent hyperbolic geometry and deck product relations, not just the abstract signed bipartite support. Simple connectedness of the three-manifold enters the research plan through the full product \(G=F_g\times F_g\) and the guaranteed common-kernel shortest geodesic. Once a nontrivial common kernel and labels of the required type exist, the square restriction itself holds even in a proper subgroup of that product; in particular it does **not** use simple connectedness to force occurrence of any pure supported label. The guarded reduction also does not use a preassumed three-ball from a sphere or use Geometrization. Multiply visited crossings outside the selected four translates do not affect the square. The absence of suitable pure labels or the presence of extra pairs inside the guarded intervals remain obstacles; neither is resolved here.


## 4. Constant-curvature strengthening: paired visits are antipodal

Continue under strict interleaving and \(I(s)=I(t)=+1\) as in part 2. For each supported label \(g\) with positive intersection sign let \(\vartheta_g\in(0,\pi)\) be the positive oriented turn from \(C_1\)'s forward tangent to \(C_g\)'s forward tangent at \(p_g\). The corresponding turn for the inverse label is \(-\vartheta_g\), because translating back by \(g^{-1}\) and interchanging the two tangents negates the signed angle. Using the common backward direction instead of forward on all selected arcs preserves these signed turns.

The two simple contractible triangles in the proof of part 2 therefore have corresponding positive **magnitudes** \(\vartheta_s,\vartheta_t,\vartheta_u\) of exterior turns, where \(u=(st)^{-1}\) is the forced positive label. The first triangle has all positive turns and the second all negative turns; sign reversal leaves their corresponding true interior angles \(\pi-\vartheta_s,\pi-\vartheta_t,\pi-\vartheta_u\) identical. In particular
\[
                            \vartheta_s+\vartheta_t+\vartheta_u>2\pi
\tag{8}
\]
by hyperbolic disk Gauss–Bonnet. Hyperbolic triangles of curvature \(-1\) with the same three interior angles are congruent (the dual angle cosine law determines each opposite side length). Let \(\alpha_0,\ldots,\alpha_5\) be successive reference circular gaps in order (6). In the triangle carrying \(u\to s\to t\to u\) the three corresponding lengths are \(\alpha_1,\alpha_5,\alpha_3\), by splitting the actual arcs (2) at the product crossing. In the other triangle they are respectively \(\alpha_4,\alpha_2,\alpha_0\), since its remainders traverse \(u\to s\to t\to u\) on \(C_{st},C_t,C_1\). Hence
\[
            \alpha_i=\alpha_{i+3}\quad(0\le i\le2),\qquad
            \alpha_0+\alpha_1+\alpha_2=L/2 .
\tag{9}
\]
Each one of the three crossing's visit pairs is exactly antipodal on the actual reference circle \(c\). This uses constant curvature in an essential way; the bare mixed-turn obstruction and signed product alone hold in variable strictly negative smooth curvature, but equal-angle triangle congruence need not.

Since every supported inverse pair has exactly one positive representative, the statement applies to any two strictly alternating commuting crossing chords by taking their positive representatives first. It gives a finite consequence for any fixed abelian subgroup \(A\) of the torsion-free deck group. Consider the finite set \(P\subset A\) of positive supported labels whose visits are antipodal. Distinct such labels have distinct endpoints: if two unordered antipodal pairs coincided as reference parameters they would give the same inverse label pair by uniqueness of the deck transformation sending one reference lift to the other, and only one of that pair is positive. Thus any two distinct \(s,t\in P\) strictly interleave, so \((st)^{-1}\in P\) by (9), and by the strict placements (5) is distinct from both. For each fixed \(s\in P\), the map \(t\mapsto(st)^{-1}\) is a fixed-point-free involution of \(P\setminus\{s\}\). In additive notation write \(M=\sum_{t\in P}t\) and \(N=|P|\). Summing the same involution gives
\[
                       2(M-s)=-(N-1)s,\qquad 2M=-(N-3)s .
\]
If there are two distinct \(s\)'s, torsion-freeness forces \(N=3\). Otherwise the cardinality is 0 or 1. Thus each abelian subgroup has exactly 0, 1 or 3 positive antipodal crossings; in the 3 case their product is 1 and their six visits have (6)–(9). This is local to each abelian subgroup, not to the full support; noncommuting labels may have other antipodal crossings.

A prior-free hyperbolic-metric selection forcing absence of antipodal visits would eliminate all such alternating pairs, but no genericity or selection theorem is claimed. Equal-length lobes can be forced by symmetry or length-equivalent word classes; altering to variable negative curvature cannot use the congruence argument.
