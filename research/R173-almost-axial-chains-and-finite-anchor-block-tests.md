# R173. Finite compatible-price alternatives to one frozen optical chart

This is a sufficient finite-menu formulation for growing radial grids, not a construction of such grids. It weakens two inputs that are difficult in a frozen serial atlas: exact pairwise axial wires and a single geometric chart supporting every requested mixed pair from the start. The remaining input is substantive: its witnesses are actual compatible prices over one field, and their anchored tensor evaluations meet a joint finite compatibility criterion.

## 1. Adjacent axial budgets suffice in place of all exact axial wires

In one actual priced CAT(0) host fix \(O,F,G\). On X register \(O=X_0,X_1,\ldots,X_m=F\) for intended radii \(0=a_0<\cdots<a_m=A\), \(A>0\); only prescribe
\[
 d(X_{i-1},X_i)\le a_i-a_{i-1}+\epsilon_i,\qquad
 L_X=d(O,F)\ge A-\eta_X,
\]
with \(\epsilon_i,\eta_X\ge0\), \(L_X>0\). Put \(S_X=\sum_i\epsilon_i\), \(K_X=S_X+\eta_X\). Then \(A-\eta_X\le L_X\le A+S_X\). The full chain gives the upper bounds on distance to each endpoint; using the suffix and the true cap lower bound also gives
\[
  |d(O,X_i)-a_i|\le K_X,\qquad
 0\le d(O,X_i)+d(X_i,F)-L_X\le K_X .
\]
Let \(X_i^*\) be the actual \(a_i/A\) fraction of the actual \([O,F]\). Its arclength from \(O\) differs from \(a_i\) by at most \(K_X\). The local excess inequality of R170 yields
\[
 d(X_i,X_i^*)\le D_X:=\sqrt{2(A+S_X)K_X+K_X^2}+2K_X .
 \tag{A}
\]
Indeed for \(a=d(O,X_i)\), compare first at arclength \(a\) if \(a\le L_X\), or at \(F\) if \(a>L_X\); then shift to the stated actual fraction. In the second case \(d(X_i,F)\le K_X\). This accounts for possible outer labels and coalescences. Do the same for Y with intended terminal \(B>0\), obtaining \(D_Y\). The error depends on the **sum** of the adjacent tolerances, not their maximum; a growing menu need not have one uniform raw optical arm length.

All these projected labels are already points in the same complete price-preserving enlargement, not separately assigned prices. If a retained mixed row of the initial witness has distance error at most \(e\), its actual cap-fraction row has error at most \(e+D_X+D_Y\). An equivalent adaptive option is to record each target fraction from approximate prefix arclength, keeping the largest adjacent step small; the displayed predetermined-label version avoids that extra reindexing.

## 2. A finite common-anchor test lets different charts handle different rows

Fix one field and nominal caps \(A,B\). Take a compact physical anchor family \(\mathcal P\) on \(O,F,G\) allowing cap lengths \(L_X\in[A/2,2A]\), \(L_Y\in[B/2,2B]\) and \(d(F,G)\ge h(A,B)/2>0\), with the upper bound furnished by triangle. Exact cap wires may of course be registered instead. The loose positive lower bound merely keeps all three labels distinct in this compact formulation; it is harmless for near-target mixed cap data. The compactness proof is the same as R164: the binary diagonal lies away from zero and above by the star bound, and all fixed nonzero prices have uniform coordinate bounds. Do not identify normalized characters of different binary diagonal scales; use their physical prices in the same unit.

For \(P\in\mathcal P\), let \(E_P(a,t)\) be the distance between the true \(a/A,t/B\) fractions in its canonical hull, on the full nominal rectangle. Each coordinate \(E_P(a,t)\) is continuous in the full anchor price by the R164 compactness/canonical hull argument. The same proof applies to variable cap lengths: actual endpoint lengths converge and all fraction positions are uniquely determined. Along actual rails the uniform Lipschitz bounds are at most 2 in each nominal coordinate. A finite grid and these bounds show that \(P\mapsto E_P\) is continuous in the sup norm.

For every tolerance \(\rho>0\) there consequently exist a finite list \(\mathcal L_\rho\) of nonzero three-anchor tensors and \(\delta_\rho>0\) such that
\[
 \max_{T\in\mathcal L_\rho}|P(T)-Q(T)|<\delta_\rho
 \quad\Longrightarrow\quad
 \|E_P-E_Q\|_\infty<\rho .
 \tag{B}
\]
Proof: the bad pairs \(\|E_P-E_Q\|_\infty\ge\rho\) form a compact subset of \(\mathcal P^2\) disjoint from the diagonal. For each pair choose a coordinate on which they differ and a strictly smaller positive difference bound. The resulting open separations cover that compact set; take a finite subcover and the minimum of its bounds. If there are no bad pairs, the implication is vacuous with an empty list. No effective general way to find this list is being asserted.

Divide a growing mixed grid menu into any number of finite blocks. Each block may use a different genuinely priced chart, register the same three abstract cap labels, and only check its own mixed targets and the adjacent axis budgets in (A). Suppose the three-anchor restrictions \(P_j\) of all blocks have their \(\mathcal L_\rho\)-coordinates within \(\delta_\rho/3\) of **one common physical vector**, and (A) and the sampled mixed error are uniformly small across blocks. The common vector need not itself be a character. Choose the actual anchor price of any one block. By (B), its true fraction rows approximate those of every block, uniformly and independently of the block count. Thus its canonical hull supplies one simultaneous priced approximant of the whole grid, with the accuracy of (A) plus \(\rho\). If an existing full anchor price is given and all blocks match its specified finite coordinates to the test tolerance, it can be chosen directly instead. Same-wire compatibility alone does not suffice, and neither does matching an unrelated vector separately for different pairs of blocks.

This is not a gluing of the full auxiliary chart prices. It is a replacement of all retained target labels by their actual fractions in one canonical hull after a controlled anchored compatibility test. Arbitrary auxiliary contacts outside that hull are neither transferred nor needed.

## 3. Conditional growing-grid conclusion

For each refinement, choose a mixed menu dense in the nominal rectangle, with its mesh tending to zero. The block witnesses can have a different number or arrangement of pages, and every refinement can reselect its price. Require the errors in (A), the sampled mixed errors, actual cap length errors, and the tolerance \(\rho\) in (B) all tend to zero. A product of two given axial meshes is sufficient, but any vanishing-distance net of the mixed rectangle also works. The chosen common fraction hull is uniformly Lipschitz in the nominal parameters; the target hyperbolic mixed distances are 1-Lipschitz in each. Consequently the whole actual fraction rectangle converges uniformly in mixed distance, and the true fraction axial distances converge uniformly to their arclength targets by the cap length errors. On a full product grid, if desired, the R172 convex interpolation bound improves the drift to second order in each mesh: subtract \((L_X/A)^2a^2\) or \((L_Y/B)^2t^2\) in the actual CAT(0) inequality, and use the same adjusted smooth target. The mesh estimate is not needed for assembling disjoint blocks.

The fixed-field finite-menu limit then gives one compatible positive-cross price and its usual actual projection/sign-copy completion. Cofinal moving caps are allowed by first requiring this error control on each desired bounded test set, as in R170; a cap at infinity is never a pointed-limit representative. Retaining an additional prescribed old price requires simultaneous tests for that price as usual.

So a growing grid can be tested using adjacent axial budgets and finite old-anchor comparisons rather than one frozen regular serial layout or exact axial geodesicity in every local trial. This theorem does not supply block witnesses with the same finite tensor comparisons, nor claim any currently certified grids beyond the fixed X radii of the published optical examples. Its genuinely new requirement is a practical place to direct further construction or finite separation, not a bypass around simultaneous spectral compatibility.
## Explicit assisted fingerprint when the cap wires are exact

The list in (B) consists of ordinary anchor-tensor price coordinates and is supplied by compactness, not made effective. There is a useful separate **explicit assisted** list if both anchor rails have exact common physical lengths \(A,B\). Fix \(\rho>0\), take \(N_X\ge\max(1,\lceil4A/\rho\rceil)\), \(N_Y\ge\max(1,\lceil4B/\rho\rceil)\) midpoint slots, and an integer \(n\ge3+\lceil14(A+B)/\rho\rceil\). For each rectangular midpoint row use the single R165 assisted tensor \(U_n\) at that pair of fixed fractions. R165 gives
\[
 R_n(P)-u_n\le E_P(a,t)\le R_n(P)+\ell_n,\quad
 R_n(P)=\beta_P(U_n)/n-n\max(A,B),
\]
where \(u_n\le3(A+B)/n\), \(\ell_n\le(A+B)/(2(n-2))\). Our choice of \(n\) gives \(u_n+\ell_n<\rho/4\). Thus if every midpoint's two physical assisted evaluations satisfy \(|R_n(P)-R_n(Q)|<\rho/4\), their true row differences are \(<\rho/2\). Since each canonical mixed function is 1-Lipschitz per physical coordinate on this exact fiber, the difference drifts at most \(A/N_X+B/N_Y\le\rho/2\) from its midpoint. This certifies \(\|E_P-E_Q\|_\infty<\rho\) with explicit finite tensors and precision. It is a working sufficient criterion if both assisted prices have valid enclosures. It does **not** say that the assisted prices can be computed from any finite list of evaluated contractions, nor substitute a one-sided estimate for closeness.
