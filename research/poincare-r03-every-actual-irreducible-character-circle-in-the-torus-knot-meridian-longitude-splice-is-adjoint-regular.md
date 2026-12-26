# Every actual irreducible character circle in the torus-knot meridian–longitude splice is adjoint-regular

**R603 — genuine twisted cohomological regularity, not a Floer rank conclusion.** Supply the actual universal abelian cover \(\widetilde P\), real marked two torus-knot banks \(X_L,X_U\), and actual irreducible representation \(\rho:\pi_1(\widetilde P)\to SU(2)\) of [the genuine deck-bending theorem](poincare-r03-the-actual-universal-abelian-meridian-longitude-splice-has-finitely-many-irreducible-character-circles-and-no-deck-fixed-irreducible-character.md), current 19:47:24.451746 UTC. Let \(\mathfrak g_\rho\) be the standard real adjoint local system, with fibre \(\mathfrak{su}(2)\). Then
\[
 \dim_{\mathbb R} H^1(\widetilde P;\mathfrak g_\rho)=1 .
\]
Its one real tangent direction is exactly the true ordinary seam bending circle. In particular the class is adjoint-regular in the sense of this stated equality and tangent identification. No further analytic transversality or instanton Floer claim is made.

## 1. The actual bank and boundary cohomology

The true restriction to each actual bank is irreducible by §1 of the cited theorem; its actual marked meridian is noncentral. Use its genuine torus-knot presentation \(\langle A,B\mid A^p=B^q=f\rangle\), in the real marked positive or mirrored bank chart, with \(p,q\ge2\) the absolute coprime parameters. Both actual generator images are noncentral and have distinct unoriented axes, since a central image, or a common axis for both images, would make the bank representation abelian. The central fibre maps to \(\pm I\).

With left logarithmic derivatives \(a,b\in\mathfrak{su}(2)\), the differential of the two powers on the actual relator is
\[
       \sum_{j=0}^{p-1}\operatorname{Ad}(\rho(A))^j a
       -\sum_{j=0}^{q-1}\operatorname{Ad}(\rho(B))^j b .
\]
Indeed the values of the two powers coincide centrally, so no nontrivial extra adjoint factor enters their difference. Each summation is respectively \(p\) or \(q\) times the orthogonal projection onto that true generator axis: the adjoint is an ordinary rotation of finite order dividing the given exponent, is nontrivial by noncentrality, and its geometric series vanishes on the perpendicular plane. The two image axes are linearly independent, so this map has rank two. The space of cocycles is its kernel, of dimension four: a pair of values on actual generators extends to a group cocycle exactly when the genuine defining relator has zero derivative, by the cocycle product formula. The actual degree-zero invariants are zero for an irreducible image, so its coboundaries have dimension three. This proves that each true bank \(H^1(X_i;\mathfrak g_\rho)\) is real one-dimensional. Degree-one cohomology with this local system agrees with the group cocycle quotient on these connected banks (use their universal covers, whose first homology vanishes); no higher-degree asphericity is needed here.

The actual common boundary torus \(T\) has its image in one actual diagonal circle containing a noncentral meridian. Its adjoint system splits into the trivial real axis and the perpendicular real plane. The latter summand has zero cohomology because the noncentral meridian acts there by a rotation with no eigenvalue one, and the product torus cellular complex is the Koszul complex on the two commuting holonomy differences, with the one meridional difference invertible. This gives
\[
 H^0(T;\mathfrak g_\rho)\cong\mathbb R,\qquad H^1(T;\mathfrak g_\rho)\cong\mathbb R^2.
\]
The second group records the actual axis components of logarithmic variations of the two true marked peripheral angles.

For the left bank in its own true \((m_L,\ell_L)\) angle marking, the image of its \(H^1\) in the actual boundary space is the line
\[
     L'\,d\alpha_L+d\ell_L=0 .
\]
Indeed in the actual fixed exceptional-generator classes, varying their noncollinear axis scalar product realizes a smooth one-parameter family of actual representations, since it does not change either central power. Its actual meridian angle derivative is nonzero: the product cosine has nonzero linear derivative with respect to that scalar product, and the genuine noncentral meridian has nonzero sine. Thus this class is nonzero on the boundary and spans the bank's one-dimensional \(H^1\). The actual fibre \(m_L^{L'}\ell_L\) has fixed central value along this family, giving the displayed relation. The right bank similarly supplies \(U'\,d\alpha_U+d\ell_U=0\) in its own actual marked basis. This tangent computation concerns the actual regular family through the given representation, and proves the full restriction line because the cohomological dimension was computed first.

## 2. The actual gluing and bending cocycle

Use on the genuine \(T\) the two angles \(\alpha_L,\alpha_U\) as coordinates, since the actual gluing identifies \(m_L\) with \(s\,\ell_U\) and \(\ell_L\) with \(s\,m_U\). In these coordinates the two bank restriction lines are respectively
\[
 L'\,d\alpha_L+s\,d\alpha_U=0,\qquad
 s\,d\alpha_L+U'\,d\alpha_U=0 .
\]
Signs of derivatives use the actual fixed common axis; reversing that axis on a comparison bank multiplies its generator of the line by \(-1\) and does not alter the line. Their determinant is \(L'U'-1=LU-1\ne0\). Hence the difference of the two genuine restrictions in local-system Mayer–Vietoris,
\[
 H^1(X_L;\mathfrak g_\rho)\oplus H^1(X_U;\mathfrak g_\rho)
      \longrightarrow H^1(T;\mathfrak g_\rho),
\]
is an isomorphism. Both preceding \(H^0\) bank terms vanish by their irreducibility. The genuine connecting map \(H^0(T;\mathfrak g_\rho)\to H^1(\widetilde P;\mathfrak g_\rho)\) is therefore an isomorphism, proving the claimed dimension.

For completeness this actual connecting direction is the seam bending direction directly on group cocycles. If \(X\ne0\) in the common boundary invariant axis, conjugate only the right actual bank by \(\exp(tX)\). Its derivative cocycle on that bank is \(X-\operatorname{Ad}\rho(\,\cdot\,)X\) up to the fixed left/right logarithmic convention; it is zero on the genuine boundary and on the left bank, and thus glues to a full cocycle. If it were a global coboundary, the implementing generator would be invariant on the irreducible left bank and hence zero. This would then make \(X\) invariant on the irreducible right bank, also impossible. Thus the derivative is nonzero, spans the just-computed \(H^1\), and is precisely the actual one-dimensional bending direction. No conclusion about indices, perturbations or moduli-space counts in Floer theory follows from this cohomological statement alone. \(\square\)
