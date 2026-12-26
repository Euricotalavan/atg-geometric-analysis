# An actual isolated negative knot action has a smooth invariant spanning double with exchanged homology handlebodies

**R569, actual seam and bank statement.** Let \(Y\) be a closed oriented integral homology three-sphere with a supplied smooth orientation-reversing involution \(\tau\) preserving the actual knot \(K\), acting freely on \(K\), and having isolated fixed set. Then there is a smooth closed connected oriented embedded \(\tau\)-invariant surface \(\Sigma\) containing \(K\). Its two faces along \(K\) are actual invariant connected Seifert surfaces \(F_+,F_-\), each of even genus and each containing exactly one of the two actual fixed centers. The restriction of \(\tau\) preserves \(\Sigma\)'s orientation and exchanges the two complementary banks. The banks are actual integral homology handlebodies, with complementary primitive Lagrangians in \(H_1(\Sigma;\mathbb Z)\) exchanged by the actual boundary involution. Neither bank is asserted to be a handlebody, nor either face to minimize genus.

## 1. Simultaneous regular levels and the smooth physical seam

Use the [actual equivariant meridional phase construction](poincare-r03-a-genuine-smooth-isolated-negative-knot-action-admits-an-invariant-even-genus-seifert-surface.md), including its genuine framing and opposite-center parity. In the actual invariant preferred tube
\[
 \tau(\theta,z)=(h(\theta),e^{2\pi i A(\theta)}\bar z),\qquad
 A(h(\theta))=A(\theta)
\]
with smooth periodic real \(A\), and \(h\) free. The smooth genuine meridional map \(g:E\to S^1\) of that result satisfies \(g\tau=\bar g\), sends the two actual centers \(y_+,y_-\) to \(1,-1\) respectively, and on the true boundary collar is \(g(\theta,r)=e^{2\pi i(r-A(\theta)/2)}\), where \(r\) is actual meridional phase, independent of radial depth.

Both \(1\) and \(-1\) can be made regular at once with that exact collar and those center values unchanged. Near each center, take the real logarithm of \(g/g(y_\pm)\) vanishing there and invariant exponential coordinates with \(\tau x=-x\). The logarithm is odd. Add an arbitrarily small linear term times an even radial bump making its derivative nonzero at that center. Protect smaller neighborhoods of both centers and of the actual boundary collar. On the remaining compact free locus take finite disjoint-companion chart pairs \(U,\tau U\), and odd real bumps spanning the target tangent by variation of parameters at every point there, just as for the one-level construction. Perturb by the exponential of their real linear combination. That parameter family is a submersion on the free compact region even at either target value. Parametric transversality for the two specified point levels gives a common full-measure set of sufficiently small parameters. Where the parameters are not needed, submersion in smaller center neighborhoods and the collar persists under small \(C^1\) change; supports avoid the centers and exact boundary phase. This keeps equivariance and the actual meridional class.

For either level the unique boundary curve is the product phase graph \(r=A/2\bmod1\) or \(r=A/2+1/2\bmod1\). Its connected surface component is invariant, lies in the actual exterior, and is compact oriented with a single boundary. The involution preserves its surface orientation because it reverses both ambient orientation and the transverse target orientation at the level. The only possible fixed point on each component is its own center in that level. Euler characteristic of the surface double branched quotient gives
\(\chi(F_E)=2\chi(F_E/\tau)-\#\mathrm{Fix}\). The left side is odd, so each component contains its center; with one boundary on the quotient this also gives even genus. The two components are disjoint in the actual exterior; no additional closed level components are needed.

Join them through the tube by the **single smooth signed radial strip**
\[
        (\theta,s)\longmapsto(\theta,s e^{\pi i A(\theta)}),
        \qquad -\rho_0\le s\le \rho_0 ,
\]
where \(\rho_0\) is the actual tube radius. The \(s=+\rho_0\) and \(s=-\rho_0\) ends are precisely the two real boundary graphs. The collar on each exterior surface is product in radial depth, so the two joins are smooth in the same slightly extended preferred tube; the displayed strip is smooth through \(s=0\), which is exactly \(K\). The action on the strip is \((\theta,s)\mapsto(h(\theta),s)\), by the actual equality for \(A\). Each halved strip is an annular extension of its own face; it adds no genus or fixed centers. This produces the claimed smooth connected surface. Choose one face orientation relative to the other so that the induced boundary orientations along \(K\) are opposite. Hence \(\Sigma\) is oriented, with \(\tau|_\Sigma\) orientation preserving on both faces and along the seam by continuity.

## 2. Actual bank exchange and integral kernels

A connected closed two-sided surface in an oriented integral homology sphere separates: otherwise an arc through its connected complement can complete a short transverse segment to a closed loop meeting it algebraically once, contradicting \(H_1(Y;\mathbb Z)=0\). There are exactly two complementary components because the surface is connected and has a two-sided product neighborhood; every component of the complement meets one of these two collar sides. Since \(\tau\) reverses the ambient orientation but preserves the surface orientation, it reverses the normal orientation, so it exchanges the actual compact complementary banks \(B_+,B_-\). In particular the genuine oriented gluing can be expressed as \(B_+\cup_{\tau|_\Sigma}(-B_+)\), by identifying the second abstract copy with the actual second bank via \(\tau\).

Put \(G=g(\Sigma)=g(F_+)+g(F_-)\). Integral Mayer–Vietoris gives an isomorphism
\[
 (i_{+*},-i_{-*}):H_1(\Sigma;\mathbb Z)
      \ \xrightarrow{\ \cong\ }\ H_1(B_+;\mathbb Z)\oplus H_1(B_-;\mathbb Z),
\]
using \(H_2(Y)=H_1(Y)=0\). The two groups on the right are exchanged by \(\tau\); each is therefore free of rank \(G\). The preceding Mayer–Vietoris boundary carries the actual fundamental class of \(Y\) to the fundamental class of the separating \(\Sigma\), hence is onto \(H_2(\Sigma;\mathbb Z)\), giving \(H_2(B_\pm;\mathbb Z)=0\). Both banks have connected nonempty boundary, thus \(H_3(B_\pm;\mathbb Z)=0\). Their integral homology is exactly that of genus-\(G\) handlebodies.

The two genuine kernels of \(i_{\pm*}\) are complementary primitive direct summands of rank \(G\) by the isomorphism. Each is isotropic for the intersection form on \(\Sigma\): its elements are boundaries of classes in \(H_2(B_\pm,\Sigma;\mathbb Z)\), and by Poincaré–Lefschetz duality their boundary Poincaré duals are restrictions of \(H^1(B_\pm;\mathbb Z)\) classes. The cup product of two such restrictions evaluates to zero on \([\Sigma]\), since \(i_{\pm*}[\Sigma]=0\) in \(H_2(B_\pm;\mathbb Z)\). Thus they are integral Lagrangians, and naturality of actual inclusions makes the restriction of \(\tau\) exchange them. This is a geometric marked decomposition, not a statement about arbitrary Heegaard splittings or smooth recognition of the ambient homology sphere. \(\square\)
