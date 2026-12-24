# Every actual unit-drill filling core has infinite-group integral-homology-sphere cyclic branch covers

Keep the genuine unit drill \(Z\), an actual integral-homology-sphere slope \(\lambda\) and its true filling core \(J\) in \(Y=Z(\lambda)\). For every degree \(m\ge1\), the actual \(m\)-fold cyclic cover branched along \(J\), denoted \(Y_m\), is an integral homology sphere and its group surjects onto \(\pi_1(Y)\), hence is infinite. For all sufficiently large \(m\) these actual covers are hyperbolic with
\[
       0<m\,\operatorname{vol}(Z)-\operatorname{vol}(Y_m)
            \le \frac{6\pi^2\operatorname{vol}(Z)}
                      {m\,\ell_T(\lambda)^2} .
\]
Here \(T\) is any one fixed embedded horospherical cusp section of \(Z\). The onset of hyperbolicity and of strict volume growth can be chosen uniformly over the actual integral-homology-sphere slopes on that cusp. This concerns the genuine upstairs filling core, not the separate ribbon branch knot downstairs.

## 1. Take the true cyclic cover and fill its actual primitive lifted meridian

The [actual genus-one unit-core theorem, §1](poincare-r03-every-actual-unit-drill-homology-filling-core-has-genus-one-and-zero-alexander-module.md#1-the-actual-longitude-filling-kills-only-commutators-in-the-cyclic-kernel) gives the genuine character \(\chi:\pi_1 Z\to\mathbb Z\), with perfect kernel \(N\). Orient \(\lambda\) so that \(\chi(\lambda)=1\); the genuine preferred longitude \(\sigma\) maps to zero. The actual connected \(m\)-fold cyclic exterior cover \(Z_m\) is associated to \(G_m=\chi^{-1}(m\mathbb Z)\). Its true peripheral image surjects onto the deck \(C_m\) since it contains \(\lambda\), so this cover has one cusp. The actual peripheral lattice is \(\langle m\lambda,\sigma\rangle\), with \(\lambda^m\) the genuine primitive lift that closes after \(m\) meridional turns. The actual branched completion fills precisely that slope: on the attached true solid torus the local map is \((z,u)\mapsto(z^m,u)\) in a basis with \(\lambda\) meridional and \(\sigma\) longitudinal. A change of the longitudinal framing by an integer shear only changes this boundary description, not the actual covering or the meridian.

The extension \(1\to N\to G_m\to m\mathbb Z\to1\) is split by \(\lambda^m\). Since \(N\) is perfect, \(H_1(Z_m;\mathbb Z)=m\mathbb Z\). Filling kills its chosen generator, giving \(H_1(Y_m;\mathbb Z)=0\), hence the integral homology-sphere assertion. The inclusion \(G_m\to\pi_1Z\), followed by the genuine restoration to \(\pi_1(Y)=\pi_1Z/\langle\!\langle\lambda\rangle\!\rangle\), is onto: any element has the same image as its product by a suitable power of the killed \(\lambda\), and the product lies in \(G_m\). It kills the genuine lifted meridian \(\lambda^m\), giving the claimed epimorphism on the filled groups. The [actual no-finite-filling theorem](poincare-r03-the-actual-disconnected-five-by-five-unit-drill-has-no-finite-homology-sphere-filling.md) gives infinitude of this target, with no identification of low-degree covers needed.

## 2. Use the length on the one actual lifted cusp

Write \(A=\operatorname{area}(T)\), \(\ell=\ell_T(\lambda)\) and \(V=\operatorname{vol}(Z)\). The preimage of \(T\) is one embedded horospherical section of area \(mA\); the lifted slope projects to \(m\) times the straight \(\lambda\)-vector and has length \(m\ell\). Its normalized length is \(\sqrt m\,\ell/\sqrt A\). The lifted complete exterior has volume \(mV\). Thus as soon as \(\sqrt m\,\ell/\sqrt A\ge7.515\), [Hodgson–Kerckhoff, *Universal bounds for hyperbolic Dehn surgery*, Theorem 5.7 and Remark 5.8, physical PDF p. 44](https://annals.math.princeton.edu/wp-content/uploads/annals-v162-n1-p06.pdf#page=44) give an actual hyperbolic metric on the filling, with a cone deformation from the cusped exterior. The positive core length in the interior of this deformation gives the strict upper volume bound by the Schläfli formula. This supplies hyperbolicity without an appeal to closed geometrization.

When also \(m\ell>2\pi\), the metric comparison of [Futer–Kalfagianni–Purcell, Theorem 1.1, PDF p. 2 and its final comparison on p. 13](https://arxiv.org/pdf/math/0612138#page=13) gives the lower bound
\[
             \operatorname{vol}(Y_m)\ge
                \big(1-(2\pi/(m\ell))^2\big)^{3/2}\,mV .
\]
The hyperbolic metric required by that comparison is already supplied by Hodgson–Kerckhoff. Since \(1-(1-s)^{3/2}\le 3s/2\) for \(0\le s\le1\), this is the claimed explicit error. Finally every actual \(\lambda\) with \(\Delta(\lambda,\sigma)=1\) has the same perpendicular height \(d=A/\ell_T(\sigma)>0\) above the line of \(\sigma\) in the fixed lattice, hence \(\ell\ge d\). Choose an integer \(m_0\) so that \(m_0d>2\pi\), \(\sqrt{m_0}d/\sqrt A\ge7.515\) and \((m_0+1)d^2>6\pi^2\). For every such \(\lambda\) and every \(m\ge m_0\), both successive covers are hyperbolic and the lower bound for \(Y_{m+1}\) is greater than \(mV\), which exceeds \(\operatorname{vol}(Y_m)\). This gives the uniform strictly growing volume tail on the actual marked family.
