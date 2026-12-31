# Actual two-prong affine pants square: torsion linking forces a unit norm residue

Supply the actual original IHS Q, both-transverse four-braid pants square with outer-two-prong pseudo-Anosov monodromy and genuinely marked affine capped torus of
research/poincare-r03-seat3-R821-an-actual-outer-two-prong-pseudo-anosov-four-braid-pants-square-has-a-primitive-fixed-point-displacement-and-recognizes-the-source-at-linking-two.md.
Let \(M\in SL_2(\mathbb Z)\) be the actual affine torus linear map in an oriented integral lattice, \(L\) the actual common linking/surface-framing coefficient, \(d_0=|L|=|\det(M-I)|>0\), and \(\delta=q-p\) the true marked fixed point displacement after taking p as origin. For any genuine lift u of δ put \(\kappa=(M-I)u\in\mathbb Z^2\). Then the stronger arithmetic condition
\[
\boxed{\det(\kappa,M\kappa)\equiv \pm1\pmod{d_0}}
\]
holds. The sign ambiguity here allows the ambient convention for the surgery linking form; the unit residue is independent of the choice of lift u, and of orientation-preserving or reversing lattice basis. This is more restrictive than saying δ generates the actual fixed-point group or M−I has cyclic Smith cokernel.

In particular, among the four uncertified signed affine representatives at |L|=12 in
research/poincare-r03-seat3-R821-the-actual-outer-two-prong-four-braid-pants-square-is-standard-at-even-linking-through-sixteen-except-four-explicit-linking-twelve-affine-classes.md,
the TWO NEGATIVE trace matrices cannot occur at all for the supplied original integral homology sphere, so only the two positive trace14 representatives remain from that finite search. This does not require the conditional geometric weak-pair or angular smallness theorem.

## 1. Actual torsion generator and its unit surgery linking value

In the earlier genuine pants pencil X is the exterior of the two real rim knots b,c in the original IHS Q. In the actual original meridian basis \(\mu_b,\mu_c\), both true page slopes have equal signed homology \(L(\mu_b+\mu_c)\) (orient coherently), and the true common linking of the two knots is L. Thus filling both real page slopes is the genuine two-knot integral surgery from the original Q with symmetric surgery matrix
\[
P=\begin{pmatrix}L&L\\L&L\end{pmatrix}.
\]
In particular these are the actual integer coefficients: a knot's own surface-parallel slope represents its own framing coefficient times its meridian plus the actual oriented linking with the other meridian. This is not inferred from the determinant of a new matrix. Both actual meridians are preserved as ordinary core-dual classes in the page-capped target \(Y_f\), up to the actual page rim relation.

Under the actual integral surgery homology presentation \(H_1(Y_f)=\mathbb Z^2/\operatorname{im}P\), the torsion generator is \(g=[(1,1)]\), of order |L|. The genuine torsion linking self-value of g is \(1/L\) up to the fixed surgery orientation convention. This follows either by the ordinary handle-slide calculation: replace the second component class by the second minus the first in the TRUE 4-dimensional surgery trace handle basis, giving diagonal form \(\mathrm{diag}(L,0)\), whose torsion boundary generator has linking value ±1/L; or directly by the usual integral surgery linking form restricted to torsion, using the rational vector \(v=(1/L,0)\) with \(Pv=(1,1)\), and pairing \(g\) with v. The formula remains valid for singular P on its torsion quotient: choose a rational solution of P v=g, cap the corresponding rational trace handle chain, and intersect with the meridional cycle representing g; adding a kernel vector changes its pairing with g by zero because g lies in the rational image. Equivalently use actual handle-slide congruence above, so no nonsingular inverse of P is being assumed.

The two true time-oriented cap sections in the actual affine torus bundle differ by ±g, since their time degrees equal one and the primitive meridian relation \(L(\mu_b+\mu_c)\) must become their difference with those orientations. The earlier marked section-strip proof identifies this exact difference, up to sign, with \([\kappa]\) in \(\operatorname{coker}(M-I)\subset H_1(Y_f)\). Therefore the actual self-linking of that class is ±1/L.

## 2. The same linking pairing in the actual affine torus bundle

Compute this true torsion linking value independently in the actual capped torus suspension. Let \(u=(M-I)^{-1}\kappa\) be the chosen real lift of δ; then \(d_0u\) is an integral vector, since \(d_0=|\det(M-I)|\). Take an actual torus fiber 1-cycle of homology \(d_0u\), sweep it once through the genuine mapping-torus interval, and regard its top edge as its actual M-image via the bundle gluing. The boundary of the resulting true oriented singular 2-chain is a fiber cycle of homology \((M-I)d_0u=d_0\kappa\). If we choose a specific representative of the fiber cycle \(\kappa\), the difference from this boundary is nullhomologous in the original fiber and can be adjusted by an actual 2-chain in that fiber. Push the second copy of κ into an intermediate fiber, so it misses this adjustment. Intersection with the swept genuine 2-chain is the oriented torus determinant \(\det(d_0u,\kappa)\), up to the overall time-orientation convention. This is a direct linking-pairing calculation, not an abstract polynomial identity. Therefore
\[
\lambda_{Y_f}([\kappa],[\kappa])\equiv
\pm\det(u,\kappa)\pmod{\mathbb Z}
=\pm\frac{\det(\kappa,M\kappa)}{\det(M-I)}\pmod{\mathbb Z}.
\]
The last equality uses \(\operatorname{adj}(M-I)=(\operatorname{tr}M-1)I-M\). Comparing with the true surgery linking value ±1/L and \(|\det(M-I)|=|L|\) gives the claimed unit norm residue. In particular changing the lift u by a lattice vector changes the norm modulo d0 by zero, as is also clear from the linking form.

## 3. The two negative trace12 representatives are excluded

For
\[
M=\begin{pmatrix}-8&-5\\-3&-2\end{pmatrix}
\]
the actual fixed point generators δ in \((\mathbb Z/12)^2/12\) are exactly the numerator tuples \((1,3),(5,3),(7,9),(11,9)\) (solve \((M-I)\delta=0\) mod 12, then discard nongenerators). For the first two use genuine lift vectors via \(\kappa=(-2,-1)\), \((0,1)\), respectively. Direct multiplication verifies that \(\det(M-I)(M-I)^{-1}\kappa\), divided with its signed determinant, has the displayed δ residue; their norm \(\det(\kappa,M\kappa)\) equals +5 in both. The other two are their opposites and use the opposite κ vectors with the same norm. None satisfies ±1 mod12.

For the transposed matrix \(\left(\begin{smallmatrix}-8&-3\\-5&-2\end{smallmatrix}\right)\) the four numerator tuples are \((3,7),(3,11),(9,1),(9,5)\); use respectively \(\kappa=(-1,0),(-2,-1)\) and their negatives for the opposite tuples. The corresponding norms are −5. Again neither ±5 is ±1 mod12, so all actual displacement generators fail. The lists can also be verified directly from the exact Smith determinant 12 and the two linear equations modulo12. This exhausts the two negative trace residuals, even without any SC assumption beyond the actual original IHS.

The two positive trace14 residuals do have possible unit norm values (norm magnitudes11), so no further exclusion is inferred here. All calculations retain the original actual Q surgery marks and original affine fixed-point displacement; no equality between unrelated page-capped targets and original Q is used.
