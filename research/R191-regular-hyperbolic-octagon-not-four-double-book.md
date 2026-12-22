# A regular hyperbolic octagon cannot be an exact four-double book table

**Theorem.** For every radius \(r>0\), the complete ambient H² distance table of a regular octagon of radius r does not occur with two distinct positive-height marks in each of four Euclidean book pages. This is an exact scale-free result for that symmetric **target table**, not an assumption that a possible book layout is itself symmetric. It does not exclude arbitrary eight-point targets.

## 1. Symmetry reduces all pair partitions to one orbit

Number the vertices \(0,\dots,7\) cyclically. They are in general position: an actual hyperbolic line meets a positive-radius metric circle in at most two points, by strict convexity of distance squared along a nonconstant geodesic. The dihedral group \(D_8\) acts by \(i\mapsto\pm i+b\pmod 8\) and preserves the full target table.

For a realizable partition into the four double pages, any \(D_8\)-element in its stabilizer must be induced by an actual ambient book isometry. Indeed apply that element to the labels in the given realization; the new labeled realization has exactly the same fixed partition and full table. The [fixed-partition rigidity theorem in general position](R188-general-position-book-chart-rigidity-fixed-double-partition.md) identifies the two layouts by a true book isometry, inducing that label action. The [full effective ambient symmetry exclusion](R191-four-double-book-two-page-swap-symmetry-obstruction.md), §3, then implies that the partition's \(D_8\) stabilizer is trivial. This use of rigidity is why symmetries of the target table cannot be discarded by choosing a visually asymmetric chart.

The [deterministic runner](R191-regular-octagon-d8-matching-orbits.mjs) enumerates all 105 perfect matchings, by pairing the smallest remaining label with each possible mate, and checks their stabilizers under the 16 explicit dihedral permutations. Its output is:
\[
\begin{array}{c|rrrrr}
\text{stabilizer size}&1&2&4&8&16\\\hline
\text{number of matchings}&16&64&20&4&1 .
\end{array}
\]
The 16 admissible matchings form exactly one orbit, represented by
\[
                         (07)(15)(24)(36).
\]
The runner verifies that this representative has a 16-element orbit and that this is the entire trivial-stabilizer set. Both exact cardinal assertions are integral enumerations independent of r.

## 2. The remaining partition has a nonplanar two-page quartet

In the representative, the two pages \(07\) and \(36\) contain the actual diameter endpoints 7 and 3 and the mirrored points 0 and 6. The reflection in the true diameter \(7\!-\!3\) exchanges 0 and 6, so their true midpoint \(m\) lies on that diameter and their distance is twice their perpendicular height \(h>0\). The foot \(m\) is strictly between the diameter endpoints. For example its signed coordinate t from the true center satisfies \(\tanh t=\cos(\pi/4)\tanh r\) when the axis is oriented from the center toward 7, by projecting the elementary hyperboloid formula, so \(0<t<r\). Set \(s_7=d_H(7,m)>0\) and \(s_3=d_H(3,m)>0\), with \(s_7+s_3=2r\).

If this two-page quartet had the required book realization, the genuine unfolding would be an isometric Euclidean table. The Euclidean 0 and 6 must then be reflections in the Euclidean line through 7 and 3: their prescribed distances to both anchors agree, and the two points are distinct. Their Euclidean midpoint \(m'\) has the same perpendicular height h to either of these points. The prescribed distances from either point to both diameter endpoints are strictly less than \(2r\), by the true H² triangle through the circle center (the two radial directions are not opposite). Hence both distances from \(m'\) to the diameter endpoints are strictly less than \(2r\). Since the diameter length is \(2r\) and \(m'\) lies on its line, \(m'\) must lie in its relative interior.

For each endpoint \(i\in\{7,3\}\), the true H² right triangle with legs \(s_i,h>0\) gives a strictly larger hypotenuse than the Euclidean length \(\sqrt{s_i^2+h^2}\), by strict hyperbolic hinge comparison. Thus matching its prescribed hypotenuse with the Euclidean right triangle forces \(d_{\mathbb E}(i,m')>s_i\). Summing gives \(2r=d_{\mathbb E}(7,m')+d_{\mathbb E}(m',3)>s_7+s_3=2r\), a contradiction. The only remaining partition orbit is therefore impossible.


## 3. Arbitrary spine and page assignments in at most four pages

The same conclusion holds in **at most four** literal book pages with no assignment restriction, including possible spine labels. The standard R134b two-page bound applies: five H² points in general position cannot have an exact unfolded Euclidean planar table. Indeed no three collinear is read directly from the strict triangle inequalities, and any five planar points in that position contain four in strict convex position, which strict hyperbolic chord comparison excludes. The spine and any two open pages unfold as one true Euclidean plane, so the bound applies to every such selected subtable.

For the octagon let \(s\) be the number of spine marks and let \(n_1\ge n_2\ge n_3\ge n_4\ge0\) be the occupied-page counts padded with zeros. We have \(n_1+\cdots+n_4=8-s\), hence \(n_1+n_2\ge\lceil(8-s)/2\rceil\). If \(s\ge1\), the spine and two fullest pages already give at least \(\lceil(8+s)/2\rceil\ge5\) points in one true planar unfolding, impossible. For \(s=0\), avoiding such a subtable forces \(n_1+n_2\le4\). Since their total is eight and the counts are ordered, both two-term sums are four and equality of the ordered upper and lower halves forces all \(n_i=2\). That is precisely the open four-double case excluded above. This remains an exclusion of this particular regular target, not of general-position H² octagons or of unrestricted four-page capacity.
