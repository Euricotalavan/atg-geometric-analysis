# R61: Slice rank blocks a five-party direct-sum probe for the book

Use the five labels \(A,B,C_1,C_2,C_3\) of [R58](R58-five-site-test-for-three-page-book.md), and denote their physical full shared-label scale by \(s\). For a two-element label set \(P\) put
\[
T_P(q)=\operatorname{EPR}_P(q)\otimes\operatorname{GHZ}_{P^c}(q),
\]
where each factor is a shared-label diagonal of size \(q\) on its indicated parties, with scalar legs elsewhere. We ask whether \(T_{AB}(q)\) has too high a price if an actual restriction produces it from a direct sum of non-\(AB\) partition tensors. This is a five-party test of additivity, not just an inequality for pair distances.

## A sharp finite denominator bound over every field

Suppose \(T_{AB}(q)\) is a partywise linear restriction of a direct sum of \(m\) tensors, each factorized across a non-\(AB\) bipartition \(P\mid P^c\) of sizes 2 and 3. A local map on the direct sum restricts to a local map on each summand, so each image still factorizes across its own partition. Contract \(A,B\) of the resulting target against the first basis covectors. The target becomes \(\operatorname{GHZ}_{C_1C_2C_3}(q)\). Every non-\(AB\) split separates the three tips as \(1\mid2\), so each source image becomes one slice: a vector in one tip leg tensored with a matrix in the other two.

The diagonal tensor needs at least \(q\) slices. Indeed if \(r_1\) slices use the first leg as their vector leg, choose a first-leg covector annihilating those vectors and nonzero on at least \(q-r_1\) coordinates. Such a covector exists over any field: take a row-echelon basis of the annihilator and sum its vectors, making each pivot coordinate nonzero. Contraction leaves a diagonal matrix of rank at least \(q-r_1\). Each remaining slice becomes a matrix of rank at most one, so their number is at least \(q-r_1\). Therefore \(m\ge q\).

The count is sharp for the specified partition resources with repetition. Take \(q\) copies of \(T_{C_1C_2}(q)\). In the \(j\)-th block send one selected basis coordinate of the \(C_1C_2\) pair to \(e_j\) in both legs and kill the others. Send every basis vector in \(C_3\) to \(e_j\), leaving \(A,B\) unchanged. Its image is \(\operatorname{EPR}_{AB}(q)\otimes e_j^{\otimes3}\); summing gives the target.

There is also a useful heterogeneous bound for these diagonal resources. If \(m=q+k\) and \(q_j\) denotes the local size of \(T_{P_j}(q_j)\), the smallest \(k+1\) of the \(q_j\) must sum to at least \(q\). Otherwise a nonzero \(A\)-covector simultaneously annihilates the \(A\)-supports of their images, which together have dimension at most that sum. Choose a \(B\)-covector with nonzero pairing against it on the target EPR factor. The remaining at most \(q-1\) slices would yield a nonzero multiple of the diagonal, a contradiction. In particular every \(q_j\ge q\) if the denominator is minimal, and at least \(q\) summands have \(q_j\ge q/(k+1)\) generally.

## Consequence for the book's candidate prices

Let \(c=\delta(C_1C_2C_3)\), so \(c\le2\sqrt2\) by [R59](R59-five-site-book-excludes-cut-diversities.md), and \(s\ge2\sqrt2\) by the flat square. The target physical log price is \((2+c)\log_2 q\). A \(CC\)-pair source has coefficient \(3+\sqrt2\) on \(\log_2 q_j\), because its complementary \(AB C\) triangle is flat; a mixed pair source has coefficient \(1+2\sqrt2\), because its complementary triangle is also flat in the corresponding two-page square. The two formulas hold for any book spectrum, not only a selected assignment of full Euclidean chart prices.

If all \(q_j=q\), the proven \(m\ge q\) implies
\[
 \sum_j 2^{p(T_{P_j}(q))/s}
 \ \ge q^{1+(1+2\sqrt2)/s}
 \ \ge q^{(2+c)/s}.
\]
Thus none of these exact restrictions rejects the book's candidate prices. The same follows if every \(q_j\ge q^{2/(1+2\sqrt2)}\), since each source contributes at least \(q^{2/s}\). The heterogeneous rank bound also gives this many large terms whenever \(k+1\le q^{1-2/(1+2\sqrt2)}\), without a lower bound on the remaining dimensions.

Separately, a **single** Kronecker product of arbitrary non-\(AB\) diagonal-partition resources is also not a cheaper source. Check the six flattenings across \(\{A\text{ or }B,C_i\}\) versus their complements. The target has rank \(q^2\) on each. With one resource of size \(q_j\), the sum of log ranks across the six cuts is \(10\log_2 q_j\) for a \(CC\)-pair and \(8\log_2 q_j\) for a mixed pair. Rank multiplicativity for the single product forces this sum to be at least \(12\log_2 q\). Its physical price is therefore at least \(\tfrac65(3+\sqrt2)\log_2 q>(2+c)\log_2 q\), using the lower of the two price-to-log-rank ratios.

The sharp count is a one-shot restriction statement; it applies to a direct sum of pure-partition terms at any chosen dimension, not to an arbitrary power of a mixed direct sum. In particular a direct sum of several different mixed Kronecker products is not covered: after contracting \(A,B\), an individual product may no longer be one slice. This is the remaining specific gap of the test, not a proof or disproof of a common book spectrum.
