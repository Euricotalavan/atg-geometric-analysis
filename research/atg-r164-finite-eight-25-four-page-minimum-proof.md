# R164 addendum: noncollinearity and four pages are necessary for this 25-wire mask

Use the exact R164 hyperbolic placement at its verified radius-\(10^{-20}\) root, with \(S\) numbered 8 in this addendum. No three of its eight hyperbolic labels are collinear. In addition, no Euclidean book with at most three pages can realize every one of its 25 prescribed wires, even when an alternative placement may choose **arbitrary** spine incidences and page labels. Hence four pages are minimal for that distance table **with this frozen retained mask**. This does not exclude a three-page placement with a different 25-wire mask, or other spectral realizations that are not literal books.

The separate standalone runner \(\texttt{atg-r164-finite-eight-25-four-page-minimum-q54.mjs}\) repeats the same exact center and coordinate box already certified by the main existence tape. It does not propose a new root or change the existence artifact. All the geometric predicates below are interval tests over that entire box.

## The 56 no-three checks

For a hyperbolic upper-half-plane point \((v,y)\) use planar point \((v,v^2+y^2)\). The triples in this transform are collinear exactly when their hyperbolic originals are on one geodesic: an upper-half-plane geodesic is either \(v=\mathrm{const}\) or a semicircle \((v-b)^2+y^2=r^2\) whose transform is the affine line \(v^2+y^2=2bv+(r^2-b^2)\). Conversely the inverse image of a nonvertical affine line containing a point with \(y>0\) is such a real-radius semicircle. The vertical case is immediate.

The test is the ordinary oriented planar determinant
\[
\det[p_j-p_i,p_k-p_i].
\]
For the 35 triples not involving \(E\), its absolute lower bound from the directed tape exceeds \(9.4\cdot10^{-10}\). For the 21 triples containing \(E=(0,e^{50})\), use the common linear map multiplying the second coordinate of every transformed point by \(e^{-100}\); thus the transformed and rescaled \(E\) is exactly \((0,1)\). Their absolute lower bound in that scale exceeds \(.000687\). There is no zero determinant.

## Force three open pages on any one of 27 exactly nonplanar quartets

An intact quartet is four labels all of whose six wires are required by the originally prescribed mask (the only allowed omissions are 17, 26, 47). For each such quartet \(i,j,k,l\) take the Euclidean comparison \(3\times3\) Gram matrix with first point \(i\) as origin:
\[
G_{uv}=\tfrac12\big(d(i,u)^2+d(i,v)^2-d(u,v)^2\big),\qquad u,v\in\{j,k,l\}.
\]
Each of the six distances in this formula is known exactly from the actual R164 book coordinates, because all are retained. A four-point Euclidean planar realization would force \(\det G=0\). The Q54 tape checks all 32 intact quartets: 27 have absolute determinant lower bound greater than \(555\). The other five need not be used.

Any at most two open pages of a Euclidean book, together with its spine, unfold isometrically into the Euclidean plane. This includes the one-page and all-spine cases. Therefore each certified quartet must occupy at least three distinct open pages in any alternative realization preserving our 25 wires. The spine itself does not count as an open page in this condition. This use of the Gram test concerns only necessary conditions, and needs no theorem on how planar hyperbolic four- or five-point sets behave.

## Finite incidence exclusion, including all spine assignments and fewer pages

It suffices to use the following nine certified nonplanar quartets, in the listed order:
\[
1234,\quad 5678,\quad1258,\quad3456,\quad2378,\quad1348,\quad1356,\quad1245,\quad1248.
\]
Assign each of the eight labels to one of \(0,1,2,3\), where 0 is the common spine and 1–3 name open pages. This includes all books with one or two used pages, all assignments of multiple spine marks, and assignments where label 8 does not lie on the spine. For a quartet the necessary three-open-page condition is that its assigned values contain all of \(1,2,3\). The full \(4^8=65536\) enumeration, filtering each of the nine quartets in order, leaves respectively
\[
15360,\ 3600,\ 1680,\ 744,\ 300,\ 78,\ 24,\ 6,\ 0
\]
incidence maps. The tape uses a four-bit occupancy mask for each quartet and asserts these integer counts literally. No coordinate or embedding assumption is made in this combinatorial step. This proves the four-page minimum for the prescribed mask, more strongly than the version with the original spine point fixed.
