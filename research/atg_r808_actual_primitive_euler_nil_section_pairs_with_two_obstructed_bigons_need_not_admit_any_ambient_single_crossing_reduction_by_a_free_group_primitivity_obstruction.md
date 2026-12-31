# Actual obstructed bigons in a primitive Euler Nil bundle can prevent every single-crossing section-pair reduction

R808, 2026-12-31. Standalone actual counterexample. No arbitrary recognition or supplied simply connected surgery is claimed.

**Lemma.** For either primitive Euler sign, there is a genuine pair of section knots whose embedded base projections have algebraic intersection one and exactly three geometric crossings, but which is not ambiently isotopic to any pair of sections with a single base crossing. This holds even after forgetting all peripheral markings.

The obstruction is **nonprimitivity of a lifted knot in a free group of rank two**.

### 1. An intrinsic obstruction

Write the circle bundle as
\[
Z=\frac{[0,1]_x\times T^2_{y,z}}
{(1,y,z)\sim(0,y,z+ey)},\qquad e=\pm1,
\]
with circle coordinates modulo one and bundle projection \((x,y,z)\mapsto(x,y)\).

Take
\[
C_0=\{(x,0,0)\}.
\]

Since \(H_1(Z;\mathbb Z)=\mathbb Z^2\) with coordinates \(x,y\), for any ordered pair whose projected homology classes form a basis there is a unique integral character \(\phi\) satisfying
\[
\phi(C_0)=1,\qquad \phi(C_1)=0.
\]
The corresponding infinite cyclic cover of \(Z-C_0\) is, in our coordinates,
\[
\widetilde X=\mathbb R_x\times
\bigl(T^2_{y,z}-\{(0,0)\}\bigr).
\]
Consequently \(\pi_1(\widetilde X)=F_2\), and \(C_1\) lifts to a closed knot.

Whether its conjugacy class is **primitive** (belongs to a free basis) is independent of lift, basepoint and ambient isotopy of the ordered pair. Indeed the character comes by restriction from the closed manifold Z, not from an arbitrary peripheral choice in the complement. An ambient homeomorphism of the ordered pair takes the intrinsic character to its counterpart, up to sign if the orientations of the actual components are forgotten. It therefore lifts to a homeomorphism of these actual covers. Deck transformations and lifted homeomorphisms induce group isomorphisms, and inversion and conjugation preserve primitivity.

**Every single-crossing section pair passes this primitivity test.** Choose actual base coordinates taking its projected curves to the coordinate circles; this is possible by cutting their once-intersecting standard torus spine and mapping its complementary disk. Trivialize the pulled-back circle bundle over the unrolled \(x\)-cylinder so the first section has \(y=z=0\), by subtracting its actual continuously lifted height along the \(x\)-line. Unrolling gives the same punctured-torus product cover. The second section lies in a single \(x\)-slice as an embedded graph over the \(y\)-circle. It is nonseparating in that punctured torus and hence primitive: a transverse fiber circle meeting it once supplies the other spine generator.

### 2. The actual three-crossing pair

In the base cylindrical chart \(0<x<1\), put
\[
p_1=(1/4,0),\quad p_2=(1/2,0),\quad p_3=(3/4,0).
\]

Construct the oriented embedded circle \(\gamma_1\) from these consecutive arcs, using real lifted \(y\)-coordinates:

* \(A\): the upper semicircle with diameter \(p_1p_2\);
* \(B\): the lower semicircle with diameter \(p_2p_3\);
* \(D\): the polygonal arc through
\[
(3/4,0),\ (3/4,1/4),\
(1/4,3/4),\ (1/4,1).
\]

Reduce \(y\) modulo one and smooth corners preserving the indicated crossings. These arcs have disjoint interiors in the torus: A has x between 1/4 and 1/2 and height at most 1/8; B has x between 1/2 and 3/4 and lifted negative height of absolute value at most 1/8; the central diagonal of D lies in 1/4≤y≤3/4, and its vertical end legs lie at x=3/4 and x=1/4 respectively, disjoint from the interiors of A and B. The endpoints at y=0 and y=1 are identified exactly as specified. The crossing signs against \(y=0\) are \(+,-,+\), and \(A,B\) bound the two ordinary base bigons.

Now define the actual section \(C_1\) over \(\gamma_1\) by prescribing \(z=1/2\) at every crossing and letting the real fiber coordinate **increase by exactly one on each of \(A,B,D\)**. Smooth the parametrization if desired.

This is an embedded knot disjoint from \(C_0\). Both bigons have nonzero relative fiber winding: in their displayed product charts the \(C_0\) height is zero, whereas each corresponding \(C_1\) arc lifts from \(1/2\) to \(3/2\).

### 3. The obstruction survives arbitrary ambient isotopy

Retract the lifted complement onto
\[
F=T^2_{y,z}-\{(0,0)\}
\]
by forgetting \(x\). All three crossings now project to the common basepoint \(p=(0,1/2)\).

Let \(t\) be the positive \(y\)-circle at \(z=1/2\), and let \(a\) be the positive \(z\)-circle at \(y=1/8\), based at \(p\) by the short positive \(y\)-whisker. These freely generate \(\pi_1(F,p)\): their underlying circles meet once and their complementary disk contains the puncture.

The projected arcs represent, respectively,
\[
[A]=a,\qquad
[B]=t^{-1}at,\qquad
[D]=at.
\]

Indeed, \(A\) winds once in the positive-side cylinder, \(B\) once in the negative-side cylinder, and the negative-side fiber generator is the translate \(t^{-1}at\). The last arc crosses the cut cylinder \(0<y<1\) exactly once from its first to its last boundary, with one positive fiber winding, giving \(at\). To check the negative-side generator explicitly, its negative y-whisker differs from the positive whisker across this cut cylinder by the based loop \(t^{-1}\); its fiber loop is freely transported through the puncture-free cylinder, hence is \(t^{-1}at\). The D arc is homotopic relative ends to the positive-side fiber loop followed by the positive y-circle at height 1/2. These identifications follow by straightening in the respective puncture-free open cylinders, keeping the endpoints fixed.

Thus the lifted knot represents
\[
w=a\,t^{-1}a\,t\,a\,t.
\]

Map \(F_2\) onto \(S_3\) by
\[
a\longmapsto(12),\qquad t\longmapsto(23).
\]
Since both images are involutions,
\[
w\longmapsto ((12)(23))^3=1.
\]
Hence \(F_2/\langle\!\langle w\rangle\!\rangle\) admits a nonabelian quotient. But killing a primitive element of \(F_2\) leaves an infinite cyclic group. Therefore \(w\) is not primitive.

This contradicts the necessary single-crossing test of §1. ∎

**Consequence.** The two obstructed bigons cannot always be removed, even by allowing arbitrary ambient isotopy rather than just graph-preserving bigon moves. Transporting marked tubular slopes cannot repair this obstruction, since it already distinguishes the unmarked actual links.

This does not assert that the example satisfies any additional four-braid or simply-connected-filling hypotheses. It isolates a genuine failure of the proposed Nil-pair simplification itself.

The circle bundle quotient here has primitive Euler sign e=±1. Its absolute value one is exactly why the closed integral homology axes are x,y (the bundle fiber dies in H₁ by the usual commutator relation). The constructed section graphs remain in the interior 0<x<1, so the construction and word calculation are literally independent of which Euler sign is chosen. This is a counterexample involving actual embedded ordered pairs, not an algebraic representation of an unverified knot. No claim about the Dehn filling of its complement is made.