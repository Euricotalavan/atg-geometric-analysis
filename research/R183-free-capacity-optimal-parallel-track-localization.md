# Optimal free copies can be localized to parallel tracks

**Lemma.** Fix the ground field and one actual compatible full price on a whole product P=B×R^m, m finite. For any finite list of old finite controllers S_i⊂P and old targets a_i∈P, there is one complete CAT(0) spectral enlargement retaining every old tensor price, containing a genuine convex metric subspace C×R^m with the same old factor coordinates on P, and containing optimizing free points o_i there:
```
W(S_i∪{o_i})=W(S_i),       d(a_i,o_i)=M_{S_i}(a_i).
```
The base C contains an isometric copy of B but may have extra points. No projection of the o_i onto the original B is asserted free, and their Euclidean coordinate need not lie in the convex hull of the controller coordinates. This is a localization of the exact capacity witness, not a nonflat geometric rate or a general product-price theorem.

## 1. Simultaneous optimizers without assuming a common extension a priori

[Chessa, Hidden permutations and free copies, Theorem 1 and Proposition 5](https://hexagonmath.org/pdf/2612.04680v1#page=4) give one exact same-old-price free minimizer. Its numerical capacity is the controlled-family supremum, depending only on the given full price of S_i∪{a_i}, not any other old sites. Thus after fitting one new optimizer, keep its full old price when fitting the next: the remaining rates are unchanged. Induct over finitely many, starting with a finite old menu containing all controllers and targets. To retain the entire P, direct the finite old menus by inclusion and take a fixed-field pointed limit, based at one old point. Each optimizer remains bounded because its distance to its fixed old target is fixed. Every old full price and each width equality passes to the limit. Take a complete CAT(0) price-preserving extension as needed by the primary spectral-space geometry theorem.

## 2. One translated factor

Translation of the Euclidean factor preserves every given full product price. Indeed translating all factor coordinates by tv gives a jointly convex price along true synchronized Euclidean segments. Transport to (b₀,tv) bounds that price uniformly in t, using fixed original displacements, so this convex function on the whole real line is constant. Both the old widths and the capacities therefore stay constant under such translations.

When m=1, write S_{i,t},a_{i,t} for vertical translates. For each integer T>0 simultaneously fit optimizers o_{i,−T},o_{i,T} for the finitely many end controllers and targets. Use the actual constant-fraction geodesic between the two new points to define o_i^T(t) for −T≤t≤T. The old S_{i,t} are the synchronized traces of the corresponding pure Euclidean geodesics. Joint convexity applied to the common diagonal, followed by deletion of the new slot, gives
```
W(S_{i,t}∪{o_i^T(t)})=W(S_{i,t}).
```
CAT(0) synchronized distance convexity gives d(o_i^T(t),a_{i,t})≤M_i. The capacity lower bound in any old-price extension gives equality. Since d(a_{i,−T},a_{i,T})=2T and both endpoint displacements are M_i, the o-track speed with parameter t differs from 1 by at most M_i/T.

Take one fixed-field pointed limit as T→∞, using an old basepoint. The old whole product retains all its prices, and fixed-time o_i^T(t) are at bounded distance because of the preceding distance identity. Each limiting path t↦o_i(t) is a genuine unit-speed full line, at constant distance M_i from its old vertical target line. Every old vertical line is parallel to that line. The CAT(0) parallel-set splitting theorem gives an actual closed convex product C×R containing all these lines. Its Euclidean coordinate agrees with the old orientation and common origin: for two old fibers comparison of the squared product distances from (b,0) to (b′,t) for all real t forces their coordinate zero offsets to agree. At t=0 this is the desired localization.

## 3. Any fixed finite number of factors

Induct on m. Regard the last R as part of the old base and use m−1 for the first displayed factor coordinates. For each T simultaneously localize the optimizer tasks for both ±T translates in the last direction. The resulting complete convex product C_T×R^(m−1) is itself a compatible priced host, still containing the original P and the designated endpoints. The interpolation argument of §2 in the last direction holds in this convex product. Take limits of these products with their displayed origins fixed by the original old coordinate origin. The bounded-coordinate limit is C_∞×R^(m−1), because the finite-dimensional displayed factor has its ordinary coordinatewise limit. The resulting optimizer lines have constant first m−1 factor coordinates: these coordinates are affine along each geodesic and globally bounded away from the fixed first-coordinate vector of its old translated target by M_i. Their C_∞ projections thus are full geodesic lines parallel to the original last-coordinate lines in C_∞. Split that last parallel set in C_∞ and restrict the prices to its product with the first m−1 factors. This gives the asserted C×R^m, with every previous old coordinate still registered.

Each limit holds on one fixed field and preserves every specified full old price; no field change or mixture of prices occurs. The standard CAT(0) parallel-set splitting is applied only after obtaining true indefinitely extended lines, not inferred from a bounded pair-distance table.
