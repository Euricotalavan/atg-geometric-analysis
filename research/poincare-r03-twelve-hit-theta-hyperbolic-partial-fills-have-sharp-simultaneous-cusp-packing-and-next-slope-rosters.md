# The two hyperbolic partial theta fillings have sharp common cusp packing and finite next-slope rosters

Consider the actual three-cusped hyperbolic restorations \(xy^2\) and \(x^3y\) of the retained twelve-hit theta exterior, with the explicit [actual tetrahedral certificates](poincare-r03-twelve-hit-theta-short-noncoordinate-restorations-have-exact-hyperbolic-triangulations.md) and [surviving signed cusp paths](poincare-r03-twelve-hit-theta-two-short-hyperbolic-restorations-have-exact-surviving-marked-cusp-shapes.md). Denote the real root of \(2r^3+r+1=0\) by \(r\). The maximal **common** systole of three simultaneous cusp horotori (as a supremum for pairwise disjoint neighborhoods) is
\[
                 C_3=8^{1/4},\qquad C_7=(6-4r+4r^2)^{1/4}
\]
respectively. Consequently, if filling the other three actually prescribed slopes gives finite fundamental group, at least one of them belongs to the following true signed list. Use the bases \((u,-v),(q,-p),(r,s)\) at \(V,W,W'\) and write \((m,n)\) for its coefficients up to simultaneous sign. At each port \(n=0\) has only \(m=1\); the nonempty positive-\(n\) rows are
\[
\begin{array}{c|ccc}
\text{first slope and port}&n=1&n=2&n=3\\\hline
xy^2,\ V&-2,-1,0,1&-3,-1&-2\\
xy^2,\ W&-3,-2,-1,0,1,2&-3,-1,1&-2,-1\\
xy^2,\ W'&-4,-3,-2,-1,0,1,2&-3,-1&-4,-2\\
x^3y,\ \text{each of }V,W,W'&-3,-2,-1,0,1,2&-3,-1,1&-2,-1 .
\end{array}
\]
For the actual \(x^2y\) direction, transport the list back simultaneously by the whole-exterior unit isometry that relates \(x^2y\) to \(xy^2\); these are the bases of the \(xy^2\) physical fold. The list constrains a next slope but does not force recognition of any final filling.

## 1. Exact geometric packing in the real triangulations

Use the exact local cusp triangle chart of the signed path theorem: at an oriented tetrahedron vertex \(j\), a positively ordered remaining triple of vertices is placed at \(0,1,z\). Write \(s_j\) for the physical length of its side \([0,1]\) in the given Euclidean cusp-section certificate. Write \(L_j\) for the shortest primitive translation length of the complete cusp when developed using that specific local coordinate chart with the side \([0,1]\) at local length one. If \(b\) is the designated base triangle \(18,5,6\) on the same cusp, then
\[
                       L_j^2=L_b^2 s_b^2/s_j^2 .
\]
This follows because the compatible sections in the certificate give the same Euclidean metric all around the true cusp. For the eight-tetrahedron structure, the respective \(L_b^2\) are \(2,4,2\); for the nine-tetrahedron structure they are \(4-8r+24r^2,\ 1-r+r^2,\ 4\). Here the shortest primitive directions are, in given signed coordinates, \((-1,1),(1,0),(1,0)\) for \(xy^2\); for \(x^3y\) they are \((0,1),(-1,1),(0,1)\). One checks this from the exact cusp ratios in §2 below: the shortest is at most the first generator's length, \(|\operatorname{Im}\tau|\ge3/5\) in all six charts, so only \(n=0,1\) need testing modulo overall sign, and for \(n=1\) take the \(m\) nearest \(-\operatorname{Re}\tau\). Ties are allowed when only the shortest length is used.

Now require the same actual systole \(C\) on all three horotori. The cusp horosphere at \(j=\infty\) in its local chart has height \(L_j/C\). It misses the opposite tetrahedron face if
\[
             C^2\le O_j:= L_j^2/R_j^2,\qquad
             R_j=\frac{|z||1-z|}{2\operatorname{Im}z},
\]
since \(R_j\) is the circumradius of the triangle determining that face hemisphere. For an ideal edge \(jk\), let \(X\) be the vertex \(j\) local coordinate list and \(Y\) the vertex \(k\) local coordinate list. The transition \(X\mapsto Y\) is \(w\mapsto D+B/(w-X_k)\), where, using the other two ideal vertices \(l,m\),
\[
                  B=\frac{Y_l-Y_m}{1/(X_l-X_k)-1/(X_m-X_k)}.
\]
The vertex \(k\) horoball has Euclidean diameter \(|B|C/L_k\) in the \(j\)-chart, by the inversion formula on upper half-space, so the two named horoballs miss one another exactly when
\[
                         C^4\le E_{jk}:= L_j^2 L_k^2/|B|^2 .
\]
If all these inequalities are strict, the pieces of the horoballs in each actual tetrahedron meet only incident faces and match across them: the assigned scale is multiplied by the same constant on each whole cusp from the genuine complete compatible sections. Thus they form simultaneous disjoint embedded cusp neighborhoods in the complete manifold. This uses no unidentified cusp group approximation. At a smallest edge bound, tangency is along an actual ideal edge joining the corresponding two lifts. Any bigger common systole would overlap those two actual horoballs, whether or not one tried to construct it with this triangulation.

Here are the full multisets for exact replay. Exponent notation \(a^{[k]}\) denotes multiplicity \(k\). In the norm-three triangulation the multisets of \(O,E\) respectively are
\[
 \bigl(4^{[4]},8^{[16]},16^{[4]},32^{[8]}\bigr),\qquad
 \bigl(8^{[12]},16^{[20]},32^{[12]},256^{[4]}\bigr).
\]
For the norm-seven triangulation a row \((a,b,c;k)\) denotes \(a+b r+c r^2\) with multiplicity \(k\):
\[
\begin{array}{c|r}
 O & E\\\hline
(7/2,-7/2,4;2)&(6,-4,4;6)\\
(5,-4,4;2)&(12,-8,12;6)\\
(7,-1,6;8)&(14,-12,20;12)\\
(4,-6,8;2)&(20,-8,24;6)\\
(8,-25/4,37/4;2)&(24,-16,28;7)\\
(125/16,-107/16,85/8;2)&(16,-32,32;6)\\
(21/2,-15/2,11;2)&(48,-32,48;6)\\
(11,-10,15;2)&(84,-104,184;5)\\
(14,-8,14;2)&\\
(18,-8,20;2)&\\
(16,-12,28;2)&\\
(23,-1,30;2)&\\
(20,-16,16;2)&\\
(16,-24,32;2)&\\
(32,0,48;2)&
\end{array}
\]
To replay, identify each cusp triangle by the face pairings with its correct base triangle \(b\); there are exactly three components. Compute \(s_j^2\) from the tetrahedron's given section scale and the squared side opposite its local corner \(z\), using the shape type of the original old edge joining \(j\) to that corner. The squared modulus computations in the cubic case use \(P=t+\bar t=-r,\ R=t\bar t=r^2+1/2\):
\[
 |a+bt+ct^2|^2=a^2+abP+ac(P^2-2R)+b^2R+bcRP+c^2R^2,\qquad
 (\operatorname{Im}(a+bt+ct^2))^2=(b+cP)^2(R-P^2/4).
\]
For the squared section scales use the given \(R\) and \(Q=1-P+R\). Evaluate the above \(O,E\) formulas in each old oriented tetrahedron, using its four vertices and six unordered edges without identifying duplicated occurrences. This gives the displayed multiplicities, \(32/48\) and \(36/54\). Direct substitution in the monotone polynomial gives \(-589755/10^6<r<-589754/10^6\). Comparing all displayed linear/quadratic expressions using this rational interval, the smallest opposite bound is \(4\) or \(7/2-7r/2+4r^2\), respectively; its square is strictly greater than the smallest respective edge bound \(8\) or \(6-4r+4r^2\). This proves the sharp common-cusp assertion.

## 2. The true finite second-slope roster

Let \(\tau\) denote the actual second-to-first translation ratio in the corresponding signed basis of the true surviving cusp, and let \(N(m,n)=|m+n\tau|^2\), \(N_0=\min N\) over nonzero primitive slopes. With these coordinates a true slope of coefficients \((m,n)\) has length \(C\sqrt{N(m,n)/N_0}\) on the above common-systole horotorus. If no true slope meets that length bound with \(C=C_3\) or \(C_7\), there is a slight **simultaneous** shrink at all three tori keeping all three lengths strictly greater than 6. [Lackenby, Theorem 3.1](https://arxiv.org/pdf/math/9808120#page=12) for these actual disjoint horotori would give infinite fundamental group. Thus at least one actual slope satisfies
\[
                       C^4 N(m,n)^2\le 6^4 N_0^2 .
\]
The \(N_0\) rows are \((2/5,1,1)\) and
\[
 ((5-6r+6r^2)/14,\ (7-14r+10r^2)/19,\ (1+r^2)/2)
\]
respectively, by the shortest directions above. The exact shape ratios from the signed cusp-path theorem and the rational interval on \(r\) give \(|\operatorname{Re}\tau|\le1,\ |\operatorname{Im}\tau|\ge3/5,\ N_0\le1,\ C>5/3\). A search with \(0\le n\le 6,\ -10\le m\le10\) therefore contains all possibilities: first use \(n|\operatorname{Im}\tau|\le6\sqrt{N_0}/C\), then \(|m|\le 6\sqrt{N_0}/C+n|\operatorname{Re}\tau|\). Keep only \(\gcd(m,n)=1\), with \(m>0\) when \(n=0\). For exact comparison form \(6^4N_0^2-C^4N(m,n)^2\) using the displayed squared modulus formula and reduce by \(2r^3+r+1=0\). For each resulting nonzero quadratic, evaluate the linear and squared terms separately on the rational bracketing interval for \(r\); the resulting interval has strict sign for every tested primitive vector. Keep nonnegative values, including any identically zero ones. The resulting lists are the ones above. This does not assert separate isometries of individual signed port lattices and does not replace any original restoration slope.