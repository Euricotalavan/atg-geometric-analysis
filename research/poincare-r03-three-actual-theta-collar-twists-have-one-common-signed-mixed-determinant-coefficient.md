# Three actual theta collar twists have one common signed mixed determinant coefficient

Let an actual genus-three Heegaard diagram have a supplied connected mixed three-contact theta selection with nonseparating selected disks on both banks and the three genuine marked cuff circles \(e,c,d\). Keep the actual disk bases, fixed relative endpoints and real signed reference matrix. On each bank the actual relative cuff vectors in its two retained coordinates are taken with their coherent pants directions. Assume the two actual complementary arc systems have connecting graphs on all three cuffs, as in the [genuine weighted pants lemma](poincare-r03-actual-connecting-arc-families-on-a-marked-pants-have-a-weighted-finite-twist-region.md). There is an exact signed quadratic determinant formula whose three mixed coefficients agree. In the two-rank-two case, finding the determinant-\(\pm1\) candidates in a weighted contact box requires a two-coordinate integer sweep, with at most four flat pairs needing their third-coordinate intervals. Rank-deficient cases have their own exact affine fallback. This is a finite marked phase test for a given real pair of endpoints, not a classification of global diagrams.

## 1. Determinant calculated in the original signed coordinates

For the same actual geometry as the [signed phase reference theorem](poincare-r03-true-signed-references-and-return-parity-leave-12288-necessary-bigon-phases-in-the-actual-nine-ten-both-nonclean-register.md), write the full signed matrix as
\[
        M(n)=M_0+\sum_{i=e,c,d} n_i\widetilde u_i\widetilde v_i^{\mathsf T}.
\]
The tildes insert zero in the selected disk coordinate of the actual two-coordinate vectors \(u_i,v_i\); only the \(2\)-by-\(2\) retained block changes. The boundary relation of the two actual pants gives \(u_e+u_c+u_d=0\) and \(v_e+v_c+v_d=0\) (if the induced directions change from one side to the other, all three on that side change together). Let \(m_{00}\) be the unchanged signed intersection of the selected disks, which is odd since there are three transverse contacts. Set
\[
            \kappa=m_{00}\det(u_c,u_d)\det(v_c,v_d).
\]
Expanding the determinant along the selected row, only the term containing the bottom-right block determinant can have degree two: in each of the other minors one column is fixed. In the bottom block the coefficient of \(n_i n_j\) for \(i\ne j\) is \(\det(u_i,u_j)\det(v_i,v_j)\), by expanding both columns, and each square term vanishes since one update has rank one. The two true cuff relations make these pair products equal for all three pairs: their oriented two-by-two determinants are equal in cyclic order on each bank. Therefore, for the actual integer reference determinant \(D_0\) and its exact unit increments \(\delta_i\),
\[
 \det M(n)=D_0+\sum_i \delta_i n_i
                 +\kappa(n_e n_c+n_c n_d+n_d n_e).
\]
No homology basis change, orientation relabelling or abstract gluing is required for the formula. If both cuff maps have rank two, then \(\kappa\ne0\): in a three-vector relation the two bigon columns span precisely the actual cuff image, and \(m_{00}\ne0\). If a side has smaller rank the formula is affine. In particular deleting a rank-deficient family on the grounds that the three phase directions do not span would be unjustified.

## 2. Exact weighted elimination including the flat fibres

For a contact budget \(b\), obtain the actual physical \(h_i>0,d_i\) from the weighted pants lemma. Every possible phase lies in
\[
  \sum_i h_i\max(0,|n_i|-d_i)\le b,\qquad
  |n_i|\le L_i=d_i+\big\lfloor b/h_i\big\rfloor .
\]
Choose one eliminated index \(z\), and call the other two coordinates \(x,y\). Enumerate all integer pairs in the two relevant coordinates using their weighted inequality. At a chosen pair, the remaining coefficient is \(C=\delta_z+\kappa(x+y)\); the constant part is \(R=D_0+\delta_x x+\delta_y y+\kappa xy\). If \(C\ne0\), test \(z=(1-R)/C\) and \(z=(-1-R)/C\); keep only integers in the remaining weighted interval. If \(C=0\) and \(|R|\ne1\) there is no feasible third coordinate. If \(C=0\) and \(|R|=1\), test the whole remaining third-coordinate interval. When \(\kappa\ne0\) the latter pairs lie on at most one diagonal \(x+y=-\delta_z/\kappa\). On an integral diagonal the restriction of \(R\) is a quadratic in \(x\) with quadratic coefficient \(-\kappa\). Hence there are at most two such pairs at each of the two signs, altogether at most four. In particular an explicit count bound before testing geometry is \(2(2L_x+1)(2L_y+1)+4(2L_z+1)\) in the rank-two/two case. The actual weighted planar projection generally removes some of these.

If \(\kappa=0\) and some \(\delta_z\ne0\), choose that \(z\), making this the affine two-dimensional sweep with no flat fibre. If all \(\delta_i=0\), there is no determinant-admissible phase when \(|D_0|\ne1\); if \(|D_0|=1\) use the full weighted integer region. These checks neither omit rank-deficient possibilities nor certify any by rank alone. The [actual return lower cells](poincare-r03-actual-merged-theta-endpoints-and-return-parities-exclude-8320-compatible-local-pairs-at-the-light-nine-ten-budget.md) and the [exact marked cut polygon](poincare-r03-one-actual-cut-tile-gives-the-exact-relative-contact-test-for-every-phase-in-the-light-nine-ten-both-nonclean-register.md) are still needed to pass from this arithmetic test to actual short relative geometry. No short actual phase is excluded by the method at a supplied genuine reference whose connecting hypotheses hold.
