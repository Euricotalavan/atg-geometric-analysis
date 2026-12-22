# R168: all six folded longitude ratios must collapse in the balanced large-anchor thin model

This upgrades R167's distinct-longitude obstruction to a classification of **all interior-ratio limits in the normalized leading model**, including repeated ratios and zero limiting depths. It is not a finite global upper bound. Use the two-anchor balanced \(2+2+2+2\) leading chart of \(\texttt{atg-r167-balanced-comparable-longitude-large-anchor-no-27.md}\), taking the anchor page disjoint from the possible omitted edge. At most one of the 15 exterior wires can be omitted. Along \(a\to\infty\), assume the six \(x_i/a\) converge to numbers \(\xi_i\in(-1,1)\); no separation between these limiting numbers is assumed. Then a 27-wire solution path requires \(\xi_1=\cdots=\xi_6\).

## Coarse equations and an intact collapsed double

Normalize \(\max_iY_i=1\); as in R167 pass to limiting \(Y_i\) and \(L=\lim\ell,V=\lim a\nu\) with \(L\ge |V|\). Within an equal-ratio cluster, \(g=x_i-x_j=o(a)\), and uniformly \(u=O(1/a),w^2=O(1/a)\). Thus \(R_{ij}=o(1)\), so the discrepancy limit for equal ratios is \(-(Y_i-Y_j)^2\). A retained within or cross row at equal ratio forces equal limiting \(Y\); a retained **cross** at equal ratio moreover forces both depths zero. The limit for unequal ratios is exactly (1) of R167. Connectivity of the retained cross graph again excludes any vanishing \(Y_i\): across a zero-to-positive cross the discrepancy is strictly negative, whether the limiting ratios agree or not.

Use \(P_i=(1+\xi_i)/Y_i,Q_i=(1-\xi_i)/Y_i\), \(c=(L+V)/2,d=(L-V)/2\), and \(z_i=1-cP_i-dQ_i\ge0\). Since there is a retained cross, \(c,d\) cannot both vanish (both then imply \(z_i=1\), impossible either at equal ratio or by the R167 unequal-ratio cross law). In particular \(0\le z_i<1\). Across unequal ratios all the ordered projective rows of R167 hold. At equal ratio, a retained within edge identifies the limiting projective coordinates; a retained cross identifies those coordinates and sets both \(z\)'s to zero.

Consider an **intact collapsed double**, meaning both endpoints are on one exterior page, their within row is retained, and their limiting ratios are equal. They have a common limiting \(Y>0\). Let \(g=x_i-x_j=o(a)\). Their normalized height separation satisfies
\[
 |Y_i-Y_j|\gg |g|/a
\tag{1}
\]
in the strong sense that the ratio tends to infinity when \(g\ne0\), and if \(g=0\) then noncoincident inputs have unequal heights. Here is a proof by contradiction for \(g\ne0\). If \(|Y_i-Y_j|=O(|g|/a)\) on a subsequence, then \(u_i-u_j=O(|g|/a^2)\) because \(a u\) has uniformly bounded derivatives in \(x/a,Y\) on interior compact sets. The longitudinal term \(2g(u_i-u_j)\) and the subtracted height-square \((Y_i-Y_j)^2\) are consequently \(O(g^2/a^2)\). The transverse term
\[
 X(g)(w_i^2+w_j^2)-2w_iw_j/S(g),\qquad X(g)=g\coth g,
\]
is bounded below by \(C |g|\tanh(|g|/2)/a\) with \(C>0\) independent of the subsequence. Indeed same signs allow the decomposition \(X(g)(w_i-w_j)^2+2w_iw_j |g|\tanh(|g|/2)\) and \(w_iw_j\ge C'/a\); for opposite signs the expression is even larger using magnitudes. This lower bound dominates \(g^2/a^2\) because \(|g|/[a\tanh(|g|/2)]\to0\) for \(g=o(a)\), even when \(g\to0\). The retained within row cannot hold.

For later use, if the Fermi signs of this double are opposite then
\[
 |Y_i-Y_j|\ \ge\ C''\sqrt{(1+|g|)/a}
\tag{2}
\]
for large \(a\). The transverse term is at least \(C(1+|g|)/a\) by \(X(g)\ge\max(1,|g|)\). The longitudinal term has absolute value \(O(g^2/a^2+(|g|/a)|Y_i-Y_j|)\). If (2) failed with any sufficiently small fixed constant then the height square and longitudinal term would be too small to balance the transverse lower bound, since \(g^2/a^2=o((1+|g|)/a)\). This proof also covers \(g=0\).

## A collapsed intact double forces a height derivative at any different ratio

Take an exterior mark of a different limiting ratio with both cross rows to the collapsed double retained. On two separated interior ratio patches the finite-\(a\) leading cross residual is \(C^1\)-convergent in \(x/a,Y\) to the projective cross residual multiplied by a nonzero smooth factor. To see this use the explicit R167 formula for \(a\alpha^2\); its exponential quotient converges with its first derivatives on interior compact sets. The same holds for \(a u\), for \((g/a)\coth g\) on separated ordered ratio patches, and the signed \(2w_iw_j/S(g)\) term and its first derivatives are exponentially small there. If the two endpoints have different signs, their finite-\(a\) residual expressions differ by at most an exponentially small term; it stays negligible after dividing by the endpoint height difference, by (2).

Subtract the two exact cross residuals, divide by \(Y_i-Y_j\), and use (1) to suppress their \(x/a\) difference. This forces a zero **height derivative** at the limiting collapsed state, with its longitude held fixed. Multiplication by the nonzero factor does not change this consequence at an exact limiting root. For one ordered cross pair with lower \(j\), higher \(i\), write
\[
 A=P_j/P_i,\qquad B=Q_i/Q_j,\qquad A+B+4z_i z_j=2.
\]
The height derivative at a collapsed lower double \(j\) is
\[
 A-B=4z_i(1-z_j),
\tag{3}
\]
and at a collapsed higher double \(i\) it is
\[
 A-B=-4z_j(1-z_i).
\tag{4}
\]
For example varying the lower height at fixed longitude differentiates the first ratio to \(-A/Y_j\), the second to \(B/Y_j\), and \(z_j\) to \((1-z_j)/Y_j\). If two collapsed intact doubles are fully cross-connected and have distinct ratios, both (3) and (4) hold. With \(z_i,z_j<1\) they imply both zero; then \(A=B=1\), contradicting unequal ratios. This argument would also allow one omitted cross between the doubles, since one full row and one full column suffice for the two derivatives.

A collapsed lower double \(j\) can feed to at most one distinct higher ratio. Indeed (3) and the cross equation give
\[
 Q_i=Q_j(1-2z_i),\qquad
 P_i=\frac{P_j}{1+2(1-2z_j)z_i}.
\tag{5}
\]
At a different ratio positivity gives \(0<z_i<1/2\) (zero would give back the same \(P,Q\)). The closure has the form
\[
 f(z)=1-dQ_j+(2dQ_j-1)z-\frac{cP_j}{1+2(1-2z_j)z}=0,\qquad f(0)=z_j.
\]
Like R167's outside equation it is concave, and either strictly concave or affine. If \(z_j>0\) there is at most one positive zero regardless of whether the affine case occurs. If \(z_j=0\), then \(cP_j+dQ_j=1\), and for \(0<z<1/2\),
\[
 f(z)/z=\frac{2cP_j}{1+2z}+2dQ_j-1>0.
\]
Indeed this is strictly greater than \(dQ_j\ge0\) if \(cP_j>0\); if \(cP_j=0\) it equals \(1\). Thus a **zero-depth collapsed double cannot feed to any different ratio at all**. The symmetric lower-side statements follow by switching \(P,Q\) and their weights.

## Any two intact doubles with all four cross feeds must share one ratio

We use two facts from the projective proof in R167 for an intact **noncollapsed** double: it can feed to at most one distinct exterior ratio strictly on either side, and cannot feed to any intermediate ratio. Their proofs allow nonnegative depths and require only the indicated rows, so remain valid under coarse coincidences elsewhere.

* If both doubles collapse, the derivative argument rules out distinct ratios, while equal-ratio retained crosses force depth zero.
* If only one collapses, depth zero rules out any feed to a different ratio. At positive depth no equal-ratio cross is possible; thus the noncollapsed double's two distinct endpoints either lie on the same side of the collapsed double (violating (5)'s uniqueness), or straddle the collapsed double (violating the intermediate gate for the noncollapsed double). This case is impossible.
* Suppose both are noncollapsed. If one endpoint is strictly between the other double's endpoints the intermediate gate fails; if their ranges are disjoint with no common endpoint the side uniqueness fails. If both endpoints coincide across the two doubles, their equal-ratio crosses force both endpoint depths zero. But an intact within row at distinct ratios forces \(P,Q\) to change strictly in the same direction, using \((P_k-P_j)/(Q_k-Q_j)=P_k/Q_j>0\). They cannot both have \(cP+dQ=1\). The only remaining order is two intervals touching at one common endpoint.

For the touching case name the distinct coarse projective states \(L,M,R\) in increasing order. The common middle state and its depth are the same for the two touching labels; \(z_M=0\) follows from their retained equal-ratio cross. Their two within rows give
\[
 P_L=P_M(1-e_1),\quad Q_L=Q_M/(1+e_1),\quad
 P_R=P_M/(1-e_2),\quad Q_R=Q_M(1+e_2)
\]
with \(-1<e_1,e_2<1\), nonzero, and the depth constraints force \(e_1>0>e_2\): otherwise both coordinates of the corresponding exterior state would exceed the middle state, making depth negative. Set \(m=cP_M,n=dQ_M\) so \(m+n=1\). The outer cross discrepancy in ratio-sum units is
\[
 2-\frac{P_L}{P_R}-\frac{Q_R}{Q_L}=-2e_1e_2.
\]
But its required value is \(4z_Lz_R\), where
\[
 z_L=e_1\left(m+\frac{n}{1+e_1}\right),\qquad
 z_R=(-e_2)\left(\frac{m}{1-e_2}+n\right).
\]
The product of the parentheses is strictly bigger than \((m+n/2)(m/2+n)\ge1/2\), including \(m=0\) or \(n=0\) by strictness in the other factor. Thus the required value is strictly larger than \(-2e_1e_2\), a contradiction.

Consequently two intact, fully cross-connected doubles must both collapse to a common ratio at zero depth.

## One omission leaves only one coarse cluster

If the omission is within one exterior double, the two other doubles are intact and completely cross-connected. They therefore collapse to the same ratio at zero depth. Each mark of the omitted double fully feeds to such a zero-depth collapsed double, so its ratio cannot differ either. If the omission is cross, all three within rows are intact. The third double completely cross-connects to each of the two affected doubles, so again all six ratios coincide. Zero omissions are covered by either padded argument.

This eliminates the natural escape into several separate normalized longitude clusters in the balanced large-anchor normalized leading equations. It does not eliminate a single coarse cluster (with possible finer scales), endpoint boundary layers, finite moderate anchors, nor a literal finite asymptotic regime before an appropriate uniform clustered estimate is proved.
