# Matching capped cusps: a second quotient for the genuine two-leaf genus-four branch

**Candidate pending independent review.** Retain the genuine **two** minimum-three genus-two leaves in the actual same-pairing genus-four branch, with the actual rank-two \(N_{1,2}\) base on both sides, at \(|p|\ge8\). Use [the true capped-leaf group and axis proof](poincare-r03-even-winding-planar-genus-four-capped-leaf-axis-and-amalgam-injection.md), §§1–4, and [the literal minimum-three strip](poincare-r03-three-hit-genus-two-leaf-literal-strip-subgroup-and-cusp-intersection.md), §§1–2. The result below removes the nonisotopy condition in §5 of the first source **when both leaves are physically present**. In the original roster this is the remaining two-leaf part of odd \(|p|=9,11\). No full-twisted-side or winding-six leaf-roster assertion is made.

## 1. Exactly what remains after testing the two actual cusp phases

Use the earlier genuine auxiliary \(\mu\)-cap amalgam \(G=B_A *_K B_B\), \(K=\pi_1\widehat Q\), and the real transverse word \(t=a b\), 
\[
 a=X_A^{\pm1},\qquad b=k_1 X_B^{\pm1}k_2,\qquad k_1,k_2\in K .
\]
Write \(E_i=\langle a_i\rangle\le K\) for its original actual nonseparating side seam in the capped surface; \(X_i^2=a_i\) with orientations chosen appropriately. The preceding true side calculation gives \(K\cap X_iKX_i^{-1}=K\cap X_i^{-1}KX_i=E_i\). For the \(t\)-axis the stabilizers of the two period-orbits of three-edge segments, after conjugating each into its \(K\) registration, are precisely the intersections
\[
 E_A\cap k_1 E_B k_1^{-1},\qquad E_A\cap k_2^{-1} E_B k_2 .
\tag{1}
\]
Indeed the first two-edge stabilizer is fixed by conjugating with \(a\), and conjugating the competing type by the actual \(b^{-1}\) gives \(k_2^{-1}E_Bk_2\); neither \(K\) phase is discarded here.

If either intersection is trivial, **every four-edge segment** of this period-two axis has trivial stabilizer, since it contains one of each three-edge orbit. This is enough for the whole signed four-edge comparison in the earlier §3: a direction-preserving comparison aligned by a power of \(t\) fixes the four-edge segment; a reversing comparison centered on its middle vertex squares to an element fixing the four-edge segment and \(G\) is torsionfree. The same-axis exact translation assertion holds as well. Thus §4 of the earlier proof, using at most three whole shared bands, already injects the capped factors in the power quotient at \(|p|\ge8\).

Assume both intersections in (1) are nontrivial. The literal inclusions \(E_i\le K\) are maximal cyclic: the core is essential simple and nonseparating, hence primitive in abelianization and not a proper power; its hyperbolic surface-group axis has cyclic stabilizer, with no orientation reversal because \(K\) is torsionfree. Consequently the two intersections are equalities of the respective whole subgroups. In particular
\[
 k_1 E_B k_1^{-1}=E_A=k_2^{-1}E_Bk_2,\qquad
 k_1k_2\in N_K(E_A)=E_A .
\tag{2}
\]
The normalizer statement follows from the same surface axis: a preserving element is a translation (no reflections), and the primitive \(a_A\) generates this cyclic subgroup. These are equalities in the actual injected closed-surface subgroup, not in homology, and not assertions that the seams are isotopic rel the old cap discs.

Kill this **actual** class \(a_A\), which also kills \(a_B\) by (2). If \(\bar K=K/\langle\!\langle a_A\rangle\!\rangle\), then
\[
 \bar K=\mathbb Z^2 * \mathbb Z .
\]
This is the capped twice-holed torus lid with its two end discs, giving the genuine torus group, and the stable loop of the real joining annulus. It can also be read as the original cut-at-seam surface HNN with both cuff groups killed, no other relation. On each side
\[
 \bar B_i=B_i/\langle\!\langle a_i\rangle\!\rangle
          = L_i*C_2,\qquad L_i=\pi_1U_i/\langle\!\langle a_i\rangle\!\rangle
\tag{3}
\]
with the nontrivial element \(J_i=\bar X_i\) in the literal \(C_2\) factor. This is an explicitly marked quotient, not a claim that a filled piece with boundary has spherical topology. To obtain a genuine next amalgam we must check the actual edge subgroup \(\bar K\) injects into (3), not merely that its displayed abstract rank is correct.

## 2. The exact capped side subgroup and its transverse comparison

Work in one actual strip mark and suppress the side index. The prior notation is \(v=w^m\), \(m\ge2\), with \(a=vxvx^{-2}\), \(z=x^{-1}\), and the three actual \(S_e\) basis words
\[
 x v^{-1},\quad x^{-1} v x,\quad v x w^u x,\qquad 0<u<m .
\]
In \(L\) the first two are equal, because their quotient is \((zaz^{-1})^{-1}\). Put \(Z=vx\) and \(C=x^3=Z^2\). The actual presentation is
\[
 L=T*_{\langle v\rangle=\langle w^m\rangle}\langle w\rangle,\quad
 T=\langle x,Z\mid Z^2=x^3\rangle,\quad v=Zx^{-1}.
\tag{4}
\]
Here \(C\) is central in \(T\). Conjugate the displayed capped lid subgroup by \(x\) (this leaves \(z=x^{-1}\) unchanged). It is now exactly
\[
 H_0=\langle v,\ Cw^u\rangle .
\tag{5}
\]
Indeed \(x(x^{-1}vx)x^{-1}=v\), and \(x(vxw^ux)x^{-1}=xZw^u=v^{-1}Cw^u\). The two displayed generators commute; the first is infinite and the second is cyclically reduced of length two in (4), because \(C\notin\langle v\rangle\) and \(w^u\notin\langle w^m\rangle\). Thus this is a genuine injected \(\mathbb Z^2\), with no use of unproved boundary incompressibility. The statement \(C\notin\langle v\rangle\) follows from the quotient \(T\to C_3*C_2\) killing \(C\): \(v=Zx^{-1}\) is hyperbolic there, and \(C\) is nonidentity in \(T\) (its integral abelianization maps to 6). Changing both group coordinates by the same conjugation does not alter the physical cuff comparator; one can equivalently apply the inner basis change in the \(L\) free factor of (3).

Let \(E=\langle v\rangle\). In the tree of (4), the subgroup (5) has exactly the axis of \(Cw^u\) as its minimal tree, and \(v\), which commutes with the translator and fixes the based edge, fixes its entire axis. At the based \(T\)-vertex, its two incident edges are \(E\) and \(CE\). The translate by \(z\) passes through the same based \(T\)-vertex, with edges \(zE\) and \(zCE\). These two pairs have no common member: membership would give \(z\in C^\mathbb Z E\), while the quotient \(C_3*C_2\) sends \(z\) to a nonidentity element of order three and all images of \(C^\mathbb Z E\) to powers of the hyperbolic \(v\). Thus the two true lines intersect in exactly that one vertex.

It follows that \(H_0\cap zH_0z^{-1}\subset E\cap zEz^{-1}\). This last intersection is trivial: a nonzero equality of \(v\)-powers under conjugation by \(z\) would, in the free-product tree of \(C_3*C_2\), force the nontrivial order-three \(z\) to preserve the axis of \(v\). An element of order three cannot act nontrivially on a line, and the action has trivial edge stabilizers, so this is impossible. Both signs of \(z\) consequently have trivial such intersection.

Nor can \(H_0 z H_0=H_0 z^{-1}H_0\). If \(h_1 z h_2=z^{-1}\) with \(h_i\in H_0\), then \(z h_2\) sends the based \(T\)-vertex to \(h_1^{-1}\) of it. This image lies on both preceding lines, so is the same vertex. Hence \(h_1,h_2\in E\). The required equality becomes \(v^r x^{-1}v^s=x\) in \(T\), and the true integral abelianization \(x\mapsto2,\ Z\mapsto3,\ v\mapsto1\) gives \(r+s=4\). In \(C_3*C_2\) set \(A=x\), \(B=Z\). If both \(r,s\) are nonnegative, the word \((BA^{-1})^r A^{-1}(BA^{-1})^s\) cannot reduce to \(A\): when \(r\ge1\) its last initial \(A^{-1}\) combines with the center to \(A\), while the remaining alternating factors have length at least \(2(r+s)\); when \(r=0\) there is no combining and the conclusion is immediate. If \(r>0>s\), the center cancels the first \(A\) of \((AB)^{-s}\), leaving the reduced form \((BA^{-1})^r B(AB)^{-s-1}\), of length at least three. If \(r<0<s\), the middle \(BA^{-1}B\) does not cancel (the two nontrivial adjacent-to-middle letters from the negative left block and positive right block are both \(B\)); the full form is reduced and has more than one letter. The remaining possibilities contradict \(r+s=4\). This proves the exact nonsymmetric comparison. In particular no root bounds or generic malnormality of \(H_0\) have been used.

## 3. Actual edge injection, the two real involutions, and the surviving factor

In \(L*C_2\), the true \(\bar K\) on this chart is generated by the actual \(H_0\) and the actual stable comparison \(s=zJ\). After the cuff is killed no residual power occurs, since the only original ambiguity in a chosen annulus span was a genuine cuff power (an actual change of \(H_0\) stems conjugates the whole registration or replaces \(s\) by the same marked normal form with end letters in \(H_0\)). The graph of groups for \(H_0*\langle s\rangle\) has one \(H_0\) vertex and one loop with trivial edge groups; subdivide the loop at a vertex with trivial group. Its two incidences at the \(L\)-vertex give the disjoint coset families \(H_0,H_0z\) by \(z\notin H_0\), and the other two incidences correspond to the two distinct cosets \(1,J\) at the \(C_2\) vertex. Thus no path folds into the tree of \(L*C_2\), which proves the actual \(\bar K\hookrightarrow\bar B_i\). The embedded surface-quotient subtree has one orbit of \(C_2\)-type vertices, whose actual stabilizers in \(\bar K\) are trivial.

Compare this subtree and its translate by \(J\) at the based \(C_2\)-vertex. Their two edges there agree and \(J\) swaps them. At the based \(L\)-end, the incident families are \(H_0,H_0z\) and \(z^{-1}H_0,z^{-1}H_0z\) because \(J(zJ)^{-1}=z^{-1}\), exactly as in the previous uncapped cusp argument. The only common edge is the base edge, from \(H_0\cap z^{-1}H_0z=1\). The two other intersections fail by \(z\notin H_0\), and the final intersection would give the proved false double-coset equality. The other end follows by the actual \(J\) symmetry. Hence the two subtrees meet only along the two-edge path, and their common subgroup fixes its center, where the stabilizer in the embedded \(\bar K\) is trivial. So
\[
                 \bar K\cap J_i\bar K J_i^{-1}=1
\tag{6}
\]
on both actual sides.

By the universal properties of the genuine auxiliary amalgam and of (3),
\[
 G/\langle\!\langle a_A\rangle\!\rangle
     =\bar B_A*_{\bar K}\bar B_B .
\]
The side injections just verified are essential to interpreting its Bass–Serre tree. Relation (2) makes the actual quotient transverse \(\bar t=J_A\,\bar k_1 J_B\bar k_1^{-1}\) up to the already registered conjugacy: both factors are actual nontrivial involutions outside \(\bar K\). It is cyclically reduced of length two, and by (6) all two-edge segments on its axis have trivial pointwise stabilizer. Unlike the preceding torsionfree tree, here there is a **global actual reverser of the axis**, namely \(J_A\), since \(J_A\bar t J_A=\bar t^{-1}\). If two translated axes share a two-edge subsegment, compose their comparer on the right with this actual reverser if needed, then with a power of \(\bar t\) to obtain matching phase (vertex type fixes its even parity). The resulting comparer fixes the two-edge subsegment, hence is the identity. Thus distinct translates share at most one edge, and same-axis directed translations of a given length are uniquely registered by the same stabilizer test.

Finally apply the exact diagram proof of [capped axis, §4](poincare-r03-even-winding-planar-genus-four-capped-leaf-axis-and-amalgam-injection.md), this time with **two** linked bands sufficient to match the full signed compared axis, and hence condemned interior band lengths at most one. The relator circumference is \(2|p|\), so every all-interior relator face has degree at least \(2|p|\ge6\); the identical degree-six part of Dicks's induction applies. This uses no global torsion-free assumption at this step (the exact axis proof used a real reverser instead). It gives both factors in
\[
 \big(\bar B_A*_{\bar K}\bar B_B\big)/\langle\!\langle \bar t^{|p|}\rangle\!\rangle
   =\pi_1(M)/\langle\!\langle \mu,a_A\rangle\!\rangle
\]
as nontrivial injected subgroups. Thus this genuine filling cannot be simply connected. In the named both-leaf chart, the remaining isotopic capped seams cause no exception, but the separate one-full-twisted-side odd branch is not treated.
