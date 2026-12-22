# R168: omission routing for a single positive exterior singleton in the centered microscopic chart

Work in the centered \(x=sX,\ Y=1+s^2y\), \(s=a^{-1/2}\), common-sign normalized-leading model of the preceding R168 microscopic notes. There is one positive limiting depth on an exterior page (with its own zero buddy), and the other two exterior pages have two zero buddies each. In this roster, at most one omission can succeed only if it is either the feed from the positive mark to one of the four exterior zero buddies, or the within row of one of the two all-zero pages. This is a mask constraint, not a construction or proof against those two remaining options.

Suppose otherwise. Orient the positive feeder to the left by reflection. All four outside zero marks fully feed to it, and both of their within rows are retained. Write the two depth pairs as \([a,b]\), \([c,d]\), with \(a<b,c<d\); the distinctness follows from lying on one actual cross graph while the two points on each page are distinct. All these current depths are strictly positive and tend to zero. Use the divided defect \(\Lambda\) from \(\texttt{atg-r168-centered-microscopic-two-positive-roster-no-go.md}\). Each own within gives zero \(\Lambda\) and every retained outside cross with unequal depths gives a strictly positive \(\Lambda\). Any cross between equal depths is automatically omitted (same graph coordinate yields zero normalized target profile while open-page depth sum is positive).

The within condition forces the positive depth limit \(K=4\pm4|\lambda|>0\). The expansion of \(\Lambda/s^2\) in that note is in fact uniform \(C^2\): the exact graph expansion has bounded derivatives of every fixed order on the nonzero feeder-gap compact rectangle, and the factorizations of differences along the graph give the diagonal extension with the extra derivative by the same divided-difference formula. Consequently its mixed derivative near the origin tends to
\[
 \partial_1\partial_2(\Lambda/s^2)\ \longrightarrow\
 Q'''(0)/3+1/6
 =1/4+4(1-\lambda^2)/K^2
 =\frac{1}{2(1\pm|\lambda|)}>0.
\]
Here the signs correspond to \(K=4(1\pm|\lambda|)\); on the minus branch positivity \(K>0\) implies \(|\lambda|<1\).

An exact within pair on the graph cannot have an exterior mark strictly between its depths with a retained cross to its upper endpoint: this is the absolute between-buddy bound from the two-positive note, relying only on \(\|\partial\Lambda\|=O(s^2)\) and positivity of the interior depth. Therefore the two intervals cannot interlace or nest even with one omission. For strict interlacing \(a<c<b<d\), the interior-to-upper cross witnesses \(cb\) and \(bd\) are distinct, so at least one survives; for strict nesting \(a<c<d<b\), use \(cb,db\). If any cross endpoints tie, the tied wire is the sole omission. Equal lower endpoints then leave an interior-to-upper cross unless both endpoints tie (which already spends two omissions), and equal upper endpoints likewise leave one. A touching disjoint pair \(a<b=c<d\) is impossible because the retained cross \(ac\) has the same folded coordinates for its endpoints as the exact within \(ab\) but requires strictly larger squared defect \(4ac>0\). The reverse orders follow by exchanging the two page pairs.

We may therefore order \(a<b<c<d\). The strict positive mixed derivative in the rectangle gives
\[
 \Lambda(a,b)+\Lambda(c,d)-\Lambda(a,d)-\Lambda(c,b)>0.
\]
Using instead the equally valid within ordering \(\Lambda(d,c)=\Lambda(c,d)\) gives
\[
 \Lambda(a,b)+\Lambda(d,c)-\Lambda(a,c)-\Lambda(d,b)>0.
\]
Each uses a different pair of cross corners; at most one missing cross leaves one rectangle with both crossed corners retained and strictly positive. In either rectangle the two within corner values are zero, contradiction.

This leaves only one of the two designated missing-wire types for the one-positive singleton roster, not a solution for either. Other rosters with multiple positive points at the same coarse state or other microscopic scalings are unaffected.
