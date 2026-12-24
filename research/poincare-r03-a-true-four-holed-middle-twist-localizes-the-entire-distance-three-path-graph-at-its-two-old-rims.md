# A true four-holed middle twist localizes the entire distance-three path graph at its two old rims

Let \(A\cup_\Sigma B\) be any supplied actual closed genus-two splitting of distance three. Supply an actual closest path \((a,u,v,b)\) with distinct nonseparating middle rims \(u,v\), and let \(Y=\overline{\Sigma\setminus (N(u)\cup N(v))}\) be its genuinely marked four-holed sphere. There is an actual Torelli homeomorphism \(f\) of \(\Sigma\) supported in \(Y\), fixing \(u,v\) and extending over the true marked middle handlebody \(C\) with disk pair \(u,v\). Write \(B_n\) for the same original \(B\) with marking composed with \(f^n\). Then
\[
 \min d_Y\bigl(\pi_Y\mathcal D(A),\,\pi_Y\mathcal D(B_n)\bigr)
 \longrightarrow\infty\qquad (|n|\longrightarrow\infty).
\]
For all sufficiently large \(|n|\), the actual distance stays exactly three, the path \((a,u,v,f^n b)\) is still closest, and **every** closest path has first middle rim \(u\) or second middle rim \(v\). More precisely, the whole actual closest-path graph is the union of transported copies of the two original induced subgraphs at those rims, joined only on the subgraph that uses both rims. The original homology and both actual auxiliary splittings with \(C\) are unchanged in their transported markings. No claim is made that the closed gluings are simply connected.

## 1. The actual supported motion and the genuine projection gap

In \(Y\) choose an essential curve \(\alpha\) dividing the two \(u\)-rims from the two \(v\)-rims, and an essential crossing curve \(\delta\). Let \(\beta=T_\delta(\alpha)\). The actual twist \(T_\delta\) fixes all four boundaries, so \(\beta\) divides the same named groups of rims as \(\alpha\). In the closed old surface, both \(\alpha,\beta\) separate because each original annular pair is wholly on its own side. Thus
\[
                            f=T_\alpha T_\beta^{-1}
\]
acts trivially on \(H_1(\Sigma;\mathbb Z)\). Cut \(C\) at the two actual disks \(u,v\); the result is the genuine ball with four specified disk spots. The map supported in \(Y\), extended by the identity across the four spots, is a homeomorphism of its boundary and extends over the ball. Restoring the same two old handles gives a genuine \(C\)-extension of \(f\). Equivalently both twisting curves bound disks in that fixed cut ball. This produces the advertised marked auxiliary identifications under regluing. The original homology is unchanged by the actual boundary Mayer–Vietoris map since \(f_*=I\).

For the gap, use the genuine Farey slope coordinates on \(Y\), obtained from the twofold torus cover of the sphere after capping the four rims by disks branched at their centers. See [Masur–Minsky II, §1.5 and Figure 2, physical PDF pp. 6–7](https://arxiv.org/pdf/math/9807150#page=6). An essential two-and-two curve lifts to two disjoint parallel circles with a primitive slope; each side lifts to an annulus. An actual twist about that curve thus acts on the torus slope coordinates as the square of the corresponding torus transvection. In particular the slope vectors \(p,q\) of \(\alpha,\beta\) are nonparallel since \(\delta\) crosses \(\alpha\). Writing a torus transvection as \(I+p\det(p,\cdot)\) up to the consistent choice of twist sign, the action of \(f\) has trace
\[
                    2+4\det(p,q)^2>2
\]
and determinant one. Its real eigenlines are irrational: a rational eigenline would give a primitive integral eigenvector with integral eigenvalue and reciprocal integral eigenvalue, impossible for this trace. Hence every rational slope orbit tends to an irrational projective slope at each of the two infinite ends.

A bounded-radius Farey ball contains no sequence tending to a finite irrational slope. This follows by induction on the radius. Such a sequence has reduced denominators tending to infinity; choose for each term a neighbor one step nearer the center. Those neighbors cannot be infinity infinitely often because their adjacent denominators would then be one. For finite neighbors \(r/s,p/q\) the actual Farey edge gives \(|r/s-p/q|=1/(|s||q|)\), tending to zero, so the previous ball would contain a sequence with the same irrational limit. The radius-zero starting case is immediate. The eigenlines above are finite in the chosen rational coordinates, since infinity is rational. This proves that \(d_Y(x,f^n z)\) tends to infinity for any fixed Farey slopes \(x,z\).

By the [actual genus-two four-holed-sphere hole bound, §2](poincare-r03-every-actual-incompressible-four-holed-sphere-hole-in-genus-two-has-bounded-disk-projection.md#2-the-four-holed-sphere-of-the-actual-shortest-path), the entire projected original \(A\)- and \(B\)-disk sets are both nonempty and of diameter at most 60. Projection is equivariant for the actual homeomorphism fixing the domain. Choose \(x,z\) in these two original sets. The minimum between the entire transported sets is at least \(d_Y(x,f^n z)-120\). This proves the asserted genuine minimum gap.

## 2. The exact two-rim path graph

The actual four distances of the two old rims to the two named disk sets are unchanged:
\[
 d(\mathcal D(A),u)=d(\mathcal D(B_n),v)=1,\qquad
 d(\mathcal D(A),v)=d(\mathcal D(B_n),u)=2.
\]
The \(B_n\) equalities use that \(f\) fixes both rims, not an unmarked re-identification of the old bank. Any curve geodesic between any actual opposite meridians that contained neither of the two old annular core classes as a vertex would have nonempty projection at every vertex. By [Masur–Minsky II, Theorem 3.1, physical PDF p. 19](https://arxiv.org/pdf/math/9807150#page=19) its projected image has uniformly bounded diameter. Once the genuine minimum exceeds that constant, every such geodesic contains \(u\) or \(v\). Neither can occur in a path of length less than three between the two disk sets, by the four exact distances. The displayed native length-three path remains available, proving exact distance three. In every closest path \(u\) can therefore occur only as the first middle, and \(v\) only as the second.

Take the actual path graph, whose vertices are ordered closest paths on the marked \(\Sigma\), and whose edges change one single vertex. Let \(\mathfrak P_u,\mathfrak P_v\) denote the two original induced subgraphs with first middle \(u\), respectively second middle \(v\). Their maps into the new graph are
\[
 (a',u,w,b')\longmapsto(a',u,f^n w,f^n b'),\qquad
 (a',w,v,b')\longmapsto(a',w,v,f^n b'),
\]
respectively. They preserve genuine disjointness at each consecutive edge and preserve and reflect equality of each variable coordinate, hence are isomorphisms onto induced subgraphs. Each is onto its stipulated new portion: in the first, apply \(f^{-n}\) to the last two entries, and in the second, only to the final entry. These inversions give genuine original length-three paths, which were closest by the original distance assumption. The maps coincide precisely on the intersection with both old rims because \(f^n v=v\). The new graph has no other vertices, and there is no edge between the exclusive parts: those endpoints would differ in both middle entries. This proves the exact union and does not assert that components can be identified using arbitrary paths that leave the two original induced subgraphs.