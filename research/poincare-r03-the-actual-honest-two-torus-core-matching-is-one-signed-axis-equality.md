# The actual honest two-torus core match is one signed axis equality

Keep a genuine transferred genus-three chart \(M=V\cup H\) from a real old nonseparating disk, and its real old-level knot \(K\) from a separating rim \(c\) placed between the two true labelled scars. Use its actual exterior \(E\), meridian \(\mu\), preferred longitude \(\lambda\), and true preferred zero \(Y_0=W\cup R\) along the two marked torus seams \(T_+,T_-\), with \(W=V[c]\), \(R=H[c]\). Let \(\rho_W,\rho_R\) be any supplied **honest** \(SU(2)\) block homomorphisms whose two respective restrictions to each marked torus group are conjugate. Fix those block classes. The following tests exactly when an honest representation with these fixed block restrictions can kill the **actual** original meridian. In the two-circle case it is one oriented axis equality, and its deviation gives the exact minimum angular distance of the physical core image from the center. No side is assumed to be a chosen product or cable, and no compatible block pair, sign change, or core match is asserted to exist.

## 1. The two actual transports and every allowed core value

Use the actual peripheral/co-core marking of [the true preferred-zero core, §1](poincare-r03-the-actual-preferred-zero-core-crosses-both-old-seams-once-and-marks-the-product-hnn-relator.md#1-the-two-real-half-handles-and-their-drilled-recovery). In the genuine surgery tube choose its meridian to be the actual \(\lambda\) and its parallel longitude to be the actual \(\mu\). The core \(J\) is consequently the image of \(\mu\) in \(Y_0\). It crosses each actual torus exactly once and its two proper arcs are the genuine block co-cores. Root the \(W\)-frame at the endpoint on \(T_-\) and the \(R\)-frame at the endpoint on \(T_+\), using those same actual arcs as the access paths to the other port. The edge from \(W\) to \(R\) across \(T_+\) consists of the true \(W\)-arc followed by its actual crossing (with a short collar if a separate basepoint is used), and the edge back across \(T_-\) uses the true reversed \(R\)-arc and the other actual crossing. Their circuit is precisely the based \(J\), not an arbitrary stable loop with the same homology. All based torus inclusions below use those two genuine accesses. This only uses the physical marking from §1 of that source, not its extra product hypothesis for a one-vertex HNN presentation.

Write \(U:W\to R\) and \(V:R\to W\) for any choices of honest matrices intertwining the respective marked torus homomorphisms across those two edges. Use matrix composition from right to left, so the actual \(J\) has matrix \(Q=VU\) for these choices. Put
\[
 C_+=Z_{SU(2)}\bigl(\rho_W(\pi_1(T_+))\bigr),\qquad
 C_-=Z_{SU(2)}\bigl(\rho_R(\pi_1(T_-))\bigr),
\]
with the displayed inclusions into the corresponding origin block taken in the actual based coordinates. The other intertwiners are exactly \(Uu,\ Vv\) with \(u\in C_+\), \(v\in C_-\). Indeed the difference of two solutions in a fixed edge is precisely multiplication on the right by the centralizer of its origin homomorphism. The two edge choices are independent: van Kampen on the two genuine gluing collars says that the two intertwining equations are exactly the groupoid relations with fixed vertex homomorphisms. Rooting gives an ordinary based representation; conversely any representation with the specified block conjugacy classes can be conjugated into the two fixed object frames before reading the transports. This groupoid argument also applies if a particular torus inclusion fails to inject.

Hence the **exact** set of the physical core matrices in these fixed frames is
\[
       \{VvUu:\ v\in C_-,\ u\in C_+\}
          = Q\,(U^{-1}C_-U)\,C_+ .
\]
The two factors refer to the two different physical seams; conjugation by the actual intervening edge is essential. If either true torus image is central in \(SU(2)\), its centralizer is all of \(SU(2)\), so this set is all of \(SU(2)\) and includes the identity. Otherwise each torus image, being abelian and containing a noncentral matrix, lies in exactly one rotation circle, which is its full centralizer. In that case identify \(SU(2)\) with the unit quaternions and choose unit imaginary axes \(a,b\) so that \(U^{-1}C_-U=C_a\) and \(C_+=C_b\), where \(C_x=\{\cos t+x\sin t:t\in\mathbb R\}\). Each axis sign may be chosen arbitrarily, but use the same chosen directions in the two terms below.

## 2. Exact scalar test and minimum physical core angle

Write \(\operatorname{Ad}_q(x)=qxq^{-1}\) on the unit imaginary sphere. For any \(T\in SU(2)\) one has
\[
     T\in C_a C_b
     \quad\Longleftrightarrow\quad
     \langle a,\operatorname{Ad}_T b\rangle=\langle a,b\rangle .
\]
Indeed \(C_b\) fixes \(b\), and \(C_a\) acts by all rotations about \(a\), so the image of \(b\) under \(C_a C_b\) is exactly the latitude of \(b\) about \(a\), including its point-valued polar degeneracy. Conversely when the displayed values agree, choose \(A\in C_a\) carrying \(b\) to \(\operatorname{Ad}_T b\). Then \(A^{-1}T\) fixes \(b\), so belongs to \(C_b\). It follows that killing the physical core is possible **if and only if**
\[
       \boxed{\ \langle a,\operatorname{Ad}_{Q^{-1}} b\rangle
                                =\langle a,b\rangle\ } .
\]
The equivalent signed dot-product equality is unaffected by reversing either axis in both terms. It is not a condition on unbased meridian traces separately.

For an exact nonzero-gap version put \(\theta=\arccos\langle a,b\rangle\), \(\phi=\arccos\langle a,\operatorname{Ad}_{Q^{-1}}b\rangle\) in \([0,\pi]\). Equip \(SU(2)\) with its unit quaternion angular metric, so distance to \(\{I,-I\}\) is \(\arccos(|\operatorname{tr}|/2)\). Then
\[
       \min_{S\in C_aC_b}d(QS,\{I,-I\})=\frac{|\phi-\theta|}{2}.
\]
In fact \(d(QS,\{I,-I\})=d(S,\{Q^{-1},-Q^{-1}\})\) by unit-quaternion left invariance. The spherical displacement of \(b\) under the corresponding difference rotation is at most twice this distance. The possible \(\operatorname{Ad}_S b\) lie on the latitude at polar angle \(\theta\), whose spherical distance from \(\operatorname{Ad}_{Q^{-1}}b\) is \(|\phi-\theta|\); this yields the lower bound. For equality choose an actual point of that latitude realizing this shortest spherical distance, and a minimal rotation taking it to \(\operatorname{Ad}_{Q^{-1}}b\) (if antipodal take any shortest half-turn). Lift the rotation by a quaternion \(B\) at half its rotation angle from \(I\). Then \(S=B^{-1}Q^{-1}\) carries \(b\) to the chosen latitude, hence \(S\in C_aC_b\), and \(QS=QB^{-1}Q^{-1}\) attains the bound. This also covers parallel axes without assuming transverse tori. At zero gap the product contains both signs of a core matrix, since both centralizer factors contain \(-I\); equivalently the actual old meridian-degree sign character of \(Y_0\) changes the core sign and fixes both block restrictions.

All representations here are honest representations of the actual \(Y_0\), so their pullbacks to \(E\) kill the true \(\lambda\) with value \(+I\). Since the actual original \(M\) is the true \(\mu\)-filling of \(E\), a zero-gap match gives a representation of that actual original, also killing the \(K\)-class represented there by the named longitude. If one supplied block image is nontrivial, the obtained original representation is nontrivial, since factoring through the actual common quotient does not change those image matrices. Conversely a representation of the original killing this true longitude and realizing the given block restriction classes necessarily gives one of the matching holonomies above. In particular this is an exact honest matching test within the fixed compatible block type, not a converse from abstract images, an odd projective lifting claim, or a proof that a continuous family crosses the matching locus.