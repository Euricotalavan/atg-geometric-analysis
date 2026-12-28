# The actual two-cap partial-face register retains the global three weight-two and six-excess bounds through every successor link

**R679 — exact implementation-level necessary filter for the true physical-face search.** Retain the genuine fixed marked simple-threefold integral-homology-sphere presentation, actual connected cleaned prepared width-four then ordinary-projected-triple minimum, both actual P and E ordinary visit lengths positive, and the real proper radial-arm cut supplied by pairwise noninterlacing actual radial returns. Use the actual original opposite cuff ends (\(p=2\)), so the two genuine radial caps have two adjacent original cuff edges each. Every genuine eventual weight-two face must contain exactly one true cuff edge and no singleton tip by the established connected weight-two geometry @20:57:58.469370Z and the actual cap theorem @07:33:48.091861Z. Retain the actual complete fixed-minimum global cap bound
\(\texttt{poincare-r03-an-actual-both-positive-connected-four-hit-minimum-has-at-most-three-weight-two-faces-and-a-sharp-three-cap-excess-budget.md}\) @05:44:06.939770Z.
It gives at most three genuine weight-two bounded faces and genuine total full excess \(X=2H\le6\), regardless of the actual number of visiting closed pairs. Our implementation below will apply it only in its own supplied no-positive-closed subrows. No pairwise planarity/realization sufficiency is claimed.

In a true necessary partial facial-successor domain on these actual darts, suppose each presently assigned ordinary successor satisfies the given true cap color and leaves mutually disjoint directed partial paths and closed facial cycles (or their equivalent union-find components). Let \(X_c^\ast=\sum\max(w(D)-4,0)\) over those directed components in actual cap \(c\), including already closed faces, where \(w(D)\) is the current actual ordinary-and-singleton dart weight. Let \(H_c^\ast\) count components in that cap with exactly one genuine original cuff rim dart, no singleton tip dart, and \(w(D)\le2\). Let \(H_{2c}\) count already closed genuine weight-two faces there. Then any actual complete display extending this partial domain satisfies
\[
        H_{20}+H_{21}\le3,\qquad
        X_0^\ast+X_1^\ast\le
                 2\min(3,H_0^\ast+H_1^\ast).
\tag{1}
\]
This is exactly the global excess filter of the cited R670 theorem specialized to the true two-cap path/component implementation. Both inequalities are valid at every genuine intermediate successor assignment in any deterministic target/local ordering.

## 1. Genuine successor paths, monotonicity, and an actual bound on future weight-two faces

In an actual completed physical facial permutation every dart has a unique predecessor and successor. A subset of its actual links therefore forms disjoint directed open paths, isolated single darts, and permanently closed cycles. Each component lies in one true cap, or the separately designated actual exterior cuff orbit, by cap equality on every actual local link. Components may include actual genuine cuff rim darts, singleton endpoint incidences and ordinary vertex incidences with weights prescribed by the genuine root face theorem; these are exactly their original individual counted darts. Every added true link either joins two distinct open paths, adding their weight/rim/tip counts, or closes one open path into its final face, preserving all its counts. No genuine already closed path can later receive another link, since all its actual permutation predecessors and successors have then been assigned.

All dart weights are nonnegative. Therefore
\[
 \max(w_1+w_2-4,0)\ge
    \max(w_1-4,0)+\max(w_2-4,0)
\]
for any joined weights. Closing a path leaves the corresponding term unchanged. The capwise sums \(X_c^\ast\) thus never decrease on extending a genuine partial solution. At final completion their sum is exactly the true global positive bounded-face weighted excess, since all exterior darts are separately classified and no genuine bounded face crosses the actual displayed cap cut. The cap cuts are actual graph edges; for real diagrams each component/path and final face is fully on one true cap.

For each actual eventual weight-two face the exact root theorem and this true opposite-cuff cap geometry give one genuine cuff rim dart and no singleton tip. The present partial component containing that very cuff dart necessarily lies wholly in that final face, has no further rim dart, has no singleton tip, and has weight at most the eventual weight two. It is therefore included in precisely the present \(H_c^\ast\) count of its cap. Different eventual weight-two faces give distinct such current components because their actual final dart sets are disjoint. The true final global count \(H\) consequently obeys \(H\le H_0^\ast+H_1^\ast\). It also obeys independently the actual portable \(H\le3\) of the cited R670 theorem. Every actual currently closed weight-two face is already among those final faces, so \(H_{20}+H_{21}\le H\). The full excess identity \(X=2H\) and monotonicity now prove (1).

## 2. Exact implementation check

Maintain weights, rim and tip counts and actual cap labels on component heads (or actual union-find roots); before joining two distinct open components subtract their old eligibility and excess contributions in that cap, combine their actual counts, and add the new contributions. When closing a component its weights and eligibility contributions stay in the same cap totals; if its weight is two it must independently pass the exact one-rim, no-tip test and increases that cap's already closed \(H_{2c}\) by one. The genuine exterior component has its separately required four-cuff-dart zero-weight orbit and never contributes to these two cap totals. In either implementation, after every actual successor-link update one can therefore reject precisely when
\[
  H_{20}+H_{21}>3
  \quad\text{or}\quad
  X_0^\ast+X_1^\ast>2\min(3,H_0^\ast+H_1^\ast).
\]
This does not lose any actual extending solution regardless of the deterministic order of genuine local triangle states. It is in addition to, not in place of, the separate actual per-cap defect inequalities \(X_c^\ast\le2H_c^\ast+G_c\) already justified by true contact clipping. At the final true complete display the exact face counts and cap identities still must hold. The partial filter can therefore reject only formal candidates that cannot be actual minima under the stipulated true hypotheses; a candidate passing it need not be realized. No change of a previously completed weaker valid search or extrapolation beyond its actual domain is needed. QED.
