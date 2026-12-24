# Actual fixed-odd-determinant one-one powers have linear classical bridge number

For the genuine fixed-odd-determinant powers \(K_j\subset S^3\), either general or from the order-five auxiliary chart, let \(b_0(K_j)\) be the ordinary sphere bridge number, not the number of bridges at the supplied genus-one level. On all sufficiently late powers,
\[
          \left\lceil\frac{d_j}{2}\right\rceil
               \ \le\ b_0(K_j)\ \le\ A j+B ,
       \qquad d_j=j\tau+O(1),\quad \tau>0 .
\]
In particular ordinary bridge number grows linearly; the supplied genus-one one-bridge torus is also unique up to actual isotopy of the knot pair, without named-side orientation. The determinant stays the specified odd integer, including \(1\); neither conclusion concerns the original four-sector knot or filling.

## 1. Compare genuine bridge surfaces, not exterior Heegaard surfaces

Let \(P\) be the actual genus-one one-bridge torus of a late member; its twice-punctured level \(P_K\) has Euler characteristic \(-2\). The distance in Tomova's [*Multiple bridge surfaces restrict knot distance*, §4, physical p. 7](https://msp.org/agt/2007/7-2/agt-v7-n2-p15-p.pdf#page=7) is exactly the same curve-only disjointness distance between the two ordinary compressing disk sets used by Saito. Take \(j\) large enough that \(d_j>4\). In particular the knot is nontrivial by Saito's Theorem 2.2.

Apply Tomova's [Corollary 10.6, printed p. 1005 / physical p. 49](https://msp.org/agt/2007/7-2/agt-v7-n2-p15-p.pdf#page=49), only to a **bridge surface** \(Q\) of genus zero or one. Its nonremovability hypothesis holds here: a genus-zero bank is a ball with a point spine, and a genus-one bank in standard \(S^3\) is one of the two genuine solid tori of a genus-one splitting. A spine circle of either is an unknot, as the actual genus-one meridian intersection is one. The nontrivial knot cannot lie in either sort of spine after an isotopy. The ambient manifold is already the standard irreducible sphere, and our positive-genus \(P\) is not the exceptional four-punctured sphere.

The alternative \(Q\) equivalent to \(P\) in [Tomova Definition 10.1, printed p. 999 / physical p. 43](https://msp.org/agt/2007/7-2/agt-v7-n2-p15-p.pdf#page=43) means \(Q\) is knot-pair isotopic to \(P\) after possibly applying stabilization, meridional stabilization, and perturbation to \(P\). None of these operations lowers genus, so a sphere \(Q\) is not equivalent. If \(Q\) is a \(b\)-bridge sphere, the remaining alternative gives
\[
             d_j\le 2-\chi(Q_K)=2b .
\]
This holds in particular for a minimizing bridge sphere, giving the displayed lower bound. If \(Q\) is another genus-one one-bridge torus, its \(\chi(Q_K)=-2\) makes the distance alternative impossible. In the equivalent case neither genus-increasing operation can have occurred, and pure perturbation would increase the number of bridges. Thus \(Q\) is genuinely knot-pair isotopic to \(P\). This does not claim an analogue about exterior Heegaard surfaces or about marked bank switches.

## 2. A literal torus braid of fixed size gives the linear upper bound

The two fixed actual solid-torus one-arc models are glued by powers of the one fixed motion \(\bar f\) of their torus with two branch points. The underlying **filled** torus mapping class of \(\bar f\) is isotopic to the identity. Indeed for the degree-two branched cover \(p:\Sigma_2\to T^2\), pullback \(p^*:H^1(T^2;\mathbb Q)\to H^1(\Sigma_2;\mathbb Q)\) is injective: for any nonzero class choose a cup-product partner with nonzero evaluation on \([T^2]\), whose evaluation on the upstairs fundamental class doubles. Since the true \(f\) is Torelli and \(p f=\bar f p\), the filled \(\bar f\) acts trivially on rational and hence integral homology, and the action of the oriented filled torus mapping class group on its first homology identifies it with \(\mathrm{SL}_2(\mathbb Z)\).

Choose one filled-torus isotopy from the identity to \(\bar f\), forgetting the branch points only during the isotopy. The trajectories of the unordered pair of actual punctures give a fixed two-strand torus braid. More explicitly, the map \((x,t)\mapsto(\bar f_t(x),t)\) on a torus product collar is a homeomorphism restricting to the identity on its first face and \(\bar f\) on its last; it takes the two direct product strands to the two traced strands. Inserting \(j\) copies gives the prescribed gluing \(\bar f^j\) between the original two caps, or the inverse braid copies if one traverses the chosen gluing in the other direction. Thus the **actual knot type** has a model with two fixed cap arcs and \(j\) repeated copies of a single torus braid on a standard unknotted torus collar in the already identified \(S^3\). If \(\bar f\) permutes the two punctures, composition uses precisely that permutation at every seam; no individual labelling is needed.

Here is a uniform ordinary-height bound for this actual braid repetition. Place the collar as nested tori of revolution in a bounded product chart for the usual sphere height in \(S^3\), with major radius \(R\) and minor radial parameter \(r\in[r_-,r_+]\), \(0<r_-<r_+<R\). In lifted torus angles \((\theta,\varphi)\) the model position is
\[
          ((R+r\cos\varphi)\cos\theta,\,
                   (R+r\cos\varphi)\sin\theta,\, r\sin\varphi).
\]
The product chart may be scaled once; its height is an increasing rescaling of the third coordinate. The two exterior cap arcs are fixed at the two end tori (place them transverse and radial near the endpoints). One may place the punctures away from \(\sin\varphi=0\) in this fixed marking. Approximate the two braid strands on each fixed template by finitely many piecewise-linear angular segments relative to the end points. The two trajectories have a positive minimum separation, so close approximation and interpolation preserve a genuine two-strand isotopy. Keep no angular segment constant with \(\sin\varphi=0\), and subdivide to make every change in \(\varphi\) less than \(\pi/2\) in absolute value.

Place the \(j\) templates in consecutive subintervals of the minor-radius interval, with \(r\) affine in the strand-time parameter of each template; allowing these subintervals to get thin does not change the following count. On a fixed angular segment write \(\varphi(r)\) as an affine function of \(r\) with derivative \(\beta\). Its actual height derivative is
\[
                       \sin\varphi+\beta r\cos\varphi .
\]
For \(\beta=0\) this is nonzero. For \(\beta\ne0\) it has no zero where \(\cos\varphi=0\); between consecutive such points it vanishes iff \(\tan\varphi+\beta r=0\), and the derivative of that expression has the fixed sign of \(\beta\). Thus there are at most two isolated height critical points on each segment, with the same bound in every subinterval, irrespective of its thickness. Corners at the finitely many segment ends per template contribute a bounded additional count: where \(\cos\varphi\ne0\) represent the strand locally by \(r\), the height, and \(\theta\) (so one can smooth the height on the two monotone half-arcs with at most one joining extremum); where \(\cos\varphi=0\) both half-arcs have the same nonzero height direction and can be smoothed monotonically. The actual cap endpoint joins have the same local smoothing, and the interiors of the two fixed cap arcs can be chosen Morse once. A further arbitrarily small perturbation separates the finite critical levels while preserving the count. Therefore an actual representative of \(K_j\) has at most \(Aj+B\) maxima for constants independent of \(j\). By the Morse characterization of ordinary bridge number, these maxima can be placed above the minima with no increase; see Schultens, [*Additivity of bridge numbers of knots*, author version, pp. 1–2](https://www.math.ucdavis.edu/~jcs/pubs/addbri15.pdf#page=1). This proves the upper bound using the actual quotient knots.

The lower bound from §1 and the exact bridge-distance slope give linear growth of \(b_0(K_j)\) in both directions. The earlier exterior volume comparison also gives \(\operatorname{Vol}(\operatorname{int}E_j)\asymp b_0(K_j)\) on these families, not a universal bound for arbitrary knots.