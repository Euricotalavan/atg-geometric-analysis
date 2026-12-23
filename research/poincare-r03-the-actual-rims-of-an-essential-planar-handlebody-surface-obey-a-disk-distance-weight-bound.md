# The actual rims of an essential planar handlebody surface obey a disk-distance weight bound

Let \(H\) be an actual orientable handlebody of genus at least two, with disk set \(\mathcal D_H\) in the curve graph of its boundary. Let \(P\subset H\) be a connected, properly embedded, incompressible planar surface, not boundary-parallel, with at least two rim circles. Then its genuine rim weights satisfy
\[
             \sum_{\gamma\subset\partial P} 2^{-d(\mathcal D_H,\gamma)}\ \ge\ 1.
\]
Count all physical rim circles, including parallel repeats. In particular, if all rims have distance at least an integer \(D\ge1\), then there are at least \(2^D\) rims. This does not assert existence of an essential surface achieving the weight bound.

## 1. The actual boundary-compression step cannot increase the weight

Use [Scharlemann's Definition 2.2, Lemma 2.3 and Proposition 2.5 with its proof, physical pp. 3–4](https://web.math.ucsb.edu/~mgscharl/papers/bicomp.pdf#page=4). Essential here means incompressible and not boundary-parallel for the connected surface; boundary-incompressibility is not an extra hypothesis. All its rims are essential in the handlebody boundary: on a connected planar nondisk surface every rim is essential in the surface, and a trivial level rim would be trivial in the handlebody. Use the ordinary incompressible surface injection supplied by the Loop Theorem.

For an essential annulus both rim distances are at most one by Proposition 2.5, giving the result. For \(s\ge3\) rims, choose a meridian disk minimizing actual intersection with \(P\) as in that proposition's proof. If it misses \(P\), every rim has distance at most one and the weight sum is at least \(s/2\). Otherwise the outermost-arc argument there gives a genuine boundary compression with essential arc in \(P\). The resulting surface is incompressible and has at least one component not boundary-parallel by Lemma 2.3. Retain one such component \(P_1\). The boundary band construction places every new rim disjoint from every old rim on the actual boundary; this includes the old rim or rims on which the band ends, by taking their parallel edges in the band neighborhood. Untouched rims keep their old isotopy classes.

If the arc joins two different rims, the planar boundary compression yields one connected planar surface with \(s-1\ge2\) rims: it removes exactly the two old incident rims and gives one new rim. If it returns to a single rim, proper cutting of a planar surface along that arc separates it. Neither component is a disk because the arc is essential: a disk side would have just the arc and a subinterval of the incident rim. Each component therefore retains at least one untouched old rim in addition to its one new rim. Passing to the selected \(P_1\) removes the cut rim and at least one distinct physical old rim on the discarded side, and gives just one new rim. Thus in either case at least two old physical rims are removed, exactly one new rim is kept, and \(P_1\) is connected essential planar with strictly fewer rims and no disk.

For each old rim set \(w(\gamma)=2^{-d(\mathcal D_H,\gamma)}\). The new rim of \(P_1\) is essential, by the same rim argument on the incompressible nondisk \(P_1\). Its disjointness from every old rim implies
\[
               w(\gamma_{\rm new})\le 2\min_{\gamma\subset\partial P} w(\gamma).
\]
This is simply the curve-graph triangle inequality with distance at most one (also allowing equality of isotopy classes). The sum of the weights of the removed physical rims is at least twice that minimum. The selected essential sheet therefore has weight no larger than \(P\). Induction on the actual rim count, with the disjoint-meridian alternative and the annulus base case above, proves the bound.