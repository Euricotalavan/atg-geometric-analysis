# An actual fixed-point-free invariant subsurface of a branched-sphere double has an exact boundary orbit register

**R597/598 — portable actual subsurface constraint, independent of compressibility or occurrence.** Supply an actual connected marked double \(T\to S^2\) of an oriented sphere, branched at \(2g+2\) genuine simple marks, with its true positive deck involution \(\tau\). Suppose \(U\subset T\) is a genuine compact connected invariant subsurface, of genus \(h\) and \(b\) boundary components, disjoint from the actual deck fixed set. Let \(f\) count its actual boundary circles preserved individually by \(\tau\). Then
\[
                                 f=2h+2 ,
\]
and \(U/\tau\) is an actual planar surface with \((b+f)/2\) boundary components. The induced action on the homology of the surface obtained by capping all actual \(U\)-boundary circles by auxiliary disks is \(-I\). This is a statement about the actual boundary topology, not injection of a subsurface into an arbitrary three-dimensional bank.

For the narrow invariant rim graph neighborhood in [the actual simultaneous exterior deck-mate theorem](poincare-r03-actual-simultaneously-compressible-exterior-deck-mates-in-a-minimum-double-failure-must-intersect-at-least-six-times.md), if the two actual distinct exchanged transverse geodesics meet \(2r>0\) times, then this gives the exact additional restrictions
\[
              b=2r+2-2h,\qquad
              f=2h+2,\qquad
              h\le\lfloor r/2\rfloor,\qquad
              |\pi_0(\partial(U/\tau))|=r+2 .
\]
The first general subsurface statement requires no supplied compression disks or minimum failure; the application concerns the marked graph neighborhood only. No existence of a common actual exterior compression class follows.

## Proof

The ambient actual deck acts by \(-I\) on \(H_1(T;\mathbb Q)\): the rational invariants under the genuine order-two action are the homology of its sphere quotient, by equivariant triangulation and averaging (use invariant subdivisions so that stabilizers of simplices fix them pointwise, and average rational cochains to identify quotient cohomology with invariants). There is no invariant degree-one homology, and the involution has only eigenvalues \(+1,-1\). This argument does not require a free action on all of \(T\).

Write \(j:H_1(U;\mathbb Q)\to H_1(T;\mathbb Q)\) for the actual inclusion and \(R\) for the radical of the algebraic intersection form on \(H_1(U;\mathbb Q)\). For this connected compact orientable surface the radical is exactly the span of its boundary classes (cut into the usual handle pairs and boundary generators, or cap by disks and apply surface duality). Algebraic intersection of cycles in \(U\) agrees with that of the corresponding cycles in \(T\), using identical ambient orientation. Therefore if \(j(x)=0\), then \(x\) pairs trivially with every class in \(H_1(U;\mathbb Q)\), and \(x\in R\). Thus \(\ker j\subset R\). We do not infer that \(j\) is injective, nor that each boundary class dies in \(T\). For every \(x\), however, the genuine compatibility of the involutions gives
\[
                     j(\tau_*x+x)=(-I+I)j(x)=0,
\]
so \(\tau_*x+x\in R\). Hence the induced actual action on \(H_1(U;\mathbb Q)/R\) is \(-I\).

Now cap the actual boundary circles of \(U\) by **auxiliary surface disks**, using the actual deck boundary maps. At an exchanged pair use two center-preserving disk extensions inverse to one another. At each individually preserved boundary circle the actual deck restriction is a free orientation-preserving involution of that circle (it preserves the oriented surface \(U\) and its boundary side). Such a circle action is conjugate to the half-turn: map one arc from a point to its translate monotonically onto a semicircle and extend by the action to the other arc. Extend across its actual auxiliary disk by the conjugate half-turn, with one fixed center. These choices extend the deck to a genuine orientation-preserving order-two action on a closed orientable auxiliary surface \(\bar U\) of genus \(h\). It has exactly \(f\) fixed centers, all with the ordinary simple degree-two local rotation models; there are no fixed points in the retained old \(U\) by hypothesis and none in exchanged caps. The actual homology of this closed surface is \(H_1(U;\mathbb Q)/R\) by the ordinary disk attachment sequence, compatibly with the action, so the actual extended action is \(-I\) on it. The same rational invariant-cochain argument as above shows \(H_1(\bar U/\tau;\mathbb Q)=0\). The genuine quotient is a known oriented surface (the only nonfree local charts are the auxiliary half-turn centers), necessarily a sphere by ordinary surface classification. The true degree-two branching Euler formula consequently reads
\[
                       2-2h=2\chi(\bar U/\tau)-f=4-f .
\]
This proves \(f=2h+2\). The quotient of the real retained \(U\) is the sphere quotient with one auxiliary open disk removed for each boundary-circle orbit (one ordinary disk at an exchanged pair, one simple branched disk at an invariant rim). Thus it is an actual planar surface with \((b+f)/2\) boundary circles. These auxiliary disk operations assert no corresponding embedded disks in the old three-manifold.

Finally in the supplied graph-neighborhood application the genuine exchanged geodesics miss all fixed points: at a fixed point their tangent lines would agree under the derivative \(-I\) of the actual simple surface branch chart, so uniqueness of geodesics would make them equal. A sufficiently narrow genuine invariant neighborhood is free. Their graph has \(2r\) vertices and \(4r\) edges and is connected, so \(\chi(U)=-2r\). Hence \(2-2h-b=-2r\), giving \(b=2r+2-2h\). Since \(f\le b\), the proved \(f=2h+2\) gives \(h\le r/2\), and substituting both formulas gives exactly \(r+2\) actual quotient rims. \(\square\)
