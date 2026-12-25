# A genuine genus-two knot with the Phi-twelve mod-two register has a binary-tetrahedral representation at every three-divisible numerator

**R558 — actual genus-two Seifert marking.** Supply an actual knot \(K\) in an oriented integral homology sphere \(Y\), a genuine genus-two Seifert surface, and the true preferred meridian and longitude \((\mu,\lambda)\). Assume its actual symmetrically normalized Alexander polynomial satisfies
\[
                    \Delta_K(t)\equiv t^2+1+t^{-2}\pmod2.
\]
Then the genuine knot group has an \(SU(2)\) representation with **full binary-tetrahedral image**, sending the actual \(\mu\) to an element of order three and the actual \(\lambda\) to \(1\). In particular it descends to an irreducible representation of every actual reduced filling \(n/q\) with \(3\mid n\), including the preferred zero. This requires neither fibredness nor a closed-ambient standard-sphere recognition. The supplied genus-two surface is used in the proof; a mere Laurent-degree-two bound on the Alexander polynomial without such a surface is not substituted for it.

## 1. The actual mod-two cyclic module is a symplectic four-space in its surface marking

Use the actual Seifert surface \(F\), with its true one preferred-longitude boundary. The genuine integral Seifert matrix construction is as in [the marked determinant representation, §1](poincare-r03-an-actual-integral-homology-sphere-knot-with-nonunit-determinant-has-a-binary-dihedral-representation-at-every-four-divisible-numerator.md#1-the-real-metabelian-quotient-and-its-genuine-peripheral-marks). In a real homology basis of \(F\), and the linking-dual basis of the surface cut, the two true face inclusions have matrices \(V,V^{\mathsf T}\), using a consistent column convention. The matrix \(V-V^{\mathsf T}\) is the actual algebraic intersection form on the surface up to the overall orientation sign. Actual cyclic-cover Mayer--Vietoris gives the presentation \(tV-V^{\mathsf T}\) for the integral Alexander module (one may reverse the deck generator to take this convention). Its determinant is the centered actual polynomial multiplied by \(t^2\) up to overall sign, using the four-by-four reciprocal determinant and the normalization at \(1\). In particular our mod-two condition makes the leading coefficient of this determinant one in \(\mathbb F_2\); thus \(\bar V\) is invertible.

Write \(W=H_1(F;\mathbb F_2)\), with its genuine nondegenerate alternating form \(C=\bar V-\bar V^{\mathsf T}\), and identify \(W\) with the mod-two Alexander module by the actual first face inclusion. More explicitly, after reduction modulo two the Laurent presentation identifies the actual module with the vector space of target generators, with deck matrix \(\bar V^{\mathsf T}\bar V^{-1}\). The presentation has no additional linear relations between these generators: it says exactly that \(t\) acts by that invertible matrix, so all Laurent powers reduce to constant vectors and evaluation with this matrix recovers each constant vector. The true first-face marking \(u\mapsto\bar V u\) then transports the action to
\[
                              T=\bar V^{-1}\bar V^{\mathsf T}
\]
on \(W\). The true copy of \(F\) at the cover interface uses this face marking. Using the opposite deck direction replaces \(T\) by its inverse and gives the same stable subspaces below. Since \(\bar V T=\bar V^{\mathsf T}\) and \(T^{\mathsf T}\bar V^{\mathsf T}=\bar V\), one has \(T^{\mathsf T}\bar V T=\bar V\), and transposing shows \(T^{\mathsf T}CT=C\). Its characteristic polynomial over \(\mathbb F_2\) is
\[
                              t^4+t^2+1=(t^2+t+1)^2 .
\]
This follows from the actual presentation determinant and its unit leading coefficient, not from an assumption that this genuine exterior has monodromy.

## 2. An invariant isotropic quotient and its actual projective image

Let \(S=T^*\) act on \(W^*=H^1(F;\mathbb F_2)\) with its induced symplectic form (the actual surface cup pairing). It is symplectic and has the same characteristic polynomial. Put \(Q_0(t)=t^2+t+1\), irreducible over \(\mathbb F_2\). There is an \(S\)-invariant isotropic plane \(I\subset W^*\), and \(S|_I\) has order three and permutes the three nonzero vectors:

* If \(Q_0(S)\ne0\), the minimal polynomial is \(Q_0^2\). A vector not killed by \(Q_0(S)\) has annihilator \(Q_0^2\), so generates the whole four-dimensional space as a cyclic \(\mathbb F_2[t]\)-module. Thus \(\operatorname{im}Q_0(S)=\ker Q_0(S)\) has dimension two. Its image is isotropic: the adjoint of \(Q_0(S)\) is \(Q_0(S^{-1})=S^{-2}Q_0(S)\), so the pairing of any two vectors in its image is zero by \(Q_0(S)^2=0\). Use this image for \(I\).
* If \(Q_0(S)=0\), any nonzero vector and its \(S\)-image span an invariant irreducible plane \(U\). If \(U\) is isotropic use it. Otherwise \(U\) is nondegenerate and \(U^\perp\) is another invariant irreducible plane. Choose an \(S\)-equivariant linear isomorphism \(U\to U^\perp\), possible since both have the same irreducible polynomial. It preserves the two alternating forms: each is the only nonzero alternating form on its two-space over \(\mathbb F_2\). Its diagonal graph inside \(U\oplus U^\perp\) is invariant and isotropic.

In either case restriction to \(I\) of linear evaluation gives a genuine equivariant quotient \(W\to I^*\cong(\mathbb F_2)^2\), with action of order three. Equivalently choose a basis \(\ell_1,\ell_2\) of \(I\) and use \(u\mapsto(\ell_1(u),\ell_2(u))\), where \(\ell_i\) are actual classes on \(F\). The construction in §1 makes this a quotient of the actual mod-two Alexander module with that very surface marking. By the actual abelianization splitting on the true meridian, the genuine metabelian quotient is \(G/G''=(G'/G'')\rtimes\mathbb Z\), where \(G=\pi_1(E(K))\). Composing with the displayed finite quotient and reducing the real meridian action modulo three gives a genuine surjection
\[
                          G\longrightarrow V_4\rtimes C_3 .
\]
It is the rotational tetrahedral group \(A_4\subset SO(3)\): use the three diagonal half-turns about coordinate axes for the nonidentity \(V_4\) elements, and a rotation cyclically permuting those axes for the meridian generator. Either cyclic orientation of that rotation is available. Thus the projective image of the genuine meridian has order three.

## 3. Lift on the genuine exterior and compute the longitude sign

This actual projective representation lifts to \(SU(2)\). Its central lifting obstruction lies in \(H^2(G;\mathbb F_2)\), which injects into \(H^2(E(K);\mathbb F_2)\) by the low-degree universal-cover spectral sequence, since the universal cover is simply connected and has \(H^1=0\). The latter group is zero: the actual integral homology-sphere knot exterior has \(H_1=\mathbb Z\) and \(H_2=0\), so use the universal coefficient sequence. A lift therefore exists, without needing an assumption of exterior asphericity or discarding any genuine closed factor.

All genuine surface loops have meridian degree zero, by normal push-off in its actual collar. Their images under the lift thus lie in the preimage \(Q_8\) of the genuine \(V_4\), with the modulo-center projection on \(H_1(F;\mathbb F_2)\) given by the actual \(\ell_1,\ell_2\) above. Take a symplectic basis of actual based surface loops \(a_1,b_1,a_2,b_2\), with the surface boundary based on its genuine preferred longitude. That boundary is the product of their two commutators up to inversion and conjugacy. In \(Q_8\) the commutator of lifts of \((u_1,u_2),(v_1,v_2)\in V_4\) is \((-1)^{u_1v_2+u_2v_1}\); this follows directly from the quaternion generators and does not depend on the lift signs. Consequently the central sign on the actual boundary word is
\[
        (-1)^{\ \sum_{i=1}^2
          \bigl(\ell_1(a_i)\ell_2(b_i)+\ell_2(a_i)\ell_1(b_i)\bigr)}
              =(-1)^{\langle\ell_1,\ell_2\rangle}=+1 .
\]
Here the exponent is exactly the genuine mod-two intersection pairing in the actual surface marking, zero because \(I\) is isotropic. Thus the actual preferred longitude is killed, not just projected to the identity.

A lift of a projective order-three element has order three or six. If necessary multiply the lift by the actual central sign character \((-1)^{\phi(\cdot)}\), where \(\phi\) is the old meridian degree. This changes the meridian sign, giving order three, and leaves the genuine longitude unchanged. The resulting image is the full preimage of \(A_4\): it surjects onto \(A_4\), and a lift of any nonidentity \(V_4\) element has square \(-1\), so the image contains the center. That preimage is precisely the binary tetrahedral group. The actual filling relation \(\mu^n\lambda^q\) is now killed whenever \(3\mid n\), and the full nonabelian image descends to the genuine filling. No different exterior or different slope mark is used.
