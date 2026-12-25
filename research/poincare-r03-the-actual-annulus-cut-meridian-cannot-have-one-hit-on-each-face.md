# The actual annulus-cut meridian cannot have one hit on each face

Keep the [genuine split three-unit annular residue and native domain cut](poincare-r03-the-actual-annulus-cut-forces-a-domain-compression-and-marks-exactly-the-one-hit-four-to-two-bridge.md), with \(Q_0=W\mid P\) and the two actual annulus-face cores \(u_-,u_+\) on its real boundary. Orient both cores in the **same** longitudinal direction of the old real \(N(P)=P\times I\), not by separately chosen induced boundary orientations. There is a primitive \(h\in H_1(Q_0;\mathbb Z)\) given by \([u_+]-[u_-]\), and one integer \(k\) with
\[
                  [u_-]=k h,\qquad [u_+]=(k+1)h .
\]
For every oriented actual boundary compression rim \(\gamma\) of \(Q_0\), there is an integer \(t\) such that its signed level intersections are
\[
               \bigl(\gamma\cdot u_-,\gamma\cdot u_+\bigr)
                           =\bigl(kt,(k+1)t\bigr).
\]
Consequently an actual rim with exactly two geometric hits cannot have one on each face. Both hits are on one face; if they are coherent, the other face has zero class factor, so \(k\) is \(0\) or \(-1\). If both face factors are nonzero, a nonzero signed pair needs at least three geometric hits; an algebraically zero pair has an even number separately on each face. This is a necessary signed constraint in the true cut, not a realization theorem for any of its remaining geometric patterns.

## 1. The primitive class in the actual cut

The actual \(Q_0\) and its true complement \(B^{\rm ann}\) in the known sphere are connected. Their common boundary is the genuine closed genus-three level: the old genus-three \(\Sigma\) is cut on the two true rim collars, keeping a connected surface, and capped in pairs by the two real \(P\)-faces (annuli), without changing Euler characteristic. Mayer–Vietoris for the known sphere makes \(H_1(\partial Q_0;\mathbb Z)\) isomorphic to \(H_1(Q_0;\mathbb Z)\oplus H_1(B^{\rm ann};\mathbb Z)\), so both groups are free abelian and the old boundary map onto \(H_1(Q_0)\) is surjective. Alexander duality gives \(H_2(Q_0;\mathbb Z)=0\) from connectedness of its true complement, and \(H_3(Q_0)=0\) since it has nonempty boundary. The boundary Euler characteristic identity gives \(\operatorname{rk} H_1(Q_0)=3\). Independently, in the original known-sphere comparison \(W\cup_\Sigma B\), the same genuine Mayer–Vietoris argument (with \(B\) a genus-three handlebody) gives \(H_1(W;\mathbb Z)\cong\mathbb Z^3\).

Restore the actual \(P\times I\) inside \(W\). Its two actual attaching faces are the annuli \(P_-,P_+\); the intersection is their disconnected union. In the integral Mayer–Vietoris calculation the two true \(H_1\) generators of this union map into \(H_1(Q_0)\oplus H_1(P\times I)\) as
\[
                       ([u_-],-\theta),\quad ([u_+],-\theta)
\]
with \(\theta\) the common old longitudinal generator. The \(H_0\) term has kernel \(\mathbb Z\) because the two real pieces are connected and the attaching locus has exactly two components. Eliminating \(\theta\) and splitting this last quotient (which is free) gives
\[
             H_1(W)\cong H_1(Q_0)/\langle h\rangle\oplus\mathbb Z,
             \qquad h=[u_+]-[u_-],
\]
where the indicated first summand is the image of the actual cut inclusion. Its rank is two and it is torsion-free. Since \(H_1(Q_0)\) is free of rank three, \(h\) is nonzero and primitive, and the actual inclusion has kernel exactly \(\mathbb Z h\).

Both actual face cores represent the old annular core in \(W\), and it is freely homotopic through the true \(P\) to a genuine new rim \(c_i\) bounding an actual disk in \(A\). Its image under the original whole boundary mark \(q:\pi_1(W)\to\pi_1(A)\) is therefore the identity. This \(q\) is onto by its genuine old boundary restriction, and \(q_*\) on integral abelianizations is an isomorphism between the two free rank-three groups. Thus both \([u_-]\) and \([u_+]\) map to zero in \(H_1(W)\). Their difference is exactly \(h\), which proves the two stated integer coefficients, with no assumption that either coefficient vanishes.

## 2. Exact boundary signs and the actual two-hit possibilities

Let \(L_0=\ker(H_1(\partial Q_0;\mathbb Z)\to H_1(Q_0;\mathbb Z))\). This kernel is isotropic for the genuine oriented level intersection form. Indeed its vectors are actual boundaries of integral relative \(2\)-classes, by the long exact sequence; represent these classes by proper oriented surfaces, e.g. regular levels of circle maps under Poincaré–Lefschetz duality. Transverse intersection of the surfaces is an oriented compact \(1\)-manifold, and its signed endpoints give zero total for the intersections of their actual boundary classes. In particular \([\gamma]\in L_0\) pairs to zero with every vector in \(L_0\). Choose any boundary lift \(H\) of \(h\), which exists by the actual surjectivity above, and put \(t=[\gamma]\cdot H\). This is independent of that choice. The differences between the actual face classes on the level and \(kH,(k+1)H\) are in \(L_0\); the signed pair follows.

If a rim has one geometric hit on each actual face, both intersection numbers are \(\pm1\). Their difference, which is \(t\), is then \(0\) or \(\pm2\). When \(t=0\) both numbers must be zero, and when \(t=\pm2\) neither can be odd. This contradicts the proposed pattern. With exactly two hits on one face they are coherent only if \(t\ne0\) and the other factor is zero. More generally any nonzero signed pair costs at least \((|k|+|k+1|)|t|\) geometric hits; this is at least three if \(k\notin\{0,-1\}\). A zero signed pair forces even geometric count on each face separately. Reversing the common longitude orientation, exchanging the two face names, or reversing \(\gamma\) merely changes the corresponding two coordinate signs or order. The statements about true geometric hits do not follow from choosing arbitrary signed contact numbers, and no claim on which actual rims occur is made.
