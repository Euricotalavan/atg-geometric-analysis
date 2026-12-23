# A recognized spherical cap can have arbitrarily deep actual annular marks

Fix integers \(q\ge2\) and \(D\ge4\). There is a genuine genus-\(q\) Heegaard splitting \(S^3=V\cup_\Sigma W\) in standard \(S^3\), with a named complete disc system \(D_1,\dots,D_q\) in \(V\), such that the connected planar surface
\[
 Q=\overline{\Sigma\setminus\bigcup_{i=1}^q B_i},\qquad
 B_i\text{ a thin actual open annulus about }\partial D_i,
\]
injects in \(W\), and every essential simple closed curve in the true \(Q\), including each cuff, has distance \(>D-1\) from every actual \(W\)-disc in the ambient curve graph. In particular none of the marked annular cores has a geometric primitive dual in \(W\). Their minimum contacts with any such disc can be arbitrarily large, even though the full marked cap is the standard sphere.

## 1. The true sphere and the full sector marking

Use [Minsky–Moriah–Schleimer, *High distance knots*, Theorem 3.1](https://sschleimer.warwick.ac.uk/Maths/2007high_distance.pdf#page=6) with genus \(q\) and distance bound \(D\), in the actual standard \(S^3\). The real knot exterior has splitting \(C\cup_\Sigma W\) of distance \(>D\). Here \(W\) is a handlebody and \(C\) has one actual negative torus (the knot's whole boundary). Thus \(C\) is that actual torus times an interval with \(q-1\) genuine \(1\)-handles on its positive side. Use their actual co-cores as \(D_1,\ldots,D_{q-1}\). The original meridional reattachment puts back the genuine removed solid torus and gives the actual genus-\(q\) handlebody \(V\).

Cut \(V\) along those \(q-1\) co-cores. The result is the original filling solid torus with its torus product collar and \(2(q-1)\) actual disk spots from the handle feet. Pick an actual meridian disk whose boundary misses the spots, by moving a genuine meridian representative off the finitely many embedded disk spots in its same torus isotopy class, then pushing its interior properly into the solid torus. Restoring the other handles makes this disk the genuine \(D_q\), and cutting along all \(q\) disks gives a ball. The whole simultaneous cut on \(\Sigma\) is connected of genus zero with \(2q\) cuff occurrences. In the reverse chart \(V\) is exactly a genuine ball with \(q\) product \(1\)-handle sectors whose lateral annuli are the named banks of \(Q\). Equivalently, cap the \(2q\) actual cuffs of \(Q\) by the sector end disks, and close the sphere with that actual ball. Attached to \(W\) this is the original standard \(S^3\). In particular this is a physical one-side planar cap and not a formal attachment giving only the correct group.

## 2. Uniform marked obstruction, including all cuff slopes

The true \(\partial D_1\) is a disk vertex in the original \(C\), so the exterior splitting distance puts it at distance \(>D\) from all \(W\)-disk vertices. Each essential simple closed curve \(\eta\) carried by \(Q\) is essential on the whole \(\Sigma\). One way to see this, including actual cuff copies, is to reconstruct \(\Sigma\) from the real cut planar surface by adjoining the \(q\) annuli. Their actual cuff groups all inject into \(Q\) and into the annuli, so the surface graph normal form injects \(Q\) into \(\Sigma\). Every \(\eta\) has a representative disjoint from the true annular core \(\partial D_1\), even if the two classes coincide. It therefore has ambient curve-graph distance at most one from that class. For every genuine essential disk \(E\) in \(W\),
\[
              d_\Sigma(\eta,\partial E)> D-1 .
\]
Distance here is on the actual **closed** level \(\Sigma\), not on an abstract four-holed surface and not in a relative graph. In particular the ordinary Loop Theorem in its compact subsurface form gives \(Q\hookrightarrow W\) on fundamental groups: any failure would produce an essential embedded curve on \(Q\) bounding a genuine disk in \(W\), whose boundary is essential on \(\Sigma\) by the preceding injection. It must be a vertex of the very disk set that was separated by the strict distance.

Also \(i_\Sigma(\eta,\partial E)>0\), and [Hempel, *3-Manifolds as Viewed from the Curve Complex*, Lemma 2.1](https://arxiv.org/pdf/math/9712220#page=8) gives
\[
 D-1<d_\Sigma(\eta,\partial E)
       \le 2+2\log_2 i_\Sigma(\eta,\partial E).
\]
Consequently \(i_\Sigma(\eta,\partial E)>2^{(D-3)/2}\), a lower bound for the actual intersection count of any transverse marked representatives. Taking a cuff parallel to \(\partial D_i\) proves the asserted obstruction for every named core. The argument applies to essential **closed** curves carried by \(Q\), not to arbitrary arcs or curves cutting across its annuli.

For \(q=2\) this gives the exact marked four-holed single-cap profile with an already recognized sphere and arbitrarily distant individual banks. It does not construct the required opposite half of the connected-planar rank-three chart, a strong original genus-three splitting, or a counterexample to recognition of the original manifold. The sphere fact alone cannot yield a low-contact move in the fixed marked \(Q\); the missing argument would have to use the opposite side, or allow a move that crosses the prescribed banks.
