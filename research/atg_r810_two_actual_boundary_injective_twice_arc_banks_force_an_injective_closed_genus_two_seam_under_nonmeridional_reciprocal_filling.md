# Two actual boundary-injective twice-arc banks force an injective closed genus-two seam under nonmeridional reciprocal filling

The following criterion concerns the actual decomposition of a four-contact essential sphere in an integral homology sphere under reciprocal surgery. Its scope is boundary-compressibility of a whole bank, not the existence of a compression of the four-punctured sphere or a bridge disk.

**Lemma (two boundary-incompressible banks).** Let \(X_A,X_B\) be the actual twice-arc exteriors cut out by \(S\). Suppose both closed genus-two boundaries
\[
\partial X_A\hookrightarrow X_A,\qquad
\partial X_B\hookrightarrow X_B
\]
are \(\pi_1\)-injective. Then for every reciprocal filling \(\alpha=\mu+q\lambda\), \(q\ne0\), the filled manifold \(Q\) contains an embedded \(\pi_1\)-injective closed genus-two surface.

**Proof.** The actual peripheral torus is partitioned cyclically into meridional annuli
\[
D_1,C_1,D_2,C_2,
\]
where the \(D_i\) belong to \(X_A\) and the \(C_i\) to \(X_B\). For the filling solid torus \(V\), write
\[
Y=X_B\cup_{C_1\sqcup C_2}V,\qquad
Q=X_A\cup_H Y,\qquad H=F\cup D_1\cup D_2.
\]
In the filling basis \((\alpha,\lambda)\),
\[
\mu=\alpha-q\lambda,
\]
so every annular core maps to \(-q\) times the generator of \(\pi_1V\). Thus both edge groups inject into \(V\), and they inject into \(X_B\) by hypothesis.

We claim \(H\hookrightarrow Y\) is \(\pi_1\)-injective. Take an essential loop in \(H\) minimizing crossings of the four seam circles. With no crossings it survives by vertex-group injection, since \(F\hookrightarrow\partial X_B\) is incompressible and each \(D_i\hookrightarrow V\) is injective.

Otherwise the graph-of-groups normal form admits no cancellation:

- In \(V\), every passage through \(D_i\) is spanning by minimality, hence joins **distinct** edge annuli.
- In \(X_B\), a cancellable passage would be a path in \(F\) homotopic rel endpoints into one \(C_j\). By boundary injectivity this homotopy already holds in \(\partial X_B\). Opposite ends are impossible by algebraic intersection number one with the core of \(C_j\); same-end passages contradict minimality, since \(F\hookrightarrow\partial X_B\) is injective.

Consequently the loop survives in \(Y\). Both inclusions of \(H\) now inject, so amalgamated-product normal form gives
\[
\pi_1H\hookrightarrow
\pi_1X_A*_{\pi_1H}\pi_1Y=\pi_1Q.
\]
This proves the lemma. \(\square\)

**Exact consequence:** simple connectivity of \(Q\) forces at least one *genus-two bank boundary* to be compressible, by the Loop Theorem. This does not assert an ordinary compression of \(F\), a bridge disk, or the existence of the additional hypothesis. The argument works even for \(|q|=1\).