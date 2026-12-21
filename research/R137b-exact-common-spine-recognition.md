# R137. Exact common-spine recognition of a 2+2+2+1 book metric

Given seven distinct labels with an exact distance matrix, this finite test decides whether the matrix is realized in four Euclidean book pages with a **specified** partition into three double pages and one singleton, with every mark strictly off the spine. It does not assume the target is hyperbolic. For a noncollinear seven-mark hyperbolic set in an unmodified four-page book, this is the only possible occupancy, so checking the finitely many partitions decides that target. Indeed R134b implies that the spine count \(s_0\) and off-spine counts \(n_i\) satisfy \(s_0+n_i+n_j\le4\) for every pair of pages. Complementary pairs give \(s_0\le1\). If \(s_0=1\), every pair sum of off-spine counts must be \(3\), impossible for four integers. If \(s_0=0\), one open-page count of at least \(3\) leaves total at most \(6\), so all counts are at most \(2\), giving \(2+2+2+1\). The theorem is stated in terms of exact arithmetic and exact equality of input values; a floating scan is not a proof of rejection.

## Test

Normalize distances by the positive distance between the two marks \(A,B\) in one chosen double page. In its unfolded plane set \(A=(0,0)\), \(B=(1,0)\), writing \(D_{ij}\) for the normalized distances. For each of the other five labels, any unfolding against the anchor page has
\[
p_i=(x_i,y_i),\quad x_i=(D_{Ai}^2-D_{Bi}^2+1)/2,\qquad
y_i=\pm\sqrt{D_{Ai}^2-x_i^2}.
\]
Reject a negative radicand and use one sign if it is zero. Enumerate all remaining sign choices; for any such tuple, require the Euclidean wire on each of the other two double pages to equal its target. Images of labels from different pages may coincide and are not to be identified.

For two different nonanchor pages define
\[
K_{ij}=(D_{ij}^2-|p_i-p_j|^2)/4 .
\]
All these values must be strictly positive. Let \(U\) be the singleton and choose one \(P,Q\) in the two nonanchor double pages. Set
\[
s=\frac{K_{UP}K_{UQ}}{K_{PQ}}>0,\qquad k_U=s,\qquad k_i=K_{Ui}\quad(i\ne U).
\]
Require \(sK_{ij}=k_i k_j\) for all the cross-page pairs among these five labels (the pairs involving \(U\) are automatic). On the remaining branch solve
\[
N\cdot(p_i-p_U)=s-k_i,\qquad |N|^2=s,
\qquad H=s+N\cdot p_U .
\]
The final two side tests are \(N\cdot A>H\) and \(N\cdot B>H\). The other side inequalities are already enforced: \(H-N\cdot p_i=k_i>0\). The linear equations are finite. At rank two there is at most one candidate normal; at rank one, after checking consistency, intersect a line with the circle of radius \(\sqrt{s}\), allowing a single tangent root. At rank zero all five unfolded images would coincide, already excluded by the positive distances within either nonanchor double page. If any branch survives, accept.

## Proof

In an actual common unfolding the spine is a line \(n\cdot p=h\), where \(n\) is unit, the anchor page is on its positive side, and all other pages unfold to the negative side. Write \(d_i=h-n\cdot p_i>0\). Between two nonanchor marks in different pages, reflecting either one across the spine adds \(4d_i d_j\) to the squared Euclidean separation of the unfolded images. Thus \(K_{ij}=d_i d_j\), necessarily \(s=d_U^2\), \(k_i=d_U d_i\), and \(N=d_U n,\ H=d_U h\). The derived equations and sign tests are necessary, including strictness and the norm equation.

Conversely, for a surviving branch use \(n=N/\sqrt{s}\), \(h=H/\sqrt{s}\). The two anchor marks lie on its positive side. For each other assigned page treat its recorded images on the negative side as its own separate copy of that half-plane. Common-spine unfolding gives the prechecked anchor and same-page distances. For any two nonanchor images in different pages, reflection adds \(4k_i k_j/s=4K_{ij}\) to their squared distance, recovering exactly the given wire. This verifies all 21 distances. Rescale by the original \(A,B\) separation. Nothing identifies different-page points just because their unfolded coordinates coincide.

## Reproducible controls

Run `node experiments/r137-common-spine-recognition-controls.mjs` from the repository root. The script uses exact rational arithmetic on two positive book controls, not presumed hyperbolic, and directed interval arithmetic on the independently named R136 negative test.

* Positive, rank two: in a book with spine \(y=0\), take page pairs \([(-3,1),(0,5)]\), \([(-6,3),(1,2)]\), \([(1,2),(4,1)]\), and singleton \((-2,4)\). The anchor separation is 5. Exact recognition returns the two globally reflected sign choices, with \((N,H,s)=((16/25,\pm12/25),-4/25,16/25)\), and verifies all 21 wires. It covers a zero anchor-height circle radicand and coinciding unfolded images from different pages.
* Positive, rank one: same anchors; in the other pages use \([(2,1),(2,2)]\), \([(2,3),(2,4)]\), singleton \((2,5)\). The five unfolded images lie on one line. Recognition finds both reflected branches at the tangent root of the normal-circle constraint and verifies all 21 distances.
* Negative, R136 literal fixture: hyperbolic Fermi coordinates \((0,-2),(0,-1),(0,1),(0,2),(0.1,0),(0.3,0),(0.8,0)\). Only the quadruple of tower labels has zero planar Gram determinant: outward intervals certify all other 34 determinants nonzero, the least absolute lower bound exceeding \(0.0000578647\). Each assignment of the singleton, three double pages, and anchor page requires two **distinct** planar quadruples formed by the anchor page with another double page. Hence all 315 such assignments fail the first within-page unfolding checks. The Gram determinant test is a strict early pruning step equivalent to a necessary Euclidean rank test; it does not use candidate spine parameters. This is a replay of the seven literal labels only, not a new interval-wide obstruction to perturbed tower geometries.

The runnable controls do not claim a new seven-point hyperbolic realization. The test is metric; the separate R135 theorem supplies genuine compatible prices for the four-page host when an exact metric candidate passes.

