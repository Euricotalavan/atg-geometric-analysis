# R59: A book spectrum could not have a cut diversity on its five marks

Consider the five-site three-page book of [R58](R58-five-site-test-for-three-page-book.md). The distances on those five marks do admit a nonnegative weighted cut representation. Nevertheless, if a compatible spectrum exists, its **shared-label price function on those very five sites** cannot be a nonnegative weighted cut diversity. The distinction uses the three-tip price, not just the five-site distance matrix.

For the contradiction below, the three-site observation alone suffices: every cut splitting three sites splits exactly two of their pairs, so a cut diversity on the three tips would have to equal their half-perimeter, 3. The calculation that follows also gives an explicit cut representation of the original five distances that matches all three flat-square shared-label prices.

A cut diversity assigns a nonnegative weight to each unordered bipartition, and prices a subset by summing the weights of cuts that split it. Suppose such a diversity agrees with the shared-label prices of an actual book spectrum on the original five marks \(A,B,C_1,C_2,C_3\). Every quartet \(A,B,C_i,C_j\) is a flat square in the spectral hull. Its full shared-label price is \(2\sqrt2\), exactly half the cost of its alternating square cycle. For any one cut the number of crossings on a closed cycle is at least two if the cut splits the subset, and is four if it separates the two pairs of opposite vertices. Consequently the equality for each square forces the weight of every cut separating \(A,B\) together from two tips to vanish. The only contributing cuts keeping \(A,B\) together can therefore isolate a single tip.

The weight of the singleton cut isolating \(C_i\) is
\[
w_i=\tfrac12\bigl(d(A,C_i)+d(B,C_i)-d(A,B)\bigr)=\sqrt2-1.
\]
Indeed a cut separating \(A,B\) contributes zero to that difference, and the only remaining way to contribute twice the cut weight is to isolate \(C_i\). The total weight of \(A,B\)-separating cuts is 2. On each tip pair the weight contributed by that class must be \(2-2(\sqrt2-1)=4-2\sqrt2\), after subtracting the two singleton cuts. Summing over the three tip pairs counts each tip-splitting cut in the class twice. Thus the weight of the \(A,B\)-separating cuts that also split the tip triple is \(6-3\sqrt2\). The assumed cut diversity gives
\[
\delta(C_1C_2C_3)=3(\sqrt2-1)+(6-3\sqrt2)=3.
\]
The distance equations themselves are consistent with these weights. For example put weight \(\sqrt2-1\) on each isolated tip, distribute \(6-3\sqrt2\) equally over the six \(A,B\)-separating cuts whose tip pattern is mixed, and distribute the remaining \(3\sqrt2-4\) equally over the two all-tip-on-one-side patterns. All weights are positive, and the same weights saturate the three square prices.

Now use the spectral five-point inequality of [Whetstone Math, v2, Theorem A](https://hexagonmath.org/2612.02354v2):
\[
 d(A',B')+2\delta(C_1C_2C_3)
 \le \sum_{i=1}^3\bigl(d(A',C_i)+d(B',C_i)\bigr).
\]
The forced book hull of the original five sites includes spine marks \(A',B'\) at coordinates \(\pm1/\sqrt8\), with all old prices preserved. There \(d(A',C_i)=d(B',C_i)=\sqrt{1+1/8}\) and \(d(A',B')=2/\sqrt8\). The inequality yields
\[
 \delta(C_1C_2C_3)\le 3\sqrt{1+1/8}-1/\sqrt8
 =2\sqrt2<3.
\]
This contradicts the cut-diversity conclusion. The shrinkage of the spine is important: the inequality evaluated only with the original spine endpoints does not give this strict contradiction. The bound uses only the cited geometric inequality and ordinary canonical-hull insertion, not a conjectured product operation.

Thus cut mixtures can match the given five distances but cannot encode the full shared-label data of a compatible spectrum. A non-cut shared-label assignment remains possible; the result is not a general obstruction to the book or to the hyperbolic cross.

## A finite negative-type witness inside the same compact hull

For comparison, even though the original five distances admit a cut representation, the forced hull does not have negative type. Take fifteen columns at spine coordinates \((i-7)/8,\ 0\le i\le14\), with one point on the spine of signed weight \(-1\) and one point at height \(1/8\) in each of the three pages, each of weight \(1/3\). All sixty points lie in the compact triangular book; the weights sum to zero. Before scaling distances by \(1/8\), the contribution from two columns at integer separation \(j\) is
\[
 K(j)=\tfrac43j+\tfrac23\sqrt{j^2+4}-2\sqrt{j^2+1}.
\]
Indeed the spine–spine term and the three pairs on the same page account for \(4j/3\), the six differently paged terms account for the second term, and the two directions of spine–page terms account for the last. The quadratic form of the original placement is
\[
 \frac18\left(15K(0)+2\sum_{j=1}^{14}(15-j)K(j)\right)>0.
\]
The [integer verifier](../experiments/check-r59-finite-negative-type.mjs) bounds it below by \(70168480/(24\cdot10^9)>0\) using square-root enclosures of width \(10^{-9}\). This violates 1-negative type, which would require a nonpositive quadratic form for zero-sum weights. It rules out realizing the five marks in a spectral space known independently to have negative type throughout its hull. It does not assert that spectral spaces in general have negative type.
