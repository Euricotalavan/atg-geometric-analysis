# An interior-longitude horizontal giant excludes three medium double pages

**Theorem.** In the setting of the [horizontal two-center macro gate](R191-giant-horizontal-superlinear-two-macro-centers.md), assume the exterior sites are the six marks of three complete double pages different from G's page, and
\[
 H/W\to0,\qquad X/W\to\xi\in(0,1).
\]
Then the exact sequence is impossible. The giant's own mate is unrestricted. All heights of exterior sites may vary freely in \([cm,Cm]\); no within-page width bounds or limiting paired heights are assumed. Giant exterior or endpoint longitudes are not covered.

## 1. Uniform and relative log-chord equality across the true split

The macro gate gives two centers, one at 0 and one at 1. The sites in those two local clusters lie on opposite sides of the giant, with distances \(u_i=|x_i-X|\) respectively \(\xi W+o(W)\) and \((1-\xi)W+o(W)\). For opposite-cluster points \(p,r\), write \(L_i=d(G,i)=u_i+f_i\), \(f_i=\sqrt{u_i^2+(H+h_i)^2}-u_i\). Their actual book distance is
\[
 d_{pr}=\sqrt{(u_p+u_r)^2+(h_p+\tau h_r)^2},\qquad
 \tau=-1\text{ for the same page, }+1\text{ otherwise}.
\]
Thus \(d_{pr}-L_p-L_r=O(H^2/W)=o(W)\), and \(d_{pr}-|L_p-L_r|\gtrsim W\). In the chord notation of the macro gate,
\[
 2\log C_{pr}=\log4+d_{pr}-L_p-L_r+O(e^{-\gamma W}).
 \tag{1}
\]
The error is uniform \(C^1\) in any literal coordinate boxes of dimensions \(O(W)\) in longitude and \(O(m)\) in height that keep the two macroscopic clusters separated from each other and from G. Here the \(C^1\) statement uses rescaled coordinates with derivatives at most those box dimensions. It follows by differentiating the exact exponential factors in the quotient (2) of the macro gate, since all the log terms have exponentially small arguments with exponentially safe denominators, and distance functions have bounded physical first derivatives. Either value of \(\tau\) is allowed independently.

Any same-cluster chord \(C_{pq}\) is exponentially small compared with an opposite-cluster chord \(C_{pr}\), because \(d_{pq}=o(W)\), \(L_p+L_q\gtrsim W\) and \(2\log C_{pr}=o(W)\). Explicitly the chord bound used here and for tiny widths is
\[
 C_{pq}\le C_0 d_{pq}\exp\big((d_{pq}-L_p-L_q)/2\big),
 \tag{2}
\]
obtained from \(\cosh d-1\le(d^2/2)e^d\) and \(\cosh(L_p-L_q)\ge1\). Therefore the ordinary chord triangle inequality gives \(\log C_{pr}-\log C_{qr}=O(e^{-\gamma' W})\). If in addition \(p,q\) are mates in one page and their separation in some local affine chart is \(\ell\), with that chart scaling physical coordinates by factors at most \(O(W)\), then \(d_{pq}\le O(W)\ell\) exactly. In (2) and in the log difference this gives the additional factor \(\ell\), after decreasing the exponent constant. Applying (1) to the row difference for such mates has the same factor by its uniform \(C^1\) bound. This holds no matter how fast the actual separation tends to zero.

## 2. Local anisotropy and supporting lines

Take two sites \(p,q\) in one cluster and a site \(r\) in the opposite one. Put
\[
 E_{pr}=d_{pr}-(u_p+u_r).
\]
Then \(E_{pr}=O(m^2/W)\) uniformly and (1) gives \(f_p-f_q=E_{pr}-E_{qr}+O(e^{-\gamma W})\). Even if the two rows have different page types, \(f_p-f_q=O(m^2/W)\). On the local cluster's entire physical longitude interval, with normalized \(u/W\to\alpha\in\{\xi,1-\xi\}\), the physical partial derivatives satisfy
\[
 \partial_u f=-\frac{H^2}{2\alpha^2 W^2}(1+o(1)),
 \qquad \partial_h f=\frac H{\alpha W}(1+o(1)),
 \tag{3}
\]
uniformly for \(h=O(m)\), since \(m/H,H/W\to0\). Comparing first the longitudes at fixed height and then heights at fixed longitude gives \(|u_p-u_q|=O(V)\), \(V=mW/H=o(W)\). Indeed the height contribution is \(O(Hm/W)\), strictly dominating \(O(m^2/W)\), and the magnitude of \(\partial_u f\) is bounded below by a constant times \(H^2/W^2\). Thus the local chart \((y,z)=(h/m,(x-x_{\rm ref})/V)\) is bounded. Dividing the exact row equality by \(Hm/W\) shows the local limiting sites lie on an affine support of slope \(dz/dy=-2\xi\) on the left or \(+2(1-\xi)\) on the right, by (3) and the opposite sign of \(du/dx\) on the left.

If an actual same-page pair \(p,q\) collapses in this chart, let \(\ell>0\) be its actual chart separation and let \(\nu=(\nu_y,\nu_z)\) be a limit of its unit support direction. In this case the two rows for \(r\) use the same \(\tau\). The uniform physical bounds \(\partial_h E=O(m/W)\) and \(\partial_u E=O(m^2/W^2)\) imply that the derivative in the chart, divided by \(Hm/W\), tends uniformly to zero. Divide the relative log-chord equality from §1, including the relative error in (1), by \(\ell Hm/W\). Its exponential errors still vanish because \(Hm/W\ge 1/W\) eventually. Equation (3) therefore forces the same nonzero finite support slope for the collapsed pair. This is a statement about its supporting line, not an assumption of nonzero limiting width.

## 3. The only page arrangement has one span and two local doubles

Every unfolding of two true pages must have a supporting line of one double meeting the actual segment of the other double after reflection, with closed segments sufficient here. If the four points are not collinear, a strict convex quartet is excluded by strict H² chord comparison on the crossing diagonals, and a collinear triple plus an off-line fourth is excluded by strict H² chord comparison in the nondegenerate triangle through the fourth. In the remaining interior-point case its own pair support hits the opposite segment. For a collinear quartet the supporting lines coincide. This closed incidence passes to limits in affine charts, using unit supporting directions even for collapsed pairs.

Two complete doubles within one local cluster are impossible: by §2 their limiting raw supporting lines coincide and have nonzero finite slope, and reflecting one through the spine makes the two lines meet only at their common virtual spine intercept. Both limiting segments stay strictly off the spine, so the necessary closed incidence fails. Also at most one page spans the two clusters: two such pages give a strict convex quartet in the \((x/W,h/m)\) unfolded limit, with a positive and negative endpoint vertically separated at both macro longitudes 0 and 1. By openness and affine invariance this forces a forbidden strict convex quartet at finite stages. With three pages, the only possible distribution is therefore one spanning page and one complete local double in each cluster.

## 4. Mixed cancellation forces a contradictory support direction

Write \(a_0,a_1,a_2\) and \(b_0,b_1,b_2\) for the two clusters' limiting normalized heights, with both 0 labels on the spanning page. Their opposite-cluster longitude gaps are \(W+O(V)\), by §2. In any two-row/two-column mixed difference, the two row/column radial terms in (1) cancel, and equality of the angular log chords along both rows and columns from §1 implies exponential smallness. The longitude-only terms also cancel exactly in the mixed difference. Uniformly for any opposed pair, the correction is
\[
 d_{ij}-|x_i-x_j|=\frac{(h_i+\tau_{ij}h_j)^2}{2W}+o(m^2/W),
\]
where \(\tau_{ij}=+1\) except \(\tau_{00}=-1\). Divide the mixed difference of rows 0 and \(i\) and columns 0 and \(j\) by \(m^2/W\). The product coefficient gives
\[
 (a_0-a_i)(b_0-b_j)=2a_0b_0 \qquad(i,j\in\{1,2\}).
 \tag{4}
\]
All heights are strictly positive. Thus \(a_1=a_2\), \(b_1=b_2\), \(a_0\ne a_1\), \(b_0\ne b_1\), and both local doubles collapse in the chart of §2 by their affine support equations.

For the left actual collapsed pair take its unit direction limit \(\nu=(\nu_y,\nu_z)\) and true chart width \(\ell>0\). Its relative mixed difference of distances to right columns 0 and 1 is \(O(\ell e^{-\gamma W})\) by §1, using mate differences in both fixed columns. All four rows are now cross-page. The gradient, in left \((y,z)\), of the **difference of the two distance functions**, divided by \(m^2/W\), tends uniformly to \((b_0-b_1,0)\). Indeed \(\partial_y d=m(h+h_j)/d\) with \(d/W\to1\), and \(\partial_z d=-V+O(Vm^2/W^2)\), so the leading \(-V\) cancels and \(V/W\to0\). Dividing the mixed difference by \(\ell m^2/W\) forces \((b_0-b_1)\nu_y=0\), hence \(\nu_y=0\). The slope from §2 then gives \(\nu_z=0\), contradiction. Exponential errors here are negligible since \(m^2/W\ge1/W\) eventually. This excludes the straddled macro layout with all relative estimates valid for arbitrarily small collapsed widths.