# Actual depth-invisible rims at distance two have exponentially many minimum disk contacts

Keep the genuine same-bank chart and the powered-depth family \(\gamma_j=g_D^j(e)\) of [the bounded finite-target theorem](poincare-r03-the-same-actual-nonparallel-annulus-chart-has-root-free-rims-invisible-to-every-bounded-finite-target.md), for fixed \(D\ge2\) and \(N\ge1\). Let \(M=M_D\) be its actual determinant-one slope matrix, \(T=\operatorname{tr}M>2\), and \(\lambda=(T+\sqrt{T^2-4})/2\). The minimum over the **entire genuine old disk set** obeys
\[
              C_-\,\lambda^j\ \le\
             \min_{\delta\in\mathcal D(H)} i_\Sigma(\gamma_j,\delta)\
                    \le C_+\,\lambda^j
             \qquad(j\text{ sufficiently large})
\]
for positive constants \(C_-,C_+\) independent of the disk and \(j\). Yet every \(\gamma_j\) remains at true curve-graph distance two from \(\mathcal D(H)\). This is an actual contact bound, not an increased curve-graph distance and not a condition on an opposite bank. The same curves retain their genuine Magnus and finite-target cancellations.

## 1. A bounded actual disk shadow excludes an irrational direction

Write \(\Sigma=\partial H\). The true \(S\) is a hole for the spotless old handlebody disk complex: a disk missing \(S\) would have its essential boundary in one of the two actual complementary annuli (or parallel to its core). Both core words are the same nonzero winding under the actual near marking, hence neither is meridional. All boundary curves of \(S\) are essential in the closed level, as required for a cleanly embedded subsurface. The hole is compressible by the real \(e\)-disk. Moreover \(e\) is the only disk class carried in \(S\): peripheral classes are the two nonmeridional old cuffs, and all other interior slopes are nontrivial by [the native atlas](poincare-r03-every-actual-nonmeridional-interior-rim-of-a-nonparallel-annulus-chart-is-root-free-at-distance-two.md).

Apply [Masur–Schleimer, Lemma 11.7, physical PDF p. 24](https://sschleimer.warwick.ac.uk/Maths/2012geom_disk_complex.pdf#page=24). The resulting disk with boundary in the compressible hole is exactly the class \(e\), so every vertex in the projection of every old disk belongs to the Farey ball of radius six about \(e\). Here their [Definition 4.4, physical PDF p. 9](https://sschleimer.warwick.ac.uk/Maths/2012geom_disk_complex.pdf#page=9), uses the diameter of the union of all projection vertices, not merely a selected short representative.

The closure of any fixed-radius Farey ball in the projective circle has no irrational slope. Induct on the radius, starting with the single rational center. If vertices \(v_i\) of a fixed ball converge to an irrational line, their primitive integral vectors have norms tending to infinity. Either a subsequence already lies in the smaller ball, or choose for each vertex a predecessor \(u_i\) on a shortest Farey path. Such primitive vectors satisfy \(|\det(u_i,v_i)|=1\), and their projective angular difference tends to zero, since the sine is \(1/(\|u_i\|\|v_i\|)\) and \(\|u_i\|\ge1\). So those predecessors have the same irrational limit, contradicting induction.

The expanding eigenline of \(M\) is irrational: a rational eigenvector would give a rational eigenvalue of the monic integral characteristic polynomial with constant term one, forcing eigenvalue \(1\) or \(-1\). The contracting line is irrational for the same reason. Therefore the rational vector \(e=(1,0)\) has nonzero expanding component, \(\|M^j e\|\) is of order \(\lambda^j\), and its projective class converges to the expanding line. By the closed-ball exclusion just proved, there is a single positive angular separation for all the projected disk slopes \(v\) and all sufficiently large \(j\). Consequently
\[
                          |\det(M^j e,v)|\ \ge\ c\,\lambda^j\|v\|
\]
for some \(c>0\) and all primitive slope vectors \(v\) arising in the actual disk shadows.

## 2. Convert the true arc projection to an actual old-level contact

Represent the two nonparallel old cuff cores by disjoint hyperbolic geodesics on the closed level and cut along those curves, keeping the two named boundary copies of each. This is the actual \(S\), up to its old collars. A geodesic disk rim \(\delta\) that crosses one of the old cuffs has an essential arc \(\alpha\) in this \(S\). In fact any geodesic component arc is essential, since a peripheral arc would give a bigon with its geodesic cuff. Such arcs are precisely the eligible cut arcs in the subsurface projection: in the cyclic-subsurface cover of \(S\), or equivalently in a convex lift of the cut surface in the plane, the extension of an entering geodesic exits to the facing ends of the two actual boundary lines. It cannot recross a boundary line of that convex lift. Thus it gives the same arc class as this cut component, with endpoints free on their respective old boundary circles. The essential frontier \(v\) of a thin neighborhood of \(\alpha\) and its endpoint cuffs is one of its genuine projections. It is essential on a four-holed sphere: distinct endpoint cuffs are separated as a pair from the other two, and a genuine wave with equal endpoint cuffs has one essential frontier and one peripheral one.

Use the geodesic \(\gamma_j\) in the same cut surface. The two parallel edge tracks around \(\alpha\), plus tracks in collars missing \(\gamma_j\), give
\[
                       i_S(\gamma_j,v)\le 2|\gamma_j\cap\alpha|
                                      \le 2 i_\Sigma(\gamma_j,\delta).
\]
The last count is minimal because the closed-level representatives are geodesics. In the genuine pillowcase \(i_S(\gamma_j,v)=2|\det(M^j e,v)|\): each of the two degree-one lifts of either curve meets both lifts of the other with the ordinary torus determinant, then the double cover divides the count by two. Minimality follows from this same torus lower bound, attained by parallel straight lifts avoiding the branch points. If a disk rim does not cross the cuffs, its class is the sole disk \(e\) carried in \(S\), as above, and the same inequality follows (with \(v=e\)) from the two-curve formula itself. This proves the uniform lower bound, since every projected primitive \(v\) has norm at least one. For the upper bound use the one actual disk \(e\), with \(i_\Sigma(\gamma_j,e)=2n_j\), where \(n_j\) is the second coordinate of \(M^j e\). This completes the physical minimum estimate.
