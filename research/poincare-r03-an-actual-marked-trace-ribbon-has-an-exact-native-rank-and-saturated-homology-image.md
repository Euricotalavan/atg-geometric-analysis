# An actual marked trace ribbon has an exact native rank and saturated homology image

Let \(L\) be a true connected once-bordered page of genus \(h\ge1\) in an actual sole-joining separating-cap chart, with one real old co-core spot. Suppose its actual returns are in original minimal position and nonempty. Take the connected genuine ribbon neighborhood of the return rose and its old spot, and absorb all actual complementary disks. Call the resulting subsurface \(N\). Write \(u\) for its genus and \(b\) for its number of true frontier rims. Let \(O_1,\ldots,O_t\) be the actual complementary components, of genera \(h_j\), with one specified component meeting the real old \(c_1\)-rim. Let \(e_j\) be the number of true ribbon frontiers on \(O_j\); each is positive and \(\sum_j e_j=b\).

The **actual based trace subgroup** of \(\pi_1(L)\) is precisely the injective group of \(N\), based in its original spot. Its rank is \(2u+b-1\le2h\), and any proper such subgroup has infinite index in \(\pi_1(L)\). The actual \(H_1\)-image is a saturated subgroup of rank \(2u+b-t\), with its integral surface intersection pairing having symplectic rank \(2u\) and boundary radical of rank \(b-t\). All of these quantities use the embedded ribbon and its actual connecting arms; no arbitrary subgroup of a rank-\(2h\) free group is assumed to have these properties.

## 1. The filled native ribbon and its exact index alternatives

As in the [genuine annular criterion](poincare-r03-a-native-nonseparating-annular-return-gives-a-physical-disk-and-a-four-contact-congruence.md), each old return closes to an essential loop through its single actual spot, since a null return would give an old half-spot bigon. A remaining true frontier of \(N\) cannot bound a disk in \(L\): on its complement side that very disk would have been absorbed, and on its ribbon side it would make all original returns null. Thus the connected \(N\) injects into \(L\) by cutting on the true essential frontiers and applying injective-edge surface normal form. Its original rose generates \(\pi_1(N)\), since the only material absorbed was disks on those original frontiers. Both inclusions use the common true spot basepoint, not independently conjugated individual returns.

Every complementary component touches \(N\) because \(L\) is connected, and none is a disk. They all have nonpositive Euler characteristic. Since \(\chi(L)=1-2h\) and \(\chi(N)=1-\operatorname{rank}\pi_1(N)\), this proves the rank bound. The finite-index free group rank formula gives \(1+d(2h-1)\) for any subgroup of index \(d\) in the ambient free group of rank \(2h\). With \(h\ge1\), the bound allows \(d=1\) only. If the rank reaches \(2h\), every true complementary piece is an annulus. This still permits a proper subgroup, since an internal annulus can have two true feet with a genuine transverse stable path outside the ribbon group.

## 2. The actual integral homology and four genus-one page types

Let \(x_e\) denote the boundary class in \(H_1(N;\mathbb Z)\) of each actual frontier, oriented from \(N\). They generate its boundary module with sole relation \(\sum_e x_e=0\), and there is a complementary rank-\(2u\) true handle lattice. The actual dual graph has one ribbon vertex, the \(t\) arm vertices, and its \(b\) labelled frontier edges. It is connected of cycle rank \(b-t\). Mayer–Vietoris gives a cokernel of the actual boundary edge identifications followed by the free group \(H_1\) of this incidence graph, of rank \(b-t\); the resulting abelian extension splits as a group since its quotient is free.

In this cokernel the only additional relations among the \(N\)-boundary classes are
\[
                        \sum_{e\text{ on } O_j}x_e=0
\]
for the true arms. For the inner arms these are simply their oriented boundary sums after the genuine edge identifications. On the outer arm the same boundary sum first eliminates its one old \(c_1\)-rim generator. The remaining sum on that outer group of frontiers already vanishes by the sum on \(N\) and the sums of all the inner arms. Thus all arm sums can be imposed, and only \(t-1\) are new after the \(N\)-relation. Explicitly the final frontier quotient is the direct sum of the free groups \(\mathbb Z^{e_j}/\langle(1,\ldots,1)\rangle\) of ranks \(e_j-1\). No torsion or further relation is introduced. The \(N\)-handle classes and this frontier quotient therefore give its saturated native image of rank \(2u+b-t\): after quotienting by it, all arm handle classes and the true graph cycles are still free. Intersection on the image is the old intrinsic surface intersection on the \(N\)-classes, obtained by pushing off inside the same surface; its \(2u\) handle directions are symplectic and all remaining boundary directions have zero pairing with its whole image. This proves the exact radical assertion.

Euler characteristic in the same physical decomposition gives
\[
                    h=u+\sum_{j=1}^t h_j+(b-t).
\]
If the based subgroup is all of \(\pi_1(L)\), its image has homology rank \(2h\). The two displayed rank identities force all \(h_j=0\) and \(b=t\). There is then only the outer genuine annulus, since any inner arm with one frontier and genus zero would be a disk already absorbed. Conversely that outer collar alone makes \(N\to L\) an actual homotopy equivalence.

In particular for a true once-holed torus page (\(h=1\)) there are exactly four native forms, because the nontrivial filled ribbon has nonpositive Euler characteristic and \(\chi(L)=-1\).

* An annulus with nonseparating core has subgroup rank one and homology image rank one. Its true complementary pair of pants uses both frontiers and the old rim.
* A peripheral annulus has subgroup rank one and homology image rank zero. Its actual complement is the outer annulus and the inner once-holed torus.
* A pair of pants has proper subgroup rank two and homology image rank one. Its two true complementary annuli are the outer one and one inner annulus on two real feet, giving the actual page as the corresponding cyclic HNN enlargement of the native group.
* A once-holed torus has the full page group and homology image rank two. There is only its true outer collar.

These four are a native **page** register at arbitrary contact count. They neither force a particular case nor assert that a two-bank alternating seam is diskbusting solely from the respective page subgroup ranks.
