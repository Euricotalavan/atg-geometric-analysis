# A true cap geodesic gives a sublinear actual missed-domain completion bound

Fix an actual genus-\(g\ge2\) handlebody \(A\), a true nonseparating meridian rim \(a\), and an actual fixed surface pants target \(Q\) on the original level \(\Sigma\). Genuine opposite meridional pants are allowed but no opposite group or original distance assumption is used. Use the [actual single-bridge selector](poincare-r03-a-single-actual-bank-completion-controls-all-missed-domains-outside-one-spot-carrier.md) for its one initial bridge \(e_0\), and let \(\delta_0\) be the distance of an arbitrary chosen capped \(Q\)-projection point to the genuine residual disk set in its actual capped carrier. There is a genuine \(A\)-meridional pants completion \(P\) containing the same \(a\) such that
\[
              d_Y(P,Q)\ \le\ C_g\bigl(1+\sqrt{\delta_0}\bigr)
\]
simultaneously for every connected essential proper nonannular domain \(Y\) missed by \(a\) with complexity \(\xi(Y)=3\,\mathrm{genus}(Y)-3+|\partial Y|\ge3g-5\). For \(g=2\) these are **all** the positive-complexity nonannular domains missed by \(a\). In higher genus no corresponding bound is claimed for smaller domains. Nothing bounds \(\delta_0\) or the optimized all-domain pants distance, and no simple-connectivity consequence is asserted.

## 1. One actual single-twist step moves a specified distance along the cap

Write \(e\) for the current actual bridge, \(R\) for its genuine genus-\((g-1)\) once-spotted carrier, and \(H\) for its genuine residual handlebody. Fix \(q\in\pi_R(Q)\) and put \(\delta=d_{\mathcal C(\bar R)}(\bar q,\mathcal D(H))\). Given an integer \(K\) sufficiently large in terms of \(g\) and with \(\delta>K\), take a shortest actual cap path from \(\bar q\) to the disk set and take its \(K\)-th vertex \(\bar t\). Lift its prefix from the specified \(q\) by [the exact once-spotted cap path lifting, §1](poincare-r03-the-actual-once-spotted-residual-completion-cost-is-its-capped-disk-distance.md). The resulting essential curve \(t\subset R\) satisfies exactly
\[
                   d_R(q,t)=K,\qquad
                   d_{\mathcal C(\bar R)}(\bar t,\mathcal D(H))=\delta-K .
\]
The first equality uses the lifted path and the nonexpanding cap in opposite directions; the second uses minimality of the cap path to the **whole** genuine disk set. No assertion that \(t\) itself bounds a disk is used.

Use the [actual one-old-spot band](poincare-r03-a-fixed-actual-spot-bridge-can-force-large-residual-cost-even-under-sphere-remarking.md), §1, along this \(t\). The construction only needs \(t\) essential and nonperipheral; if it separates, the return following one annular side toward the access is still essential, since its short closure reads \(t\), neither trivial nor a boundary class. The true other-side return separates the two original spots just as before. Its actual band cuff \(c\) has \(i_\Sigma(c,e)=2\), is disjoint from \(t\), and the real map \(w=T_cT_t^{-1}\) extends across the actual bank fixing both \(a\) and the class of \(t\). Let \(e'=w(e)=T_c(e)\) and \(R'=w(R)\). These are genuine original objects, and the actual \(t\) lies in both carriers because it is fixed by \(w\). The old and new rims meet four times by the single-twist intersection formula, so \(R,R'\) overlap. In particular the cross landmarks are the nonempty \(\pi_R(e')\) and \(\pi_{R'}(e)\). The actual \(c\) hits both, because it crosses \(e\) and \(e'\), and has intersection at most two with either bridge rim and zero with \(t\). The [finite-arc comparison for actual bridge transfer, §1](poincare-r03-a-moving-actual-spot-bridge-preserves-coverage-outside-two-true-residual-carriers.md) therefore gives uniform bounds \(d_R(e',t),d_{R'}(e,t)\le J_g\).

The ordinary transverse consistency inequality for **these two actual nonannular domains** [Behrstock, Theorem 4.3, physical p. 27](https://arxiv.org/pdf/math/0502367#page=27) gives a genus-wise \(B_g\) such that
\[
               d_R(Q,e')>B_g \quad\Longrightarrow\quad d_{R'}(Q,e)\le B_g .
\]
One may use a clean marking extending the fixed pants, with exactly the same nonannular projections. The left side is at least \(K-J_g\); take \(K>B_g+J_g\). Thus \(d_R(e',Q)\le K+J_g+2\) (the two adjusts the projection diameter of \(Q\)), and every \(q'\in\pi_{R'}(Q)\) is uniformly close to \(t\) there. The actual \(w\) identifies the capped residual handlebodies and their genuine disk sets, and still takes \(t\) to itself. Hence the new capped cost obeys
\[
             \delta'=d_{\mathcal C(\bar R')}(\bar q',\mathcal D(H'))
                       \ \le\ \delta-K+C_g
\]
by nonexpansion of the actual cap and the exact old capped distance of \(t\). This is an actual decreasing step on the whole residual disk set, not a comparison to a formal curve in an independently marked cap.

## 2. Iterate with fixed threshold and track the same original domains

Every actual domain of the stated complexity class missed by \(a\), other than the current whole \(R\), is hit by its current \(e\). Indeed any such domain missed by both must lie in \(R\) rather than in the actual cut pants on the other side; a strict essential subsurface of \(R\) up to collars has smaller complexity. For the latter fact, a proper positive-complexity subsurface has a nonperipheral boundary in the carrier unless it differs only by collars, and cutting the carrier along such a boundary decreases total complexity by one. The same argument applies with \(R'\). Thus for every domain in this complexity class other than \(R,R'\), the original fixed domain hits both actual \(e,e'\). The real common-core projection comparison of the two-carrier theorem bounds \(d_Y(e,e')\) uniformly, including when the twist support is outside that domain. Consequently for the new bridge:
* every previously bounded coefficient outside \(R,R'\) increases by at most a fixed genus-wise constant;
* the old whole \(R\) is now controlled by \(K+C_g\);
* only the new whole \(R'\) needs a further step if its actual capped cost is still above \(K\).

Start with the real \(e_0\) giving bounded coefficients outside \(R_0\); its construction uses only the actual \(Q\)-pieces and so allows the fixed surface pants target here. Choose an integer \(K\ge K_g\), with \(K_g\) large enough for §1 and \(K_g\ge2C_g+1\) for its decrease constant. If the current \(\delta\le K\), stop (this includes \(\delta_0=0\)). Otherwise the next cap cost drops by at least \(K/2\). There are at most \(2\delta_0/K+1\) steps. During them all coefficients outside the current carrier are bounded by \(K+C_g\) plus at most an additive \(C_g\) per step, by the two bullets above, irrespective of which fixed original domain is tested. At the terminal actual bridge, use the fixed-cap completion criterion to complete \(a,e\) to genuine meridional pants with its terminal whole \(R\) coefficient at most \(K+C_g\). Its remaining projections in the stated complexity class differ by only bounded diameter from their selected bridge projections. The total uniform bound is therefore \(C'_g(1+K+\delta_0/K)\). Take \(K=\max\{K_g,\lceil\sqrt{1+\delta_0}\rceil\}\) to obtain the assertion. The genuine proof allows accumulative error rather than asserting absence of accumulation on this sequence of real charts.
