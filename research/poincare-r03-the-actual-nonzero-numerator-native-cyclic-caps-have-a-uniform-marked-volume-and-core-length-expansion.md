# The actual nonzero-numerator native cyclic caps have a uniform marked volume and core-length expansion

Fix either genuine hyperbolic native exterior \(E=E_j\) used in [the actual ordinary cyclic comparison](poincare-r03-the-actual-ordinary-cyclic-native-exteriors-have-positive-rank-and-heegaard-gradients.md); for the statements about volume and core length alone, any supplied connected orientable hyperbolic one-cusp exterior with the same primitive peripheral degree convention suffices. Let \(E_m\) be the genuine ordinary degree-\(m\) cover and \(X_m(p,q)=E_m(p\mu_m+q\lambda_m)\) the actual cap for a coprime pair \((p,q)\). These cap manifolds are hyperbolic for every \(p\ne0\) and every sufficiently large \(m\), with the cutoff independent of \(p,q\). In that region the true core is geodesic and, with \(L=L_{m,p,q}\) the exact normalized length of the actual capped slope,
\[
\begin{aligned}
      m\operatorname{Vol}(E)-\operatorname{Vol}(X_m(p,q))
            &=\frac{\pi^2}{L^2}+O(L^{-4}),\\
      \ell(\text{actual cap core})
            &=\frac{2\pi}{L^2}+O(L^{-4}).
\end{aligned}
\]
The error constants in these displayed formulas can be universal. In particular the positive volume defect is \(O_E(1/(mp^2))\), with a uniform \(O_E(1/(m^2p^4))\) error about its displayed leading term. This includes \(q=0,\ |p|=1\), the actual full cyclic branch cap, with no ramification claim about other slopes and no \(p=0\) conclusion.

## 1. The actual cusp vectors and the true metric region

Choose an embedded horotorus in the genuine \(E\), with true \(\mu,\lambda\) translation vectors \(u,v\) and area \(a=|\det(u,v)|\). The ordinary covering torus is connected because the actual meridian degree is one, and its true lattice is \((mu,v)\) with area \(ma\). The same universal Euclidean plane is used before and after lifting. Thus
\[
                    L^2=\frac{\|mpu+qv\|^2}{ma}
                        \ \ge\ m p^2\,\frac{w^2}{a},
                \qquad w=\operatorname{dist}(u,\mathbb R v)>0 .
\]
This keeps the complete hyperbolic metric on the actual degree-\(m\) cover; its volume is exactly \(m\operatorname{Vol}(E)\). The primitive slope upstairs is actually the meridian of the attached solid torus, and the normalized length is calculated in its genuine actual cusp. At \(q=0\), primitivity makes \(p=\pm1\), and the native tube disk-power map gives the actual branched cap.

It suffices to take \(m\ge \max(1,\lceil24\pi^2 a/w^2\rceil)\) for every nonzero \(p\). Then \(L^2\ge24\pi^2\), in particular \(L\ge7.515\). [Hodgson–Kerckhoff, Theorem 1.3, physical p.5, and Theorem 5.7 with Remark 5.8, physical pp.36–37](https://arxiv.org/pdf/math/0204345#page=5) supply the genuine cone path for this very filling from the complete lifted cusp to angle \(2\pi\). The true core becomes geodesic in the completed smooth hyperbolic metric. The normalized input does not require comparison of maximal cusps among the covers.

## 2. Uniform first-order terms from the actual one-core deformation

Use the literal Hodgson–Kerckhoff quantities \(t=\alpha^2\) and \(U(t)=\alpha/\ell_\alpha\) for the cone angle \(\alpha\) and its genuine singular-core length \(\ell_\alpha\). In [Proposition 5.6 and equations (37), (40)–(43), physical pp.34–36](https://arxiv.org/pdf/math/0204345#page=34), the initial limit is \(U(0)=L^2\) and their estimates give
\[
      -G(z)\le U'(t)\le\widetilde G(z),\qquad
      G(z)=\frac{1+z^2}{6.7914z^3},\qquad
      \widetilde G(z)=\frac{(1+z^2)^2}{6.7914z^3(3-z^2)} .
\]
The ensuing cone theorem keeps their packing parameter \(z\ge\tanh(0.531)>0.48\) throughout \(0<t\le(2\pi)^2\) (with \(z\le1\)). Both positive functions are \(<3\) there: the numerator-denominator ratios before \(6.7914 z^3\) are each at most two, and \(2/(6.7914\cdot0.48^3)<3\). The fundamental theorem of calculus from positive \(t\) to \(t'\) and passage to the supplied cusp limit give
\[
                   |U(t)-L^2|\ \le\ 12\pi^2=:B .
\]
Because we chose \(L^2\ge2B\), it follows that \(U(t)\ge L^2/2\) and
\[
                   \left|\frac1{U(t)}-\frac1{L^2}\right|
                     \le \frac{2B}{L^4}.
\]
This is uniform in the cusped manifold, so remains valid when the actual input manifold varies with \(m\).

The exact [Hodgson–Kerckhoff Schläfli formula (49), physical p.41](https://arxiv.org/pdf/math/0204345#page=41) is \(-dV/dt=1/(4U(t))\). Integrating gives positive loss and
\[
 \left|m\operatorname{Vol}(E)-\operatorname{Vol}(X_m(p,q))-\frac{\pi^2}{L^2}\right|
      \le \frac{24\pi^4}{L^4}.
\]
At the other endpoint \(\ell_{2\pi}=2\pi/U((2\pi)^2)\), giving the error bound \(48\pi^3/L^4\) for the core. The loss itself is at most \(2\pi^2/L^2\), hence at most \(2\pi^2a/(w^2mp^2)\) in the actual marked lattice. This is not an application of a fixed-parent asymptotic while silently changing the parent.

For the actual late six-turn parents the [true rectangular cusp comparison](poincare-r03-the-actual-six-turn-native-cover-grid-has-uniform-hyperbolic-regions-and-exact-fixed-parent-volume-bands.md) gives \(w^2/a=L_j^2\) bounded away from zero and
\[
                       L^2=mp^2 L_j^2+\frac{q^2}{m L_j^2}.
\]
Thus in that supplied family the high-degree threshold and the volume/error constants after substitution are independent of all late \(j\). For the other supplied joint parent the formulas above are asserted for each fixed actual \(E_j\). The independent genuine genus estimate remains a different conclusion, not a rank or symmetry claim from volume.
