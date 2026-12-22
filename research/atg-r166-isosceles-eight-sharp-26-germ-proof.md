# R166 addendum: four pages are necessary and 26 is sharp for these fixed exact26 tables

For each sufficiently small positive \(b\) in the exact26 isosceles family, its **fixed hyperbolic** eight-point table has sharp maximum 26 matching wires among all literal books of at most four pages. In this class of books, four pages are necessary to reach 26. Further, any realization attaining 26 has the same spine incidence and pair labels, and agrees with the constructed metric placement up to alignment of the anchor plane and permutation of page names. This concerns these tables only; it does not bound matching counts of another hyperbolic table or of a different class of spectral spaces.

Use label order
\[
 (P_-,Q_-,A_-,E,A_+,Q_+,P_+,C),
\]
so \(T=\{3,5,8\}\) is the exact anchor triple and \(F=\{1,2,4,6,7\}\) the exterior set. The two actual missed rows are \(17,26\). In the book reference plane retain the normalized coordinates \((x_i,Y_i)\) such that its true unfolded coordinates are \((x_i,bY_i)\); thus \(Y_i=0,1,Y,Z,\kappa\) depending on label. The spine line has height \(b\ell\), and all anchors are strictly below it, with all exterior marks folded above it.

## Leading actual squared distances and Gram/area guards

For this local family write
\[
d_{\mathbb H,b}(i,j)^2=(x_i(b)-x_j(b))^2+b^2 R_{ij}+o(b^2).
\]
For retained pairs, \(R_{ij}\) is the verified leading book coefficient at the exact boundary root: \((Y_i-Y_j)^2\) when the two lie in the same page or one is an anchor, and \((Y_i+Y_j-2\ell)^2\) for two exterior points in distinct pages. For the unretained \(17,26\) pairs, the exact26 expansion gives \(R_{17}=8x_Pu_P+4x_P\tanh(x_P)w_P^2\) and \(R_{26}=8x_Qu_Q+4x_Q\tanh(x_Q)w_Q^2\), since their book coefficients after subtracting the horizontal bases are zero. This uses their actual H distances, not their unretained book distances.

For a quartet based at \(i\), set \(X=(x_j-x_i,x_k-x_i,x_l-x_i)^{\mathsf T}\) at the boundary and \(Q_{uv}=(R_{iu}+R_{iv}-R_{uv})/2\). Using the moving longitude column \(X(b)\) in the rank-one part, the candidate Euclidean Gram matrix is \(G(b)=X(b)X(b)^{\mathsf T}+b^2 Q(b)\), \(Q(b)\to Q\). The determinant identity
\[
 b^{-4}\det G(b)\longrightarrow
 X^{\mathsf T}\operatorname{adj}(Q)X=\det(Q+XX^{\mathsf T})-\det Q
\]
is exact at leading order, including when \(Q\) is singular. The Q54 tape \(\texttt{atg-r166-isosceles-eight-sharp-26-germ-q54.mjs}\) checks 65 strict absolute leading coefficients \(>17.15\) inside the certified R166 boundary root box. The only five remaining quartets are \(T\cup\{r\}\), \(r\in F\), exactly planar by the real anchor folds. Thus for every sufficiently small \(b>0\) these are the same Gram walls used in the R165 65-wall incidence enumeration. The same tape checks every exterior folded triple's determinant, divided by \(b\), stays strictly nonzero in the limit with absolute lower bound \(>.0000122\). The anchor triangle's area determinant is nonzero directly from \(a,b>0\).

In addition, let
\[
 W_{rs}=\tfrac14\bigl(d_{\mathbb H,b}(r,s)^2-|Z_r-Z_s|^2\bigr)
\]
for exterior \(r,s\), where \(Z_r=(x_r,bY_r)\) is its original folded point and \(h_r=b(Y_r-\ell)\) its original depth. For all eight exterior cross pairs of the reference book \(W_{rs}=h_rh_s\) exactly. For the two actual same-page misses,
\[
 \frac{W_{17}}{h_1h_7}\to
 \frac{R_{17}}{4(Y-\ell)^2},\qquad
 \frac{W_{26}}{h_2h_6}\to
 \frac{R_{26}}{4(Z-\ell)^2}.
\]
The checked deviations of these limits from 1 lie in \((7.19,7.21)\cdot10^{-8}\) and \((-7.21,-7.19)\cdot10^{-8}\), respectively. Hence both cross exceptions persist for sufficiently small positive \(b\). These are strict directed intervals, not deductions from the signs of the same-page misses.

## Any 26-wire book must be the same placement

Pad an alternate realization with at most two actual mismatches to a two-edge designated omission mask if necessary. The static R165 incidence classification applies unchanged to these 65 nonplanar quartets. In particular every possible mask consists of two disjoint exterior pairs and every candidate has four used pages. Its four types are those of that classification, independently of whether the original witness placed one of its anchors on its spine. This alone proves that at most three pages cannot match 26 for these fixed tables.

The previous split-anchor reflection argument excludes types II and IV: two open-page anchors on one side and the third in a different page would force at least three exterior folded points into one fixed Euclidean perpendicular bisector, contrary to the strict exterior-triple guard. For the remaining types I and III, align the three noncollinear anchors in their reference plane. Exact anchor feeds force the same exterior folded points \(Z_r\) in any alternate book. All exterior pairs other than its two designated omissions are cross-page.

Write \(c_r=h'_r/h_r>0\) for the ratio of alternate and original depths. The original exterior cross graph is \(K_5\) minus the matching \(17,26\). On every edge of this graph not designated omitted in the alternate realization, exact retained rows imply \(c_rc_s=1\). After removal of the alternate omitted matching the resulting graph has minimum degree at least 2, hence is connected on five vertices. It is nonbipartite: its complement is the union of two matchings, which contains no triangle; a bipartite graph on five vertices would have an independent part of at least three and hence a triangle in the complement. Thus the positive ratios on its odd cycle, and then by connectedness all ratios, equal 1.

All exterior points are folded to the same side of the aligned alternate spine. The alternate and original signed depth functions are therefore affine on the common folded plane, and they agree on the exterior \(Z_r\)'s. Three noncollinear such points force equality of the affine functions, hence the alternate and original spine lines coincide. Since **no** anchor of this reference table is actually on its spine, type I is impossible, and any alternate realization must be type III.

Each of \(17,26\) is a true cross exception. They cannot be retained cross-page, so they are the two designated omitted pairs. Type III places each in its own shared page, exactly like the reference. Therefore their actual within-page distances in the alternate placement are still the two reference values \(2x_P\) and \(2x_Q\), both known strictly wrong. This last check matters even for a padded mask: these are actual rather than merely designated misses. It rules out 27 or 28, and fixes the geometry of any maximizing 26 placement up to the alignment and page relabeling above.


## The named direct finite table at \(b=.001\) is sharp as well

The separate runner \(\texttt{atg-r166-isosceles-eight-sharp-26-explicit-finite-q84.mjs}\) repeats the exact direct positive-scale seven-variable contraction, then checks the sharpness guards on its actual hyperbolic table rather than via leading coefficients. For the two omitted mirror distances it uses \(\cosh d_H=1+2U_1^2\), a direct consequence of the hyperboloid unit identity and the reflection in \(U_1\); directed inverse cosh bisection gives their true squared distances. Each bisection is confined to a verified \([0,44]\) domain and stops with a strict endpoint-width guard. The other 26 squared distances are the equal book values at the certified root.

The same 65 actual Gram walls have absolute determinant \(>1.715\cdot10^{-11}\); the ten exterior folded triple areas have absolute determinant \(>1.221\cdot10^{-8}\). The actual two exterior cross ratio deviations lie in \((7.19,7.21)\cdot10^{-8}\) and \((-7.21,-7.19)\cdot10^{-8}\). These are asserted as exact directed bounds in the tape. Therefore the same incidence and spine rigidity proof applies to the named rational scale \(b=.001\); no unknown radius of the implicit family is invoked for its sharpness or minimum page count.
