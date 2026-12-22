# Exact axial extrusion, a positive unit tripod capacity, and a seven-site product obstruction

Fix one field and one actual jointly priced metric product \((Y,d_Y)\times_2\mathbb R\). For the application take the genuine Euclidean book \(T_3\times_2\mathbb R\) from R135, over any fixed field for which that construction's hypotheses are verified. None of the assertions averages spectral points or assumes that the class of spectral spaces is closed under metric products. The extrusion identity holds once the product is actually priced.

## 1. Translation invariance and extrusion for a genuinely priced product

For a finite placement \(A\), write \(A+h\) for its vertical translate and \(W(A)\) for the binary diagonal's **physical** price. For every fixed nonzero array, translate all its legs simultaneously. The resulting price is convex in the translation parameter by [EGT Proposition 3.3 and Corollary 3.4, pp. 15–17](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=15), since each leg moves along its actual vertical geodesic. This price is bounded above on the entire real line by moving all legs from any one leg's position through wires: all the relevant distances are independent of the common translation. Hence it is constant. This is a property of the one given full price, not a symmetrization of different prices.

For every finite nonempty \(A\) and \(h\in\mathbb R\),
\[
 W(A\cup(A+h))=W(A)+|h|. \tag{1}
\]
In particular \(A\) need not lie in one horizontal slice.

For the upper bound, set \(f(h)=W(A\cup(A+h))\). This is convex by moving the translated copy's legs while fixing the original ones (retain two slots when some labels coincide). Also \(f(R)\le 2W(A)+|R|\): join independent common diagonals on \(A\) and \(A+R\) by one binary wire between a corresponding pair and equate its label at those two endpoints. For \(h>0\), \(R>h\), convexity between \(0,R\), \(f(0)=W(A)\), and the upper at \(R\) give \(f(h)\le W(A)+h+hW(A)/R\). Let \(R\to\infty\); the negative direction is identical.

For the lower, let \(U_j=\bigcup_{k=0}^j(A+kh)\). The overlap of \(U_{j-1}\) and \((A+(j-1)h)\cup(A+jh)\) contains \(A+(j-1)h\). Diagonal submodularity for intersecting sets [EGT Proposition 5.2, p.25](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=25) and translation invariance give \(W(U_j)\le W(U_{j-1})+f(h)-W(A)\). A point of \(A\) and its translate by \(jh\) give \(W(U_j)\ge j|h|\) by restriction to their binary wire. Divide by \(j\) and send \(j\to\infty\). This proves (1) with the actual physical scale. The use of an entire axial line is essential for this proof.

## 2. Explicit capacity witness using the whole tripod label

Choose \(O=(o,0)\), \(X_i=(x_i,0)\) on the three distinct branches of \(T_3\), with radii \(r_i>0\), \(S=\{O,X_1,X_2,X_3\}\), and \(V=(o,h)\) for \(h>0\). Let \(X_i^h=(x_i,h)\). Every
\[
 P_i=\{O,X_i,V,X_i^h\}
\]
lies in an actual Euclidean page, a rectangle of side lengths \(r_i,h\). By [EGT Theorem 5.3, pp. 25–26](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=25), \(W(P_i)=r_i+h\) while
\[
 W(\{O,X_i,V\})=\tfrac12(r_i+h+\sqrt{r_i^2+h^2}).
\]
Apply submodularity, successively adjoining \(P_i\) to \(S\cup\{V\}\), using the displayed triangle already in the intersection at each step. The final union is \(S\cup(S+h)\). Therefore (1) yields
\[
 W(S\cup\{V\})-W(S)\ \ge\ 
 h-\frac12\sum_{i=1}^{3}\bigl(r_i+h-\sqrt{r_i^2+h^2}\bigr). \tag{2}
\]
Every width here belongs to the same old price. In [Chessa v1 Theorem 1 and (14), pp. 4–5, 10](https://hexagonmath.org/pdf/2612.04680v1#page=4), the literal two-tag family \(v_1=e_1,v_2=e_2\) at \(V\) is the diagonal on \(S\cup\{V\}\); its normalized gain is exactly \(W(S\cup\{V\})-W(S)\), with the whole \(W(S)\) baseline, not a line-segment restriction. Nonnegativity and the route through \(O\) then give
\[
 \max\left(0,h-\tfrac12\sum_i(r_i+h-\sqrt{r_i^2+h^2})\right)
 \ \le M_V(S)\le h.
\]
At \(r_1=r_2=r_3=h=1\) this is
\[
 M_V(S)\ \ge \ \tfrac32\sqrt2-2 \ > .1213. \tag{3}
\]
This does not assert saturation or vanishing deficit; in particular substituting equal small transverse radii estimates a deficit of order the radii, not the smaller order needed for the tripod product.

## 3. A jointly priced seven-site table not in any tree times a line

Use the R182 relative coincident-end construction (independent permutations for the three copied tip factors and the R135 balanced complete-graph lower product) with \(m=3\). The designated physical site at which every copied tip folds is the same \(V\); the entire shared tag remains on \(S\). Preserve the full pure restrictions and select the single product of all three copied tip-pair wires. There are no separate opposite-outside wires or assumptions about distinct-endpoint additivity. With \(V_1,V_2,V_3\) the three selected tip copies, the **21** entries are
\[
 d(O,X_i)=d(O,V_j)=1,\qquad
 d(X_i,X_k)=2,\qquad
 d(X_i,V_j)=\sqrt2,\qquad
 d(V_j,V_k)=2M_V(S)\quad (j\ne k).
\]
Counts are \(6+3+9+3\). The same fixed finite field and one joint physical price are used. Formula (3) makes the six noncenter labels distinct and the last entries \(> .2426\). Extra labels from the preserved host may be dropped.

Here is an exact obstruction to even approximating this marked table in \(\ell^2\)-products \(T\times\mathbb R\) of **arbitrary real trees**, not just homogeneous stars. For the exact table translate the axial coordinate of \(O\) to zero. Write \(s_i=d_T(o,x_i)\) and \(z_i\) for the axial coordinate. The triangle bound \(d_T(x_i,x_j)\le s_i+s_j\) gives
\[
 4=d(X_i,X_j)^2\le(s_i+s_j)^2+(z_i-z_j)^2
   =4-(s_i-s_j)^2-(z_i+z_j)^2 .
\]
Thus \(z_1=z_2=z_3=0\) and the three transverse branches meet only at the basepoint \(o\). For any \(V_j\), write its tree depth as \(s\) and axial coordinate as \(z\). At least one of the three routes from \(x_i\) to its tree coordinate goes through \(o\), so its mixed squared distance is \((1+s)^2+z^2=2+2s\). It must be 2. Thus each \(V_j\) lies on the axis at \(z=\pm1\). Two have the same sign, contradicting (3).

For an explicit stable version allow absolute error \(\epsilon=10^{-4}\) in every marked distance. Write \(\rho_i^2=s_i^2+z_i^2\). The same parallelogram estimate gives
\[
 (s_i-s_j)^2+(z_i+z_j)^2
 \le 4(1+\epsilon)^2-(2-\epsilon)^2=12\epsilon+3\epsilon^2<.035^2.
\]
Taking the three pair sums yields \(|z_i|<.0525\) and hence \(s_i>.9985\). If \(g_{ij}=s_i+s_j-d_T(x_i,x_j)\ge0\), compare the same two squared distances to obtain
\[
 g_{ij}\bigl(s_i+s_j+d_T(x_i,x_j)\bigr)\le 12\epsilon+3\epsilon^2.
\]
Consequently the tree Gromov product \((x_1\mid x_2)_o=g_{12}/2<.000301\). For any \(V\) of the three Y labels, the real-tree common-prefix inequality chooses \(i=1\) or \(2\) with \(G=(x_i\mid v)_o<.000301\). Its depth \(s\) and axial coordinate \(z\) satisfy \(\rho_V^2=s^2+z^2\), whence
\[
 2s_i s
 =d(X_i,V)^2-\rho_i^2-\rho_V^2+4G(s_i+s-G)+2z_i z.
\]
Use \(d(X_i,V)\le\sqrt2+\epsilon\), \(\rho_i,\rho_V\ge1-\epsilon\), \(s_i+s\le2+2\epsilon\), \(|z|\le1+\epsilon\), and \(s_i>.9985\):
\[
 s < \frac{7\epsilon+8(1+\epsilon)\cdot.000301+.105(1+\epsilon)}{1.997}<.055.
\]
Thus \(.9983<|z|\le1.0001\). Among three such labels two have the same sign, so their true product distance is at most \(\sqrt{.11^2+.0018^2}<.112\), whereas the selected table requires a distance \(>.2426-\epsilon>.2425\). The contradiction proves the quantitative separation. All decimal guard comparisons are immediate by squaring positives and rational arithmetic; for example \(\sqrt2>1.4142\).

**Scope.** The extraction used here is only the coincident-wire relative construction on a genuine old book. This produces a seven-label spectral metric outside the entire class of tree times line products but does **not** settle \(T_3\times_2 T_3\), the full value of \(M_V(S)\), or any arbitrary product rule.
