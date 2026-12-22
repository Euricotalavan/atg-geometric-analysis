# No one-high small four-double book with six distinct shallow stations

**Theorem.** Suppose an exact curvature \(-1\) H² four-double book sequence has diameter \(D\to0\). One page carries a mark of height at least \(\kappa D\) for some fixed \(\kappa>0\), and the other three pages have heights \(o(D)\). Then the six longitudes on those other pages cannot have six distinct limits after translation and division by \(D\). No conclusion is asserted in a collided-station layout. The high page's own mate is unrestricted at the start.

We use the separate [quadratic parity theorem](R191-small-diameter-four-double-two-shallow-pages.md), the [one-high cubic bootstrap for two regular shallow pages](R191-cubic-shallow-page-rescaled-terminal-gates.md), §1, and the independent signed-map and relative determinant law in the [two-high collision analysis](R191-two-high-small-book-cross-page-collision.md), §§2–3. Here all six shallow normalized stations are assumed distinct for a contradiction. In particular any shallow anchor pair has longitudinal width comparable to \(D\), and any two such pages' station sets are disjoint. Extract convergent limits of normalized positions and wherever needed of their smaller-scale heights. Let \(P\) be the high mark with \(h_P/D\to p>0\).

## 1. Refined log-distance error near the anchor line

Use any anchor page with two distinct marks, and let \(y_R,y_S\) be the actual signed raw ordinates of external marks in the common folded plane relative to the anchor line. If the anchor-relative binary signs are \(\sigma_R,\sigma_S\), the exact squared H² distance differs from the squared raw length after the indicated transverse reflections by at most
\[
 C D^2(y_R^2+y_S^2).
 \tag{1}
\]
The constant is absolute on \(D\le1\). In fact the [global angle gain](R191-four-point-ray-aperture-and-oriented-diagonal-gate.md) gives first log-coordinate error at most \(D y_R^2/6\) and second at most \(D^2|y_R|/3\), and likewise for \(S\). Squared Euclidean separation of the logarithms therefore differs from the appropriately reflected raw square by \(O(D^2(y_R^2+y_S^2))\). For true log vectors \(\xi,\eta\) of norm at most \(D\), use the hyperbolic polar metric in the actual Euclidean tangent plane:
\[
 |w|^2\le g_z(w,w)\le |w|^2+C\det(z,w)^2\qquad (|z|\le1).
\]
This follows from boundedness of \([(\sinh r/r)^2-1]/r^2\) at and near zero. The tangential determinant along the straight log segment is constant, so by integrating its length, and using the lower polar inequality along the hyperbolic geodesic,
\[
 0\le d_H^2-|\xi-\eta|^2\le C\det(\xi,\eta)^2.
\]
This determinant is \(O(D(|y_R|+|y_S|))\) by the same relative ordinate bounds, which proves (1). No relation between \(y_R,y_S\) and \(D\) is assumed.

In particular when an anchor pair and two exterior marks are cubic (height \(O(D^3)\)) and the anchor width is comparable to \(D\), their raw ordinates are \(O(D^3)\). For cubic height limits \(b_R,b_S\) and anchor height line \(\ell_A\) in \((x/D,h/D^3)\) coordinates, if these external marks belong to different pages then (1) gives exactly at order \(D^6\)
\[
 b_R b_S=
 \begin{cases}
 0,&\sigma_R=\sigma_S,\\
 (b_R+\ell_A(x_R))(b_S+\ell_A(x_S)),&\sigma_R\ne\sigma_S ,
 \end{cases}
 \tag{2}
\]
where \(x_R,x_S\) now denote limiting normalized longitudes. This uses the actual cross-page square excess \(4h_Rh_S\), and the error in (1) is only \(O(D^8)\) here.

## 2. If all three shallow pages are cubic, they are impossible

By the signed comparator expansion in the collision analysis, relative to cubic anchor \(A\) let \(F_A(x)\) be its monic normalized endpoint quadratic. For an outside cubic mark \(R\) of station \(z\) and height limit \(b\), comparison to the sole high mark \(P\) gives for different pages
\[
 12b=pF_A(z)\quad\text{if it shares P's reflection sign};\qquad
 12\ell_A(z)=-pF_A(z)\quad\text{otherwise}.
 \tag{3}
\]
For \(R\) in \(P\)'s own page the tested square excess is zero, yielding instead \(F_A(z)=0\) in the same-sign case, and \(12(b+\ell_A(z))=-pF_A(z)\) in the opposite-sign case. These are exact limiting formulas from the normal-coordinate quartic comparison; they do not assert that the whole H² metric is a Euclidean fold.

First \(P\)'s own mate \(M\) must be cubic. If \(h_M\gg D^3\) along a subsequence, relative to any of our cubic anchors its raw ordinate is \(-h_M(1+o(1))\), and that of \(P\) is \(-pD(1+o(1))\). Opposite signs would add a positive squared amount \(\gg D^4\) despite the same-page excess being zero and the log reconstruction error \(O(D^4)\). Thus their signs agree. Apply the uniform relative determinant law (collision analysis, equation (4)), even if \(P,M\) are arbitrarily close. Their limiting support direction, passing through the off-spine \(P\), must contain one normalized spine station of each of two cubic anchor pages. Those station sets are disjoint. A line through a point off the spine cannot contain two different spine stations, contradiction.

Next every shallow page has at least one **positive** cubic height in the limit. Otherwise anchor such a page \(A\); its affine cubic line would vanish identically because the two anchor stations are distinct. By (3) an opposite-to-\(P\) sign at any exterior mark in the other two shallow pages would force that mark's station to be one of \(A\)'s endpoints, forbidden. Thus all these marks share \(P\)'s sign. Their cubic heights from (3) are strictly positive since none of their stations is a root of \(F_A\) and all heights are nonnegative. This contradicts (2) for any two chosen exterior marks from the two different shallow pages.

Anchor any shallow page \(A\), and choose one positive cubic mark from each of the other shallow pages. If \(M\)'s cubic height limit were positive, these two marks plus \(M\) would give three exterior pages with positive cubic marks. Two signs must agree, contrary to (2). Thus \(M\)'s cubic height limit is zero. The two chosen positive cubic exterior marks have opposite signs by (2), and both of their quantities \(b_R+\ell_A(x_R)\) are nonzero, again by (2). One of them has sign opposite to \(M\). Applying (2) to that mark and the zero-limit mate forces \(\ell_A(x_M)=0\). The own-page rule following (3) then forces \(F_A(x_M)=0\) in either sign case. This argument applies to every shallow anchor page. Since their endpoint station sets are disjoint, the required common station for \(M\) is impossible.

## 3. If a moderate height lies strictly above the cubic scale

Let \(S\) be the greatest height on the three non-high pages. If \(S=O(D^3)\), §2 applies. Otherwise take a subsequence with \(S/D^3\to\infty\), and let \(Q\) of height \(S=o(D)\) be on page \(C\). The other two pages \(A,B\) are both quadratic shallow by the universal parity theorem: \(C\) was chosen to maximize non-high heights and at most one of the three non-high pages could exceed \((\sqrt3/2)D^2\). The regular two-low-page cubic bootstrap gives one of \(A,B\) completely cubic; label it \(A\).

Anchor \(A\). Its width is comparable to \(D\), so its physical supporting height line is \(O(D^3)\) throughout the longitude range of the table. In particular \(y_Q=-S(1+o(1))\). The \(P,Q\) signs differ, since their height product \(\gg D^4\). If a \(B\) mark with height \(h\) shares \(P\)'s sign, coarse parity makes it \(O(D^3)\). If it shares \(Q\)'s sign, (1) gives
\[
 S h\le C D^2(S^2+(h+D^3)^2).
\]
As \(h=O(D^2)\) and \(S\gg D^3\), the \(O(D^2h^2)\) term is absorbed into the left side for small \(D\). Thus \(h=O(D^2S+D^8/S)=O(D^3)\). This proves \(B\) also completely cubic.

For a mark \(R\) in \(B\) with limiting cubic height \(b\) and station \(z\), (1) applied to \(Q,R\) has error \(O(D^2S^2)=o(SD^3)\), since \(S=o(D)\). Because \(y_Q=-S(1+o(1))\) and \(y_R=-D^3(b+\ell_A(z))+o(D^3)\), its exact cross excess gives
\[
 \begin{cases}
 b=0,& \sigma_R=\sigma_Q,\\
 \ell_A(z)=0,& \sigma_R\ne\sigma_Q .
 \end{cases}
 \tag{4}
\]
If \(\sigma_R=\sigma_Q\), we also need the more precise sign constraint \(F_A(z)\ge0\), despite \(b=0\). Use the analytic same-branch formula (4) of the two-high collision analysis. Its \(O(D^6)\) remainder can be bounded by \(O(D^6(Y_Q^2+Y_R^2))\), where \(Y\)'s are the **normalized** raw ordinates: the residual vanishes on the horizontal axis, is invariant under simultaneous reversal of both ordinates, and has bounded second derivatives in them by the analytic signed-map formulas. Here \(Y_Q\sim-S/D,\ Y_R=O(D^2)\), so \(Y_R/Y_Q\to0\). The product of the two anchor determinants in that formula is \(Y_Q^2(F_A(z)+o(1))\), regardless of \(Q\)'s normalized longitude. Thus the exact same-sign cross product is
\[
 4S h_R=\tfrac13 D^2 S^2(F_A(z)+o(1)),
\]
and nonnegativity proves \(F_A(z)\ge0\). If \(\sigma_R\ne\sigma_Q\), then \(\sigma_R=\sigma_P\) and (3) gives \(12b=p F_A(z)\) and hence the same nonnegativity. The same calculations apply reciprocally using \(B\) as anchors.

Equations (3)–(4) now give precisely the binary signed profiles of the two-high case, with formal limiting coefficients \(p>0\) and \(q=0\): for exterior \(R\) sharing \(P\)'s sign,
\[
 12b=pF_A(z),\qquad12\ell_A(z)=0;
\]
for the other sign,
\[
 12b=0,\qquad12\ell_A(z)=-pF_A(z).
\]
All exterior station polynomial values are strictly positive because the stations are distinct and we just proved nonnegativity. Therefore the limiting \(A,B\) longitude intervals are disjoint. The binary interpolation proof of §3 in the collision analysis applies unchanged to these two *wide* intervals: its case checks use only positivity of those quadratic values and the two distinct coefficients, not positivity of the smaller coefficient. It forces the two unfolded cubic support lines to be a positive multiple and the zero multiple of \(F_B-F_A\), with their common intersection in the longitude gap. Neither line hits the other actual limiting active segment, so the actual necessary unfolded incidence cannot persist. This contradiction excludes the moderate branch.

Together §§2–3 prove the theorem. In particular, combining this with the two-high collision result, an exact four-double sequence with all eight normalized spine longitudes mutually distinct at \(D\to0\) must have **all** heights \(o(D)\). The completely thin and collided-station cases are not covered.

**Review status.** Independent analytic review passed on the explicit proof and its restricted scope; not Lean-formalized.
