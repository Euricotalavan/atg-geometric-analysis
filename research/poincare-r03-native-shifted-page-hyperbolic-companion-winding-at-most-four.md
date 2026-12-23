# The genuine hyperbolic shifted-page companion has winding at most four

In the [actual shifted page exterior](poincare-r03-native-shifted-page-exterior-tori-have-divisibility-constrained-double-solid-torus-pattern.md), suppose the actual double-solid-torus alternative of §2 occurs and its companion \(W\) is hyperbolic. Write \(s\) for its actual meridian in the hyperbolic \(Y'=X(m_0+n'v)\) and \(\tau\) for its actual longitude, with \(X\) the standard figure-eight exterior. The other marked slope \(\alpha=f s+d^2\tau\) is primitive and gives the actual lens of order \(p=|f|\). If \(p>21\), then \(2\le d\le4\). In particular this restricts the genuine high-framing residual. Neither a numerical systole estimate nor closed recognition of the original simply connected manifold is used. Nothing here asserts that \(W\) must be hyperbolic.

## 1. The marked distance imposes a short-census volume if \(d\ge5\)

On the one maximal horocusp of \(W\), let \(A\) be the Euclidean boundary area, and let \(\ell\) denote unnormalized slope lengths. The horocusp volume is \(A/2\), by integrating the squared inverse height in the upper-half-space model. Gabai–Haraway–Meyerhoff–Thurston–Yarmola [Theorem 1.2, physical p. 4](https://arxiv.org/pdf/2109.14570#page=4) therefore gives \(A\ge2\sqrt3\). The actual lens filling has finite fundamental group, so \(\ell(\alpha)\le6\) by Lackenby's [Theorem 3.1, physical p. 2](https://arxiv.org/pdf/math/9808120#page=2), or the Agol 6-theorem. If necessary take embedded horocusps approaching the maximal cusp: any length strictly greater than six persists under a small shrink.

The two actual marked lattice vectors \(s,\alpha\) span a Euclidean parallelogram of area \(d^2A\). Thus
\[
d^2A=\ell(s)\ell(\alpha)|\sin\theta|
\le6\ell(s).
\]
For \(d\ge5\), this yields \(\ell(s)\ge25\sqrt3/3>2\pi\). We already know that the actual \(W(s)=Y'\) is hyperbolic. The volume inequality of Futer–Kalfagianni–Purcell [Theorem 1.1, physical p. 2 and proof physical p. 13](https://arxiv.org/pdf/math/0612138#page=2) applies to this known metric target. In that proof the issue of geometrization is only obtaining the hyperbolic metric; its existence here is an existing fact about the actual figure-eight filling. Passing from slightly smaller embedded horocusps to the maximal one if needed, we obtain
\[
(1-4\pi^2/\ell(s)^2)^{3/2}\operatorname{vol}(W)\le \operatorname{vol}(Y').
\]
Since \(Y'\) is an actual hyperbolic filling of \(X\), its volume is strictly below \(\operatorname{vol}(X)\) by Thurston's volume decrease theorem (also explicitly cited in GHMTY [physical p. 5](https://arxiv.org/pdf/2109.14570#page=5)). Exact coarse bounds suffice: \(4\pi^2/\ell(s)^2 \le12\pi^2/625<5808/30625<19/100\) using \(\pi<22/7\). Also \(\operatorname{vol}(X)<51/25\): the two regular ideal tetrahedra have total volume \(6\Lambda(\pi/3)\) [Lobachevsky volume formula](https://users.monash.edu/~jpurcell/book/HypKnotTheory.pdf#page=186). Its integrated Fourier series is \((3\sqrt3/2)\sum_{i\ge0}((3i+1)^{-2}-(3i+2)^{-2})\). The first ten summands total less than \(781/1000\) by rational addition, and the remaining sum is less than \(\int_9^\infty2(3x+1)^{-3}\,dx=1/2352<1/2000\). With \(\sqrt3<97/56\), this is strictly below \(51/25\). It follows that
\[
\operatorname{vol}(W)<\frac{51/25}{(81/100)^{3/2}}
=\frac{2040}{729}<\frac{14}{5}<2.848 .
\]

## 2. The true lens filling of a census member cannot have large order

The actual one-cusped orientable hyperbolic \(W\) therefore lies among the ten manifolds of Milley's [Theorem 1.2, physical p. 1](https://arxiv.org/pdf/0809.0346#page=1). The [table in Futer–Kalfagianni–Purcell, Section 3, physical p. 9](https://arxiv.org/pdf/0804.1542#page=9) gives all actual lens fillings of those ten, by identifying them as double fillings of the magic manifold and using [Martelli–Petronio Appendix A.1](https://arxiv.org/pdf/math/0204228#page=39). The ten sets of orders, including \(S^3\) as order one, are
\[
\{5,10\},\ \{1\},\ \{5,15\},\ \{3\},\ \{2\},\ \{6\},\
\{9,13\},\ \{1\},\ \{1,18,19\},\ \{7,14,21\}.
\]
This is the census and literal lens-filling table from their argument, not the surrounding theorem's additional periodic-link hypotheses. An unoriented homeomorphism to a census manifold transports the entire set of torus slopes and preserves the lens group orders; no inference from first homology to lens recognition is needed. The actual filling \(W(\alpha)\) must therefore have order at most \(21\), contrary to \(p>21\). The contrapositive leaves \(d=2,3,4\) and the earlier coprimality and divisibility conditions, for hyperbolic \(W\) only.