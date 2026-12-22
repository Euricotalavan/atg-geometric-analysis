# A necessary longitudinal collision for every small exact four-double book

**Theorem.** For each fixed \(\kappa>0\) there is \(D_0(\kappa)>0\) such that no curvature \(-1\) H² eight-point metric table of diameter \(0<D<D_0\) is realized exactly by two marks in each of four open Euclidean book pages with all pairwise spine-longitude gaps at least \(\kappa D\). Equivalently, every exact such sequence with \(D\to0\) has a pair of normalized longitude stations that coalesce along a subsequence. This includes arbitrarily thin heights and does not determine whether colliding sequences or finite non-small realizations exist.

This is an anisotropic strengthening of the preceding [two-high](R191-two-high-small-book-cross-page-collision.md) collision theorem and the refined one-high-scale analysis. The proof below specifies the scale changes including the case where the largest height itself is superexponentially small in \(D\).

## 0. Refined log-distance error near the anchor line

Use any anchor page with two distinct marks, and let \(y_R,y_S\) be the actual signed raw ordinates of external marks in the common folded plane relative to the anchor line. If the anchor-relative binary signs are \(\sigma_R,\sigma_S\), the exact squared H² distance differs from the squared raw length after the indicated transverse reflections by at most
\[
 C D^2(y_R^2+y_S^2).
 \tag{L}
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


## 1. Relative height scales, parity, and two-page bootstrap

Suppose for contradiction all normalized longitude gaps stay positively bounded below. Let \(S>0\) be the greatest height of any mark, so \(S\le D\). Denote the two auxiliary height scales
\[
 B=DS,\qquad C=D^2 S .
\]
All anchor-pair longitudinal widths are at least \(\kappa D\), so if an anchor page has heights \(O(T)\), its physical affine height line \(\ell(x)\) satisfies \(\ell=O(T)\) across the table and has slope \(O(T/D)\). A raw exterior ordinate relative to this anchor line is \(y=-(h+\ell(x))/\sqrt{1+\ell'^2}\), choosing positive anchor orientation by increasing longitude. For an arbitrary anchor, every such raw ordinate is \(O_\kappa(S)\).

The refined signed-log estimate in §0 says the squared H² distance differs from the raw fold with the selected transverse reflection signs by \(O(D^2(y_R^2+y_T^2))\), uniformly; the reflected raw square adds \(4y_Ry_T\) precisely for opposite signs. For same-sign exterior marks in different pages this gives
\(4h_Rh_T\le C_0 D^2 S^2\). Thus, for \(K=K(\kappa)\) sufficiently large, an anchor double leaves at most two other pages with a mark higher than \(KB\), by binary sign pigeonhole. Anchoring a low page if necessary shows **at least two whole pages have heights \(\le KB\)**.

Fix a genuinely high mark \(P\) by taking a subsequence with \(h_P/S\to p>0\). If there are two pages of heights \(\le KB\) external to \(P\)'s page, then at least one of these pages is entirely \(O(C)\). Indeed, anchor one of them, \(A\), and use a mark \(R\) of the other, \(B'\). Same sign to \(P\) gives \(h_R=O(C)\) by the squared error bound. Opposite sign gives
\[
 4h_Ph_R=4y_P y_R+O(D^2S^2)
        =4h_Ph_R+4h_P\ell_A(x_R)+O(D^2S^2).
\]
For the last error, \(\ell_A,h_R=O(B)\), their product is \(O(B^2)=O(D^2S^2)\), and \(\ell_A'=O(S)\) so the denominator factor is harmless since \(S\le D\). Thus \(\ell_A(x_R)=O(C)\) in the opposite-sign case. The symmetric statement for \(A,B'\) holds. If both page maxima were \(\gg C\), each page must have one mark \(O(C)\) and one mark \(\gg C\), because two distinct regular stations with \(\ell_{\rm other}=O(C)\) would force the entire other page \(O(C)\). Each larger-height mark's longitude then approaches the opposite lower-height station at order \(o(D)\), by its opposite affine line's slope \(\gg C/D\). In the true unfolding both reflected \(B'\) labels are strictly below the support of \(A\): at the larger \(B'\) mark the anchor height is \(O(C)\), and the smaller \(B'\) mark lies near the larger \(A\) station with positive height \(\gg C\). Both \(A\) labels lie strictly above the reflected support of \(B'\) by symmetry. This forces a strict convex unfolded quartet, contradictory to exact hyperbolic diagonal comparison. The contradiction yields the stated uniform \(O(C)\) conclusion by subsequences.

## 2. Uniform same-branch expansions and relative cubic profiles

Consider anchors in an \(O(C)\) page and normalized coordinates with lengths divided by \(D\), first axis along the true anchor chord. Put \(\eta=S/D\le1\), so the normalized raw ordinate of a height-\(pS(1+o(1))\) exterior mark is \(-p\eta+o(\eta)\), and that of a height-\(bC+o(C)\) exterior mark with limiting normalized longitude \(z\) is
\(-D^2\eta(b+\ell_A(z))+o(D^2\eta)\). Here \(\ell_A\) now denotes the limit of the anchor height line in \((x/D,h/C)\). These estimates use only the actual support slope \(O(C/D)\) and analytic ordinary rotation, so both remain relative if \(\eta\) is tiny.

For clarity about the uniform analytic remainder, let \(X,Y\) be two bounded normalized raw coordinates in the chosen anchor frame, \(Y_X,Y_Y\) their signed second coordinates, and \(\widehat A=(0,0),\widehat B=(L,0)\) the normalized anchors. The [exact logarithm comparison expansion](R191-two-high-small-book-cross-page-collision.md), §2, computes for the same signed branch
\[
 d_H^2-D^2|X-Y|^2
 =\frac{D^4}{3}\det(X-\widehat A,Y-\widehat A)
              \det(X-\widehat B,Y-\widehat B)
 +O\bigl(D^6(Y_X^2+Y_Y^2)\bigr).
 \tag{1}
\]
The improved remainder follows from that analytic signed map through the horizontal line, with parameters \(D^2,L,X,Y\): after \(D^6\) is factored the residual is identically zero when both ordinates vanish and invariant under simultaneous ordinate negation. Its first derivatives at both ordinates zero therefore vanish, and uniform Taylor in the two ordinates gives the displayed bound. The normalized anchor width is bounded here (indeed bounded below), all coordinates lie in a fixed compact chart, and these estimates do not divide by \(\eta\). Opposite reflection signs are incorporated by flipping one of the two raw ordinates in (1) and adding the exact folded-square change \(4y_X y_Y\) in physical units.

For a high mark of scaled height \(p>0\) and a relative-cubic exterior label (height \(bC+o(C)\)) at station \(z\), let \(F_A(z)\) be the monic quadratic of the normalized anchor endpoints. The determinant product in (1) is \(\eta^2(p^2F_A(z)+o(1))\); the remainder is \(O(D^6\eta^2)=o(SC)\), since \(SC=D^2 S^2=D^4\eta^2\). Thus relative to raw, the matched square excess divided by \(SC\) is
\[
 \tfrac13p^2 F_A(z)
 +\begin{cases}0,&\text{same sign},\\4p(b+\ell_A(z)),&\text{opposite signs}.\end{cases}
 \tag{2}
\]
For different pages the tested physical excess is \(4p b\); for own page it is zero. In particular the same-page and cross-page rules are exactly those in the previous cubic-scale notes, with heights now measured in units \(S,C\).

Similarly, for two relative-cubic labels outside an \(O(C)\) anchor the direct refined error is \(O(D^2 C^2)=o(C^2)\). For labels in different pages, their cubic-limit equations are
\[
 b_R b_T=0\quad\text{if same sign},\qquad
 b_R b_T=(b_R+\ell_A(z_R))(b_T+\ell_A(z_T))\quad\text{if opposite}.
 \tag{3}
\]

Finally, whenever there are two \(O(C)\) anchor pages, the high mark's own mate is \(O(C)\). Otherwise, along a subsequence its height \(h\gg C\); an opposite sign to the high \(P\) would add \(\gg SC\) to the raw squared distance, whereas by (1) the curvature component is \(O(SC)\). Since their exact same-page excess is zero, their signs agree in either anchor chart. Divide (1) by \(D^4\eta^2\); its remainder tends to zero. The two normalized high-page mates now determine a line in \((x/D,h/S)\) through the point of positive height limit \(p\), since their normalized longitudes differ by at least \(\kappa\). Its limiting line must contain one normalized spine station of either anchor page, as the determinant factors have that precise interpretation after dividing by \(\eta^2\). The two anchor station sets are disjoint and their rotations differ from horizontal by \(O(C/D)\), which makes an \(o(1)\) change even in the anisotropic height coordinates (\((C/D)D/S=D^2\)). A line through an off-spine point cannot pass through two distinct spine stations. This contradiction gives the cubic mate bound.

## 3. If two different pages are genuinely high at scale \(S\)

Choose high \(P,Q\) with height limits \(p,q>0\) in units \(S\). For any exterior anchor their signs are opposite since their true height product is much larger than \(D^2S^2\). Thus each mark in the fourth page, with one of these anchors fixed in the third, shares one high sign and has height \(O(C)\). Swapping anchors gives both remaining pages \(A,B\) entirely \(O(C)\).

For a cubic mark \(R\) in \(B\), (2) with the two highs gives
\[
 12b=p F_A(z),\quad 12\ell_A(z)=-q F_A(z)
\]
when \(R\) shares \(P\)'s sign, or the same equations with \(p,q\) swapped otherwise. Reciprocity holds with \(A,B\) interchanged. This is precisely the algebra of §3 in the [two-high collision proof](R191-two-high-small-book-cross-page-collision.md), now with units \(S,C\). Since all stations here are distinct, nonnegative heights force disjoint intervals, the binary interpolation rules exclude \(p\ne q\) by the unfolded support-line incidence, and
\[
 p=q,\qquad 12\ell_A=p(F_B-F_A),\qquad
 12\ell_B=p(F_A-F_B).
 \tag{4}
\]
For detail, when \(p>q\), subtract the common \(q\) profiles and divide by \(p-q\). The left interval profile uses endpoint flags \(a_1,a_2\in\{0,1\}\). Pattern \((0,1)\) extrapolates positive to the right interval, contradicting nonpositive required evaluations. Pattern \((1,0)\) extrapolates negative to both right endpoints, forcing both right flags zero, which in the reciprocal equation requires both left flags one. Hence flags are uniform and opposite across the two intervals, yielding distinct positive multiples of the same affine function \(F_B-F_A\) as the two reflected support lines. Their intersection is in the gap and cannot supply the exact unfolded quartet incidence. This gives (4).

The cubic mate \(M\) of \(P\) now uses the exact own-page zero excess in (2). Anchoring \(A\), if \(M\) shares \(P\)'s sign then \(F_A(z_M)=0\); comparing to the opposite high \(Q\) would also give \(\ell_A(z_M)=0\), contradicting (4) at an \(A\) station. Thus it has the opposite sign; own and cross tests give \(12(b_M+\ell_A(z_M))=-pF_A(z_M)\) and \(12b_M=pF_A(z_M)\). In particular \(F_A(z_M)+F_B(z_M)=0\). Repeating with anchor \(B\) gives \(12b_M=pF_B(z_M)\). Both polynomials must be zero since both are nonnegative there and their sum is zero, impossible for distinct stations.

## 4. If there is exactly one genuinely high page at scale \(S\)

Take a subsequence so that the largest mark height \(T\) outside the page of \(P\) satisfies \(T=o(S)\). If \(T=O(C)\), all three exterior pages are relative cubic. If any of their entire limiting height profiles at the cubic scale is zero, anchor on that page. Every mark in the other two shallow pages must share \(P\)'s sign: otherwise (2) for the cross excess would force its station to be a root of the anchor's \(F_A\). Then (2) gives positive cubic heights for both pages (no root at their stations), contrary to their same-sign cross product in (3). Thus each shallow page has a positive cubic mark. The own mate \(M\) of \(P\) is cubic by §2, and its cubic height limit must be zero: otherwise using any shallow anchor leaves three exterior pages with positive cubic marks, two of which share sign contrary to (3). For that same anchor, choose positive cubic marks in the other two shallow pages. Their signs differ by (3) and their two raw cubic ordinates \(b_R+\ell_A(z_R)\) are nonzero by their strictly positive cross product. One has opposite sign to \(M\). Its cross relation (3) with \(M\) forces \(\ell_A(z_M)=0\). By (2) the own-page zero excess then forces \(F_A(z_M)=0\) regardless of the sign of \(M\). Every shallow anchor page would require its own station there, impossible.

It remains that \(T/C\to\infty\), with \(T=o(S)\). Choose \(Q\) attaining \(T\); the two pages other than those of \(P,Q\) are both initially \(O(B)\) by §1. Its bootstrap makes one, say \(A\), completely \(O(C)\). Relative to this anchor \(y_Q=-T(1+o(1))\), and \(P,Q\) have opposite signs by the refined parity product bound since \(S T\gg D^2S^2\). If an outside label in the other low page has height \(h=O(B)\) and shares \(P\)'s sign, it is \(O(C)\). If it shares \(Q\)'s sign, the signed-log error gives
\[
 T h\le C_1D^2\bigl(T^2+(h+C)^2\bigr).
\]
The term \(O(D^2h^2)\) is absorbed since \(D^2h=O(D^3 S)=o(T)\); the other terms give \(h=O(D^2 T+D^2 C^2/T)=o(C)\). Thus both \(A,B'\) are completely \(O(C)\).

For an exterior cubic label of either low page when anchoring the other, compare to \(Q\). The error \(O(D^2 T^2)=o(T C)\), and \(y_Q=-T(1+o(1))\), so sharing \(Q\)'s sign forces cubic height \(b=0\); the opposite sign forces \(\ell_A(z)=0\). In the same-\(Q\)-sign case we also get \(F_A(z)\ge0\) by (1) at the smaller scale \(D^2T^2\): normalized \(Y_Q\sim-T/D\) while \(Y_R=O(C/D)=o(T/D)\), hence the determinant product is \(Y_Q^2(F_A(z)+o(1))\) and the relative remainder is \(o(D^2T^2)\). The exact cross excess \(4T h_R\ge0\) gives the sign. In the opposite case the same sign as \(P\) gives nonnegativity via (2).

Consequently the profiles with respect to \(A,B'\) are exactly those in §3 with formal unequal coefficients \(p>0\) and \(q=0\): same sign as \(P\) gives \(12b=pF_A(z),\,12\ell_A(z)=0\); the other sign gives \(12b=0,\,12\ell_A(z)=-pF_A(z)\). External quadratic values are strict since the normalized stations are distinct, so the two low intervals are disjoint. The binary interpolation contradiction in §3 uses only these strict quadratic values and distinct coefficients, not positivity of \(q\). It applies with \(q=0\) as well. The two distinct lines meet in the gap and cannot meet either opposing actual segment in the limit.

This excludes all remaining height-scale branches under the longitudinal separation hypothesis. All uses of support incidence are in actual two-page unfoldings (an interior endpoint determines a hit on the opposite open segment, or all four marks are collinear); limits retain the required closed incidence because the normalized affine lines and endpoints converge. There is no claim against a genuine normalized longitude collision.

**Review status.** Independent detailed review passed on the uniform ordinate-quadratic remainder, anisotropic scaling, cubic-mate sign tests and both high/low profile cases. The refined signed-log estimate is included explicitly. Not Lean-formalized.
