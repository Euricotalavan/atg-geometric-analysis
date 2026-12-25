# A genus-one fibred knot in an SU(2)-cyclic integral homology sphere recognizes its actual sphere ambient

Let \(K\) be an actual fibred knot with once-punctured-torus fibre in an oriented integral homology sphere \(Y\). Its compact exterior is the genuine standard trefoil or figure-eight exterior, allowing a mirror and **without prescribing the initial peripheral parametrization**. In a suitable oriented known-\(S^3\) comparator \((S^3,K_0)\), the actual preferred pair transports as
\[
            (\mu_K,\lambda_K)\longmapsto
                 \eta(\mu_{K_0}+r\lambda_{K_0},\lambda_{K_0}),
              \qquad \eta=\pm1,\quad r\in\mathbb Z .
\]
Thus \(Y\) is the actual reciprocal filling \(S^3_{1/r}(K_0)\), with \(r=0\) denoting the actual meridian. In these fixed true marks,
\[
 \lambda_{\rm Cass}(Y)=
 \begin{cases}
    r & \text{in the trefoil case},\\
   -r & \text{in the figure-eight case}.
 \end{cases}
\]
In particular if all homomorphisms \(\pi_1(Y)\to SU(2)\) have abelian image, then \(r=0\), and the actual pair is the corresponding genuine sphere-knot pair. This includes simply connected \(Y\). It does not recognize any homology sphere lacking the supplied actual genus-one fibre or assume a finite-group recognition theorem.

## 1. Classify the true integral fibre lattice and the compact exterior

Write \(A\in SL(2,\mathbb Z)\) for the actual map on the integral homology of the oriented once-punctured-torus fibre; the monodromy preserves orientation since the exterior and base circle are oriented. The mapping-torus homology sequence gives
\[
             H_1(Y\setminus\operatorname{int}\nu K;\mathbb Z)
                 \cong\mathbb Z\oplus\operatorname{coker}(A-I).
\]
The left group is \(\mathbb Z\) by the homology sphere and its actual knot tube. Hence \(\det(A-I)=\pm1\), and \(2-\operatorname{tr}A=\pm1\), so \(t=\operatorname{tr}A\) is \(1\) or \(3\).

Cayley–Hamilton makes the actual integral lattice a module over \(R=\mathbb Z[\alpha]\), with \(\alpha\) acting as \(A\) and with irreducible rational polynomial \(T^2-tT+1\). After tensoring with \(\mathbb Q\) the module is one-dimensional over the quadratic field; choosing a field basis and clearing denominators identifies its lattice with a fractional \(R\)-ideal. For \(t=1\) take \(\alpha=(1+\sqrt{-3})/2\); the absolute norm is Euclidean by rounding the two real lattice coordinates in \(1,\alpha\), since \(|u^2+uv+v^2|\le3/4\) for coordinate errors \(|u|,|v|\le1/2\). For \(t=3\) take \(\alpha=(3+\sqrt5)/2=1+\varphi\), with \(\varphi=(1+\sqrt5)/2\); \(R=\mathbb Z[\varphi]\), and now round in \(1,\varphi\), using \(|u^2+uv-v^2|\le3/4\). These estimates apply to the quotient of any two field elements with nonzero divisor and give the Euclidean division inequality after multiplying back. Thus each fractional ideal is principal. Its generator and its \(\alpha\)-multiple are an integral basis, giving the **integral** conjugacy
\[
             A\sim_{GL(2,\mathbb Z)}
                       \begin{pmatrix}0&-1\\1&t\end{pmatrix}.
\]

In the genuine standard trefoil exterior the fibre is a punctured torus and the trace is one, as in the [explicit trefoil fibration and trace calculation, §2](poincare-r03-an-actual-genus-one-knot-exterior-has-more-than-one-integral-l-space-slope-exactly-when-it-is-trefoil.md#2-trace-one-recognizes-the-actual-unparametrized-exterior). For the genuine standard figure-eight exterior [Baker–Cooper, §3, printed p. 248 / PDF p. 10](https://web.math.ucsb.edu/~cooper/36.pdf#page=10) describe the punctured-torus fibration and its two opposite twists. Their two elementary shears have product of determinant one and trace three. Thus the preceding lattice conjugacy matches the actual monodromy homology to the standard monodromy in its indicated case.

This matches the actual unparametrized compact mapping tori. Indeed a \(GL(2,\mathbb Z)\) change of basis is realized by a homeomorphism of the punctured torus, allowing orientation reversal. After conjugation and straightening the boundary maps to be the identity, the monodromies with equal homology action differ in their pointwise-boundary mapping classes by a power of the boundary twist: use [Farb–Margalit, Proposition 3.19, physical p. 102](https://euclid.nmu.edu/~joshthom/teaching/ma589/farbmarg.pdf#page=102) to cap to a once-marked torus and their [Theorem 2.5, physical pp. 70–71](https://euclid.nmu.edu/~joshthom/teaching/ma589/farbmarg.pdf#page=70) for homology faithfulness on the torus. For a marked point, correct the isotopy at each time by the torus translation returning its moving point, so the marked homology action is faithful as well. A boundary twist on the compact punctured torus is isotopic to the identity when boundary points may move, by rotating the boundary end through a full turn in the collar. The composition gives a homeomorphism of compact exterior bundles, not an identification relative to a preassigned meridian. Choose the mirror comparator if necessary so that the resulting exterior homeomorphism preserves the supplied ambient orientation.

## 2. Carry the true restoring slope and read Casson

The preferred longitude is the unique primitive unoriented kernel of the map from the actual boundary homology into exterior homology. A homeomorphism of these real exteriors preserves that kernel. The meridian maps to a generator of exterior homology, so its \(K_0\)-meridional coefficient is \(+1\) or \(-1\). The two preferred oriented pairs use the same boundary intersection convention; the orientation-preserving exterior homeomorphism forces the longitude sign to agree with that coefficient. This gives the displayed pair with the single integer \(r\). In particular the actual filled manifold, with its filled core, is the claimed reciprocal surgery, because a map sending actual meridian to attached meridian extends over solid tori and carries the cores. We have not assumed \(r=0\).

The actual infinite cyclic cover is the fibre times a line, with deck action given by the monodromy (or its inverse, with the same determinant polynomial). The centred polynomial \(T^{-1}\det(TI-A)\), normalized to value \(1\) at \(T=1\), is therefore
\[
                \Delta_{K_0}(T)=1+\varepsilon(T+T^{-1}-2),
                \qquad \varepsilon=(2-t)^{-1}=
                      \begin{cases}1&t=1,\\-1&t=3.\end{cases}
\]
Consequently \(\Delta_{K_0}''(1)/2=\varepsilon\), also for a mirror. The [signed null-homologous Casson–Walker surgery formula, Ni–Wu, Proposition 3.1, physical p. 10](https://arxiv.org/pdf/1009.4720#page=10) (its integer Casson normalization on these homology spheres) gives \(\lambda_{\rm Cass}(Y)=r\varepsilon\). The known sphere and the actual \(L(1,r)\) lens term have zero Casson invariant; \(L(1,r)\) is a genus-one gluing with meridians meeting once. The case \(r=0\) is the actual \(K_0\)-meridian and gives the known sphere directly.

If all honest \(SU(2)\) images of the actual \(Y\) are abelian, they are trivial because the manifold is an integral homology sphere. There are no irreducible representations, so the ordinary signed Casson count is zero, by its [actual irreducible-intersection definition, Taubes, Definition 3.1, physical p. 14](https://projecteuclid.org/journals/journal-of-differential-geometry/volume-31/issue-2/Cassons-invariant-and-gauge-theory/10.4310/jdg/1214444327.pdf#page=14). Hence \(r=0\); it is the standard comparator meridional filling, not an unknown homotopy sphere identified from its group.