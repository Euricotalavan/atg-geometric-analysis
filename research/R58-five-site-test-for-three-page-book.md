# R58: Five sites test spectral compatibility of a three-page Euclidean book

Let \(Y\) be the infinite metric tripod (three half-lines with a common origin), and give \(B=\mathbb R\times Y\) the \(\ell_2\) product distance. There are five marked sites: \(A,B_0\) at signed spine coordinates \(+1,-1\) and the three tips \(C_i\) at branch radius 1 and spine coordinate 0. The table is
\[
 d(A,B_0)=d(C_i,C_j)=2\quad(i\ne j),\qquad
 d(A,C_i)=d(B_0,C_i)=\sqrt2.
\]
Each two-page diamond is Euclidean. We distinguish that fact from a compatible spectral realization of the three pages.

## The five distances force the triangular book hull

In any CAT(0) realization let \(o\) be the midpoint of \(A B_0\). Squared-distance convexity gives \(d(o,C_i)\le1\). Since the tips are pairwise at distance 2, these inequalities are all equalities, and \(o\) is the midpoint of each tip–tip segment. Each four-site subset \(A,B_0,C_i,C_j\) attains equality in the CAT(0) quadrilateral inequality and spans a flat square (the same zero-defect case used in [Grenfell, §14.3](https://hexagonmath.org/pdf/2612.03435v1)). Its two triangular pages are \([A,B_0,C_i]\) and \([A,B_0,C_j]\). A page appearing in two squares is the same page, by uniqueness of the geodesics from its tip to the points of \(A B_0\). Two distinct pages meet only on the hinge, as one sees within their flat square.

Thus the union of the three pages is the closed convex hull of the five sites: each two points in it lie in one of the flat squares, where their connecting segment stays in the two corresponding pages. Its intrinsic distances agree with those of the three-page book. In particular, a single spectral realization of the five labels yields compatible prices on the whole triangular book inside its canonical hull, by [Zhou, Theorem 3.15 and Lemma 3.18](https://arxiv.org/html/2611.38525v3).

Conversely, this compact-book realization would suffice for compatible prices on the whole unbounded book as an abstract spectral space. Dilate the triangular book with its prices; every finite set of sites is contained in one large dilated book, and hence has compatible prices. To see that the local existences can be made coherent, take compact products of the available bounded intervals for every physical tensor price on every finite placement. For a fixed placement and nonzero tensor of ordinary rank \(R\), its price is between 0 and the full shared-label price times \(\log_2 R\); the shared-label price is bounded above by the half-tour of that fixed placement. These bounds do not depend on a containing dilation. The axioms for compatible prices impose closed equations and inequalities on finitely many coordinates at a time (with distinct coordinates only for finite placements and their indicated tensor operations); every finite set of these constraints is satisfied in one sufficiently large dilation. Compactness gives one coherent assignment. The already fixed wire distances are included as closed equality constraints. Consequently existence for the five sites is equivalent to existence on this whole particular book. It is not a claim of existence, or closure for products in general.

## Some near-controls and necessary restrictions

No finite tree of point-glued Hilbert blocks realizes this five-site table. The preceding midpoint argument gives five unit rays at \(o\); \(A,B_0\) are opposite and the three tip rays are pairwise opposite. A path between rays starting in distinct blocks at \(o\) would go through \(o\) and have length 2. Since each of \(A,B_0\) has distance \(\sqrt2<2\) to each tip, all five rays start in one common block. Three pairwise antipodal initial germs are impossible in a Hilbert block. The same argument permits additional CAT(0)-realizable blocks of at most four counted sites, when all actual glue ports and retained sites are included in that count: the central block has five distinct ends or exit ports for these rays. Opposite rays cannot share a port; if an \(A\)-ray and a tip ray did share one, the \(B_0\)-to-tip path would go via it and \(o\), again forcing distance 2.

Every flat four-site square has full shared-label price \(2\sqrt2\) by the Euclidean flat diagonal law. Monotonicity and the shared-label overlap inequality for two such squares therefore give
\[
 2\sqrt2\le\delta(A B_0 C_1 C_2 C_3)\le3\sqrt2-1.
\]
Indeed the two squares overlap in a triangle of half-perimeter \(1+\sqrt2\). The four-point realization theorem only treats one quartet at a time. Realizing all the wire upper bounds also does not suffice: at a Euclidean two-page square anchor the orthogonal midpoint can serve as a third tip for upper bounds, at distances 1 to all four old sites, strictly shorter than the required ones. No known exact rule was verified here that supplies the additional exact prices.

This is a separate model problem suggested by segment overlap. A positive answer would show that a genuine spectral enlargement beyond finite point-gluing is possible in this simple case; it would not automatically realize the hyperbolic nine-point table.
