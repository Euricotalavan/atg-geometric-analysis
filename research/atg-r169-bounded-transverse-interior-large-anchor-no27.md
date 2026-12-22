# R169: no balanced literal 27 sequence with an interior diverging anchor and bounded transverse scale

Assume actual finite balanced \(2+2+2+2\) book configurations on eight distinct labels, at least 27 exact hyperbolic wires, an anchor double avoiding the only possible omission, and folded chart anchors \((\pm a,0)\), exterior coordinates \((x_i,bY_i)\) with \(\max Y_i=1\). If \(a\to\infty\), \(b=O(1)\), and all limiting \(x_i/a\) stay strictly inside \((-1,1)\), there is no such sequence. This is not a statement about unrestricted 27-wire existence: endpoints, unbounded \(b\), finite moderate anchors, and other occupancies are not covered.

We combine the preceding bounded-transverse actual micro-collapse theorem and shifted centered-shell transfer with one additional intermediate-width argument below. All formal exact rows in this proof derive from a literal hyperboloid and one literal book.

## Height bounds and the remaining width window

The bounded-\(p\) actual finer theorem (\(p=b^2/a\)) gives common \(x_i/a\to\xi\), common Fermi signs, width \(W=\max x_i-\min x_i\to0\), \(Y_i\to1\), and \(\nu=O(1/a)\). Put \(s=a^{-1/2}\), \(q=b^2\), choose \(x_*= \min x_i\), and let \(\xi_*=x_*/a\), \(\kappa=(1-\xi_*^2)^{-1}\).

For any pair of the same transverse sign at this small width, the exact Fermi feeds give
\[
 T-g=O(q/a)(|g|/a+|\Delta Y|),\quad
 v_i-v_j=O(\sqrt{q/a})(|g|/a+|\Delta Y|),\quad J_i=O(q/a)
\]
where \(T=t_i-t_j\), \(g=x_i-x_j\), \(J_i=\log\cosh v_i\). These follow by the bounded coarse derivatives of \(U,J/p,v/\sqrt p\) in the literal fine proof. Applying the exact cosh identity and the bounded inverse derivative of \(z\mapsto\cosh\sqrt z\) yields
\[
 (D_H^2-g^2)/q \le (C/a)\left(g^2+(\Delta Y)^2\right).
\tag{1}
\]
The left side on a retained cross is \((\Delta Y)^2+4h_i h_j/(1+q\nu^2)\). Absorb the height-square term to get \(|\Delta Y|=O(sW)\) across, and depth products \(O(s^2W^2)\). Connectivity and \(\nu W=O(s^2W)\) give \(Y_i-1=O(sW)\) and each \(h_i=O(sW)\). In particular if \(W=O(s)\) along any subsequence, the shifted literal bounded-\(b\) shell exclusion applies (height bound \(Y_i-1=O(s^2)\) is automatic). The only remaining window is therefore \(s=o(W)\), \(W\to0\).

Normalize
\[
 x_i=x_*+W X_i,\quad Y_i=1+sW y_i,\quad H_i=h_i/(sW),\quad
 L=(\ell+\nu x_*-1)/(sW),\quad \lambda=a\nu.
\]
All these shape variables stay bounded by (1) and the spine equation. Use \(G=\sqrt\kappa(X_i-X_j)\), \(\tau=\lambda/\sqrt\kappa\), \(D=H_i-H_j\), and \(S=|D|\) within or \(S=H_i+H_j\) across, with a harmless depth bookkeeping change just below. As before, strict positivity is the actual open-page condition at each finite stage.

## Exact equation, leading cubic gap

Since the literal cross correction has denominator \(1+q\nu^2\), replace \(H\) by \(H/\chi\), \(\chi=\sqrt{1+q\nu^2}\), and subtract \((\chi D+s\tau G)^2-(D+s\tau G)^2\) from both sides, where \(D\) is now the changed depth difference. This is an exact rewriting, with relative correction \(O(s^4)\) and no effect on the zero-depth/positive-depth distinction. Then add \(2s c_\xi GD+s^2(m^2-\tau^2)G^2\) to both sides, where \(c_\xi=\xi_*\sqrt\kappa\), \(m=\tau+c_\xi\). The exact book right side becomes \(S^2+2s m GD+s^2m^2G^2\).

The transformed profile, obtained from \((D_H^2-g^2)/(q s^2 W^2)\), is
\[
 \widehat R=G^2-\frac{W^2}{12\kappa}G^4+o(W^2)\bigl(G^2+D^2\bigr).
\tag{2}
\]
The remainder means a smooth relative quadratic form in coordinate differences; its coefficients are \(o(W^2)\) with uniform fixed-order derivatives in bounded \(X,H\), including after factoring arbitrarily small positive gaps. Here are the orders verifying it. In the normalized-leading \(R\) form, the squared transverse-difference term is \(O(s^2)\) after scaling by \(s^2W^2\). The longitudinal term contributes the shear \(-2s c_\xi G\Delta y\) plus \(O(s^2)\) relative, from \(a u=-\xi_i(1-\xi_i^2)^{-1}Y_i^2/2\) up to exponentially small relative errors, with \(\xi_i=\xi_*+s^2W X_i\). In \(2w_iw_j g\tanh(g/2)\), the gap curvature is exactly \(-W^2G^4/(12\kappa)\); altitude variation costs \(O(sW)\), coefficient drift in the compact \(\xi\) window \(O(s^2W)\), and higher trigonometric terms \(O(W^4)\). All of \(s^2,sW,W^4\) are \(o(W^2)\). The bounded-\(q\) literal-versus-leading correction is \(O(qs^2)\) in these scaled units: expand the exact log feeds and cosine as in the shifted literal proof, using \(\Delta u=O(s^3W)\), \(\Delta v/b-\Delta w=O(qs^4W)\), \(\Delta w=O(s^2W)\). The largest correction is \(O(qs^4)(\cosh g-1)=O(qs^4 W^2)\) before division by \(s^2W^2\). All these error bounds factor differences as in the cited proof, giving the claimed differentiable relative estimates. The added shear cancels its order-\(s\) left term, and the substitutions \(\Delta y=\chi D+s\tau G\) and common added order-\(s^2\) term only cost \(O(s^2)\) thereafter.

For either orientation, write a positive ordered gap \(G\) and \(d=D/S,\ |d|\le1\) when \(S>0\). Divide its retained equation by \(S^2\) and solve for \(G/S\) near one, using the nonzero derivative there. The exact positive-gap rule from (2) is
\[
 G=S+s mD+\frac{W^2}{24\kappa}S^3+o(W^2)S.
\tag{3}
\]
The remainder here has uniform first derivatives in \(S,d\) and bounded shape variables (higher orders if needed), by the relative analytic factorization of (2). In particular it controls a secant between targets of extremely close heights whenever the source depth stays positive in this scale. At the coarse limit all normalized folded gaps satisfy \(|G|=|H_i-H_j|\) within, \(|G|=H_i+H_j\) across; at least two longitudes are distinct because \(W\) was the full width, so not all depths can vanish.

## Positive roster contradiction

The previous radial incidence argument applies to these coarse real-line equations: there is a common zero center, and positives lie at their signed depths from it. In particular if three pages carry positives, the sole omitted edge has to join a positive singleton from each of two pages (otherwise select a fully positive exact cross triangle). Their same-side own-zero buddies are both fed by an opposite positive, so the earlier sign-monotonic contradiction applies: the cross-feed residual has line-profile \(C^1\) limit, and after fixing the two depths its folded longitude difference has the opposite monotonicity to their two conflicting own-vs-cross comparisons. This argument uses only the leading line profile, not the order-\(s^2\) centered expansion.

If at most two pages carry positives, there is an all-zero double. First suppose such a double is intact and some positive source fully feeds it. Put that source to its left by reflection. Its exact cross graph over the small zero depths \(z\) has, by (3), derivative
\[
 1+s m+\frac{W^2}{8\kappa}(K+z)^2+o(W^2),
\]
where \(K>0\) is the source's limiting depth; this estimate is uniform at both zero buddies. But the exact within gap of that zero double divided by their depth difference is \(1+s m+o(W^2)\), again by (3) with \(S\to0\); the gap sign is positive along the graph. Distinct coordinates on the same page mean the two graph depths differ. The secant discrepancy is a strict positive \(W^2K^2/(8\kappa)(1+o(1))\), impossible.

Such a positive-to-intact-zero-double feed exists whenever only one page is positive, because there are two all-zero doubles and at most one omission. It also exists when two pages are positive unless the sole omission is the within row of their only all-zero double: at least two positive sources are available and one omitted feed cannot spoil both. In that last exception every cross is retained, and choose one positive on each page. They are opposite-sided by the real-line condition. Their two cross residual gradients in \((X,H)\) at either zero buddy tend to transverse rows, proportional to \((-1,-1)\) and \((1,-1)\) after the common longitude scale. The exact two-feed map is locally injective by its uniform \(C^1\) limit and the integrated two-point derivative; both zero buddies have the same coarse coordinates and must therefore coincide in their physical page. Distinctness rules this out even though their within wire was omitted.

This exhausts the intermediate-width roster. Together with the bounded-\(W/s\) shell obstruction it forbids the stated bounded-transverse, interior, diverging-anchor literal sequences. No actual positive construction is asserted.
