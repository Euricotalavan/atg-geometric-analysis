# Giant mark and superlinear exterior spread: a nonhorizontal exclusion

**Theorem.** Suppose a sequence of exact curvature-\(-1\) H² tables in a Euclidean book contains a mark \(G=(X,H)\) and three complete double pages different from its page. Their six heights lie in \([cm,Cm]\) for fixed \(0<c<C\), \(m\to\infty\), \(H/m\to\infty\), with no within-page height restriction. Let \(W\) be their combined longitude span. Assume \(W/m\to\infty\) and the giant's sightline over their longitude interval is uniformly nonhorizontal in the precise sense
\[
 |X-x|\le K H\quad\text{for every exterior longitude }x
\]
for a fixed finite \(K\). Then such a sequence is impossible. The giant's own mate is unrestricted. This complements the [sublinear exterior exclusion](R191-tall-single-site-unpaired-medium-and-linear-gates.md), but the nearly horizontal superlinear giant and the unpaired linear medium branch remain open.

## 1. The angular chords force exactly two macro longitude clusters

Translate the exterior longitude minimum to zero and let \(L_i=d(G,i)\). Take \(R=\sqrt{H^2+X^2}\), actual unit-tangent chord \(C_{ij}\) at the true H² point G, and normalize longitudes by W. The exact angular cosine law is
\[
 C_{ij}^2=\frac{2(\cosh d_{ij}-\cosh(L_i-L_j))}{\sinh L_i\sinh L_j}.
 \tag{1}
\]
Along the exterior interval the giant-distance function \(L(x,h)=\sqrt{(X-x)^2+(H+h)^2}\) has \(|\partial_x L|\le s_0<1\) for exterior heights, by the stated guard; its height derivative is bounded by 1. The normalized functions \([L(Wz,0)-R]/W\) are uniformly bounded and \(s_0\)-Lipschitz on \([0,1]\); take a subsequential uniform limit \(f(z)\). The exterior-height contribution divided by W is uniformly negligible. If two normalized limiting longitude centers \(z_i,z_j\) differ then \(d_{ij}/W\to|z_i-z_j|\), regardless of page assignments, and \(|L_i-L_j|\le s_0|\Delta x|+O(m)\). Thus the numerator subtraction in (1) is exponentially negligible, and
\[
 \frac{2\log C_{ij}+2R-\log4}{W}
   \longrightarrow |z_i-z_j|-f(z_i)-f(z_j).
 \tag{2}
\]
For three distinct ordered centers \(z_i<z_j<z_k\), the score of \(ik\) is strictly greater than those of both \(ij,jk\), since \(f\) is \(s_0\)-Lipschitz. This contradicts the ordinary chord triangle inequality at \(G\) after taking exponential ratios. Hence there are exactly two centers, at 0 and 1 by normalization. Call the corresponding sets left and right clusters.

For any two exterior points \(p,q\) in the same cluster and \(r\) in the opposite one, (1) gives
\[
 \frac{C_{pq}}{C_{pr}}
 \le C_1 d_{pq}\exp\big((d_{pq}-d_{pr}+L_r-L_q)/2\big)=O(e^{-\gamma W}).
\]
Indeed \(d_{pq}=o(W)\), \(d_{pr}=W+o(W)\), and \(L_r-L_q\le s_0 W+o(W)\); the constant uses the exponential off-cluster gap in the numerator. The chord triangle inequality therefore gives \(\log C_{qr}-\log C_{pr}=O(e^{-\gamma' W})\). If \(p,q\) are a same-page pair collapsed in subsequent \((x/m,h/m)\) cluster coordinates, writing \(\ell=\|(\Delta x,\Delta h)\|/m>0\) keeps the relative factor \(\ell\) in the same bound, because \(d_{pq}=m\ell\). These statements apply with either cluster in the role of \(p,q\). For off-cluster entries themselves (1) gives
\[
 2\log C_{pr}=\log4+d_{pr}-L_p-L_r+O_{C^1}(e^{-\gamma'' W}).
 \tag{3}
\]
The \(C^1\) bound is in \((x/m,h/m)\) coordinates, since differentiation introduces only factors \(O(m)\), and the distance separation gap is uniform locally. It permits taking relative differences even when a pair separation is arbitrarily tiny.

## 2. At most one complete double in a local cluster, and at most one spanning page

Fix a local reference longitude in each cluster. The giant gradient there converges after subsequence to \((-s_i,c_i)\) in physical \((x,h)\), with \(|s_i|\le s_0<1\) and \(c_i=\sqrt{1-s_i^2}>0\). The whole cluster lies at \(o(W)\) from its reference, and \(W\le 2KH\), so this gradient limit is uniform over all cluster sites and their connecting coordinate segments.

For two left points \(p,q\) and a right point \(r\), the chord comparisons from §1 give \(d_{pr}-d_{qr}=L_p-L_q+O(e^{-\gamma W})\). Any such cross-cluster distance is its positive longitude difference plus \(O(m^2/W)\) (whether the two labels are in the same actual page or not). Thus
\[
 (1-s_i)(x_p-x_q)+c_i(h_p-h_q)=o(|x_p-x_q|+m)+O(m^2/W).
\]
Consequently the entire local left width is \(O(m)\), and in \((h/m,x/m)\) coordinates, using a local longitude translation, all left limiting sites lie on a common affine line of nonzero slope \(dx/dh=-c_i/(1-s_i)\). On the right the same argument gives a common affine support of slope \(c_i/(1+s_i)>0\). For a collapsed same-page pair in one cluster, (3) and the relative angular bound show that its actual limiting normalized support has that same slope: take the relative difference of the off-cluster rows with respect to the tiny pair. Since cross-cluster \((x,h)/m\) gradients tend to \((\mp1,0)\) while the giant gradient tends \((-s_i,c_i)\), the unit limiting direction satisfies the same linear relation. This does not require a lower bound on the collapsed pair width.

If one cluster contained two complete pages, their own limiting supporting lines would consequently be this **same** affine line before reflection, including if one or both active segments collapse. After unfolding one page they meet only at their common virtual spine intercept since the slope is nonzero. That point is outside both active segments, whose real depths have positive limits. Neither opposing support could hit the other segment, violating the necessary exact unfolded incidence. For clarity: a strict convex unfolded quartet cannot share all its distances with H²; a collinear triple and an off-line fourth is ruled out by strict chord comparison; a wholly collinear quartet has coincident lines; otherwise the interior endpoint makes its own support meet the opposite active segment. This necessary line-to-closed-segment incidence is preserved along a subsequence even for arbitrarily thin pairs. Therefore at most one complete double lies in either cluster.

Additionally at most one page spans the macro clusters. Two such pages would unfold, in the \((h/m,x/W)\) chart, to a strict convex quartet with two vertices along each of the distinct longitude levels \(0,1\), and strictly positive/negative heights on opposite pages. This remains strict in the true unfolded quartet by affine invariance. With three double pages total, the only remaining case is one spanning page and one complete local double in each cluster.

## 3. The single same-page corner forces a relative contradiction

In this remaining layout call the left limiting heights divided by \(m\) \(a_0,a_1,a_2\), and the right \(b_0,b_1,b_2\), with index 0 the spanning page in each cluster. All are strictly positive. All off-cluster distances are literal Euclidean hypotenuses with signed depth **sum** except the \((0,0)\) same-page corner, which takes the **difference**. The angular comparisons from §1 make the exact mixed two-row/two-column difference of their log chords exponentially small, and the \(L\) terms cancel in (3). Thus the same mixed difference of the actual distances is exponentially small.

Let the off-cluster longitude gap of a pair be \(w_{ij}\). It is \(W+O(m)\) by the local widths. If \(U_{ij}\) is its actual physical depth sum or difference, then uniformly
\[
 d_{ij}=w_{ij}+\frac{U_{ij}^2}{2W}+o(m^2/W).
\]
This uses \(w_{ij}/W\to1\) and \(U_{ij}=O(m)\); the longitude terms themselves cancel **exactly** in any mixed difference. Using rows \(0,i\) and columns \(0,j\), \(i,j\in\{1,2\}\), and dividing by \(m^2/W\), the one same-page corner gives
\[
 (a_0-a_i)(b_0-b_j)=2a_0b_0 .
 \tag{4}
\]
Indeed ordinary cross sums would give \(2(a_0-a_i)(b_0-b_j)\) in the mixed difference of the four normalized squares, and the same-page corner subtracts \(4a_0b_0\). The right side of (4) is positive, so \(a_1=a_2\), \(b_1=b_2\), and \(a_0\ne a_1,\ b_0\ne b_1\). The local common-affine-line condition now implies that both complete local pairs collapse in normalized \((h/m,x/m)\) coordinates.

Take the left collapsed pair and its limiting unit direction \(\nu=(\nu_h,\nu_x)\) in that local chart. Use as opposite columns one right local-double endpoint and the right spanning endpoint. All four distances in this mixed comparison are now cross-page. The exact mixed cancellation is relative \(O(\ell e^{-\gamma W})\) by §1, where \(\ell\) is the actual left-width norm divided by \(m\). The gradient of the difference of the two right-column hypotenuses, divided by \(m^2/W\) in \((h/m,x/m)\) coordinates, tends uniformly to \((b_0-b_1,0)\). This follows directly: the height derivative is \(m(h+h_j)/d_{ij}\), with same leading denominator W for both columns, and each longitude derivative is \(-m+O(m^3/W^2)\). Hence \((b_0-b_1)\nu_h=0\), so \(\nu_h=0\). The first-order left support relation from §2 is \(c_i\nu_h+(1-s_i)\nu_x=0\), so also \(\nu_x=0\), impossible for a unit direction. Exponential errors throughout are negligible even when \(m^2/W\) tends to zero, as its inverse is at most W eventually. The exact relative contradiction rules out the final superlinear layout.