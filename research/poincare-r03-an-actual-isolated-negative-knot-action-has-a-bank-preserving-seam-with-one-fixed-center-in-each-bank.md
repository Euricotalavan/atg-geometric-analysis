# An actual isolated negative knot action has a bank-preserving seam with one fixed center in each bank

**R570, actual alternate seam.** Let \(K\) be a supplied smooth knot in a closed oriented integral homology sphere \(Y\). Let \(\tau\) be a supplied smooth orientation-reversing involution preserving \(K\), free on \(K\), with isolated fixed set. There are two genuine connected Seifert surfaces of equal genus \(h\), exchanged by \(\tau\), whose interior-disjoint union along \(K\) is a smooth embedded closed surface \(\Sigma\) of genus \(2h\). The restriction of \(\tau\) to \(\Sigma\) is free and orientation reversing. It preserves each actual complementary bank and has exactly one fixed center in each bank. The actual banks are integral homology handlebodies, and the induced involution on each bank's rational first homology has \(+1\) and \(-1\) eigenspaces both of dimension \(h\). These conclusions assert neither minimum genus nor that either bank is a handlebody.

## 1. Genuine conjugate regular levels, exchanged faces and bank preservation

Use the [genuine equivariant meridional phase construction](poincare-r03-a-genuine-smooth-isolated-negative-knot-action-admits-an-invariant-even-genus-seifert-surface.md). In the actual preferred tube the symmetry has form
\[
 \tau(\theta,z)=(h_0(\theta),e^{2\pi i A(\theta)}\bar z),
 \qquad A(h_0(\theta))=A(\theta)
\]
for smooth real periodic \(A\) and free \(h_0\). The actual equivariant circle map \(f\) on the genuine exterior has boundary phase \(r-A(\theta)/2\) in real turns, independent of radial depth in the collar, and sends the actual fixed centers to \(1,-1\). In contrast to the [center-on-the-seam construction](poincare-r03-an-actual-isolated-negative-knot-action-has-a-smooth-invariant-spanning-double-with-exchanged-homology-handlebodies.md), use the conjugate pair \(i,-i\) of target values. Small invariant neighborhoods of the centers miss both values. The actual collar is already a submersion. On the remaining compact free locus use finitely many smooth odd real bump functions supported in disjoint-companion chart pairs, at least one nonzero at every point. Exponential multiplication by their small real linear combinations preserves equivariance and the exact boundary formula. The parameter map is a submersion on the covered region; ordinary parametric transversality and the just-protected regions give simultaneous regularity of \(i,-i\). In fact either is regular exactly when the other is, by equivariance.

Each resulting level has a unique boundary graph on the true torus, namely \(r=A/2+1/4\) or \(A/2+3/4\bmod1\). Keep only its genuine connected component containing that graph; the components are disjoint in the exterior, exchanged by \(\tau\), cooriented and oriented, and of equal genus \(h\). The actual signed radial strip
\[
   (\theta,s)\longmapsto(\theta,s\,i\,e^{\pi i A(\theta)}),
       \qquad -\rho_0\le s\le\rho_0
\]
has these exact two end curves on the tube of radius \(\rho_0\); it joins the product exterior collars smoothly and is smooth at \(s=0\), which is precisely \(K\). The two half strips extend the genuine exterior components to two connected Seifert surfaces. Their connected union is oriented by choosing their signs with opposite boundary orientation along \(K\). On this strip the actual involution is \((\theta,s)\mapsto(h_0(\theta),-s)\). Since \(h_0\) preserves orientation on the circle, this reverses the surface orientation, and the same sign holds on the whole connected surface. There are no actual fixed points on the surface: the faces are exchanged off \(K\), and the given action is free on \(K\).

The genuine two-sided \(\Sigma\) separates into exactly two banks as in the center-on-the-seam construction: a path joining its two sides in the complement would give a closed cycle meeting it once, impossible in \(Y\). The sign of \(\tau\) on the ambient orientation and on the connected surface orientation is negative in both cases, so it preserves the normal orientation and hence preserves each actual bank individually. The free orientation-reversing quotient of \(\Sigma\) is closed nonorientable, with Euler characteristic \(\chi(\Sigma)/2\), hence has nonorientable genus \(2h+1\).

## 2. The actual center count and rational homology action

Write \(B\) for either actual compact bank. Integral Mayer–Vietoris for the two banks again gives \(H_2(B;\mathbb Z)=0\), because the fundamental class of \(Y\) has boundary the full fundamental class of the separating surface, and \(H_1(B;\mathbb Z)\) is a direct summand of \(H_1(\Sigma;\mathbb Z)\). Each connected bank has nonempty boundary \(\Sigma\) and \(H_3(B;\mathbb Z)=0\). For each bank individually, doubling along the actual boundary gives \(2\chi(B)-\chi(\Sigma)=0\) by the odd-dimensional closed oriented Euler characteristic. Consequently \(H_1(B;\mathbb Z)\) is free of rank \(2h\), with no assumption that the two banks are homeomorphic.

All possible fixed points of \(\tau|_B\) are genuine isolated interior centers, because \(\tau\) acts freely on the boundary. An invariant metric conjugates the derivative at an actual isolated center to \(-I\) in dimension three, so its local fixed-point index is \(+1\). The Lefschetz fixed-point formula on this actual compact bank therefore gives
\[
 \#\mathrm{Fix}(\tau|_B)
     =1-\operatorname{tr}(\tau_*|H_1(B;\mathbb Q)).
\]
The operator is involutive and its dimension \(2h\) is even, so the trace is even. Thus the count is odd for each of the two banks. The original involution has exactly two actual isolated centers by the genuine fixed-center theorem used in the phase construction; hence precisely one lies in each bank, the trace is zero in each case, and both rational eigenspaces have dimension \(h\). No diagonalization over \(\mathbb Z\), involution occurrence for arbitrary knots, or Heegaard recognition is asserted. \(\square\)
