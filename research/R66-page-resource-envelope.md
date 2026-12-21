# R66: An exact-wire page network that is not a book spectrum

Use the compact book of [R58](R58-five-site-test-for-three-page-book.md). Write a page point as \((s,h,i)\), with \(|s|+h\le1\), \(h\ge0\), and all \((s,0,i)\) identified. Fix a field and one isometry-invariant Euclidean physical price system \(H\), as in [Euclidean geometry in the asymptotic spectrum of tensors, Theorems 1.2 and 6.1](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=28).

An allowed finite network buys nonzero tensor resources, each supported in one page and charged its full Euclidean price there. It takes their tensor product and performs linear maps and contractions among legs at the same sites, including arbitrary finite auxiliary sites and spine crossings. The target has its legs at prescribed sites. This is exact synthesis; there is no free operation combining different networks by ordinary addition. Let \(E(T)\) be the infimum of total cost over such networks preparing \(T\). The price is finite: one may start with the entries of \(T\) prepared at one site and transport each leg via wires. Writing \(T^{\otimes N}\) for the sitewise product, define
\[
 E_\infty(T)=\inf_{N\ge1}\frac{E(T^{\otimes N})}{N}.
\]
Gluing two networks in parallel gives subadditivity, so this is also the limit. We do not assume multiplication or the spectral direct-sum rule for \(E_\infty\).

We use the following comparison repeatedly. Map all resource sites to one genuine spectral space so that co-located operations remain co-located and every individual resource's price does not increase. Price additivity under tensor product and monotonicity under local maps in that comparison space give a lower bound on the total cost. Orthogonal projection is contractive for \(H\): it is the midpoint of identity and an isometric reflection, and the price is jointly convex and invariant under labeled congruences.

## The model gets all wires and all one-page tensors right

For a wire \(W_q(u,v)\) with endpoints on two different pages, unfold those two pages into opposite half-planes of one Euclidean plane and collapse the third page orthogonally onto their common spine. The page maps agree on the spine; each resource is either unchanged by a Euclidean isometry or undergoes orthogonal projection. Thus \(E(W_q(u,v))\ge d(u,v)\log_2q\). For the reverse inequality, use the two segments via the spine point of the unfolded straight-line path and contract the intermediate indices there. The same-page case is included in the following stronger statement.

If every target leg lies on just one page, retain that page and orthogonally project the other pages onto its spine. The comparison price is exactly the original \(H(T)\). Buying \(T\) itself attains this lower bound. These comparisons apply to all powers, so the same equalities hold for \(E_\infty\).

## It nevertheless fails on the three tips

Project each page vertically onto the ray at \(s=0\), deleting the horizontal coordinate. In a comparison space take the three Euclidean rays glued at their root by the *additive* point-gluing rule in [Grenfell, Theorem 10.1](https://hexagonmath.org/pdf/2612.03435v1#page=21). The full prices on each ray agree with its Euclidean prices, and the shared-label price of the three unit tips is \(1+1+1=3\), by the projected-sum formula. The entire spine goes to the root, which preserves the legality of all originally co-located operations. Hence the lower bound for the three-tip shared-label tensor \(D_C(q)\) is \(3\log_2q\) in this comparison. The bound is attained using three root-to-tip wires: the covector at the root is \(1\) when its three indices are equal and \(0\) otherwise. The same equality holds for every power, giving
\[
 E_\infty(D_C(q))=3\log_2q.
\]

This last conclusion also holds if a resource may use any **two** pages and is charged the full Euclidean price of their unfolding. Under reflection and projection in that plane, it maps to the union of two vertical rays, a straight metric segment in the comparison wedge. Full physical prices on such a segment are the Euclidean line prices: the two endpoint prices are fixed by ordinary matrix rank, and hull determination fixes all the intervening prices ([Zhou, Theorem 3.15(2)](https://arxiv.org/pdf/2611.38525v3#page=55)). This comparison is for the three-tip target; it does not prove exact wire pricing for arbitrary pairs in the enlarged model.

[R59](R59-five-site-book-excludes-cut-diversities.md), applying Whetstone's five-point inequality to the forced book hull, requires the physical three-tip price of a rank-two label to be at most \(2\sqrt2\). Consequently the single-page model, despite its exact wires and exact restrictions to pages, is **not** a spectral price realization. The same incompatibility would hold for the two-page model if it retained the book's wire metric. What fails is this synthesis model, not the existence of a different spectrum for the book.

## Adding fibre labels repairs this mismatch without losing the wires

Here is a restricted modification, not a compatible spectrum. Keep the single-page Euclidean resources and add **shared-label tensors only** on any one vertical fibre \(s=\mathrm{const}\). Charge each such resource the price it has in one fixed *minimum-price* tripod system (Grenfell, Theorem 1.1). On the three unit tips this price is \(8/3\): the uniform mass maximizes \(2\sum_{i,j}p_ip_jd(C_i,C_j)=4(1-\sum_i p_i^2)\).

The horizontal-coordinate deletion again maps the entire network to a single genuine tripod, now with these minimum prices. Every fibre resource is unchanged as a placed tensor, and every single-page resource projects contractively to a Euclidean ray, whose full prices in the comparison tripod are the canonical line prices. Thus the three-tip cost is exactly \((8/3)\log_2q\), with upper bound by buying the new resource directly.

The wire proof needs a different comparison, since a general tripod tensor is not known to contract under every metric fold. For given wire endpoints, choose signs \(\epsilon_i\in\{-1,0,1\}\) to unfold the two endpoint pages on opposite sides (or use a single sign for a single endpoint page). Choose a unit vector \((a,b)\) parallel to their displacement after unfolding. Map the book to the Euclidean line by
\[
 (s,h,i)\longmapsto as+b\epsilon_i h.
\]
Each page map is a Euclidean contraction, and the wire endpoint distance is retained. On every single fibre the map is \(1\)-Lipschitz, so the image of a fibre shared-label tensor has price at most its original price: its line price is the image diameter times \(\log_2q\), and its tripod price is at least its original diameter times \(\log_2q\). Thus the exact wire lower bound survives, as does the original upper construction. The comparisons hold for powers and so for the regularized cost. This only verifies the claimed wire and fibre-label tests; the modified envelope still needs a proof of the spectral axioms and is not a book realization.
