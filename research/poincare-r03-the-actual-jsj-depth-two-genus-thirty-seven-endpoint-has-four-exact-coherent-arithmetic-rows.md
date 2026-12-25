# The actual JSJ depth-two genus-thirty-seven endpoint has four exact coherent arithmetic rows

Supply the genuine infinitely cyclic positive-genus knot exterior of the [actual two-edge genus bound](poincare-r03-an-exact-two-edge-splice-screen-forces-genus-at-least-thirty-seven-for-actual-jsj-depth-two.md), now with actual genus \(37\) and a true path across two successive canonical tori. In every such genuinely supplied path, **both primitive windings are two**, and its absolute limits and comparison polynomials lie in the four rows below. All four rows pass the polynomial and cyclotomic mean screen itself; **this does not establish geometric occurrence of any row** or sharpness of the actual topological genus bound.

## 1. The marked arithmetic endpoint

Write \(E\) for the original exterior, \(X\) for the true outside-path first child, and \(Z\) for the true second child of \(X\) along the path. At each step the nearer piece is capped on the selected actual separating torus, retaining all other branches. Call those genuine nearer comparison knots \(P_0,P_1\), respectively. The actual signed limits rescale by the true winding squared; here the table lists only absolute values.
\[
\begin{array}{c|rrrr|rrr}
 &g(P_0)&g(X)&g(P_1)&g(Z)&|r(E)|&|r(X)|&|r(Z)|\\\hline
1&17&10&6&2&480&120&30\\
2&11&13&9&2&480&120&30\\
3&11&13&7&3&336&84&21\\
4&7&15&7&4&420&105&105/4
\end{array}
\]
Here are the genuine necessary normalized polynomial supports at the three indicated comparison knots. Each list gives the positive Laurent exponents in decreasing order; its symmetric nonzero coefficients alternate from \(+1\), with constant coefficient fixed by value one. Thus it records the entire normalized polynomial, not just its width.
\[
\begin{array}{c|l|l|l}
 &P_0&P_1&Z\\\hline
1&17,16,15,14,13,12,11,10,9,8,2,1&6,5,4,3,1&2,1\\
2&11,10,9,8,7,6,5,3,2,1&9,8,7,1&2,1\\
3&11,10,9,8,7,6,5,3,2,1&7,6,5,4,3,2,1&3,2,1\\
4&7,6,5,4,3,2,1&7,6,5,4,3,2,1&4,3
\end{array}
\]
In each row the original ordinary polynomial is the true product \(F_{P_0}(t)F_{P_1}(t^2)F_Z(t^4)\) in ordinary normalization. Rows 1 and 4 have the same original polynomial but different actual path predictions and different absolute limits; the tests do not collapse these rows merely by comparing the original Alexander polynomial.

## 2. Standalone exact replay and completeness of the endpoint test

The [endpoint replay](poincare-r03-actual-jsj-depth-genus-thirty-seven-endpoint-replay.js) uses the exact monic division/sign-state register of the genuine two-edge theorem. At genus \(37\), an actual intermediate toroidal child has genus \(10\le g(X)\le18\) by the genuine genus-ten lower bound, positive cap genus, and first winding at least two. The true second child has genus at most \(\lfloor(18-1)/2\rfloor=8\). The replay enumerates all the latter coherent support registers exactly through genus eight, all positive genuine nearer cap genera in the two genus equations \(g(P_0)+k_0g(X)=37\) and \(g(P_1)+k_1g(Z)=g(X)\), and both winding indices \(k_i\ge2\). This retains any uncut subtrees inside the genuine comparisons.

Here the search order is an independent prefix-first version of the arithmetic. Because each normalized factor is reciprocal, its constant-first coefficient list equals its reversed top list. For a proposed genuine nearer polynomial \(A\) of degree \(2h\), take \(a_0=1\). Choose each next coefficient through degree \(h\) from zero and the current alternating sign, except that degree one is the forced next grade and the middle coefficient is the forced sign giving \(A(1)=1\); then reflect to degree \(2h\). At step \(i\le h\), the partially determined product \(A(x)B(x^k)\) has coefficient \(a_i+\sum_{j=1}^i a_{i-j}[x^j]B(x^k)\). Every coefficient in this sum is already known. Pruning when this cannot equal zero or that product's required next sign cannot discard any genuine coherent product. The completed actual candidate is checked for coherence throughout, not merely in the prefix. Hence this recursion enumerates all feasible actual comparison polynomials and never needs to assume that all their factors are cyclotomic.

In the second-split child search, after testing the exact inner winding-squared limit and both coherent factors and requiring their product to allow the same child limit, the numbers of records at \(g(X)=10,\ldots,18\) are
\[
                             1,\ 1,\ 2,\ 6,\ 6,\ 21,\ 14,\ 17,\ 27.
\]
Then at the first split there are exactly \(129\) coherent products counted with their retained child records, four matching the exact first winding-squared parent limit, and all four still pass the actual original product's limit test. The two tables are those four final records. All coefficient and limit computations use exact integers or reduced rational comparisons. The output also records the exact cyclotomic factors of both intermediate and original candidates so that a later geometric test need not recover the table from a floating approximation. This confirms arithmetic sharpness of the preceding screen in its stated sense only.
