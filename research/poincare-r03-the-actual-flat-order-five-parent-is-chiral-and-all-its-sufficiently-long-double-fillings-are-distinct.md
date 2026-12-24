# The actual flat order-five parent is chiral and all its sufficiently long double fillings are distinct

Use the one fixed actual hyperbolic flat-reference two-cusp \(V\), in the genuine signed directions \((\mu,\sigma)\) on the outer and \((\ell,\eta)\) on the inner torus. Every self-homeomorphism of \(V\) preserves its two cusps separately, preserves orientation, and acts on integral homology of its two marked tori by the same sign \(I\) or \(-I\). Thus it fixes every unsigned slope on each genuine cusp.

Let \(L(\alpha,\lambda)^{-2}=\|\alpha\|_o^{-2}+\|\lambda\|_i^{-2}\), for the Euclidean norms on the genuine area-one cusp tori. For **any** two-cusp filling tuples of \(V\) whose total normalized lengths are at least
\[
 D_V=\max\{10.1,\sqrt{2\pi/\operatorname{sys}(V)+58}\},
\]
their closed outputs can be homeomorphic, even after forgetting orientation and the cap marks, only if the two actual tuples agree as unsigned slopes. Every one of these closed outputs is chiral. This concerns both cusp slopes simultaneously long in this exact one parent; it makes no inference about fillings below the length threshold. In particular it is not limited to any particular affine family of integral homology spheres.

## 1. The actual sphere-filling curve fixes the cusps and a primitive line on each

Use the [complete genuine standard-sphere filling curve for this flat \(V\)](poincare-r03-the-explicit-actual-flat-order-five-two-cusp-parent-has-an-exact-standard-sphere-filling-curve.md) and the positive sign convention of the [actual marked presentation](poincare-r03-the-actual-flat-order-five-two-cusp-parent-has-an-exact-marked-two-peripheral-presentation.md). That curve consists precisely of the pairs
\[
                   \lambda=\eta,\qquad |5v-7u|=1,\qquad
                         \alpha=u\mu+v\sigma .
\]
These are known actual spheres, and the converse is about the full set rather than a chosen sequence of fillings. Any self-homeomorphism of the exterior takes the set of genuine sphere tuples to itself because it extends over the corresponding solid tori whenever the associated unsigned meridians are transported. The projection of this set to the inner cusp is the singleton \(\{\eta\}\); its projection to the outer cusp is infinite, containing the primitive tuples \((u,v)=(2+5k,3+7k)\), \(k\in\mathbb Z\). Therefore the cusps cannot be interchanged and the actual inner slope \(\eta\) is preserved. The projective accumulation set of the outer projection consists only of the single line of the primitive slope \(m=5\mu+7\sigma\): the integer solutions up to sign are just that affine line of pairs. The actual outer slope \(m\) is therefore also preserved.

For an orientation-preserving homeomorphism the two peripheral integral matrices have determinant \(+1\), with the respective boundary orientations. Each is the matrix of a self-isometry of the complete finite-volume interior, by [Mostow–Prasad rigidity, Prasad, Theorem B, printed p. 256](https://repository.ias.ac.in/36364/1/36364.pdf#page=2). Indeed the two group automorphisms agree up to conjugation, and the ambiguity in choosing a conjugation back to an actual peripheral group is in its normalizer, which is that abelian full cusp group and acts trivially on it by conjugation. On each preserved cusp a lift of the isometry induces a similarity on a horosphere. It preserves the full translation lattice, so its scale is one and its linear part on the cusp lattice has finite order. A determinant-\(+1\) finite-order matrix preserving a primitive line has an eigenvalue \(+1\) or \(-1\) and the same second eigenvalue, hence is respectively \(I\) or \(-I\) by diagonalizability. The signs are the same on both actual cusps because in \(H_1(V;\mathbb Z)\) the image of \(m\) is \(10\eta\) and the image of \(\eta=-y-t\) is primitive. These claims concern slope actions; no classification of the kernel of the action is needed.

## 2. A reverse would exchange an actual order-five kernel with an absent row

Suppose instead that a self-homeomorphism reverses orientation. It still preserves the two cusps and \(\eta\). Its inner action must have the form
\[
                \eta\longmapsto s\eta,\qquad
                \ell\longmapsto -s\ell+j\eta,\qquad s=\pm1,\quad j\in\mathbb Z .
\]
Here determinant \(-1\) follows from reversing the ambient orientation and preserving the inward side of the genuine inner torus. In the actual presented \(H_1(V;\mathbb Z)=\mathbb Zy\oplus\mathbb Zt\), the two images are \(\ell=-10y\) and \(\eta=-y-t\). The image of \(\ell\) under an integral automorphism is still divisible by ten in this group. Hence \(j\eta\) is divisible by ten, which forces \(10\mid j\) by primitivity of \(\eta\).

The [exhaustive genuine peripheral \(A_5\) census](poincare-r03-the-actual-flat-order-five-parent-has-an-exact-five-row-a5-screen-and-no-finite-hyperbolic-inner-daughter.md) counts **all** epimorphisms of the actual parent before filling, in its fifteen-row table. In particular there are epimorphisms whose inner cyclic image has order five and whose two inner basis words satisfy \(N=L^4\) with \(L\) of order five. There are none with \(N=L\) and \(L\) of order five. For a direct nonempty example of the first row type, the one-line permutations on \(1,\ldots,5\) for \((x,y,t,\mu)\) can be taken as \((23451,31524,12345,51234)\), using the same multiplication as that finite census. They give \(L=23451\) and \(N=51234\). The absence of the second row is in the full unfilled table, not the five-row subset retained for homology-sphere slopes.

Choose an epimorphism of the first type and precompose with the proposed self-homeomorphism. Use the same actual inner basis and a common access; the homeomorphism can conjugate both images by the same element, which does not affect the power comparison. If \(g\) is the chosen original image of \(L\), the new images, up to that common conjugation, are
\[
                           g^{-s+4j}=g^{-s},\qquad
                                 g^{4s}=g^{-s}.
\]
They are equal and still of order five. Precomposition with an automorphism preserves surjectivity, contradicting the absent row. Thus \(V\) admits no reversing self-homeomorphism.

## 3. The two short core circles recover any sufficiently long tuple

At the displayed threshold, [Futer–Purcell–Schleimer, Theorems 7.28–7.29, physical PDF pp. 49–50](https://arxiv.org/pdf/1907.13502#page=49) give the hyperbolic filled metric and identify the two filling cores as the uniquely shortest pair of primitive geodesic components. For two distinct long tuples, a homeomorphism would by Theorem 7.29 restrict after isotopy to a self-homeomorphism of this same drilled \(V\), carrying its two actual unsigned meridians to those of the other tuple. But no cusp can move and no slope at either cusp can move, by §§1–2. The tuples must agree. For one such filling, an orientation-reversing self-homeomorphism would give an orientation-reversing isometry of its closed hyperbolic metric by rigidity. The isometry preserves the exact pair of shortest core geodesics, so its restriction gives a reversing self-homeomorphism of the same \(V\), which was ruled out in §2. This proves chirality at the same threshold without narrowing the allowable directions or imposing any first-homology condition on the fillings.
