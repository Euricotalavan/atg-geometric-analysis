# Two actual four-rim twists have an exact rank-one homology test

Use the genuine nonlongitudinal residual reference and the actual ordered two-level seam parent of [the exact two-level transfer](poincare-r03-global-two-actual-separated-level-seam-twists-have-a-marked-hyperbolic-parent-count.md), §1. No hyperbolicity of that parent is assumed here. Let \(F=4eA\ne0\) be the true surface-framing integer for the third partition in [the actual three-partition twist theorem](poincare-r03-global-no-single-essential-four-rim-twist-preserves-the-actual-trivial-group.md), §2, with the same oriented original \(M\), old \(c=A\mu+e\lambda_o\), and named twist conventions. Then the integral homology-sphere condition for the actual pair \((n_1,n_2)\) is:
- both curves have one of the two same-panel partitions: every \((n_1,n_2)\) passes first homology;
- exactly one curve has the third partition: its exponent must vanish;
- both have the third partition: \(n_1+n_2=0\).

In the middle case the actual simply connected condition in fact requires both exponents zero. In the last case the equality is only a homology condition; it does not assert that two distinct partition curves are isotopic or that their opposite twists cancel.

## 1. Actual mutual linking in the two distinct levels

Use the oriented four actual rims \(r_1,\ldots,r_4\) of the single real \(Q\), with \(g_A=r_1+r_2\) and \(g_B=r_2+r_3\) its two genuine same-panel classes. The cited single-level proof computes the integral bilinear level pairing
\[
                   V(u,v)=\operatorname{lk}_M(u,v^+)
\]
on \(H_1(Q)\). In its integral basis \((g_A,g_B,r_2)\) the first two basis classes are radical and \(V(r_2,r_2)=eA\). Its symmetric value is independent of the choice of collar side. This is a linking computation in the actual reference integral homology sphere, not just the symplectic pairing of \(Q\).

Orient the chosen seam circles arbitrarily and write \(\kappa_i\) for the \(r_2\)-coefficient of their homology classes in that basis. A same-panel partition has \(\kappa_i=0\); the other partition has \(\kappa_i=\pm2\), because its class up to sign is \(g_A+g_B-2r_2\). The two genuine knots \(J_1,J_2\) are at different levels, so even intersecting projected curves remain disjoint. Simultaneously move their levels, preserving the strict level order, to level \(0\) and a small positive level by an isotopy in the same actual collar. It can be confined away from the physical rims, taking its support equal to the prescribed level movement near the two compact seam circles. Their actual mutual linking is now exactly \(V([\gamma_1],[\gamma_2])\); their surface framings are unchanged by that same collar mark. Thus, with \(F_i\) the respective actual surface-framing integers and \(\ell=\operatorname{lk}_M(J_1,J_2)\),
\[
                           F_i=eA\,\kappa_i^2,\qquad
                           \ell=eA\,\kappa_1\kappa_2 .
\]
In particular \(F_i\) is zero or \(F\), and \(F_1F_2=\ell^2\). The sign of \(\ell\) changes with a reversal of either knot orientation, but the other formulae and the square relation make the subsequent homology conclusion independent of that choice.

## 2. The exact two actual meridian vectors

The actual two-level drilled exterior has \(H_1=\mathbb Z[m_1]\oplus\mathbb Z[m_2]\) by excision and the two genuine meridian disks in the original integral homology sphere. In these coordinates the two preferred longitudes have images \(\ell m_2,\ell m_1\), by disjoint actual core parallels and symmetry of linking. Adding the indicated surface frames gives the two actual surgery slope vectors
\[
                (1+n_1 F_1,n_1\ell),\qquad
                (n_2\ell,1+n_2 F_2).
\]
This holds also when either \(n_i=0\); each vector comes from the actual filled meridian \(m_i+n_i\lambda_{\Sigma,i}\) on its own torus, regardless of the other replacement. Filling kills these two vectors in first homology, by eliminating the two true tube-core generators against their complementary boundary longitudes. Their determinant is exactly
\[
             (1+n_1F_1)(1+n_2F_2)-n_1n_2\ell^2
                            =1+n_1F_1+n_2F_2.
\]
The filled oriented closed manifold is an integral homology sphere if and only if the determinant is \(1\) or \(-1\). Since \(F=4eA\ne0\) is divisible by four, this is equivalent to \(n_1F_1+n_2F_2=0\). This gives the three stated cases with all signs fixed. In the middle case the only possible simply connected tuple has the third-partition twist absent. A remaining nonzero same-panel power is then excluded by the exact single-level theorem on the original marked core, so it too must be zero. Neither this argument nor the rank-one pairing compares distinct seam isotopy classes of the same partition or evaluates the fundamental group in the two opposite-third-power case.
