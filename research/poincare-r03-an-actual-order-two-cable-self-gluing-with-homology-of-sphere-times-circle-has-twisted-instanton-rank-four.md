# An actual order-two cable self-gluing with homology of sphere times circle has twisted instanton rank four

Supply a genuine oriented integral homology sphere \(Y\), a genuine marked knot \(K\subset Y\), and its preferred-zero manifold \(Z=Y_0(K)\) with actual meridian marking \(\mu\). Suppose that this very \(Z\) is the self-gluing of a genuine oriented Seifert cable space over the annulus with one cone of order two, with its two real boundary tori and the actual gluing retained. Then
\[
         \dim I_*(Z)_\mu=\dim I^\#(Z,\mu)=4 .
\]
The admissible ordinary group has precisely four nondegenerate determinant-one gauge critical points and its differential vanishes. In particular this calculation applies to the actual shared coherent spanning-two one-cuff genus-three comparison when its real self-gluing is as in the [shared index-one cable proof](poincare-r03-the-actual-shared-index-one-coherent-spanning-two-zero-filling-is-a-marked-cable-self-gluing-with-odd-fibre-mismatch.md). No assumption of rank one on \(Y\) is needed for this zero-group calculation and no such chart is asserted for arbitrary \(Y\).

## 1. The actual fibre mismatch and admissible projective holonomies

Let \(R\) be the genuine cable space in the hypothesis and \(T\) the actual nonseparating rejoin torus. Use the regular oriented fibre \(h\), a true base cone-circle lift \(u\), and a true base section \(v\) along the first boundary. Removing the actual cone solid torus gives an oriented product circle bundle over a pair of pants. Choose its based boundary paths so the second real section is \(vu\) (reversing its base boundary orientation from the first), the standard base boundary relation. The true cone meridian relation is \(u^2=h^m\) for an odd integer \(m\). The actual group and its two based peripheral markings are therefore
\[
 \pi_1(R)=\langle h,u,v\mid [h,u]=[h,v]=1,\ u^2=h^m\rangle,\qquad
 (h,v),\ (h,vu).
\]
Changing a base access arc conjugates the corresponding peripheral subgroup and is absorbed into the true stable generator of the rejoin. In particular the second peripheral section is not replaced by an unrelated unbased element.

The two ordered fibre/section bases have opposite handedness on the induced oriented boundary tori. In the free basis of \(H_1(R;\mathbb Z)\) with \([h]=2z,[u]=mz\) and second generator \([v]\), the actual two boundary inclusions are
\[
             I_0=\begin{pmatrix}2&0\\0&1\end{pmatrix},
       \qquad I_1=\begin{pmatrix}2&m\\0&1\end{pmatrix}.
\]
Write \(G=\left(\begin{smallmatrix}a&c\\b&d\end{smallmatrix}\right)\) for the actual gluing in the indicated bases, with \(\det G=1\) because the real gluing is orientation reversing between oppositely handed bases. Mayer–Vietoris for the self-gluing gives \(\operatorname{coker}(I_0-I_1G)=0\): the actual \(H_1(Z)=\mathbb Z\) of preferred-zero filling is accounted for by the primitive crossing map along the nonseparating rejoin torus. Hence
\[
                  \det(I_0-I_1G)=2(2-\operatorname{tr}G)-mb=\pm1.
\]
In particular \(b\) is odd, including for an arbitrary actual choice of the cone longitude.

The real \(T\) represents a primitive generator of \(H_2(Z;\mathbb Z)\), by its genuine once-crossing loop. Thus the actual marking has odd \(w_2\)-evaluation on \(T\). Here \(H^2(Z;\mathbb F_2)\cong\mathbb F_2\), so this determines precisely the admissible adjoint bundle. For a flat \(SO(3)\) connection with this marking, its holonomy on the actual torus \((h,v)\) consists of commuting \(SO(3)\) elements with anticommuting \(SU(2)\) lifts, by the obstruction class on the torus cell relation. Consequently the two rotations are perpendicular half-turns: conjugate them to the half-turn \(H\) about the \(z\)-axis and \(V\) about the \(x\)-axis. This is the elementary quaternion calculation that anticommuting unit quaternions are perpendicular imaginary unit quaternions.

The relation \(u^2=h^m\) and \([h,u]=1\) now force \(u\) to be one of the two quarter-turns about the \(z\)-axis. In fact the centralizer of \(H\) consists of rotations preserving its unoriented axis; those reversing the axis are perpendicular half-turns and square to identity, so cannot square to \(H\). Conjugation by \(V\) fixes \(H,V\) and exchanges the two possible quarter-turns. Thus there is exactly one conjugacy class of the actual marked restriction to \(R\), and its centralizer in \(SO(3)\) is precisely \(\{1,H\}\): commuting with the quarter-turn forces rotations about \(z\), and further commuting with \(V\) leaves exactly these two.

The ordered pair \((H,VU)\), where \(U\) is one chosen quarter-turn, is again a pair of distinct perpendicular commuting half-turns. The actual stable element \(t\) must conjugate the ordered pair \((H,V)\) to
\[
                 (H^a(VU)^b,\ H^c(VU)^d).
\]
Use the true based stable element from the actual gluing, reversing its convention if necessary. Because \(G\) is invertible modulo two, these target elements are two distinct nonidentity elements in that target Klein four group, so there is such a conjugator in \(SO(3)\): any ordered pair of distinct perpendicular unoriented rotation axes can be sent to any other by an oriented rotation. All choices of conjugator form a coset of the centralizer of the first ordered pair, the four-element group \(\langle H,V\rangle\). The remaining conjugation by \(\{1,H\}\) acts freely on this set of four choices, since \(b\) odd makes the image \(tHt^{-1}\) different from \(H\). Thus the actual admissible projective character set has exactly two \(SO(3)\)-conjugacy classes, each with trivial stabilizer. Conversely the indicated characters give the actual \(w_2\) since it evaluates nontrivially on \(T\), determining the bundle. This classifies the relevant projective flat connections of this real self-gluing, not all flat connections of its possibly other bundle.

## 2. Actual nondegeneracy and the determinant-one critical count

For either character let \(E=\mathfrak{so}_3\) be the corresponding real adjoint local system. The restriction to \(R\) splits into the invariant \(z\)-axis, on which \(h,u\) act by \(+1\) and \(v\) acts by \(-1\), and its perpendicular plane, on which the central \(h\) acts by \(-1\).

On the plane every crossed homomorphism is principal. Indeed for any crossed homomorphism \(w\) the centrality relation gives
\[
                  (h-1)w(g)=(g-1)w(h) .
\]
Here \(h-1\) is the scalar \(-2\), making \(w(g)=(g-1)(-w(h)/2)\). On the axis the commuting relation with \(v\) first forces \(w(h)=0\); the genuine relation \(u^2=h^m\) gives \(2w(u)=0\). The remaining \(w(v)\) is removed by a principal crossed homomorphism since \(v-1=-2\) on that axis. This gives \(H^1(R;E)=0\), using the degree-one identification of local cohomology with crossed homomorphisms modulo principal ones. The same argument on each actual boundary torus, whose image is Klein four, gives \(H^1(T_i;E)=0\): on the plane use the central \(h\), on the axis use the other half-turn acting by \(-1\). Also \(H^0(T_i;E)=0\), because the two perpendicular rotation axes have no common invariant vector. The true self-gluing local-system Mayer–Vietoris sequence therefore gives \(H^1(Z;E)=0\). Equivalently the actual adjoint Hessian kernel modulo gauge is zero at both flat projective connections, so all actual critical points are nondegenerate.

Ordinary admissible instanton homology uses determinant-one gauge rather than full projective gauge, as in [Baldwin–Sivek §2.2, physical p.10](https://arxiv.org/pdf/1910.13374#page=10). The quotient of the full projective gauge group by its liftable subgroup is \(H^1(Z;\mathbb F_2)\); see [Saveliev, introduction to instanton knot Floer homology, §§3–4, physical pp.3–5](https://scgp.stonybrook.edu/wp-content/uploads/2014/01/floer1.pdf#page=3), with the precise lifting obstruction and critical-point orbits. In our actual \(H_1(Z)=\mathbb Z\) this quotient has order two. The projective stabilizers computed in §1 are trivial, so its action on each of the two critical orbits is free. Thus the genuine ordinary determinant-one chain group has four nondegenerate critical generators. Compactness of the unperturbed representation space and the absence of Hessian kernel allow sufficiently small generic Floer perturbations without adding critical points, so the ordinary total rank is at most four. This is a count of actual critical generators and not yet a count of homology.

## 3. The independent Euler calculation and exact rank

To determine the homology rank, use the actual infinite cyclic cover of the true self-gluing, cut on \(T\). Its Mayer–Vietoris presentation of the first homology over the Laurent ring is \(t I_0-I_1G\) (up to choosing the opposite cyclic generator). The degree-zero map crossing the connected pieces is multiplication by \(t-1\), which is injective over the Laurent ring, so this gives the actual Alexander order, not just a test determinant. Both ends have absolute coefficient two because both inclusions do. It is also the actual knot Alexander polynomial up to a unit: the preferred-zero infinite cyclic cover attaches copies of the real meridional filling disks along lifted preferred longitudes, each already bounding a lift of a true Seifert surface; the additional three-cells do not affect \(H_1\). The knot's symmetric normalization and value one at \(t=1\) therefore give
\[
              \Delta_K(t)=m_0(t+t^{-1})+(1-2m_0),\qquad
                 |m_0|=2,\quad |\Delta_K''(1)|=4.
\]

The independent admissible Euler formula for the preferred-zero surgery of a knot in an integral homology sphere, [Poudel, §4, physical p.5](https://arxiv.org/pdf/1304.3070#page=5), gives \(\chi(I_*(Z)_\mu)=-\Delta_K''(1)\) in its convention. Hence the absolute Euler characteristic is four. Combining it with the four-generator upper bound proves that the differential vanishes and \(\dim I_*(Z)_\mu=4\); no assumption about an instanton differential or equality of ranks from a representation count was made. Finally the actual admissible marking intersects the actual genus-one \(T\) oddly, so [Baldwin–Sivek, Corollary 2.29, physical p.18](https://arxiv.org/pdf/1910.13374#page=18) identifies
\(I^\#(Z,\mu)\otimes H_*(S^4)\) with \(I_*(Z)_\mu\otimes H_*(S^3)\) as relatively graded modules. Both sphere homologies have dimension two, hence the twisted framed rank is also four.