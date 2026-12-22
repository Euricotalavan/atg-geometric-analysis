# R168: no-go for two separated positive singleton pages in the centered microscopic chart

Use the literal notation, asymptotic scaling, common signs, distinct open-page marks, and **normalized leading** coefficient model in \(\texttt{atg-r168-balanced-microscopic-tilt-two-level-selection.md}\). The exterior page profile is three doubles. Two pages each have one positive limiting scaled depth and its own zero-depth buddy; the third has two zero-depth buddies. Positive markers lie on their leading radial side (their signed limiting longitude equals their limiting depth up to sign). With at most one omitted row, this roster cannot work if the positives are on opposite sides, or if they are on the same side with distinct limiting positive depths. The same-side equal-depth case is not asserted.

## One positive feeder's local graph and divided defect

Orient longitude so a positive feeder \(B\) lies to the left with depth limit \(K>0\). The exact cross feed to a variable marker near the zero state gives a unique local folded graph \(X_B^{\rm cr}(z)\), with \(z=H\) the marker depth. The raw residual in scaled squared units has derivative \(2K+o(1)\) in the positive gap \(G=X-X_B\), since its zero-order formula is \(G^2-(H_B+z)^2\). This derivative is bounded away from zero uniformly near the zero state, so the same graph controls all such fed marks in a fixed small rectangle. Its expansion is
\[
 X_B^{\rm cr}(z)=X_B+(H_B+z)+s\lambda(z-H_B)+s^2Q_B(z)+O(s^3)
\tag{1}
\]
uniformly in \(C^2\) (and in any fixed finite derivative order on a smaller rectangle), with current active shape parameters, where the limiting correction function is
\[
 Q(z)=(\lambda^2-L)(K+z)-\tfrac12(K+z)^2+\tfrac1{24}(K+z)^3
       +2(1-\lambda^2)\frac{Kz}{K+z}.
\tag{2}
\]
This is formula (2) of the preceding note after setting \(S=H_B+z,D=z-H_B\) and evaluating its \(s^2\) term on the zero-order gap. Uniform differentiable remainders follow either by direct implicit differentiation in the nonzero \(G\) bracket or by the exact power expansion there; the exponentially small anchor tails and their fixed-order derivatives are uniform on the local coordinate box. The within-feed graph from the same positive reference also exists near the zero state, with within right side using \((H_B-z)^2\) instead of \((H_B+z)^2\).

For two marks at \(z,z'\) on the cross graph (not necessarily on the same physical page), let \(D=z-z'\), \(G=X_B^{\rm cr}(z)-X_B^{\rm cr}(z')\). The exact normalized signed within defect divided by squared depth difference is
\[
 \Lambda_B(z,z')
 =\frac{R_{ij}/s^4-(D+s\lambda G)^2}{D^2}.
\tag{3}
\]
It has a smooth diagonal extension. On the graph its \(C^1\) limit after scaling by \(s^{-2}\) is
\[
 \Lambda_B/s^2\ \longrightarrow\
 2Q[z,z']-2\lambda^2+2L+z+z'-(z-z')^2/12,
\tag{4}
\]
where \(Q[z,z']\) denotes the divided difference, \(Q'(z)\) on the diagonal. To verify this, divide (1) by the depth difference, giving \(G/D=1+s\lambda+s^2Q_B[z,z']+O(s^3)\) with uniform first derivatives. In the expansion of \(R/s^4\), its leading term is \(G^2\), and its order-\(s^2\) term divided by \(D^2\) tends to \(2L+z+z'-(z-z')^2/12\): use \(y-y'=D+s\lambda G\) and \(y+y'\to2L+z+z'\). Subtracting \((1+s\lambda G/D)^2\) contributes \(2Q[z,z']-2\lambda^2\) at this order. The relative remainder is valid arbitrarily near the diagonal: in the exact formula \(2g\Delta u+X(g)(\Delta w)^2+2w_iw_jg\tanh(g/2)\), each difference \(g,\Delta u,\Delta w\) along the graph is divisible by \(D\) with smooth secant quotient; the last function is divisible by \(g^2\) smoothly. Differentiable secant quotients use the uniform higher derivative bounds from (1). Thus there is no absolute error divided by a tiny depth gap.

A retained within row on the graph between two distinct same-page buddies requires \(\Lambda=0\); a retained cross row between two strictly positive open-page depths requires \(\Lambda=4zz'/(z-z')^2>0\) when depths differ. The exact normalized profile length between a fixed graph point at \(u\) and a moving point \(z\) is \(|z-u|(1+O(s))\) with the smooth factor uniformly \(C^1\)-close to one, by the same factorization. On \(z<u\) it is strictly decreasing. The corresponding actual cross book length in scaled units is strictly increasing in \(z\) there: its derivative is \(1+O(s)\), uniformly even at tiny positive depths, because the height-sum factor \(z+u\) dominates the gap difference \(|G|=O(|z-u|)\) and graph derivative is bounded.

In particular, if the third-page zero buddies are on this graph and their within row is retained, \(\Lambda(0,0)/s^2\) has limiting value zero. Formula (4) gives
\[
 0=2Q'(0)-2\lambda^2+2L=(K-4)^2/4-4\lambda^2,\qquad
 \left.\partial_z \lim(\Lambda/s^2)\right|_{z=z'=0}
 =Q''(0)+1=K/4-4(1-\lambda^2)/K .
\tag{5}
\]
The same derivative value holds in the other endpoint.

## Opposite positive sides

Name the right positive mark \(A\) at depth limit \(H>0\), the left positive \(B\) at \(K>0\). Their page buddies are \(U\) and \(V\), respectively. The third double consists of \(O_0,O_1\). If both third-page marks are fully cross-fed from both positives, they coincide within that page: the two residual gradient rows in \((X,z)\) tend to \((-2H,-2H)\) and \((2K,-2K)\). A uniform local inverse applies, e.g. by the two-point mean derivative near this invertible matrix, giving at most one root. Therefore the only possible omitted wire is one of these four feeds. By relabeling and reflection take it to be \(A O_1\). Then \(U,O_0,O_1\) all lie on the \(B\)-cross graph, and \(O_0,O_1\) have a retained within row.

Write \(u,z_0,z_1>0\) for their current scaled depths. Comparing the two exact feeds from \(A\) to \(U,O_0\) gives \(z_0<u\). Indeed on the left feeder's graph \(X'(z)=1+O(s)\), so the right reference \(A\)'s normalized profile distance decreases with \(z\), at derivative \(-1+o(1)\). But the actual book feed \(A\to O_0\) is cross and \(A\to U\) is within: their squared height term difference is \((z_0+u)(2H_A+z_0-u)>0\), and the slope corrections differ by at most \(O(s)(|z_0-u|+|X(O_0)-X(U)|)=O(s)(z_0+u)\). Thus the first distance is strictly larger, forcing \(z_0<u\). Next \(z_1>u\): if both third marks were at depths \(\le u\), their two retained cross rows toward \(U\) could not both be exact, since on that side the normalized profile from \(U\) decreases with \(z\) and the book cross length increases. Equality \(z_1=z_0\) would instead coincide in their actual same page, also forbidden.

The intact positive pair and \(U\) furnish the nonzero cycle of the preceding note, so \(H+K=4\pm4|\lambda|\). Equation (5), from the third within row, requires \(K=4\pm4|\lambda|\). Because \(H>0\), \(K=4-4|\lambda|>0,\ H=8|\lambda|\), so \(0<|\lambda|<1\). The endpoint derivative in (5) is then \(-2|\lambda|<0\). For large \(a\), \(\partial_z\Lambda_B/s^2<0\) on a small fixed neighborhood of zero. Since \(z_0<u<z_1\), \(\Lambda_B(u,z_1)<\Lambda_B(z_0,z_1)=0\), yet the retained cross \(UO_1\) requires a positive value. Contradiction.

## Same side, distinct positive depths

Reflect to put both positives on the left, with limits \(K_1<K_2\). Their mutual cross cannot be retained: the leading squared left side is \((K_2-K_1)^2\), the required positive height sum square \((K_2+K_1)^2\). Thus it is the only omission; \(O_0,O_1\) lie on both cross graphs, and their exact within row forces (5) for each feeder. Distinct depths now imply \(K_1=4-4|\lambda|,\ K_2=4+4|\lambda|\) with \(0<|\lambda|<1\).

The difference \(F(z)=X_1^{\rm cr}(z)-X_2^{\rm cr}(z)\) is strictly concave near zero for large \(a\): by (1)–(2), its scaled second derivative tends at zero to
\[
 (K_1-K_2)\left[\tfrac14+\frac{4(1-\lambda^2)}{K_1K_2}\right]<0 .
\]
Its two roots \(z_0,z_1\) from the two third-page marks are distinct (same depth on the same graph would coincide). Order \(z_0<z_1\). The low positive's own buddy \(U\), of scaled depth \(u>0\), is on the high cross graph and the low within graph, and \(F(u)>0\). For the latter fact fix \(z=u\): the low cross book square exceeds its within square by the exact positive quantity \(4H_1u\), independent of longitude and tilt. Both residuals are strictly increasing in the positive gap near the zero-state chart, so the low cross root lies strictly farther right than the low within root. Strict concavity with two zeros implies \(z_0<u<z_1\).

On the high cross graph the endpoint derivative in (5) is \(+2|\lambda|>0\). Consequently \(\Lambda_2(z_0,u)<\Lambda_2(z_0,z_1)=0\), again contrary to the retained cross \(O_0U\). This concludes the second no-go.

These proofs leave the same-side equal-leading-depth roster, one-positive-page regimes, and other microscopic scalings undecided. They use actual equations of the normalized leading chart, not an unverified existence assumption or a numerical sign search.


## Same-side equal-leading-depth refinement

Suppose both same-side positives have the same limiting depth \(K>0\) and longitude \(-K\). Their mutual cross is still the sole omission (its zero-order right side is \(4K^2>0\) while the horizontal gap is zero). Both must fully cross-feed to the two third-page zero buddies at distinct depths \(z_0,z_1\), which are then in the common small graph patch. Distinctness of these depths follows because each positive's graph has one folded coordinate per depth and the two buddies are on the same page.

For fixed observed \(z_0,z_1\), use the map on the current source parameters \((X_B,H_B)\)
\[
 (X_B,H_B)\longmapsto
 \left(
 X_B^{\rm cr}(z_0),\
 \frac{1}{s^2}\left[\frac{X_B^{\rm cr}(z_1)-X_B^{\rm cr}(z_0)}{z_1-z_0}-1-s\lambda\right]
 \right).
\tag{6}
\]
The expansion (1) is uniform also in source derivatives on a neighborhood of \((-K,K)\), since its implicit longitude derivative stays bounded away from zero there. Divided differences yield a uniform \(C^1\) limit even when \(z_0-z_1\) is arbitrarily small. At the common limiting source the Jacobian rows of the map are \((1,1)\) and \((0,-1+K/4)\): the second component tends to \(Q'_K(0)=-\lambda^2-L-K+K^2/8+2\), independent of limiting source longitude. For \(K\ne4\) this matrix is invertible. On a sufficiently small fixed convex source neighborhood, all derivatives for large \(a\) differ arbitrarily little from this matrix, so the integrated two-point derivative remains invertible. Consequently two sources feeding the identical \(O_0,O_1\) coordinates by (6) must coincide. Their exact anchor-fed hyperbolic coordinates and common sign would then also coincide, contrary to distinct target marks.

Thus the equal-leading-depth same-side roster requires \(K=4\), and its exact third within row already implies \(K=4\pm4|\lambda|\) by (5). Hence \(\lambda=0\). The resulting degenerate leading source map at this one un-tilted double-root level is not decided here.


## Absolute between-buddy gate; closes the equal-level same-side branch as well

The previous argument using the sign of an endpoint derivative of \(\Lambda\) has a useful stronger version that does **not** require a nonzero limiting derivative. Whenever \(0<z_0<u<z_1\to0\) are on one cross graph with exact within row \(z_0z_1\), uniform \(C^1\) convergence in (4) gives
\[
 |\Lambda(u,z_1)|\le C s^2(u-z_0)\le C s^2u.
\]
But a retained cross \(u z_1\) would require
\[
 \Lambda(u,z_1)=4u z_1/(z_1-u)^2\ \ge\ 4u/z_1 .
\]
This is a contradiction for sufficiently small \(s\) because \(z_1\to0\). This replaces the derivative sign test in the opposite-side proof. It also replaces the test in the same-side proof by using the other retained cross \(UO_1\) instead of \(O_0U\).

Now take the same-side equal-leading-depth remainder from the preceding section, so necessarily \(K=4,\lambda\to0\). Let the two current positive feeder depths be \(K_1<K_2\). They cannot be equal: their common observed feed to \(O_0\), using \(X_B^{\rm cr}(z_0)\), is strictly increasing in the source \(X_B\) at fixed \(K_B\), with derivative \(1+o(1)\) by (1), so equal depth would force equal longitude and equal target point (common Fermi sign). The same common observed feed and the bounded depth derivative give
\[
 |X_{B_1}-X_{B_2}|=O(K_2-K_1)
\]
by the two-coordinate mean derivative. This is a **relative** estimate, valid however quickly the two sources approach each other.

Therefore the second derivative of \(F=X_1^{\rm cr}-X_2^{\rm cr}\) satisfies
\[
 \frac{F''(z)}{s^2}
 =Q''_{K_1}(z)-Q''_{K_2}(z)+O(s(K_2-K_1))
\]
uniformly near the zero state. Indeed (1) has a uniform \(O(s^3)\) remainder in mixed source-\(C^1\), buddy-\(C^2\) derivatives, as follows from its compact nonzero-\(G\) implicit equation. Subtracting the two remainders therefore gains the actual source separation, rather than giving independent \(O(s^3)\) errors. Equation (2) at \(K=4,\lambda=0,z=0\) gives \(\partial_K Q''=1/4+4/K^2=1/2>0\). By continuity it stays bounded below near this limiting configuration. Hence \(F\) is strictly concave, even when \(K_2-K_1\) is arbitrarily small.

The two third-page zero buddies are distinct zeros \(z_0<z_1\) of this graph difference, and the own zero buddy \(u\) of the lower current positive feeder satisfies \(F(u)>0\) by the same exact cross-versus-within root comparison above. Thus \(z_0<u<z_1\). All three markers lie on the high feeder's cross graph. The between-buddy gate contradicts their prescribed exact within \(O_0O_1\) and cross \(UO_1\). Consequently the equal-leading-depth remainder is also impossible.

**Final scope:** in this centered \(x=sX,\ Y=1+s^2 y\) normalized-leading scale, the roster with two positive pages each carrying one positive radial-side singleton and one zero buddy, plus a third two-zero page, cannot yield 27, for either positive-side arrangement, including the un-tilted double-root limit. This does not exclude a one-positive-page roster, a page containing two positive markers at the same leading state, or a different microscopic scaling.
