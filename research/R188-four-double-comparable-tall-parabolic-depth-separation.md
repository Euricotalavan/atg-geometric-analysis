# At least three large depth splits in any comparable-tall parabolic eight-site escape

**Theorem.** Fix \(A<\infty,M<\infty\). In the literal four-open-page \(2+2+2+2\) case, consider an exact eight-point curvature \(-1\) H² metric with heights in \([H,MH]\) and spine-longitude span at most \(A\sqrt H\). There exist \(H_0<\infty,\nu>0\) depending only on \(A,M\) such that, for \(H\ge H_0\), at least **three** of the four doublets must have within-page depth difference at least \(\nu H\). Equivalently, there is no exact asymptotic family in this regime with two page doublets having within-page height difference \(o(H)\). This condition on possible escapes leaves the cases with three or four nonvanishing depth splits open. It gives no unrestricted \(N(4)\) conclusion.

Use normalized coordinates \(y=h/H>0,z=x/\sqrt H\) after one translation. Pass to finite limits \(w=(y,z)\) on the whole roster. Say a same-page pair *collapses* if its two limiting \(w\)'s coincide. The normalized Gram limit has zero whole same-page blocks and cross entries \(g_{ij}=\exp Q(w_i,w_j)\), where
\[
 Q((y,z),(u,v))=\frac{(z-v)^2}{2(y+u)} .
\]
Its rank is at most three. For any pair \(p,q\) on one page, their cross logarithmic row difference \(Q(w_p,w_r)-Q(w_q,w_r)\) is constant over all external sites r, by the two-by-two cross determinant from a four-by-four zero same-page block. A transversal of four different pages obeys the strict-largest rule for the three positive Heron matching products. Finally, at any collapsed pair i, the relative divided-difference argument of [the equal-tall theorem](R188-four-double-equal-tall-parabolic-regime-no-eight.md), as extended in [the paired-height note](R188-four-double-paired-tall-parabolic-regime-no-eight.md), shows that the external slopes
\[
 s_{ir}=\frac{z_i-z_r}{y_i+y_r}
\]
take at most two distinct values. If they take two distinct values, the normalized support slope \(\Delta z/\Delta y\) tends to their arithmetic mean. This uses the unit-direction quadratic \(\nu_z s-\nu_y s^2/2\) and applies regardless of whether any other pair collapses. The same-page relative determinant bounds require only comparable positive normalized heights and convergence of the chosen collapsed pair's normalized coordinates; they allow arbitrarily small positive pair width.

## 1. A noncollapsed pair with equal limiting heights is impossible

Suppose p,q are at height a and longitudes \(-d,d\) after translation, \(d>0\). Their constant cross-row difference forces all six external sites onto
\[
 z=k(u+a),
\]
where u is the site's own height. Reflect longitudes if necessary to take \(k\ge0\). If \(k=0\), any noncollapsed external pair at heights \(u\ne v\) has unequal correction difference against p, since \(d^2[(u+a)^{-1}-(v+a)^{-1}]/2\ne0\), but zero correction difference against another external site at longitude zero. That violates row proportionality. All exterior pairs then collapse; any such center has the three slopes \(\pm d/(u+a),0\) to p,q and another exterior center, also impossible.

Suppose \(k>0\). If all external pairs collapse, for any such center i at height u its slopes to p,q are \(k\pm d/(u+a)\). Its slopes to other external centers at heights v all lie in \((-k,k)\), since they are \(k(u-v)/(u+v)\). They must therefore all equal the smaller of the two p,q slopes. Strict monotonicity in v implies the other two external centers have equal heights; repeating for each i shows all three coincide. Then their mutual slope zero equals the smaller p,q slope, so their longitude is exactly d. The transversal with q and these three centers has all cross entries 1, impossible.

If instead an exterior pair has distinct normalized heights \(u,v\), then for every site at height w on either of the other two exterior pages its row difference is
\[
 \frac{k^2}{2}(u-v)\left(1-\frac{4w^2}{(u+w)(v+w)}\right).
\]
This is strictly monotone in w (the positive fraction \(w^2/[(u+w)(v+w)]\) is strictly increasing), so all four of those other sites have the same w and collapse in their two pages to the same center. At either collapsed page, the slopes to p,q are \(k\pm d/(w+a)\), and to the other identical center the slope is zero. Unless the smaller p,q slope is zero this already gives three distinct slopes. If it is zero, take an endpoint of the noncollapsed external pair whose height differs from w. Its slope is nonzero and strictly between \(-k,k\), hence distinct from both zero and \(k+d/(w+a)>k\). This is again impossible. Thus every noncollapsed doublet necessarily has two unequal limiting heights.

## 2. An unequal-height noncollapsed pair prohibits two collapsed exterior pairs

Let the chosen noncollapsed pair have limiting heights \(0<a<b\), and supporting line \(z=\beta+ky\) through those two sites. For an external site \(r=(u,z)\) put \(W=z-\beta+ku\). Then its two corrections to those sites are
\[
 \frac{W^2}{2(u+a)}-kW+\tfrac12 k^2(u+a),
 \qquad
 \frac{W^2}{2(u+b)}-kW+\tfrac12 k^2(u+b).
\]
Their difference is constant over all six external sites, so for one fixed \(\kappa\ge0\) they satisfy the two-branch condition
\[
 W=\lambda\sqrt{(u+a)(u+b)},\qquad \lambda\in\{-\kappa,\kappa\}.
 \tag{3}
\]

If \(\kappa>0\), at each collapsed exterior center r its two slopes to the original p,q are
\[
 -k+\lambda\sqrt{(u+b)/(u+a)},\qquad
 -k+\lambda\sqrt{(u+a)/(u+b)}.
\]
They are distinct because \(a<b\) and \(\lambda\ne0\). Call them \(a_r,b_r\). The limiting slope of r's actual supporting line is their mean \(k_r=(a_r+b_r)/2\), and all its external slopes are in \(\{a_r,b_r\}\). If another exterior doublet also collapses at s, the folded signed slope \(s_{rs}\) from its reflected center to r cannot equal \(k_r\); likewise \(s_{rs}\ne-k_s\), because \(-s_{rs}\) is one of \(a_s,b_s\). Thus neither limiting supporting line contains the opposite segment's limiting center in the two-page unfolding. This implication uses the **relative** slope statement and remains valid if the original physical chord widths went to zero at any rate. At sufficiently late finite stages each entire small segment (in normalized coordinates) is strictly separated from the other's supporting line: their finite normalized line slopes converge and the two limiting line-evaluation gaps are nonzero. Their exact Euclidean quartet then cannot have a collinear triple, nor one endpoint in the other three's triangle (that would force its support line to hit the opposite segment). It is convex, contradicting strict hyperbolic diagonal comparison. This argument includes parallel limiting lines and requires no convergence of the virtual intersection point.

If \(\kappa=0\), all six external sites are on the line \(z=\beta-ku\). If \(k=0\), every one of the eight longitudes is identical and the transversal limit matrix is invertible. If \(k\ne0\), a collapsed external center at height u sees slope \(-k\) to both p,q, and slopes \(-k(u-v)/(u+v)\) to other exterior pages, strictly between \(-|k|,|k|\) and strictly monotone in v. By the two-slope restriction all labels of the two other exterior pages must have the same height. If a second exterior page also collapses, applying the same reasoning to it makes all three exterior pages have identical limiting coordinates. Their matching products with an original p representative then all tie, impossible by Heron. This finishes §2.

## 3. Conclude the escape condition

If all four doublets collapse, the center-order/Heron/support-line contradiction from §3 of the paired-height note applies without any extra assumption (the within-page normalized heights are then equal by definition). Otherwise choose a noncollapsed pair; by §1 its limiting heights differ. By §2 at most one of its three exterior pairs collapses. Thus at least three pairs are noncollapsed, and every one of those has unequal limiting heights by §1. This proves the sequential assertion. For uniform constants, negate the stated threshold and choose witnesses with \(H\ge n\), with at least two within-page height differences at most \(H/n\). Fix those page indices by subsequence and apply the sequential contradiction. No constants or global no-eight conclusion outside the described regime are inferred.
