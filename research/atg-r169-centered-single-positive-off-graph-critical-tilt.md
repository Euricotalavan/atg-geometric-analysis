# R169: the remaining single-positive feeder mask requires critical tilt

Use the centered common-sign normalized-leading microscopic chart of R168, \(s=a^{-1/2}\), \(x_i=sX_i\), \(Y_i=1+s^2y_i\), \(\lambda=a\nu\), \(H_i=a h_i\), \(L=a(\ell-1)\), \(y_i=H_i+L+s\lambda X_i\). These variables are bounded along a sequence, and we take their limits where appropriate. All marks are distinct and strictly in their stipulated open pages. Suppose one exterior page has a sole positive limiting depth \(K>0\) (and its own zero buddy), and the other two pages are all-zero in leading depth. R169's preceding reduction leaves only one possible omission: from this positive feeder to one of the four outside zeros. We prove that even this last roster requires \(\lvert\lambda\rvert\to1\), \(K\to8\). No sufficiency or actual finite-\(b\) implication is asserted.

Orient the positive feeder to the left. The two marks of the outside page with both feeder edges retained have current depths \(0<a_0<b_0\); here \(a_0,b_0\) are buddy depths, not the anchor half-length \(a\). Both lie on the exact local cross graph \(X=X(x)\) from the positive feeder, with depth parameter \(x\). The third exterior page has depth \(c>0\) on this graph and \(z>0\) at the mark with missing feeder. Its within equation and all other outside crosses are retained. To avoid notation ambiguity, \(\lambda,K,L\) in formulas for current graphs denote the current values, before taking limits.

## The graph buddy is shallower than the intact pair

Use \(\Lambda\) on the positive feeder graph, as in R168. The outside \(c\) feeds to the intact pair \(a_0,b_0\), so it cannot be between (the between-buddy bound), equal to either (positive cross sum), or above both (the \(F_x\ge4/c\) argument in R169's preceding note). Thus \(c<a_0\). Moreover \(\Lambda(a_0,b_0)=0\) and the retained cross \(a_0c\) give
\[
 4a_0c/(a_0-c)^2=\Lambda(a_0,c)\le Cs^2(b_0-c),
 \qquad c=O(s^2 a_0b_0).
\tag{1}
\]
The last follows using \((a_0-c)^2<a_0^2\). In particular \(c=o(a_0)\). The same exact within pair implies \(K=4\pm4|\lambda|\) at the limit by the preceding graph defect theorem, so the limiting positive \(K\) fixes one of those levels.

## Relative expansion of the two cross roots

For each source on the graph at depth \(x>0\), define \(L_x(z),R_x(z)\) to be the left and right folded longitudes of a target at depth \(z\ge0\) whose cross row to the source is exact. In this paragraph \(L_x(z)\) is a longitude, distinct from the height offset \(L\). Write \(S=x+z>0\), \(D=x-z\). Both exact branches exist locally, have gap \(\rho\asymp S\), and satisfy uniformly near the zero state
\[
 \partial_z L_x(z)=-1+O(s),\quad \partial_z R_x(z)=1+O(s),
 \quad \partial_x R_x(z)=2+O(s).
\tag{2}
\]
More precisely the left gap has the expansion
\[
 L_x(z)=X(x)-S-s\lambda D-s^2 Q(x,z)+s^3 S E_s(S,d,x),
 \quad d=(x-z)/S,
\tag{3}
\]
where
\[
 Q(x,z)=(\lambda^2-L)S-\tfrac12 S^2+S^3/24
                 +2(1-\lambda^2)\frac{xz}{S},
\]
and \(E_s\) has bounded derivatives through order two in its displayed quantities on the required compact parameter box, including \(S=0,\ |d|\le1\). The right gap has the same type of smooth relative expansion (only its leading term is needed).

For clarity, this is a **relative** remainder, not an absolute small error divided by vanishing depths. In the exact residual, substitute \(G=\rho S\), \(x=S(1+d)/2,z=S(1-d)/2\), and \(y_i-y_j=S(d+s\lambda\rho)\) for the ordered left-cross gap. Divide by \(S^2\). The exact \(R/s^4\) expression extends smoothly under this division: the longitudinal and squared transverse differences factor the coordinate differences, and \(g\tanh(g/2)\) factors \(g^2\), as in the previous microscopic proofs. At \(s=0\) the resulting equation is \(\rho^2-1=0\), and its positive root has nonzero derivative \(2\) uniformly on this box. Its order-\(s\) term is \(\lambda d\); the order-\(s^2\) term follows by inserting the explicit \(C_{ij}\) of the preceding expansion into the scalar quadratic. Multiplying back by \(S\) yields \(Q\) as displayed, since \(y_i-y_j=x-z\) at \(s=0\) and the cross defect \((x-z)^2-S^2=-4xz\). The uniform higher derivative bounds follow from smooth implicit solution in \((S,d,x)\) (the source coordinate \(X(x)\) is smooth with bounded derivatives), and the exponentially small anchor tails remain smooth. This also proves (2), since one derivative of \(S E(S,d,x)\) is bounded uniformly even at small \(S\).

All exact cross rows here use one of these two branches: the relative metric equation forces \(|G|\asymp S\) and then \(|G|/S\to1\) from the leading \(G^2\) term and uniformly small remainder. In particular an exact row cannot have zero folded gap. Two right roots for a common \(z\) are incompatible by \(\partial_xR_x>0\). The mixed orientation \(R_{a_0}(z)=L_{b_0}(z)\) is also impossible. Evaluate first at \(z=a_0\). The own right root lies \(2a_0(1+O(s))\) to the right of \(X(a_0)\). The left cross root from \(b_0\) lies at least \(c_*a_0\) farther left than \(X(a_0)\): replacing the exact within \(a_0b_0\) by a cross adds \(4a_0b_0\) to the squared book target, and the residual derivative in its positive gap is bounded above by \(C(a_0+b_0)\) between the two roots. The cross gap is larger: if \(a_0\le b_0/2\), the within gap is comparable to \(a_0+b_0\) and the residual is strictly increasing on that gap range; if \(a_0>b_0/2\), the within and cross gaps already satisfy \(G_{\rm within}=(b_0-a_0)(1+O(s))< (a_0+b_0)(1+O(s))=G_{\rm cross}\) by a fixed factor. Thus at \(z=a_0\) the separation \(R_{a_0}-L_{b_0}\) is at least \((2+c_*+O(s))a_0\). Its \(z\) derivative is \(2+O(s)>0\), so even at \(z=0\) the separation remains positive. The other mixed orientation is impossible by ordered longitudes \(X(a_0)<X(b_0)\) and positivity of the gaps. Hence the off-graph mark must use the **left** branches from both \(a_0,b_0\). The on-graph mark of depth \(c<a_0\) uses both left branches as well, since the positive-feeder graph is strictly increasing.

If \(z=c\), those two physical same-page marks have identical longitude from the left branch and the same depth, hence coincide. Therefore \(z\ne c\). The exact equations assert equality of the two left roots at both target depths \(c,z\). In particular their rectangular cross difference in \(x\in[a_0,b_0]\), target depth between \(c,z\), is zero.

## Critical tilt

Differentiating (3) with one derivative in each variable gives the uniform expression
\[
 \frac{\partial_x\partial_z L_x(z)}{s^2}
 =1-S/4-4(1-\lambda^2)\frac{xz}{S^3}
   +O(s)\left(1+\frac{xz}{S^3}\right).
\tag{4}
\]
For the remainder bound, for any uniformly \(C^2\) function \(E(S,d,x)\), first differentiate \(S E\) in \(z\) to get \(E+SE_S-(1+d)E_d\). The only potentially unbounded mixed term in differentiating next in \(x\) is \(-(1-d^2)E_{dd}/S=-4xz E_{dd}/S^3\); all other terms remain bounded. Thus (4) is relative even when the rectangle is arbitrarily thin or the buddy depths are highly unequal.

If \(|\lambda|>1\) at the limit, (4) is strictly positive near the four zero marks, contrary to their zero rectangle difference. If \(|\lambda|<1\), integrate (4) instead to bound the rectangle average of \(xz/S^3\) by a uniform constant. The explicit mixed divided difference of \(xz/(x+z)\), whose mixed derivative is \(2xz/S^3\), is
\[
 \frac{a_0b_0(z+c)+(a_0+b_0)zc}
 {(a_0+z)(b_0+z)(a_0+c)(b_0+c)} .
\tag{5}
\]
Because (1) gives \(c=o(a_0)\), this average cannot stay bounded if \(z\ge\delta a_0\) for any fixed \(\delta>0\): its lower bound from the first numerator term is \((1-o(1))z/[(a_0+z)(b_0+z)]\to\infty\). Thus \(z=o(a_0)\), as is \(c\).

Now compare the two third-page marks' retained **within** row to their left-root graph from depth \(a_0\). On the target interval between \(c,z=o(a_0)\), (3) gives
\[
 -\partial_z L_{a_0}(z)
 =1-s\lambda+s^2[\lambda^2-L+2(1-\lambda^2)+o(1)],
\]
using \(\partial_z Q=\lambda^2-L-S+S^2/8+2(1-\lambda^2)x^2/S^2\) and \(x/(x+z)\to1\). Their actual folded gap divided by their depth gap is therefore this same expression by mean value. However their exact within row requires the expression
\[
 1-s\lambda+s^2[\lambda^2-L+o(1)] .
\]
For verification, order the pair in longitude: its depth difference is the negative of its positive absolute depth gap because the left graph is decreasing. Apply (2) of the preceding microscopic tilt note after factoring this gap; the \(C/(2S)\) term divided by this depth gap tends to \(L\), since both current depths and normalized folded longitudes' separation tend to zero, and \(y_i,y_j\to L\). The relative analytic expansion after division by the depth gap is valid as in (3), not an absolute error. The two expressions contradict a limiting \(2(1-\lambda^2)>0\).

Hence the only remaining tilt in this one-positive, omitted-exterior-feed centered roster is \(|\lambda|=1\) at the limit. Its positive feeder depth must then be \(K=8\), since \(4-4|\lambda|=0\) is not positive. The crucial signed term in (4) vanishes at this limit and the preceding argument does not decide whether a still finer tuning \(\lambda\to\pm1,\ K\to8\) works.


## Exact diagonal-root refinement closes the critical remainder of this roster

The \(|\lambda|\to1,K\to8\) remainder is also impossible, by a sharper comparison that shares the **exact** singular curvature of the zero-meeting branch. Retain all assumptions, notation and deductions above. The positive feeder's within graph \(X^{\rm w}(u)\) near zero is smooth, decreases with the depth \(u\) at derivative \(-1+O(s)\), and meets its cross graph \(X^{\rm cr}(x)=X(x)\) at depth zero at a common folded point \(X_*\). These follow by the positive-gap within/cross quadratic and its uniform nonvanishing derivative, since at zero depth the two right sides agree exactly. Label \(U\) the feeder's own zero buddy (current depth \(u>0\)), at \(X^{\rm w}(u)\).

For two variable zero-depth-near points separated by \(G=\rho S>0\), \(D=dS\), let \(\rho_*(d)\) denote the exact positive root of the divided cross equation at \(S=0\) based at \(X_*,H=0\), with \(d\in[-1,1]\). The normalized quadratic part of \(R/s^4\), as a function of the two coordinate differences \(G,D\) at that point, is \(A_0 G^2+2B_0 GD+C_0D^2\). Such a quadratic part exists because the exact smooth symmetric expression vanishes with first derivatives on the diagonal. Subtracting the book target gives
\[
 A\rho^2+2B d\rho+C d^2=1,\qquad A=A_0-s^2\lambda^2>0,\quad
 B=B_0-s\lambda,\quad C=C_0.
\]
Here \(A\to1,\ B,C\to0\), by the established centered expansion. Thus with \(\mathcal D=B^2-AC\),
\[
 \rho_*(d)=\frac{-Bd+\sqrt{A+\mathcal D d^2}}{A},\qquad
 \rho_*''(d)=\frac{\mathcal D}{(A+\mathcal D d^2)^{3/2}}.
\tag{6}
\]
In particular \(\rho_*''\) has one constant sign in all directions.

Two exact root families have precisely this same diagonal root:

* The left root \(L_x(z)\) from a source on \(X^{\rm cr}(x)\) to the left target of depth \(z\), where \(S=x+z,\ d=(x-z)/S\).
* The right root \(R_u^{\rm w}(z)\) from a source on \(X^{\rm w}(u)\) to the right target of depth \(z\), where \(S=u+z,\ d=(z-u)/S\).

In each case write the positive gap as \(S\rho(S,d)\), with all physical chart parameters held fixed. At \(S=0\) both source graph germs start at the same point \(X_*,H=0\); the normalized divided quadratic therefore gives \(\rho(0,d)=\rho_*(d)\) identically in \(d\) for every current \(s\). From the exact smooth implicit expansion of (3) in \((S,d)\) we now get the sharper shared expansion
\[
 S\rho(S,d)
  =S\rho_*(d)+s^2(-S^2/2+S^3/24)+O(s^3 S^2).
\tag{7}
\]
To verify it, before subtraction the order-\(s^2\) coefficient in \(\rho\) is
\[
 \lambda^2-L-S/2+S^2/24+(1-\lambda^2)(1-d^2)/2,
\]
for either family, by the same \(Q/S\) calculation. Only \(-S/2+S^2/24\) survives subtracting the coefficient at \(S=0\). The smooth \(O(s^3)\) remainder difference is \(O(s^3 S)\) in \((S,d)\) after factoring the \(S\), with bounded derivatives through order two by uniform implicit smoothness in one higher derivative order. Thus after multiplication by \(S\) the remainder in (7) has the stated form. In physical \(x,z\) variables its mixed derivative is \(O(s^3)\); in \(u,z\) its \(z\)-second derivative is \(O(s^3)\). This follows by differentiating \(S^2 E_s(S,d)\), since derivatives of \(d\) have size \(O(S^{-1})\) and second derivatives \(O(S^{-2})\). In particular no residual \(O(s^3/S)\) term has been discarded.

For the left root, \(L_x(z)=X^{\rm cr}(x)-S\rho\). Its mixed derivative by (7) is
\[
 \partial_x\partial_z L_x(z)
 =\frac{4xz}{S^3}\rho_*''(d)+s^2(1-S/4)+O(s^3).
\tag{8}
\]
The exact left-root rectangle already proved in this note has zero mixed difference. If \(\mathcal D\ge0\), (6) and (8) make that mixed derivative strictly positive throughout the small positive rectangle, contradiction. Thus \(\mathcal D<0\) for each sufficiently small actual parameter tuple.

For the right root from the within graph, \(R_u^{\rm w}(z)=X^{\rm w}(u)+S\rho\), holding current \(u\) fixed when differentiating. This time
\[
 \partial_z^2 R_u^{\rm w}(z)
  =\frac{4u^2}{S^3}\rho_*''(d)+s^2(-1+S/4)+O(s^3)<0
\tag{9}
\]
for all sufficiently small positive depths, by the same exact sign \(\mathcal D<0\). The positive feeder's cross graph has second derivative divided by \(s^2\) tending near zero to \(Q_K''(0)=-1+K/4-4(1-\lambda^2)/K=1\) at the necessary critical limit. Hence it is strictly convex there. The three A-fed zero marks of depths \(c<a_0<b_0\) all lie to the right of \(U\), since \(X^{\rm w}(u)<X_*<X^{\rm cr}(c),X^{\rm cr}(a_0),X^{\rm cr}(b_0)\) by graph monotonicity. Their retained exact crosses to \(U\) give three distinct zeros of \(X^{\rm cr}(z)-R_u^{\rm w}(z)\), which is strictly convex by (9). This is impossible.

Thus **the entire centered one-positive-singleton roster is excluded**, including the critical limit within this typed normalized-leading scale. No conclusion is drawn about a page with two positives at a shared leading state, alternative relative scale order, all depths at a smaller scale, or other finite configurations.
