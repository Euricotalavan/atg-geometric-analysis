# No actual three-block mixed braid survives the coherent-color guard by an exact positive subpath register

Supply the actual mixed 2+1+1 pseudo-Anosov braid surgery model and genuine nonstandard simply connected source of the R791 Hopf/colored companions, and the actual coherent nonzero weight hypothesis D/g,x_B/g both odd of the R792 positive two-state theorem @18:18:33.981596Z8022B. The later actual binomial-subpath theorem @18:19:34.229405Z3578B reduces the actual Murasugi word to k≤3 positive/negative block pairs. Then k=3 is impossible. Hence in this supplied coherent-color slice the actual word has at most TWO pairs. This is an exact finite positive-transfer register on a length-independent classification of actual blocks. It does not assert that the retained one/two block cases are realized, or force the coherent-color condition.

## 1. Valid length-independent lower block matrices

In the literal colored positive representation proved in the companion, each σ₁ positive factor is U(w)=[[w,1],[0,1]], w one of U,V, and each σ₂ negative factor is L(z)=[[1,0],[1,z^{-1}]], z one of U,V, with actual transported color. The actual block's source permutation is determined by its length parity. Divide each positive actual block length a and each negative actual length b into three types:
   type 1: length exactly one;
   type 2: even length at least two;
   type 3: odd length at least three.
This applies to every actual positive length, not a bounded exponent truncation.

For type1 keep its whole elementary matrix. For type2 or3 replace an upper block by the coefficientwise lower matrix [[0,1+w],[0,1]], where w is the actual FIRST diagonal monomial of that block. Replace a lower block by [[1,0],[1+z^{-1},0]], where z is its actual FIRST color for the negative factor. The product of ≥2 upper factors has off-diagonal 1+w+... by direct triangular multiplication; the product of ≥2 lower factors has off-diagonal 1+z^{-1}+... (the first prefix, with the same actual ordering as the companion matrices). Their diagonal entries are nonnegative Laurent polynomials so dropping the one long monomial to zero unquestionably gives a coefficientwise lower bound. The actual color tuple passed to the next block is determined by its full original parity, which is preserved in this register. In particular these are lower polynomial matrices, NOT a simultaneous proposed braid-word shortening or a same-source topological move.

Every actual normal-form mixed braid has full 3-puncture permutation a transposition; the singleton color B occupies its unique fixed initial position. The other two colors are K. Thus for any word type vector we retain exactly its actual transposition case and the corresponding unique B starting index. Tracking literal color swaps after each full block fixes the upper first w (first tip of the σ₁ pair) and lower first z (third tip, as proved in the actual negative σ₂ formula), independently of the unbounded block lengths within their types. Since each lower block matrix is bounded by its actual full matrix coefficient-by-coefficient in the positive Laurent ring, and all operations multiply/add nonnegative coefficients, its trace is bounded by the actual trace in that same sense.

## 2. Exact exhaustive register and two independent replays

The following case register is fully finite: for k block pairs enumerate the 3^{2k} type vectors; for each compute the actual complete permutation by the parity of each block, retaining only transpositions and their one unique singleton tip. For each retained vector take the above lower matrices, either multiply them as polynomial matrices then trace, or explicitly enumerate all closed two-state paths and their Laurent exponents; these are independent replays. The record gives exact type vector, unique singleton tip, coefficient maximum, sum of excess over coefficient two, and complete lower trace polynomial.

Artifacts:
- [poincare-r03-r792-seat3-mixed-coherent-block-lower-A.js](../experiments/poincare-r03-r792-seat3-mixed-coherent-block-lower-A.js) @18:20:54.379946Z1443B, polynomial matrix method.
- [poincare-r03-r792-seat3-mixed-coherent-block-lower-B.js](../experiments/poincare-r03-r792-seat3-mixed-coherent-block-lower-B.js) @18:20:56.268541Z1581B, independent literal two-state path method.
- [poincare-r03-r792-seat3-mixed-coherent-block-lower-raw1.json](../experiments/poincare-r03-r792-seat3-mixed-coherent-block-lower-raw1.json) @18:21:03.150972Z39613B and raw2.json @18:21:05.455967Z44293B, exact ordered 204+204 rows.

Invocation: read literal JS source A or B and evaluate Function(src)(). Read the literal two JSON arrays and concatenate. Both complete 408-row arrays coincide exactly with the concatenation by JSON.stringify comparison. Rows sorted by k and mask, trace Laurent positions lexicographically by the same localeCompare routine. The summary, fresh author A and B, is:
   k=1: 4 transposition types, min maximum coefficient 1, 4 with maximum≤3 and excess≤2.
   k=2: 40 transposition types, min maximum coefficient 2, 32 with maximum≤3 and excess≤2.
   k=3: 364 transposition types, min maximum coefficient FOUR, 0 with maximum≤3 and excess≤2.
The retained case counts also follow from parity: there are two odd types and one even type. The parity of the full permutation is odd exactly when an odd number of full blocks are odd. In S₃ any odd permutation is a transposition and has unique fixed tip. Thus there are (3^{2k}−1)/2 cases, precisely 4,40,364. These case counts require no completeness assertion about geometric braid realization: every actual word must have one such type. The actual traces are bounded BELOW by their respective records, so even spurious type combinations would only impose a safe necessary inequality.

## 3. Exact coherent-color exclusion

After the genuine coherent phase t=ζ x of the companion, U=x^D and V=x^{x_B}. The above coefficientwise lower nonnegative trace remains a coefficientwise lower trace after specialization, including every possible collision of distinct Laurent positions. In particular a formal lower coefficient at least four yields an actual one-variable trace coefficient at least four in that specialization. The actual torsion F and its genuine instanton coefficient bound have at most two explicitly separate unit monomials 1 and −t^W which could cancel trace coefficients. If W=0 these cancel each other; otherwise any trace position can meet at most one, so every actual trace coefficient is at most three by the proved binomial-subpath argument. Thus ALL k=3 rows contradict the actual necessary bound. Of the k=2 rows, the eight failing records are also excluded (collision can only increase coefficient excess over two and maximum); the remaining 32 type patterns are merely necessary, no assertion of realization.

As the actual preceding theorem already gives k≤3, this proves k≤2 in the coherent-color guard with no bound on the lengths inside the retained types. It is not broad source recognition and does not control the other parity slices.
