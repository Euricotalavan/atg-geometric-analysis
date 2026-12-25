# An actual orientation-reversing involution either has a fixed doubling sphere or has two isolated fixed points

Supply a closed connected oriented integral homology three-sphere \(Q\) with a genuine smooth orientation-reversing involution \(\tau\). Exactly one of the following holds:

* The fixed set is a genuine separating sphere. If \(L\) is the actual cap of either side, with its induced orientation, then the true decomposition is \(Q\cong L\#(-L)\) and \(g_{\rm Heg}(Q)=2g_{\rm Heg}(L)\).
* The fixed set consists of exactly two isolated points. If the involution preserves an actual Heegaard level setwise and exchanges the two genuine banks, that level has even genus.

Consequently, when the supplied involution exchanges the banks of an actual genus-three splitting and \(Q\) is \(SU(2)\)-cyclic, \(Q\) is standard. This includes simply connected \(Q\). The argument does not assert anything about occurrence of the involution or exclude the isolated case when it preserves the banks individually.

## 1. A genuine fixed surface is the doubling sphere

In a smooth invariant metric, the differential at an actual fixed point is an orthogonal involution with determinant \(-1\), and local exponential coordinates give precisely its fixed subspace. Its \(+1\) eigenspace thus has dimension two or zero; the fixed components are smoothly embedded closed surfaces or isolated points.

Suppose a connected genuine fixed surface \(F\) is present. It is two-sided and separating: \(H_2(Q;\mathbb F_2)=0\), whereas a connected one-sided or a two-sided nonseparating closed surface has a real mod-two once-crossing loop and hence nonzero class. In the one-sided case, one obtains such a loop by following the two opposed normal sides around a normal-reversing curve, then joining the endpoints by a single transverse interval. The actual reflection on the normal line swaps the two connected real sides. Since it is pointwise the identity on \(F\), everything outside \(F\) is exchanged with the opposite side. There cannot be any other fixed surface or fixed point.

Let \(R\) be one cut side, with genuine boundary \(F\). The actual reflection identifies the other side with \(R\) by the identity on this boundary and with opposite orientation. The genuine Mayer–Vietoris map
\[
           H_1(F;\mathbb Z)\longrightarrow H_1(R;\mathbb Z)\oplus H_1(R;\mathbb Z)
\]
is therefore the signed diagonal of the same inclusion on both sides. It must be surjective because \(H_1(Q)=0\). Since adding the two signed-diagonal coordinates kills the image and surjects onto \(H_1(R)\), this forces \(H_1(R)=0\). Poincaré–Lefschetz duality and universal coefficients then give \(H_2(R,F)\cong H^1(R)=0\). The actual pair sequence makes \(H_1(F)\to H_1(R)\) injective, so \(H_1(F)=0\). The connected orientable \(F\) is thus a sphere.

Capping the actual \(R\) with a genuine ordinary ball gives an integral homology sphere \(L\), and the original is the actual oriented sphere sum \(L\#(-L)\). The genus formula follows from [classical Haken genus additivity](https://msp.org/agt/2001/1-2/agt-v1-n2-p07-p.pdf#page=1). If \(Q\) is \(SU(2)\)-cyclic, so is \(L\), because a representation on that real free-product factor extends trivially across the other factor. In particular if \(Q\) has a supplied genus-at-most-five splitting, \(L\) has genus at most two; the [actual genus-at-most-two \(SU(2)\)-cyclic recognition](poincare-r03-a-genuine-heegaard-genus-at-most-two-su2-cyclic-integral-homology-sphere-is-the-standard-sphere.md) then gives the standard sphere, and so does the real sum. In the irreducible case the sphere conclusion is more direct: the genuine \(F\) bounds a ball, and the reflection exchanges its sides, so both are actual balls.

## 2. An isolated bank swap requires even genus

If there is no fixed surface, every actual fixed point has derivative \(-I\) in the three actual tangent directions and hence local Lefschetz index \(+1\), the sign of \(\det(I-(-I))\). The Lefschetz number on the actual integral homology sphere is \(1-\deg(\tau)=2\), so there are exactly two isolated points. In particular the fixed set could not be empty.

If the actual splitting \(Q=A\cup_S B\) is exchanged, any fixed point belongs to \(S\), since a point in either bank interior is carried to the opposite bank interior. The restriction \(\tau|_S\) is orientation preserving: both the ambient orientation and the normal side are reversed, leaving the tangent orientation preserved. It is nontrivial because its real fixed set is only these two points. The actual smooth quotient surface \(S/\tau\) is orientable, and its two branch points are the actual two fixed points (the restriction of the local \(-I\) to the invariant tangent plane is the order-two disk rotation). Writing \(h\) for its genus, the two-point degree-two surface formula gives
\[
                       2-2g(S)=2(2-2h)-2,\qquad g(S)=2h.
\]
An actual genus-three bank exchange cannot have these isolated fixed points. It is necessarily the fixed-sphere case when an involution as in the statement is supplied. The recognition there uses the genuine quotient-side cap and the lower-genus theorem, not any assertion of general closed recognition.
