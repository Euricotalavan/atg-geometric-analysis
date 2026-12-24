# Actual one-one power families have an exact rational bridge-distance slope

For the actual fixed-odd-determinant power families (either the general construction or the order-five auxiliary specialization), use the original prescribed twice-punctured bridge torus \(F\cong S_{1,2}\) and write \(d_j\) for its Saito bridge distance at exponent \(j\). Let \(\bar f\) be the *actual* descending boundary mapping class of the fixed genus-two pseudo-Anosov \(f\) used for the power construction, and let \(\tau=\tau_{\mathcal C(F)}(\bar f)\) denote its stable curve-graph length. Then \(\tau\) is positive rational and
\[
                  d_j=j\,\tau+O(1)
\]
as \(j\to+\infty\), with a constant uniform in \(j\). In particular the actual exterior volumes in the quantitative volume theorem are comparable to \(d_j\) on the late family, with fixed positive multiplicative constants. The assertion is for the given bridge presentations; it does not assume their uniqueness.

## 1. The real quotient motion and two true disk centers

The quotient \(\bar f\) is pseudo-Anosov. If it were periodic, take a power isotopic to the identity through homeomorphisms of the punctured torus (fixing the branch set); lift the isotopy across the ordinary unbranched cover and extend it across the two actual branch disks. The last lift of the identity is the identity or the deck map, so a further square would make the corresponding power of \(f\) isotopically trivial on the closed cover. If it were reducible, a finite invariant essential multicurve downstairs would lift to a nonempty invariant essential multicurve on the closed cover after dropping parallel repeats. Here every preimage component is indeed essential on the **filled** cover. A curve essential on the filled torus has nonzero homology there, and each lifted component pushes to one or two times that class. The other essential punctured-torus curve bounds a disk containing both branch points; its true branched inverse image is an annulus and its complementary pieces are ordinary covers of the once-holed torus, each of positive genus. Thus the annular rims do not bound disks upstairs. The invariance up to isotopy lifts from the same punctured cover and remains true after filling. Both alternatives contradict the pseudo-Anosov property of \(f\).

Each fixed solid-torus one-arc model has its unique meridian rim \(\alpha\) (respectively \(\beta\)) of a disk disjoint from the arc and essential in the filled torus, Saito's \(\varepsilon_0\)-type. By Saito, *Genus one 1-bridge knots as viewed from the curve complex*, [Proposition 3.8 and its proof, printed p. 434 / physical p. 9](https://ir.library.osaka-u.ac.jp/repo/ouka/all/11881/1616ojm.pdf#page=9), its whole disk set is a star with that center. In particular the center belongs to the true disk set, and every genuine disk vertex is within one of it. The actual marked centers at exponent \(j\) are \(\alpha,\bar f^j\beta\). Consequently, using the graph triangle inequality on the **two full disk sets**,
\[
 d_{\mathcal C(F)}(\alpha,\bar f^j\beta)-2
   \ \le\ d_j\ \le\ d_{\mathcal C(F)}(\alpha,\bar f^j\beta).
\]

## 2. The additive orbit error is uniform

Bowditch, *Tight geodesics in the curve complex*, [Theorem 1.4 and Corollary 1.5, author preprint physical p. 4](https://bhbowditch.com/papers/bhb-tight.pdf#page=4), applies since \(3g+p-4=1>0\) and the actual positive-complexity curve graph is the disjointness graph just used. It supplies \(m>0\) and a bi-infinite geodesic translated by \(\bar f^m\) by some positive integer \(p\). For an axis vertex \(x\), \(\tau=p/m>0\). Write \(j=m q+r\), \(0\le r<m\). The triangle inequality and invariance of the graph metric give
\[
 \left|d_{\mathcal C(F)}(\alpha,\bar f^j\beta)-q p\right|
       \le d_{\mathcal C(F)}(\alpha,x)
          +d_{\mathcal C(F)}(\bar f^r\beta,x).
\]
The second term takes only finitely many values; also \(0\le j\tau-qp<(m\tau)\). Combining with the two-center estimate proves the bounded error for **all** exponents, not only the subsequence divisible by \(m\), and gives the exact rational distance slope. The earlier volume bounds \(c j\le\operatorname{Vol}(\operatorname{int}E_j)\le C j\) therefore give the claimed comparability to \(d_j\) without making any assertion about a limiting volume-to-distance ratio.