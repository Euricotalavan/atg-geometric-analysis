# R168: two-level selection in a microscopic tilted balanced chart

This is a necessary second-order gate for a genuinely new positive search branch. It is not a 27-wire witness and is not a general obstruction. Work in the **normalized leading** two-anchor chart (exact coefficient equations at transverse \(b=0\)), with balanced double pages and \(a\to\infty\). Put \(s=a^{-1/2}\) and consider the specific centered microscopic scaling
\[
 x_i=s X_i,\quad Y_i=1+s^2 y_i,\quad
 \lambda=a\nu,\quad H_i=a h_i,\quad L=a(\ell-1),\quad
 y_i=H_i+L+s\lambda X_i.
\]
All displayed shape variables are bounded and may vary with \(s\); take a convergent subsequence. No assumed higher-order expansion of their motion is used. The six Fermi signs are common (as required by the preceding balanced interior large-anchor criterion). A “zero buddy” below means only that its nonnegative scaled depth tends to zero; the physical finite mark can be strictly inside the page.

For an ordered pair \(i>j\) in folded longitude, let \(G=X_i-X_j>0\), \(D=H_i-H_j\), and \(S=|D|\) within a page or \(S=H_i+H_j\) across. Use only rows with strictly positive limiting \(G,S\). Write \(R_{ij}=2g(u_i-u_j)+X(g)(w_i^2+w_j^2)-2w_iw_j/\operatorname{sinhc}(g)\), \(g=sG\), \(X(g)=g\coth g\). Exact formulas of the preceding notes give, uniformly for bounded current shape variables,
\[
 s^{-4}R_{ij}=G^2+s^2 C_{ij}+O(s^4),\quad
 C_{ij}=(y_i-y_j)^2+(y_i+y_j-1)G^2-G^4/12.
\tag{1}
\]
Indeed \(\alpha_i^2=s^2(1+O(s^6))\), \(w_i=\sigma s(1+s^2y_i+O(s^6))\), \(u_i=-s^5X_i/2+O(s^7)\), by the exact hyperbolic formula and exponentially small tails. In the transverse term combine \(X(g)(w_i-w_j)^2+2w_iw_jg\tanh(g/2)\). These terms contribute \(s^6(y_i-y_j)^2\) and \(s^4G^2+s^6[(y_i+y_j)G^2-G^4/12]\), respectively; the longitudinal term contributes \(-s^6G^2\).

On any retained row its exact height right side divided by \(s^4\) is \(S^2+2s\lambda GD+s^2\lambda^2G^2\), both within and across. Solve the resulting scalar quadratic (1) on its positive branch. Uniformly,
\[
 G=S+s\lambda D+s^2\left[
    \lambda^2\frac{S^2+D^2}{2S}-\frac{C_{ij}}{2S}
 \right]+O(s^3).
\tag{2}
\]
In deriving (2), \(S,D,C_{ij},\lambda\) are the **current** values (before taking their limits); bounded motion and the strictly positive limiting \(S\) suffice. For example insert \(G=S+s\lambda D+s^2 q\) into \(G^2(1-s^2\lambda^2)-2s\lambda GD-S^2+s^2C_{ij}=O(s^4)\), treating the actual bounded \(C_{ij}\) as the scalar coefficient during the expansion. Then \(q=\lambda^2(S^2+D^2)/(2S)-C_{ij}/(2S)\); the quadratic derivative is uniformly positive.

## Two opposite positive depths and a same-page zero buddy

Let \(A,O,B\) be ordered with limiting longitudes \(H,0,-K\), \(H,K>0\), and corresponding limiting scaled depths \(H,0,K\). Suppose \(O\) is on the same page as \(A\), and \(B\) on a different page; the three wires are retained. If \(O\) is instead on the same page as \(B\), reverse longitude and swap the names \(A,B\); this only changes the sign of \(\lambda\). Use (2) on the exact coordinate addition \(G_{AB}=G_{AO}+G_{OB}\). The zeroth and first order terms in \(S,D\) cancel identically at their **current** values:
\[
 (H_A+H_B)=(H_A-H_O)+(H_O+H_B),\qquad
 H_A-H_B=(H_A-H_O)+(H_O-H_B).
\]
Thus no uncomputed motion is needed. The difference of the \(\lambda^2\) terms after passage to the limit is \(-2HK\lambda^2/(H+K)\). For the \(C/(2S)\) terms, substitute limiting \(y_i=L+H_i\) in (1). Writing \(S_*=H+K\), the difference \(C_{AB}/(2S_*)-C_{AO}/(2H)-C_{OB}/(2K)\) is
\[
 HK-HK S_*/8-2HK/S_*=-\frac{HK}{8S_*}(S_*-4)^2.
\]
Consequently
\[
 \boxed{(H+K-4)^2=16\lambda^2.}
\tag{3}
\]
In particular the opposite-depth sum must hit one of the two levels \(4\pm4|\lambda|\). At zero tilt this is a double-root constraint, not a sign bracket.

## Two distinct positive same-side marks and an exterior zero buddy

Let \(A_2,A_1,O\) have limiting longitudes \(V,U,0\) and limiting depths \(V,U,0\), with \(V>U>0\). Suppose \(A_1,A_2\) are on the same page, \(O\) on a different page, and all three wires are retained. Apply (2) to \(G_{A_2O}-G_{A_1O}-G_{A_2A_1}=0\). At current values both first sums cancel exactly (because \(H_{A_2}>H_{A_1}\)), and in the limit the \(\lambda^2\) terms also cancel. For each of the three rows the limiting \(C/(2S)\) takes the form \((y_i+y_j)S/2-S^3/24\), since their limiting depth product in an exterior cross is zero and \((\Delta y)^2=S^2\). The linear-in-\(S\) part telescopes, but the cubic gives
\[
 -[V^3-U^3-(V-U)^3]/24=-VU(V-U)/8\ne0,
\]
a contradiction. Reflection gives the corresponding left-side statement.

## Prospect, not an existence statement

A remaining natural three-exterior-page assignment has one positive leading mark in each exterior page, with a zero-depth coarse buddy in that same page. Two positive marks on the same side have the only omitted cross wire; the third positive mark lies on the opposite side. If the opposite depth is \(K\) and the same-side depths are distinct \(H_1,H_2>0\), (3) requires
\[
 H_1+K=4-4|\lambda|,\qquad H_2+K=4+4|\lambda|,
\]
up to interchange. For \(0<|\lambda|<1\) and \(0<K<4-4|\lambda|\) both levels are viable, unlike the un-tilted double-root condition for distinct depths. This only calibrates the indicated nonzero three-mark cycle constraints; the fine separation of the three zero buddies and all remaining mixed equations must still be solved. Even the normalized leading model, not actual finite \(b\), is the present scope.


## The three-positive same-side-omitted roster nevertheless fails

The proposed roster above satisfies the necessary level equations but fails a different exact monotonicity test. Thus it is **not** an open candidate in this centered microscopic chart. Let \(A,B\) be the two positive-depth marks on the same negative side, on different pages, \(C\) the opposite positive mark, and \(O_A,O_B\) their own respective zero-depth buddies with limiting longitude zero. Suppose the only omitted row is \(AB\). In particular each buddy fully feeds to \(C\), and all four comparisons between \(A,B\) and the two buddies are retained.

In a fixed small rectangle around the two buddy coordinates \((X,H)=(0,0)\), the exact normalized cross residual for a feed to \(C\), written in \((X,H)\), converges in \(C^1\) to
\[
 (X_C-X)^2-(H_C+H)^2.
\]
The boundedness and \(C^1\) statement follow directly by differentiating (1)'s analytic power series and using \(y=H+L+s\lambda X\). In particular both partial derivatives tend to \(-2K\) as the two buddy points tend to \((0,0)\), with \(K=\lim H_C=\lim X_C>0\). Subtract their two exact zero residuals and use mean derivatives on the segment joining them:
\[
 X_{O_B}-X_{O_A}=-(1+o(1))(H_{O_B}-H_{O_A}).
\tag{4}
\]
If the depth difference is exactly zero, the longitude difference is exactly zero as well by the nonzero mean longitude derivative.

For an independent same-side reference \(A\) or \(B\), the hyperbolic normalized length profile \(\sqrt{s^{-4}R}\), evaluated against either buddy, has derivative \(+1+o(1)\) in the buddy's \(X\) and \(o(1)\) in its \(H\); its limiting longitude gap is positive. (This is the exact leading-model square-root profile, not an actual hyperbolic distance at positive transverse scale.) Thus for both references the difference “value to \(O_B\) minus value to \(O_A\)” has the same sign, namely minus the sign of \(H_{O_B}-H_{O_A}\) by (4), or both differences are zero.

But at \(A\), the squared book profile to \(O_B\) is the **cross** one and to \(O_A\) the **within** one. The difference of their squared zeroth height terms is
\[
 (H_A+H_{O_B})^2-(H_A-H_{O_A})^2
 =(H_{O_A}+H_{O_B})(2H_A+H_{O_B}-H_{O_A})>0 .
\]
The difference of their slope-dependent correction \(2s\lambda GD+s^2\lambda^2G^2\) is \(O(s)(|\Delta H|+|\Delta X|)=O(s)(H_{O_A}+H_{O_B})\) by (4). Notice that \(D=H_i-H_j\) is signed identically in the within and cross formulas, so this is a difference estimate and not an absolute \(O(s)\) loss. The summation of the two buddy depths is positive for strict open-page marks. Thus \(A\)'s actual difference has strictly positive sign. At \(B\) the within and cross roles reverse, making its difference strictly negative by the same calculation. This contradicts the common sign from the two exact profiles. The obstruction also handles equal folded coordinates of the two buddies (their book marks can still be on different pages), because the profile differences would then be zero while the book signs remain strict.

Only this three-positive roster with same-side missing cross is excluded here. The two-level gate (3) and the distinct-positive within-page cubic remain valid independent constraints; a microscopic candidate with two positive pages or a different singular scaling is not excluded by this last argument.
