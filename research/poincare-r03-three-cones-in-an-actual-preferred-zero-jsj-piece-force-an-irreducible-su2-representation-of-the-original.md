# Three cones in an actual preferred-zero JSJ piece force an irreducible \(SU(2)\) representation of the original

Let \(c\) be an actual knot in an oriented integral homology sphere \(Y\). Supply an actual preferred-zero filling \(Z=Y_0(c)\) that is irreducible and not Seifert fibred and contains a genuine nonseparating injected torus. These hypotheses hold for the [actual genus-three rank-one one-cuff preferred-zero filling](poincare-r03-the-actual-genus-three-rank-one-one-cuff-preferred-zero-filling-has-a-nonempty-jsj-and-two-marked-free-generators.md).

If even one actual Seifert piece of the minimal torus JSJ decomposition of \(Z\) has at least three genuine exceptional fibres, then the actual original \(\pi_1(Y)\) has a nontrivial, and hence irreducible, \(SU(2)\) representation. In particular for an \(SU(2)\)-cyclic original every actual Seifert JSJ piece of this actual zero filling has at most two exceptional fibres, with planar base and coprime orders when there are two. This does not force such a piece or the supplied chart to exist.

## 1. A prescribed nontrivial projective image on the actual vertex

The [actual JSJ cycle theorem](poincare-r03-a-nonseparating-torus-in-an-actual-integral-rank-one-jsj-manifold-forces-one-canonical-cycle.md) gives a planar orientable base for each genuine Seifert vertex and a surjection from its actual quotient by all boundary torus groups onto the orbifold group of the capped base \(S^2\). Let \(p,q,r\ge 2\) be the orders of any three genuine exceptional fibres in the selected vertex. Kill the other actual cone generators. The resulting quotient has the ordinary presentation
\[
   \langle A_0,B_0,C_0\mid A_0^p=B_0^q=C_0^r=A_0B_0C_0=1\rangle .
\]
No faithfulness of a representation of this quotient is required.

For a chosen order \(m\ge2\) put \(\theta_m=\pi\lfloor m/2\rfloor/m\), so \(\pi/3\le\theta_m\le\pi/2\). Write \(\alpha,\beta,\gamma\) for the three corresponding angles. Strictly,
\[
     |\alpha-\beta|\le\pi/6<\gamma\le \pi/2<2\pi/3
         \le\alpha+\beta\le\pi .
\]
View \(SU(2)\) as the unit quaternions. Take \(A=\cos\alpha+i\sin\alpha\) and \(B=\cos\beta+\mathbf{j}\sin\beta\), where the unit imaginary quaternion \(\mathbf{j}\) is chosen to have the specified scalar product with \(i\). The scalar part of \(AB\) is
\[
               \cos\alpha\cos\beta-(i\cdot\mathbf{j})\sin\alpha\sin\beta .
\]
The strict inequalities let it take the value \(\cos\gamma\) with \(-1<i\cdot\mathbf{j}<1\). Put \(C=(AB)^{-1}\); it has the same angle \(\gamma\). These matrices satisfy \(ABC=I\), and \(A^p,B^q,C^r\in\{I,-I\}\) since the multiples \(p\alpha,q\beta,r\gamma\) are integral multiples of \(\pi\). None projects to the identity since none has angle zero or \(\pi\). Thus their projections give a genuine nontrivial representation of the actual capped orbifold group into \(SO(3)=SU(2)/\{\pm I\}\), even if one or more of the orders is even. The construction claims only order dividing its marked cone order, not faithful cone orders.

## 2. The actual lift is an original representation

Prescribe this projective image on the selected true capped vertex and the trivial image on every other vertex. Apply the [actual unit-exponent word transfer, §§1–2](poincare-r03-actual-capped-jsj-vertex-quotients-survive-a-genuine-unit-exponent-meridian-word-as-finite-subgroups.md) in the compact connected Lie group \(SO(3)\). The actual common trace follows from killing the original meridian and preferred longitude; its graph generator has meridional exponent \(\pm1\). Thus the transferred representation \(\pi_1(Y)\to SO(3)\) is an actual representation of the old original, nontrivial because it preserves the chosen nontrivial vertex image in that common trace.

The obstruction to lifting it through \(SU(2)\to SO(3)\) is the pulled-back central-extension class in \(H^2(\pi_1(Y);\mathbb Z/2)\). The map to \(H^2(Y;\mathbb Z/2)\) is injective: a \(K(\pi_1(Y),1)\) can be built from the actual connected CW complex of \(Y\) by attaching cells of dimension at least three, so the relative cohomology in degree two vanishes. Since \(Y\) is an integral homology sphere, its latter cohomology group is zero. The nontrivial projective representation therefore has a genuine \(SU(2)\) lift of the original group. A reducible unitary two-dimensional representation preserves an orthogonal splitting and is conjugate into the diagonal torus. Its image would be abelian, hence trivial for the perfect \(\pi_1(Y)\). The actual lift here projects nontrivially, so is irreducible. This excludes every actual three-cone vertex under \(SU(2)\)-cyclicity without any finite-group recognition.
