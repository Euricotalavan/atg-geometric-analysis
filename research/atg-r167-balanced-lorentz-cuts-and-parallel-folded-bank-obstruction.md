# R167: balanced Lorentz cuts for any 27-mask, with a parallel-folded-bank exclusion

Take a literal Euclidean book with at most four pages, and eight labeled sites proposed to match at least 27 distances of a noncollinear hyperbolic eight-site table. Mark exactly one edge as omitted (pad if every distance matches). The exact endpoint-deletion occupancy screen applies: there are no spine labels, and the open pages have sizes \(2222\), or \(3221\) with the omitted edge inside the triple. Briefly, no union of at most two pages and the spine can contain five fully fed planar sites by the previously established no-five-collinear result in this noncollinear setting and the strict planar-five obstruction. A size-six union would retain such a five-set by deleting one endpoint of the sole omission. Every size-five union must contain the omission. Sorted occupancies with the largest two-page union of size at most five then leave \(s=0:2222,3221\), or \(s=1:2221\); in the last case the intersection of the three five-site unions is the one spine label and cannot contain an edge. In the \(3221\) case the two five-site unions force both omission endpoints into their intersection, the triple page.

## 1. A fully retained balanced cut by whole pages

In \(2222\) partition the pages into two banks of two pages, choosing them so that the omitted edge is confined to one bank. In \(3221\) use the triple and singleton in one bank and the two double pages in the other. These choices give four marks on each side and **all sixteen cross wires retained**. The \(4\times4\) matrix
\[
 M_{ij}=\cosh d_{\rm book}(P_i,Q_j)
\]
must have zero determinant: exact matching means it is the rectangular matrix of Lorentz products between two families in a common three-dimensional hyperboloid ambient space, so rank at most three. This test uses no within-bank metric requirements and no hyperbolic convex-quartet assumptions.

For cross entries only, place the left-bank points at \((x_i,h_i)\), the right-bank points at \((y_j,-k_j)\), using the common spine coordinates and positive depths. Every such cross wire comes from distinct original pages and is its Euclidean chord in this common folded chart. If the four positions of each bank lie on **distinct parallel affine lines**, with four distinct positions along each line, write their along-line coordinates \(u_i,v_j\) and their perpendicular line separation \(s>0\). Then
\[
 M_{ij}=\cosh\sqrt{(u_i-v_j)^2+s^2}
\]
has nonzero determinant, ruling out this entire 27-mask subclass. Constant positive heights within each bank is just the zero-slope case. The same obstruction applies to any pair of four-point banks as above even outside an eight-site problem. The strict obstruction persists for small perturbations of these cross chords. The two-line separation \(s>0\) matters: on one common line the kernel \(\cosh(u-v)\) has rank at most two, so this test then gives no exclusion.

To see the strict determinant directly, for \(s>0\) use the Laplace representation of
\[
 F_s(t)=\cosh\sqrt{t^2+s^2}=\tfrac12\operatorname{tr}
 \exp\begin{pmatrix}t&s\\s&-t\end{pmatrix}.
\]
The Duhamel expansion in the off-diagonal part yields a finite positive measure on \([-1,1]\) with this Laplace transform: only even numbers of off-diagonal interchanges contribute to the trace, the exponent is the alternating sum of the time spent in the two states, and all coefficients are nonnegative. Already the two-interchange term has full interior support, because its time simplex moves that alternating sum through the whole open interval. This is the same representation as in R159. Hence by the integrated determinant formula (expand and symmetrize in four integration variables),
\[
 \det[F_s(u_i-v_j)]
 =\frac1{4!}\int \det[e^{u_i t_j}]\det[e^{-v_i t_j}]
 \,d\mu_s(t_1)\cdots d\mu_s(t_4).
\]
Sort both coordinate lists increasingly. For strictly ordered \(t_j\), the first determinant is positive; a nontrivial linear combination of exponentials with distinct exponents has at most three distinct zeros by induction with Rolle's theorem after division by the first exponential. This proves nonvanishing of the determinant on the connected ordered region, and its sign there is positive by an equally-spaced sample, where it is a positive exponential row factor times an ordinary Vandermonde. Sorting the \(-v_i\)'s reverses four rows, an even permutation, so the second determinant is also positive. The two products have unchanged sign under a common permutation of the integration coordinates, and the full interior support gives positive mass to an ordered product of four separated intervals. The determinant is therefore strictly positive after sorting.

As one quantitative robustness formulation, if each entry of an exact parallel-bank matrix changes by at most \(\delta\) and its old maximal absolute entry is \(B\), its determinant changes by at most \(4!\,4\delta(B+\delta)^3\), by telescoping the permutation products. Thus a directed determinant margin suffices even if the perturbed banks are not parallel. This is not a height-uniform quantitative claim for arbitrary banks; separation of the chosen bank positions and distinct support lines are actual premises.

## 2. Exact missing-entry consistency for arbitrary heights

There are 35 unordered balanced bipartitions of the eight **labels** into four vs four. For a proposed unique omitted edge \(uv\), 15 of those put both endpoints in one bank (choose two further marks along with both endpoints). All 15 corresponding cross determinants are fully specified and must vanish, regardless of whether a bank contains a whole page. Each of the other 20 splits the endpoints and has exactly one unknown matrix entry \(z=\cosh d_{\mathbb H}(u,v)\). Write each such determinant as \(A_\nu z+B_\nu\) with \(A_\nu\) the signed cofactor of that entry. Then:
- a cut with \(A_\nu=0\), \(B_\nu\ne0\) excludes the mask;
- any two cuts with nonzero cofactors require \(A_\nu B_\tau-A_\tau B_\nu=0\), and prescribe one common \(z=-B_\nu/A_\nu\);
- that common \(z\) must be \(>1\) for distinct labels and satisfy each retained two-leg triangle bound, equivalently \(z\in[\cosh|d(u,w)-d(v,w)|,\cosh(d(u,w)+d(v,w))]\) for every other \(w\).

This is a finite necessary **global** condition from all these balanced cuts, usable with arbitrary actual book heights, not a claim that vanishing of the cuts establishes a rank-three positive-norm Lorentz realization. In particular it is weaker than a fully verified global anchored Gram realization and does not settle either remaining 27 occupancy. It is independent of local signed quartet tests and does not promote the known exact 26 example to 27.


For a fixed candidate book geometry, compute the determinant \(D_\nu\) of each balanced cross matrix using **all book entries**, even the one that may later be omitted. Any cut with \(D_\nu\ne0\) must separate the missing endpoints. If it does and the candidate entry has cofactor \(A_\nu\ne0\), the uniquely required Lorentz-cosh change on that edge is
\[
 z-\cosh d_{\rm book}(u,v)=-D_\nu/A_\nu .
\]
If instead \(A_\nu=0\), that cut rules out the candidate edge. Thus nonzero determinants can locate or rule out masks without ever fitting the unknown distance: the candidate endpoints must have complementary side-bit strings over the nonzero cuts, and each nonzero cofactor must prescribe the same value and sign. This sign can also be compared against the independent convex-quartet omission sign. For example, in \(2222\) if all three whole-page balanced cross determinants are nonzero, no 27 mask is possible: any pair of pages lies together in one of the three partitions, and an in-page omission lies together in all three. If just \(12|34\) and \(13|24\) are nonzero, only an edge joining pages \(1,4\) or \(2,3\) can be omitted. These are exact screening rules, not a sufficiency or genericity assertion.
