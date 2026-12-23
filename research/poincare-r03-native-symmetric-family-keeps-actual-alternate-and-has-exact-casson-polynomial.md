# The entire true symmetric family keeps the same alternate and has exact Casson polynomial

Keep the actual trace-three high-framing reciprocal figure-eight chart \(P=P_{BD}\) with its genuinely marked cusps. Use the coherent signed \(\mu=\lambda+k\ell\), \(|k|=q>0\), of the [actual Casson calibration](poincare-r03-native-figure-eight-single-page-framing-casson-sign-calibration.md), §§1–2, in which \(\lambda\) is the positive meridian of the old accessory in the genuine \(Y=P(\lambda,\xi_B,\xi_D)\), and \(\ell\) its oriented zero longitude. For an integer \(t\) put
\[
 Q_t=P(\xi_B+t\eta_B,\ \xi_D-t\eta_D),\qquad
       Y_t=Q_t(\lambda),\qquad M_t=Q_t(\mu).
\]
Then each \(Y_t\) is orientation-preservingly homeomorphic to the **same actual** \(Y\) by the real core annulus, and for the actual old core of \(Y_t\) the symmetric normalized Alexander polynomial is
\[
                    \Delta_t(U)=3-U^{t+2}-U^{-t-2}.
\]
Consequently
\[
  \lambda_{\rm C}(M_t)=\lambda_{\rm C}(Y)-k(t+2)^2
    =\lambda_{\rm C}(M_0)+k\big(4-(t+2)^2\big).
\]
In the signed binding convention of the calibration (where \(\lambda_{\rm C}(Y)=n\)) this is \(n-k(t+2)^2\). In particular if \(M_0\) is simply connected in this chart, no parameter other than \(t=0,-4\) can be simply connected. Those two already give the same genuine manifold by the marked exchange; its recognition is not asserted.

## 1. Opposite page turns restore the same actual solid torus in the alternate

In the actual \(\lambda\)-fill the true two deep cores cobound the [literal lower-page annulus](poincare-r03-native-double-core-drilling-forces-hyperbolic-original-link-exterior-from-winding-four.md), §2. The radial annuli and unturned normal \(\lambda\)-disks identify its **actual annular framing** with \(\eta_B,\eta_D\), as in the [actual double-page calculation](poincare-r03-native-double-page-framing-is-exact-torus-bundle-fibre-surgery.md), §3. Take a regular neighborhood of the whole annulus including the two genuine core tubes. It is an actual solid torus \(C\), with the two cores parallel to its circle factor. Removing those two core tubes gives a genuine \(S^1\times P_0\) for the pants \(P_0\). In a common oriented product coordinate \(\eta\), the actual \(\eta_B,\eta_D\) are aligned with this \(\eta\) up to their individual core orientations; their paired meridians \(\xi_B,\xi_D\) have the same individual signs relative to the positive transverse normal disks of the product (the oriented normal follows the oriented core). Thus on the two true new tori the displayed \(Q_t\) slopes are literally the two unoriented slopes
\[
                  m_B+t\eta,\qquad m_D-t\eta,
\]
where \(m_B,m_D\) are the disk meridians of the parallel product cores with their common orientation. A simultaneous sign change of both entries on either cusp gives the same slope; there is no additional twist. The orientation calibration that the old core curves are oppositely oriented page parallels is also explicit in the [marked two-core linking theorem](poincare-r03-native-marked-two-core-linking-and-adjacent-cusp-comparison.md), §1.

Each of these two fillings has distance one from the product fibre and therefore restores an ordinary fibre disk cap, making the filled \(S^1\times P_0\) a genuine solid torus. The original outer meridian is \(m_B+m_D\) in this actual product block. It remains zero after imposing these two opposite turns, while \(\eta\) generates. Thus the new solid torus has precisely the old outer meridian. By an oriented solid-torus homeomorphism relative to the external gluing torus this is again the actual \(C\), with the complement unchanged. This proves \(Y_t\cong Y\) with its orientation. No isotopy of the old accessory in these homes is needed or inferred.

## 2. Simultaneous torsion and the ordinary \(1/k\) surgery formula

Use the [full three-variable Fox polynomial](poincare-r03-native-original-link-multivariable-alexander-fox-specialization.md), §§1–2, in the actual deck basis \(U,\xi_B,\xi_D\) of \(P\). There \(U=\eta_B,\ U^{-1}=\eta_D,\ z=\xi_D/\xi_B,\ h=U^2/\xi_B\). On the actual \(Q_t\) the two true filling relations set
\[
          \xi_B=\xi_D=U^{-t},\qquad z=1,\qquad h=U^{t+2}.
\]
The remaining \(U\) is primitive and \(H_1(Q_t;\mathbb Z)=\mathbb Z\langle U\rangle\), directly from the rank-three genuine integral basis. On its retained old cusp the true \(\ell\) has character \(z=1\), while the actual \(\lambda\) has character \(z^r/U=U^{-1}\). Thus in the integral homology sphere \(Y_t\) the actual old core has true meridian \(\lambda\), true nullhomologous longitude \(\ell\), and coefficient \(1/k\) for the actual \(\mu\). The sign of the coefficient has not changed: the identical old torus, with its oriented meridian and longitude pair, was unaffected by the two fills.

For the absolute torsion over \(\mathbb Q(U)\), each filled tube core has character \(U\) or \(U^{-1}\): the actual \(\eta_i\) is a primitive transverse slope to its attached \(\xi_i\pm t\eta_i\), since they have determinant one. Both filled solid-torus pieces and their interface tori are therefore acyclic for this specialization. The standard [actual solid-torus torsion law, Turaev Lemmas 5.1 and 7.3.3](https://arxiv.org/pdf/math/0101108#page=19) divides the full Fox torsion by \((U-1)(U^{-1}-1)\), up to one signed Laurent monomial, also when the fillings are done together (use the two disjoint acyclic solid-torus factors in the gluing law). The specialized numerator is
\[
 (U-1)\big((h-1)^2-h\big)=(U-1)(h^2-3h+1)
\]
because \({\cal D}(1)=1\). It is nonzero for every integer \(t\), including the centered \(h=1\). Thus no nonacyclic zero system is being divided. The usual \(U-1\) factor converts absolute torsion of the remaining rank-one knot exterior to its ordinary Alexander order. This yields \(h^2-3h+1\) up to the single ring unit. Multiplying by \(-h^{-1}\) is the normalization which is symmetric in \(U,U^{-1}\) and takes value \(1\) at \(U=1\), proving the stated \(\Delta_t\). In particular the breadth is \(2|t+2|\) (including zero at the midpoint).

The [ordinary Casson \(1/k\) surgery formula, e.g. Meilhan §2](https://msp.org/agt/2008/8-2/agt-v8-n2-p05-s.pdf#page=2), for an actual knot in an oriented integral homology sphere, adds \(k\Delta_t''(1)/2\). Here the second derivative is \(-2(t+2)^2\). This is an ordinary signed calculation in a genuine \(Y_t\), not a Walker normalization in a rational homology sphere. The real \(Y_t\cong Y\) from §1 and the calibrated orientation therefore give the displayed Casson identities. Finally the Casson invariant of a genuinely simply connected integral homology sphere is zero (there is no nontrivial representation), so if \(M_0\) is simply connected, then \(k\ne0\) and the formula can vanish only for \((t+2)^2=4\). This does not exclude the actual remaining pair \(t=0,-4\).
