# The actual marked orbifold quotient sharpens covered-cap volume and core errors by a full covering degree

**R569 — sharp uniform comparison through the fixed actual base.** Keep a genuine hyperbolic knot exterior \(X\) in an oriented integral homology 3-sphere, its ordinary actual degree-\(m\) cyclic exterior \(X_m\), and the actual slope \(s=p\mu_m+q\lambda_m\), \(\gcd(p,q)=1\). On the fixed base horotorus write \(u,v,A\) for the actual meridian and longitude translations and the area. Put
\[
       Z=|mpu+qv|^2,\qquad D=\frac{mA}{Z}.
\]
There is a universal \(L_0>0\) such that if \(Z/A>L_0^2\), the actual marked cap \(M=X_m(s)\) is hyperbolic, its genuine attached core is a geodesic up to isotopy, and
\[
 \begin{aligned}
            m\operatorname{Vol}(X)-\operatorname{Vol}(M)&=\pi^2D+O(D^2/m),\\
            \operatorname{length}(c_s)&=2\pi D+O(D^2/m).
 \end{aligned}
\]
Both error constants are universal. This improves the \(O(D^2)\) direct estimate from [the actual varying-cover theorem](poincare-r03-actual-nonzero-numerator-caps-of-a-hyperbolic-knot-have-a-uniform-cyclic-cover-volume-defect-and-core-length-asymptotic.md). In particular, for every \(p\ne0\) and uniformly over its denominators for all large \(m\), the error is \(O_X(1/(m^3p^4))\). No hyperbolicity assumption on a short smooth original filling is needed, and no asymptotics for the preferred zero are claimed.

## 1. Genuine orbifold cap and marked smooth pullback

Let \(d=\gcd(|mp|,|q|)\), using \(\gcd(k,0)=|k|\). Primitivity upstairs implies \(d=\gcd(m,|q|)\). Denote by \(\beta=(mp\mu+q\lambda)/d\) the genuine primitive base slope and by \(O\) the actual orbifold cap with this meridian and genuine core of order \(d\) (if \(d=1\), the usual smooth cap). Apply [Hodgson–Kerckhoff, *The shape of hyperbolic Dehn surgery space*, Theorems 5.11–5.12, physical pp. 54–56, and generalized coefficient convention physical p. 4](https://msp.org/gt/2008/12-2/gt-v12-n2-p09-s.pdf#page=54) on the fixed base \(X\) with coefficient \(c=mp\mu+q\lambda=d\beta\). Its normalized length is \(L_{\rm base}=\sqrt{Z/A}\). For a sufficiently large universal \(L_0\) their radial deformation exists and reaches the structure with generalized coefficient \(c\). By their convention the actual primitive \(\beta\) has imaginary complex length \(2\pi i/d\) at the endpoint, so the completed hyperbolic metric is on the true marked \(O\) with cone angle \(2\pi/d\), not a smooth filling of the primitive reduced slope unless \(d=1\).

To identify the true cover, let \(P_m=\langle m\mu,\lambda\rangle\) in the base peripheral lattice \(P\). Choose a complementary primitive \(\gamma\in P\) with \((\beta,\gamma)\) a basis. The genuine orbifold solid torus in \(O\) has orbifold group \(P/\langle d\beta\rangle\cong C_d\times\mathbb Z\), with its finite subgroup the genuine core isotropy. Its index-\(m\) subgroup \(P_m/\langle d\beta\rangle\) meets that finite subgroup trivially: the primitive slope \(s\) of \(P_m\) projects to \(d\beta\), so \(P_m\cap\langle\beta\rangle=\langle d\beta\rangle\). Thus the actual degree-\(m\) orbifold cover over the attached torus is a connected smooth solid torus whose marked disk slope is \(s\). Equivalently, in disk and core directions it is the disk power of degree \(d\) and a core covering of degree \(m/d\), allowing the actual longitude shear; the local index follows from the trivial intersection with isotropy. The underlying global meridional degree modulo \(m\) extends over \(O\) because it vanishes on \(d\beta=mp\mu+q\lambda\), and on the actual exterior is the original connected \(X_m\) cover. Gluing the actual marked solid torus therefore gives exactly \(M=X_m(s)\), not a different slope. This makes the canonical smooth hyperbolic metric on \(M\) a local pullback from the orbifold metric; the actual core is geodesic and carries the standard smooth solid torus after pullback.

## 2. Exact multiplication and the signed second order on fixed rays

The visual-area estimate from equation (43) and the Schläfli integration in [the actual direct theorem, §1](poincare-r03-actual-nonzero-numerator-caps-of-a-hyperbolic-knot-have-a-uniform-cyclic-cover-volume-defect-and-core-length-asymptotic.md#1-the-actual-lifted-cusp-and-a-universal-defect-estimate) are estimates for arbitrary generalized coefficients of Hodgson–Kerckhoff. On the fixed base the visual area at the endpoint is \(4\pi^2/L_{\rm base}^2+O(L_{\rm base}^{-4})\). This is \(\mathcal A_O=(2\pi/d)\operatorname{length}(c_O)\) on the genuine base core, including \(d=1\). The base volume loss is \(\pi^2/L_{\rm base}^2+O(L_{\rm base}^{-4})\), with the same universally controlled type of error. The actual pulled-back volume loss multiplies by \(m\). The actual upstairs core length is \((m/d)\operatorname{length}(c_O)\), hence equals \(m\mathcal A_O/(2\pi)\). Since \(L_{\rm base}^{-2}=D/m\), both errors become \(O(D^2/m)\). As before \(D\le |v|^2/(mp^2 A)\) for \(p\ne0\). This proves the stated uniform conclusions, through the actual fixed base rather than by treating a varying family as a fixed exterior.

At a fixed nonzero numerator \(p>0\) and fixed primitive denominator \(q\), expansion of the actual squared vector \(Z\) now gives
\[
 m\operatorname{Vol}(X)-\operatorname{Vol}(M)
  =\frac{\pi^2 A}{m p^2|u|^2}
    -\frac{2\pi^2 A q\,\langle u,v\rangle}{m^2p^3|u|^4}
    +O_{X,p,q}(m^{-3}).
\]
The same displayed expansion for \(\operatorname{length}(c_s)\) replaces \(\pi^2\) in both coefficients by \(2\pi\). Thus when \(\langle u,v\rangle\ne0\), any two *fixed* distinct primitive denominators with that same positive \(p\) have different volumes for every sufficiently large \(m\), with the sign of \(\operatorname{Vol}(M_{m;p,q})-\operatorname{Vol}(M_{m;p,q'})\) eventually the sign of \((q-q')\langle u,v\rangle\). This is a genuine signed marked comparison, not a claim that all different slopes must have different volume. ∎