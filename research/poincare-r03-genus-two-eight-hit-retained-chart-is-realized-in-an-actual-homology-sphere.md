# The genus-two eight-hit retained chart has an actual integral-homology-sphere realization

There exists an actual genus-two Heegaard splitting of a closed oriented integral homology sphere with two genuine opposite separating meridians whose rims fill the surface in exactly eight minimal intersections. Drilling the two named solid-torus cores on each side gives a real saturated toral stage in which these actual disks are retained, so the [eight-hit mod-two and branched genus theorem](poincare-r03-genus-two-eight-hit-separating-pair-has-eight-distinct-mod-two-addresses.md), §§1–2 has a genuine manifold input. No claim is made that the original splitting is strongly irreducible, that this actual retained stage is hyperbolic, or that this particular original manifold is simply connected.

## 1. A real filled pair from two actual punctured tori

In each of two actual once-holed tori take two nonparallel disjoint essential proper arcs which cut it to a disk, and replace each by two close disjoint parallel copies. This gives an actual three-disk cut: two parallelism strips and the old remaining disk. The alternating ends of one arc from each bundle, with the real order of each pair reversed at its other end, give the physical endpoint pairing
\[
                    \mu=(5,4,7,6,1,0,3,2)
\]
on the boundary positions \(0,\ldots,7\), as in the cited eight-hit theorem. Glue the two boundary circles by an actual orientation-reversing identification sending \(j\) to \(-j\bmod8\), and call the resulting separating circle \(a\). Rejoin the proper arcs across its actual collar. They give an embedded curve \(b\) transverse to \(a\), not an immersed word: the successive visits from position \(0\) are
\[
                    (0,5,2,7,4,1,6,3),
\]
after which they close, so the actual union is one circle.

Color the faces of either punctured torus by assigning one color to its large complementary disk and the other to the two parallelism disks. At each original boundary interval between consecutive endpoints the color alternates. Reverse the two names on one side if needed so the colors agree when the actual boundary intervals are glued. This supplies a well-defined coloring of the complement of \(b\), with opposite colors on both banks of each of its actual arcs, so the single circle \(b\) separates. The two old curves fill since their actual face pieces are the six disks just described. There is no bigon between them: a genuine bigon in the union would make one of the actual proper arcs of \(b\) in a punctured torus boundary-parallel. Hence the count eight is minimal and both curves are essential.

## 2. Choose the actual solid-torus meridians to make integral homology vanish

Let \(E=H_1(\Sigma;\mathbb Z)\) with its integral intersection form. The two true one-holed tori cut by \(a\) give orthogonal rank-two unimodular symplectic summands. Choose a primitive meridian class in each, and let \(L_A\) be their direct sum, an integral primitive rank-two Lagrangian. To realize this geometrically, cap either one-holed positive surface by its actual scar disk, identify the resulting true boundary torus with a solid-torus boundary with the chosen primitive slope as meridian, and connect the two solid tori by the genuine \(1\)-handle at those two scar disks. Its co-core has the old rim \(a\) under the actual boundary identification. This constructs the \(A\)-handlebody and its actual separated core roster; no abstract free-group word is taken as a disk.

Write \(W_1,W_2\) for the two distinct true rank-two symplectic homology summands from the two punctured sides of \(b\), and \(q:E\to E/L_A\cong\mathbb Z^2\) for the actual quotient. Choose integral bases \((w_{i,1},w_{i,2})\) of the two \(W_i\). Consider the \(2\)-by-\(2\) integer matrix
\[
                 D_{ij}=\det\bigl(q(w_{1,i}),q(w_{2,j})\bigr).
\]
Its entries have greatest common divisor one. To see this, at every prime reduce the marked symplectic splitting and quotient modulo that prime. Each \(W_i\) remains rank two and symplectically nondegenerate (its own integral intersection determinant is one), whereas \(L_A\) remains rank two isotropic because it is a primitive integral Lagrangian. Hence neither \(q(W_i)\) vanishes. Together their images span the two-dimensional quotient. If every cross determinant vanished, a nonzero vector in one image would contain the whole other image in its line; choosing a nonzero vector there would force also the first image into that same line, a contradiction. Thus no prime divides every matrix entry.

Smith normal form now gives primitive integer vectors on the row and column sides with pairing \(1\) under \(D\): use the first row and first column of the two actual unimodular basis changes that make the first Smith entry one. Consequently there are primitive \(x\in W_1\) and \(y\in W_2\) with \(\det(q(x),q(y))=1\) in the chosen quotient basis. Construct the actual \(B\)-handlebody from its own capped punctured tori and these two primitive solid-torus meridians by the same boundary-sum construction, now with the actual joining disk of rim \(b\).

Glue the two genuine handlebodies using their prescribed identifications of the same original surface (choose the side orientations to give the oriented closed union). Its first integral homology is \(E/(L_A+\langle x,y\rangle)=0\) by the actual Heegaard Mayer–Vietoris map and that determinant. Oriented duality gives the other integral homology groups of a sphere. Removing the actual cores of the two boundary-summed solid tori on either side leaves the genuine torus-product compressionbodies retaining \(a\) and \(b\) as their joining rims. Thus this is the claimed actual saturated toral example, and the preceding eight-intersection geometry has not changed under the choice of solid-torus filling slopes.
