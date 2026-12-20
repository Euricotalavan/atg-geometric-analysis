# R20 — A genus-two seam-slide test with and without trivial fundamental group

**Status.** An explicit controlled family and manual embedded-move proof, with independent geometric review. Not a general reduction theorem, a novelty claim for disk slides, or a Lean verification.

## The inputs

Write a genus-two handlebody \(A\) as a boundary connected sum of two solid tori, with separating disk \(s\) (also write \(s\) for its boundary). Its boundary cut along \(s\) is the union of punctured tori \(T_L,T_R\). Orient the longitude–meridian coordinates on both tori so they give the chosen surface orientation. Let \(a,b\) be their longitudinal generators for \(\pi_1(A)\).

Take integers \(p,q\ge2\), \(p\ne q\). In the capped left torus use the two oriented slopes \((p,1),(p+1,1)\); on the right use \((-q,1),(-q-1,1)\). Realize each pair by straight lines through a common point in a flat square torus. The determinants are \(-1,+1\), respectively, so the pairs meet once. Removing a small neighborhood of each intersection leaves two disjoint colored proper arcs on each side. The four endpoints alternate. Match each exit to the other torus's entry of the same color. This matching reverses the oriented boundary order: at a removed crossing the two oriented directions have opposite handedness on the two sides, and swapping both starts with ends is a cyclic half-turn of the four endpoints. Thus an orientation-reversing boundary gluing realizes it and preserves the interpretation of the seam as the boundary of a separating disk of \(A\). After gluing and smoothing there are two disjoint oriented loops \(\beta_1,\beta_2\).

Using paths in that separating disk for the basepoint transport, the words represented by the loops in \(\pi_1(A)\) are, up to conjugacy,
\[
r_1=a^p b^{-q},\qquad r_2=a^{p+1}b^{-q-1}.
\]
Their projected homology classes have determinant \(q-p\ne0\), so the two surface homology classes are independent. To check they cut the surface into one component, take the graph whose vertices are the cut components and whose edges are the two cut curves. It is connected since the surface was connected. If it had more than one vertex, the oriented boundary of a component incident to an edge to another component would give a nonzero signed combination of the two curves equal to zero in homology. This is impossible. The single cut component is therefore a sphere with four holes. To obtain the other handlebody \(B\), cap these holes by disks, fill the resulting sphere by a ball, then identify the disks in the two prescribed pairs, or equivalently add two handles. The disks of the gluing become the complete B-side meridian system. In particular the resulting manifold \(M_{p,q}\) is a genuine Heegaard input and is not assumed to be a sphere.

Neither original B-meridian is primitive in \(\pi_1(A)\): killing \(r_1\) leaves a group surjecting onto the nonabelian free product \(C_p*C_q\); killing \(r_2\) likewise surjects onto \(C_{p+1}*C_{q+1}\). Killing a primitive element in \(F_2\) would instead leave the infinite cyclic group.

## An embedded move for the family

On the seam take the open subarc between the two crossings entering \(T_L\). They are consecutive and the arc avoids both curves in its interior. Slide \(\beta_2\) over a parallel copy of \(\beta_1\) along a narrow strip there. Both crossings enter \(T_L\), so the two edges of the strip connect left side to left side and right side to right side; following \(\beta_2\) forward now traverses the added copy of \(\beta_1\) backward. The seam and the basepaths lie in the separating disk in \(A\), so this gives the conjugacy class of \(r_2r_1^{-1}\), cyclically reducing to \(ab^{-1}\). Cutting along the seam shows one arc in each torus, which after capping has slope difference \((1,0)\) on the left and \((-1,0)\) on the right, with the chosen orientation.

A left A-side meridian meeting the new \(\beta_2\) once can be exhibited without invoking the primitive-curve theorem. Cut the left punctured torus along the new longitudinal arc. The result is an annulus. Join the two copies of one interior point of the cut by an arc in the annulus, then reglue, giving a simple curve meeting the longitudinal arc once. In the capped torus its slope, after orienting it, is \((k,1)\). A twist about a closed longitudinal curve disjoint from the cut arc (parallel to the annulus core) changes \(k\) by a unit, and preserves the single intersection. Choose the power that yields slope \((0,1)\); this essential curve is isotopic to the solid torus meridian and bounds an A-side disk. Hence there is an actual genus-two destabilizing pair after this single seam slide. It is not a claim about a pair in the original displayed systems.

The Heegaard presentation also gives
\[
\pi_1(M_{p,q})=\langle a,b\mid a^p=b^q,\ a^{p+1}=b^{q+1}\rangle
\cong \mathbb Z/|q-p|\mathbb Z.
\]
Indeed \(a a^p=b b^q\) forces \(a=b\) after cancelling the common power on the right. After destabilization the remaining genus-one diagram has meridian determinant of absolute value \(|q-p|\) (the usual genus-one presentation). Thus \(\pi_1=1\) forces the remaining meridians to meet once up to isotopy, and a second destabilization gives the standard genus-zero diagram. The first move did not need that hypothesis. For \((p,q)=(2,3)\), the group is trivial but neither original B-meridian is primitive. For \((p,q)=(2,4)\), the very same first move exists and the residual determinant is \(2\), so that second cancellation on the torus is unavailable.

## Relation to the selected local rule

This family tests an embedded positive branch and a negative control for the residual step. It disproves only the claim that triviality forces a primitive word in an arbitrary *chosen B-side system*; it does not disprove a move after a slide, or rule out a candidate in the original A-side system. The classical primitive-curve criterion ([Cho–Koda–Lee, Lemma 3.1, citing Gordon](https://top.jbnu.ac.kr/CrossEditor/binary/files/000007/primitive_revision.pdf#page=4)) is a separate way to get an opposite-side disk once there is a primitive word. Likewise returning-arc surgery for a cut system is classical ([Hensel, §2.2, Lemma 2.1](https://arxiv.org/pdf/1901.04387#page=4)). The experiment does not resolve how to find an initial embedded move from simple connectivity on unrestricted diagrams.

## Relation to the established diagram literature

[Osborne, *The simplest closed 3-manifolds*, pp. 490–491](https://msp.org/pjm/1978/74-2/pjm-v74-n2-p19-s.pdf#page=12) already gives the R–R diagram presentation family and explicitly identifies the (p,q)=(2,3) example (up to inverting a generator) as a spine of the three-sphere. Our use of it is a replay control for the indicated embedded moves, not a claim to a new sphere, a new diagram class, or priority over the R–R methods.
