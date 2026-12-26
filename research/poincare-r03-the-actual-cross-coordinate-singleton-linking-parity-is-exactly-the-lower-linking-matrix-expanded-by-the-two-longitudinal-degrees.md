# The actual cross-coordinate singleton linking parity is exactly the lower linking matrix expanded by the two longitudinal degrees

**Theorem.** Supply any genuine disjoint-branch two-unlink Piergallini pullback over the independently known sphere with actual oriented integral homology sphere source \(Q\). In the fixed genuine component labels, use the lower \(2\times2\) cross-linking matrix \(C_{\rm low}\) of the original two unlinks modulo two, and the actual upper cross-linking matrix \(D_{\rm up}\) between the two full singleton sublinks \(J^{(1)},J^{(2)}\) in \(Q\), as in [the actual upper cross-parity rank theorem](poincare-r03-an-actual-integral-homology-sphere-two-unlink-pullback-has-a-rank-two-cross-coordinate-pseudobranch-parity-obstruction.md). For any actual \(J^{(1)}_\alpha\) lying over \(K_{1,s}\), denote its longitudinal degree onto that original oriented curve by \(d_\alpha\in\{1,2,3\}\), read from its actual ordinary other-coordinate sheet cycle. Define \(d_\beta\) similarly for an actual \(J^{(2)}_\beta\) over \(K_{2,t}\). Then the genuine individual upper linking parities satisfy the exact formula
\[
 \boxed{\qquad
  (D_{\rm up})_{\alpha\beta}
      =(d_\alpha\bmod2)(d_\beta\bmod2)\,(C_{\rm low})_{st}
                                  \qquad\text{in }\mathbb F_2 .
       \qquad}                                                    \tag{1}
\]
This is an exact marked formula for actual cross-coordinate link-component parities. It does not concern same-coordinate linkings, signed integer values beyond parity, or recognize the source. It makes no inference of splitting or locality from a zero entry.

## 1. True per-label sheet parity

Choose any genuine disjoint spanning-disk system for each original unlink, transverse to the other branch set. The induced actual special slit maps and their physical singleton surfaces are those of the true special extraction theorem. Fix one actual \(J^{(1)}_\alpha\) over \(K_{1,s}\). Its actual degree \(d_\alpha\) is the length of the corresponding genuine sheet cycle of the second coordinate three-sheet monodromy along \(K_{1,s}\), since the first-coordinate singleton maps degree one onto that original curve.

Use [the actual cross-coordinate sheet-path linking theorem](poincare-r03-actual-two-unlink-pullbacks-have-an-exact-cross-coordinate-pseudobranch-linking-statistic-from-their-true-sheet-paths.md), which computes the link with the full oriented sublink \(J^{(2)}_t\) over \(K_{2,t}\) by tracing the actual ordinary sheet path along \(K_{1,s}\) a total of \(d_\alpha\) times and counting signed physical crossings of the disk \(D_t\) at which the current sheet is fixed by that true transposition. This computes exactly \(\sum_{\beta\mapsto t}(D_{\rm up})_{\alpha\beta}\) modulo two.

The two actual slit transpositions are distinct, so their two active sheet edges form a three-vertex path. A traversal of the lower slit either leaves the state fixed (the genuine singleton intersection counted above) or moves along exactly its own active edge; no other actual sheet transition occurs in the physical slit cover. The whole path for the given genuine closed elevation has equal initial and final sheet. In a tree, every closed walk crosses each individual edge an even number of times: deleting that edge separates the vertex set into two sides, which the walk must enter and leave equally modulo two. Thus for each of the two labels separately the number of moving transitions is even. The actual number of fixed transitions for that label is consequently congruent modulo two to **all** the actual crossings with that label along this repeated path. The latter is \(d_\alpha\) times the true lower disk contact count \(|K_{1,s}\cap D_t|\), whose parity is the actual lower linking \((C_{\rm low})_{st}\). Hence
\[
          \sum_{\beta\mapsto t}(D_{\rm up})_{\alpha\beta}
                       =(d_\alpha\bmod2)(C_{\rm low})_{st}.       \tag{2}
\]
Exchanging coordinates gives the genuine column-group sum
\[
          \sum_{\alpha\mapsto s}(D_{\rm up})_{\alpha\beta}
                       =(d_\beta\bmod2)(C_{\rm low})_{st}.        \tag{3}
\]
These equations retain each lower disk label; they do not assume that the signed crossings are all of one orientation or that any word has been reduced to a minimal one.

The actual sign of the ordinary other-coordinate \(S_3\) permutation along \(K_{1,s}\) is its total lower contact parity, i.e. the row sum \(\sum_t(C_{\rm low})_{st}\). If this is even its permutation is identity or a three-cycle and **all** the actual longitudinal degrees over that lower component are odd (three degree-one elevations or one degree-three elevation). If the sum is odd its permutation is a transposition and the genuine inverse family consists of exactly two components, one of degree one and one of degree two. The analogous statement holds for each actual column of \(C_{\rm low}\) and its own inverse family. Summing (2) over the two labels now proves that an actual upper row is odd precisely for the degree-one elevation of a lower odd row. Equation (3) proves the analogous actual odd-column classification. In particular the actual upper and lower numbers of odd rows agree, and so do the actual numbers of odd columns, with the stated marked identification of their representatives.

## 2. The genuine upper rank register determines all individual entries

The lower total cross-linking parity is even, by the actual integral homology-sphere two-unlink disk-contact theorem or its explicit linking consequence. Thus \(C_{\rm low}\) has zero, two or four ones. Use the following exact genuine upper support results of [the earlier cross-parity rank theorem](poincare-r03-an-actual-integral-homology-sphere-two-unlink-pullback-has-a-rank-two-cross-coordinate-pseudobranch-parity-obstruction.md): if the lower matrix is zero the entire upper matrix is zero; otherwise the upper odd row and column counts are zero or two; in the case of two odd rows every even row is zero, and likewise for columns. If the upper odd counts are both zero its actual rank is at most one. These are consequences of the actual ordinary relative double-branch chain sequence and known closure Betti register, not assertions about all abstract binary matrices.

Check every actual lower possibility.

* **No ones.** The actual upper matrix is zero. This is exactly (1).
* **Four ones.** All lower rows and columns are even and every true longitude degree is odd. By (2) and (3), each actual upper row and column is nonzero (in fact each of the two corresponding lower component group sums is one). Its rank is at most one. A binary rank-one matrix with every row and column nonzero has all entries one: it is the outer product of its nonzero column and row generators, both of which must be all ones under this support condition. This is exactly (1).
* **Two ones in the same lower row, rather than opposite corners.** Both lower rows are even and both lower columns odd. All actual row-component degrees are therefore odd. Exactly one upper column in each lower column family has degree one (the other actual degree is two), and these two specified columns are precisely the two odd columns by §1. All even columns are zero by the genuine upper rank theorem. Consequently each actual row's group sum in (2) is carried by the unique actual degree-one column in that group, where it equals the corresponding lower entry \(C_{st}\). This is precisely (1), including the vanishing on all degree-two columns. The case of two ones in the same lower column is identical using (3).
* **Two ones in opposite lower corners.** Both original rows and both original columns are odd. In each actual family the degree-one component is the unique odd row or column, respectively, and the degree-two component is even. Thus only the four entries between these two actual odd rows and two actual odd columns can be nonzero, by the genuine upper support theorem. For an odd row, (2) again identifies its entry in the unique odd column of each specified lower group with the true lower matrix entry. This gives exactly the lower permutation pattern in those actual degree-one rows and columns, and zeros on all degree-two rows and columns, i.e. (1).

These exhaust every actual even-total binary two-by-two matrix. Together with the genuine per-label sheet parity and actual longitudinal degree classification, they establish (1) for every stated source, without assuming any contact bound on either disk system. \(\square\)