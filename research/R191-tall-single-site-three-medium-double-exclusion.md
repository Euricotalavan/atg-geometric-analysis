# One arbitrarily higher mark obstructs three paired medium-height double pages

**Theorem.** Suppose a sequence of exact curvature \(-1\) H² tables in an open Euclidean book contains one mark \(G\) of height \(H\), and three complete double pages different from its page. Suppose their six heights are in \([cm,Cm]\) for fixed \(0<c<C<\infty\), where \(m\to\infty\), \(H/m\to\infty\). On each of these three pages the height difference of the two labels is \(o(m)\), and their combined longitude span is \(o(m)\). Then such a sequence is impossible. The longitude of \(G\) is completely unrestricted and its own page mate, if any, plays no role. This excludes a genuinely unbalanced height regime, not arbitrary four-double tables.

## 1. Relative angular chords at the genuine high point

Translate the exterior longitude minimum to zero. Let \(V\) be the longitude span of the six medium-height sites, \(W=\max(V,\sqrt m)\), \(\beta=W^2/m\ge1\), and normalize their coordinates by \(z=x/W,\ y=h/m\). Thus \(W=o(m)\), \(z\in[0,1]\), and the two marks on each page have one positive limiting height ratio \(y_i\) after subsequence. A page is wide if its two limiting longitudes differ, collapsed otherwise. At most one is wide: two wide normalized segments unfold onto opposite horizontal levels and give a strict convex Euclidean quartet, which persists in the original affine unfolding and violates strict hyperbolic diagonal comparison.

Write \(L_i=d(G,i)\), and let \(C_{ij}\) denote the Euclidean chord between the unit tangent directions at the true H² point \(G\) to \(i,j\). Hyperbolic cosine law gives the exact expression
\[
 C_{ij}^2=\frac{2(\cosh d(i,j)-\cosh(L_i-L_j))}{\sinh L_i\sinh L_j}.
 \tag{1}
\]
For \(i,r\) in different exterior pages the second cosine in the numerator is exponentially smaller than the first. In fact the actual book distances to \(G\) are Euclidean distances in one common raw comparison plane with all six exterior sites folded the same way, so \(|L_i-L_r|\le\sqrt{(x_i-x_r)^2+(h_i-h_r)^2}\). But the true cross distance has height sum and is at least \(h_i+h_r\); the gap is at least \(2cm-O(W)\). This comparison, including first derivatives in the normalized middle coordinates, is uniform on small neighborhoods of the marked limiting sites; all gradients are bounded by \(O(m+W)\). Consequently, in \(C^1\) for such cross rows,
\[
 2\log C_{ir}=\log 4+d(i,r)-L_i-L_r+O(e^{-\gamma m})
 \tag{2}
\]
for a fixed \(\gamma>0\) (absorb the polynomial derivative factors). The actual \(L\)'s are at least \(H\).

For a same-page pair \(p,q\), its actual \(d(p,q)=o(m)\) by the paired-height hypothesis and \(W=o(m)\). For \(r\) on any other exterior page, use
\(\cosh d(p,q)-\cosh(L_p-L_q)\le\cosh d(p,q)-1\le C d(p,q)^2 e^{d(p,q)}\) in (1). Together with the off-page lower numerator bound and the comparison for \(L_r-L_q\), this gives
\[
  C_{pq}/C_{pr}\le C\, d(p,q)\,
  \exp\!\big[(d(p,q)-d(p,r)+L_r-L_q)/2\big],
\]
whose exponent is at most \(-cm+o(m)\), since \(h_q-h_p=o(m)\). For a collapsed pair with \(\ell=\|(y_q-y_p,z_q-z_p)\|>0\), \(d(p,q)\le (m+W)\ell\), so the ratio is **relative** \(O(\ell e^{-\gamma' m})\), with no lower bound on \(\ell\). For a wide pair the corresponding unrelative ratio is exponentially small. The chord triangle inequality at \(G\) now gives \(\log C_{qr}-\log C_{pr}=O(\ell e^{-\gamma' m})\) in a collapsed pair, or exponentially small unrelative difference in a wide pair. All cross chord denominators in this argument are positive by the strict gap already shown.

## 2. Giant longitude and tilt are fully retained

Let \(X\) be the giant's longitude, \(R=\sqrt{H^2+X^2}\), \(c_G=H/R,\ s_G=X/R\), and \(b_m= m s_G/W\). The actual distance to an exterior site of normalized coordinates \(y,z\) is
\[
 L(y,z)=\sqrt{(X-Wz)^2+(H+my)^2}.
\]
For the exterior cross distance the exact hypotenuse correction gives, uniformly in \(C^1\),
\[
 d(i,r)=m(y_i+y_r)+\beta Q_r(y_i,z_i)+o_{C^1}(\beta),\qquad
 Q_r(y,z)=\frac{(z-z_r)^2}{2(y+y_r)} ,
 \tag{3}
\]
using here the finite normalized external coordinates for \(r\).

First suppose \(b_m\to b\in\mathbb R\). Since \(W=o(m)\), \(s_G=O(W/m)\) and \(c_G\to1\). On bounded \(y,z\) the tangent ratio \((X-Wz)/(H+my)\) differs from \(X/H\) by \(O(W/H)\). The sine component of the corresponding unit direction thus differs from \(s_G\) by \(O(W/H)\), and the cosine component differs from \(c_G\) by \(O((W/m)(W/H))\). Therefore both first derivatives' errors in replacing \(L(y,z)\) by \(R+m c_G y-W s_Gz\) are \(O(W^2/H)=o(\beta)\); the value error has the same bound by integrating from \((0,0)\). Now
\[
 m(1-c_G)/\beta = b_m^2/(1+c_G)\longrightarrow b^2/2,\qquad
 W s_G/\beta\longrightarrow b.
\]
Thus the exterior part of (2), after adding the common \(2R-\log4\) and dividing by \(\beta\), has the \(C^1\) limit
\[
 Q_r(y,z)+\frac{b^2}{2}(y+y_r)+b(z+z_r).
 \tag{4}
\]
This expansion does not assume that the giant longitude lies anywhere near the exterior span.

If \(|b_m|\to\infty\), put \(A_m=m(1-c_G)\), so \(A_m/\beta=b_m^2/(1+c_G)\to\infty\) and \(W|s_G|/A_m=(1+c_G)/|b_m|\to0\). The derivative of \(L\) with respect to \(y\) equals \(m c_G+o(A_m)\) uniformly, and its \(z\)-derivative is \(o(A_m)\). When \(s_G\) stays bounded away from zero this follows from ordinary unit-direction Lipschitz continuity under perturbations \(O(m+W)\ll R\). When \(s_G\to0\), the tangent ratio changes by \(O((W+|s_G|m)/H)=o(|s_G|)\). Thus the cosine changes by \(o(s_G^2)=o(1-c_G)\) and the sine by \(o(|s_G|)\), as required. By (2)–(3) the normalized log-chord gradient divided by \(A_m\) is then proportional in the limit to \((1,0)\). For a collapsed pair, its derivative in the normalized unit support direction must vanish by the relative chord bound. Therefore that support has zero \(y\)-direction (it is a line of constant height in the normalized fold), and cannot hit a reflected point of negative height on another page. At least two collapsed pages exist, so their exact unfolded incidence could not survive. This disposes of the infinite-tilt regime.

## 3. The finite-tilt support relation closes the remaining layouts

In the finite \(b\) case, take for each collapsed page a subsequential unit support direction \(\nu=(\nu_y,\nu_z)\) in \((y,z)\). For any exterior site \(r\) let \(w=(z_i-z_r)/(y_i+y_r)\) be its signed normalized reflected bearing from this page center. The relative bound in §1 and (4) give the exact directional relation
\[
 0=(\tfrac12 b^2-\tfrac12 w^2)\nu_y+(b+w)\nu_z
   =(b+w)\bigl(\nu_z+\tfrac12(b-w)\nu_y\bigr).
 \tag{5}
\]
To hit the reflected center of \(r\), the direction must have \(\nu_y\ne0\) and slope \(\nu_z/\nu_y=w\). Then (5) forces \(w=-b\). For two collapsed pages, their exact native comparison quartets require at least one of the two directed support hits, hence
\[
 |z_i-z_j|=|b|(y_i+y_j).
 \tag{6}
\]
The incidence is legitimate in a limit of vanishing active intervals: in a strict noncollinear nonconvex unfolding an interior endpoint's support meets the opposite segment; a collinear triple with off-line fourth is incompatible with exact H² by strict chord comparison, and wholly collinear unfolding already has coincident supports. Extracting the actual limiting unit line directions preserves the hit on the reflected closed limit segment.

If all three pages collapse and \(b\ne0\), (6) requires three distinct centers. Ordering them and adding the two consecutive signed gaps gives \(|b|(y_1+2y_2+y_3)\), strictly larger than the required outer gap, impossible. If \(b=0\), (6) makes all three centers coincide. The exterior normalized span then tends to zero, forcing \(W=\sqrt m\) and \(\beta=1\) eventually. Formula (4) now gives \(e^R C_{ij}/2\to1\) for one site from each of the three pages. These three scaled chords necessarily converge to distances of points on a **real line**, not an arbitrary triangle: all three unit directions at \(G\) are in an \(O(e^{-R})\) neighborhood of one on the H² unit tangent circle, and after rescaling by \(e^R/2\) their radial components relative to the first direction vanish (they are \(-|u-u_0|^2/2\) before rescaling). Taking the finite tangential coordinates gives a line limit, on which three mutual distances all equal to \(1\) are impossible.

Finally suppose one page is wide with limiting \((y_i,z_p),(y_i,z_q)\), \(z_p\ne z_q\). By the unrelative bound in §1 its two log cross chords to any \(r\) in either other page are equal in the leading expression (4). Their squared-difference quotient cancels and yields
\[
 z_r=(z_p+z_q)/2+b(y_i+y_r).
\]
Thus the two collapsed exterior centers have longitude difference \(b(y_r-y_s)\). For \(b\ne0\) this contradicts (6) since their positive heights give \(|y_r-y_s|<y_r+y_s\). For \(b=0\), either collapsed page sees the two wide endpoints on strictly opposite sides of its own longitude, hence two nonzero different \(w\)'s. Equation (5) with \(b=0\) then forces \(\nu_z=w\nu_y/2\) for both \(w\)'s, impossible for a unit direction. This exhausts the layouts and proves the theorem.