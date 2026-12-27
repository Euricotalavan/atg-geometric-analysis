# Every actual star preserved cap Alexander module is cyclic, with an exact two-generator return reduction

**R652 — exact integral marked module strengthening.** Retain a genuine isolated clean nested preserved cap with no closed normalized pairs, the actual rooted tree, actual companion placement, true initial singleton signs \(\delta_i=\pm1\), and true integer linking-frame shifts \(s_i\) from the actual cyclic/Alexander computation. Suppose the actual rooted tree is a star, and use the actual forward companion-orbit order \(v_0=0,v_1,\ldots,v_{k-1}\) visiting the whole tree and returning to \(v_l\), \(0\le l<k\), as guaranteed by the supplied actual star placement theorem. All this is an actual marked chart hypothesis, not an assumption of occurrence.

Set \(\Lambda=\mathbb Z[t,t^{-1}]\),
\[
 C_j=t^{-s_{v_j}}(1-t^{\delta_{v_j}}),\quad
 U_j=\prod_{h=0}^{j-1}C_h,\quad U_0=1 .
\]
Use the actual matrices \(P\) (parent), \(B\) (companion), \(S=(I-P)^{-1}\) (subtree), \(M=SB\), and diagonal \(C\) in this actual order. The actual normalized Alexander factor is
\[
                 F(t)=\det(I-P-BC),\qquad F(1)=1.
\]
The marked ordinary compact cap's entire Alexander torsion module, not just its order, is
\[
                       D=\Lambda/(F)
\tag{1}
\]
up to actual module isomorphism. Consequently its local cyclic branched degree-\(n\) cokernel is exactly \({\cal R}_n/(F)\), with \({\cal R}_n=\mathbb Z[t,t^{-1}]/(1+t+\cdots+t^{n-1})\); this identifies its actual deck-module summand without requiring it finite. The full abelian homology still has the previously proved additional free summand \(\mathbb Z^{kn}\). Any exact integer or finite-field specialization of the actual cokernel follows from (1), not from a determinant equality alone.

## 1. Actual row-module reduction

Start from the true Alexander relation matrix
\[
 A_{ij}=(1-t^{\delta_i}) M_{ij}-\mathbf1_{i=j}t^{s_i}.
\]
Multiplication of row \(i\) by the Laurent unit \(-t^{-s_i}\) gives \(I-C S B\). All cokernels here use row relations. Over any commutative ring the row modules with matrices \(I-UV\) and \(I-VU\) are isomorphic: the maps sending a class \(x\) to \(xU\) and \(y\) to \(yV\) are well defined since \((I-UV)U=U(I-VU)\) and its counterpart, and their compositions are multiplication by \(UV\) and \(VU\), which are the identities in the respective cokernels. Apply this to \(U=C\), \(V=SB\), and then left multiply \(I-SBC\) by the invertible actual integer \(S^{-1}=I-P\). This gives the exact module isomorphism
\[
          \operatorname{coker}_{\mathrm{row}}A
               \ \cong\ \operatorname{coker}_{\mathrm{row}}(I-P-BC).
\tag{2}
\]
These operations all work over \(\Lambda\), compatibly with the exact cyclic ring quotient and every field change. In particular there is no assumption that equal determinants alone identify modules.

Write \(x_0,\ldots,x_{k-1}\) for the generators in the latter relation module. Column \(j\) of \(I-P-BC\) has its identity entry, its parent entry \(-1\) at the root if \(j\ne0\), and its companion entry \(-C_j\) at its actual forward successor (including the last return). Parallel and coincident entries are summed in the matrix. Thus row \(j\) records the genuine incoming edges, and the parent edges all enter row zero.

## 2. Full star orbit returning to the root

For \(l=0\), each nonroot row \(1\le j<k\) is
\[
             x_j-C_{j-1}x_{j-1}=0.
\]
These are monic elimination equations in successive order, giving \(x_j=U_jx_0\). Row zero reads
\[
          x_0-\sum_{j=1}^{k-1}x_j-C_{k-1}x_{k-1}=0.
\]
Consequently the remaining single relation is
\[
                \left(1-\sum_{j=1}^k U_j\right)x_0=0,
\]
whose coefficient is exactly the determinant \(F\) (equivalently eliminate the monic rows in the presentation matrix). This proves (1) in the permutation return row. The actual nonsingular upper homology condition already excludes \(k=1\); no geometric realization follows merely from these equations.

## 3. Full star orbit returning to a nonroot vertex

For \(l>0\), the root row has no incoming companion, and each nonroot row except \(l\) has just the preceding genuine companion:
\[
 \begin{array}{ll}
 x_j-C_{j-1}x_{j-1}=0,&1\le j<k,\ j\ne l,\\
 x_l-C_{l-1}x_{l-1}-C_{k-1}x_{k-1}=0.&
 \end{array}
\]
The last equation includes the actual self-loop correctly when \(l=k-1\). All \(j<l\) eliminate to \(x_j=U_jx_0\); define
\[
 V_l=1,\qquad V_j=\prod_{h=l}^{j-1}C_h\quad(l<j<k),
\]
and all \(j>l\) eliminate to \(x_j=V_jx_l\). The remaining root and \(l\) rows are exactly the two relations
\[
  \begin{pmatrix}
          A_0&-H\\
          -U_l&1-D_0
  \end{pmatrix},
 \quad
 \begin{cases}
 A_0=1-\displaystyle\sum_{j=1}^{l-1}U_j,\\
 H=\displaystyle\sum_{j=l}^{k-1}V_j,\\
 D_0=\displaystyle\prod_{j=l}^{k-1}C_j .
 \end{cases}
\tag{3}
\]
No other generator remains. Its determinant is
\[
       A_0(1-D_0)-U_lH
       = \left(1-\prod_{j=l}^{k-1}C_j\right)
          \left(1-\sum_{j=1}^{l-1}U_j\right)
            -\sum_{j=l}^{k-1}U_j,
\]
exactly the genuine normalized star factor \(F\). The case \(l=1\) means an empty root sum (so \(A_0=1\)); no extra root relation is introduced.

Crucially, because each actual singleton sign is \(+1\) or \(-1\),
\[
           C_j=\text{Laurent unit}\cdot(1-t),\qquad
           U_l=\text{Laurent unit}\cdot(1-t)^l.
\]
Since \(A_0(1)=1\), we have \(A_0=1+(1-t)B_0\) for an actual Laurent polynomial \(B_0\). The finite geometric series inverse of \(1+(1-t)B_0\) modulo \((1-t)^l\) proves integral Bézout coefficients \(a,b\in\Lambda\) with
\[
                       a A_0-b U_l=1.
\tag{4}
\]
This uses the genuine unit signs; no field or rational normalization is needed. Left multiplication of (3) by the determinant-one matrix
\[
                      \begin{pmatrix}a&b\\U_l&A_0\end{pmatrix}
\]
makes the first column \((1,0)^T\). The new lower right entry is the determinant \(F\); subtract the new upper right entry times the first column from the second column. This gives the diagonal presentation \(\operatorname{diag}(1,F)\), proving the integral cyclic module (1) in every actual nonpermutation return as well. This is also a direct two-generator proof and not an appeal to a global Smith normal form over the non-PID Laurent ring.

The earlier actual cyclic-degree matrix is the same \(A(t)\) with coefficients reduced in \({\cal R}_n\), so the displayed row operations, relation eliminations and Bézout identity prove the specialization assertion. The genuine marked compact cover and its other free summand are those of that prior theorem; no global ordinary cyclic rational-homology-sphere condition is needed for this algebraic cyclicity. The exact local and global Alexander injection hypotheses remain distinct.

**Exact antecedents.** Actual geometric cyclic degree module: `poincare-r03-every-actual-cyclic-branched-degree-of-an-isolated-clean-nested-preserved-cap-has-an-exact-cyclotomic-companion-homology-module.md` (@19:49:48.810908Z). Actual ordinary geometric Alexander module: `poincare-r03-the-actual-isolated-clean-nested-preserved-cap-has-a-marked-local-alexander-module-whose-determinant-divides-the-original-lower-knot-polynomial.md` (@19:58:50.109950Z). Actual full star forward orbit and genuine placement: `poincare-r03-the-actual-isolated-preserved-cap-tree-has-an-exact-signed-cycle-packing-determinant-and-star-placement-roster.md` (@19:29:47.900531Z). The determinant expression is proved again in the actual row module above; no unit-factor guard or additional sign torsion premise is used.
