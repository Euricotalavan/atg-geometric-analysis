# Killing the actual higher-genus round seam gives a four-word quotient and a compact extension test

Supply an actual strongly irreducible genus-\(g\) Heegaard splitting of an oriented integral homology sphere \(Y\), with \(g\ge3\), and a genuine nonseparating opposite-sign two-contact pair with connected complementary seam \(S\). Keep its genuine exterior \(E\), original meridian \(\mu\), and round longitude \(\sigma\). Write \(H_A,H_B\) for the actual cut-back handlebodies. In each, kill the image of the whole actual seam:
\[
 P_A=\pi_1(H_A)/\langle\!\langle \pi_1(S)\rangle\!\rangle,\qquad
 P_B=\pi_1(H_B)/\langle\!\langle \pi_1(S)\rangle\!\rangle .
\]
These are marked algebraic quotients of the actual banks, not groups of hypothetical closed caps. Their two signed transverse plate marks are denoted \(a_1,a_2\) and \(b_1,b_2\).

Then the original group surjects onto the genuine marked quotient
\[
 Q=(P_A*P_B)/\langle\!\langle a_1b_1a_2b_2\rangle\!\rangle .
\]
If \(P_A\) surjects onto \(\mathbb Z\), every specified representation of \(P_B\) into any compact connected Lie group extends across this actual \(Q\), via the same chosen infinite cyclic quotient of \(P_A\). In particular, a nontrivial finite quotient of \(P_B\) excludes simple connectivity of the original. If the original group is finite, the order of every finite quotient of \(P_B\) divides the order of the original group; this does not assert that the original itself surjects onto that finite quotient. Both conclusions have the symmetric version.

## 1. Recover the exact two-generator bank groups and the four-turn relation

In the [actual opposite-two-contact box construction](poincare-r03-an-actual-opposite-two-contact-pair-recovers-its-two-marked-round-handle-banks.md#2-reverse-the-two-real-box-attachments-keeping-the-physical-words), the two product boxes are local. In the supplied connected higher-genus chart the complementary surface \(S\) has genus \(g-3\) and four boundary circles, and the actual cut-back banks have genus \(g-1\). Their true boundary complements of \(S\) consist of their two actual foot annuli. The actual exterior is \(H_A\cup_S H_B\) with its indicated four alternating boundary annuli. Choose a common basepoint and end paths in the connected actual \(S\). Killing its group in this true van Kampen pushout gives \(P_A*P_B\).

In either bank, collapsing the entire actual \(S\) on its boundary leaves one vertex and two annulus crossing generators. This follows, for each annulus, by collapsing its two ends to the same basepoint and using the product circle and interval: the fibre circle already lies in one end and is killed, and the transverse interval produces one loop. Equivalently the actual boundary maps to a bouquet of two circles, collapsing \(S\) and using the transverse interval direction in each old annulus; the oriented foot circle is the regular-point preimage on that bouquet edge. A genuine complete meridian disk system of the cut-back bank then yields the exact \((g-1)\) relators: read each actual meridian rim against the two actual oriented foot circle preimages. The signed crossing words are taken before free reduction. Attaching those exact meridian disks to the boundary and capping its cut sphere recovers that same handlebody, so these are all the relations defining its two-generator \(P_A\) or \(P_B\). No coordinate change or unmarked torsion relation has been inserted.

The original meridian has one transverse lap in the true four-annulus boundary. Start it at a real corner based through \(S\), and orient each of the four crossing generators in its direction. Its based image in \(P_A*P_B\) is \(a_1b_1a_2b_2\), since all intermediate paths in the real \(S\) have become trivial. Any longitudinal portions of the torus path also disappear: the true \(\sigma\) is represented by a genuine seam boundary circle. Killing the true meridian restores \(Y\); the displayed group \(Q\) is therefore its quotient. This does not require that any of the four surviving turns be nontrivial in its own \(P_i\).

There is also an exact integral locator for the cyclic hypothesis. Abelianizing the actual seam-killed exterior gives
\[
 H_1(P_A;\mathbb Z)\oplus H_1(P_B;\mathbb Z)
 \ \cong\ H_1(E;\mathbb Z)/\operatorname{im}\bigl(H_1(S;\mathbb Z)\to H_1(E;\mathbb Z)\bigr).
\]
Here \(H_1(E;\mathbb Z)=\mathbb Z\) because \(E\) is the exterior of the genuine round core knot in the integral homology sphere. Thus either both marked abelianizations are finite cyclic of coprime orders (including order one), or exactly one is \(\mathbb Z\) and the other is zero. The latter happens exactly when **all actual seam cycles** have zero degree in \(H_1(E)\). In genus three the four seam boundary circles generate its homology, so this agrees with the preferred-zero condition for \(\sigma\). In higher genus the interior seam cycles are additional tests; zero degree of the single longitude is only necessary here.

## 2. The group-only compact extension, with the same actual signed turns

Suppose the specified epimorphism \(P_A\to\mathbb Z\) sends the actual oriented plate entries \(a_1,a_2\) to \(u,v\). The abelianization of \(Q\) is zero because \(Q\) is a quotient of the integral homology-sphere group. Map \(P_A*P_B\) onto \(\mathbb Z\) using this epimorphism and killing \(P_B\). Imposing the actual meridional relation gives a surjection \(Q\to\mathbb Z/(u+v)\). Therefore
\[
 u+v=\pm1 .
\]

Let \(K\) be a compact connected Lie group and let \(\rho:P_B\to K\) be the specified representation. Put \(B_i=\rho(b_i)\). The map
\[
 F:K\longrightarrow K,\qquad T\longmapsto T^{u}B_1T^{v}B_2
\]
is homotopic to \(T\mapsto T^{u+v}\), by moving the two fixed elements independently to the identity along paths in \(K\). By the signed sum this last map is the identity or inversion, a homeomorphism of the connected orientable closed manifold \(K\); orientability follows from translation of an orientation at the identity. Consequently \(F\) has nonzero degree and is onto. For the trivial zero-dimensional connected group this is immediate. Choose \(T\) with \(F(T)=1\), and send \(m\in\mathbb Z\) to \(T^m\). This extends the prescribed \(\rho\) via the marked \(P_A\) quotient and kills the literal relation \(a_1b_1a_2b_2\), so it is the required representation of \(Q\). Pulling it back gives a representation of the unchanged original group with the same marked \(P_B\) image in the quotient.

For a given finite quotient \(F_B\) of \(P_B\), compose with its faithful regular unitary representation in \(U(|F_B|)\), a compact connected Lie group. The constructed original image then contains the prescribed subgroup isomorphic to \(F_B\). If the original group is finite, the image order divides its order and the subgroup order divides the image order. If its group is trivial, \(F_B\) had to be trivial. These are necessary restrictions only; no assertion is made about a finite quotient existing, about the occurrence of a zero seam-degree chart, or about simple connectivity from failure to find a representation.
