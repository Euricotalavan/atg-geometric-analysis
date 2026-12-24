# The original stationary Hempel orbit has meridian-intersection exponent equal to the supported stretch factor

Keep the same fixed actual \(A,Y,\delta,B_0\) and supported old ambient Torelli motion \(\phi=T_xT_y^{-1}\) of [the fixed original distance construction](poincare-r03-one-actual-full-image-hole-has-unbounded-opposite-projection-at-arbitrarily-large-fixed-hempel-distance.md). Let \(\lambda>1\) be its actual pseudo-Anosov stretch factor on \(Y\), and \(I_j=\min i_\Sigma(a,b)\) over the entire original opposite disk sets in \(A\cup B_j\). Then
\[
                           \lim_{j\longrightarrow\infty}I_j^{1/j}=\lambda .
\]
The original marked level, its measured page and its named near bank stay fixed throughout; each opposite gluing retains its own literal meridian set. The outputs are the stated integral homology spheres with eventually constant original Hempel distance. This is an exact growth **exponent**, not an asserted matching coefficient for \(I_j/\lambda^j\), and makes no simply connected claim.

## 1. The actual original closed level has just one expanding piece

The old cuffs form an actual essential nonparallel multicurve on the original closed \(\Sigma\). The chosen motion is literally the identity on collars of these cuffs and the actual complement. It is pseudo-Anosov on \(Y\) in its relative boundary-free type (each old boundary becomes its own marked puncture in computing that type). The decomposition of the original level on those very cuffs therefore has one pseudo-Anosov piece with stretch \(\lambda\) and every other actual component fixed by the identity. No replacement by the mapping torus of the capped page is being made.

Use [Laudenbach, FLP, Exposé 11, §V, Theorem 5.1 and its proof, printed pp. 221–223/PDF pp. 14–16](https://www.numdam.org/item/AST_1979__66-67__209_0.pdf#page=15). Its statement is for a diffeomorphism of a compact surface; the actual closed \(\Sigma\) is permitted. The proof computes the growth exponent of the geodesic length of a fixed original curve from the largest dilatation of an invariant piece met by its minimal arc decomposition, with value \(1\) for periodic pieces. In particular it retains the real cut arcs of a curve crossing a reducing multicurve: the passage from their free to their fixed boundary endpoints has subexponential cost. If an original curve is wholly in one piece the same upper bound is the immediate single-piece case. Thus on any fixed smooth hyperbolic original level, for any fixed original \(B_0\)-meridian \(b_0\),
\[
                 \limsup_j \ell_\Sigma(\phi^j b_0)^{1/j}\le\lambda .
\]

For completeness the explicit stretch parameter in this particular two-curve Penner choice can be read from the actual \(q=i_Y(x,y)\). In the one-curve-per-color Thurston representation, the two positive twists have projective derivatives \(\begin{pmatrix}1&q\\0&1\end{pmatrix}\) and \(\begin{pmatrix}1&0\\-q&1\end{pmatrix}\). For \(T_xT_y^{-1}\) their product with the second inverted has trace \(q^2+2\) and determinant \(1\). Its larger eigenvalue is \(\lambda=(q^2+2+q\sqrt{q^2+4})/2\), by [Leininger, §5.1 and Theorem 3.1(3)](https://msp.org/gt/2004/8-3/gt-v8-n3-p10-p.pdf#page=20). The exponent calculation itself needs only the actual stretch factor, not this expression.

## 2. A fixed true meridian gives the matching upper exponent

Fix also one original \(A\)-meridian \(a_0\). In the same fixed hyperbolic metric choose a real embedded geodesic collar about \(a_0\), with half-width \(w>0\). Each actual intersection of the geodesic \(b\) with \(a_0\) uses a subarc of \(b\) crossing the collar from one side to the other and of length at least \(2w\). Indeed in the universal cover the lift of a crossing geodesic in a lift of the collar crosses its central axis only once and exits the strip on both sides; these crossing portions are distinct in the real embedded collar. Consequently
\[
                I_j\le i_\Sigma(a_0,\phi^j b_0)
                \le \frac{\ell_\Sigma(\phi^j b_0)}{2w},
\]
using the genuine fixed \(b_0\)'s actual opposite image. This gives \(\limsup I_j^{1/j}\le\lambda\). The [exact projected stretch coefficient and original lower bound](poincare-r03-the-actual-stationary-opposite-orbit-has-an-exact-stretch-factor-law-for-minimum-projected-intersection.md) give \(\liminf \lambda^{-j}I_j\ge\kappa/4>0\). Taking \(j\)-th roots of this uniform eventual lower bound gives \(\liminf I_j^{1/j}\ge\lambda\). Thus the limit is the claimed exact original exponent.