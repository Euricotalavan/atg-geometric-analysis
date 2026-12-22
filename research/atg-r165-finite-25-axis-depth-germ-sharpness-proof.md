# R165 supplement: the opposite-sign finite family is sharp 25, not just a local partial match

For each sufficiently small positive \(p\) in the exact R165 axis-depth family, the individual fixed eight-site hyperbolic table has maximum 25 matching distances among all literal Euclidean books with at most four pages. Here an alternative placement may choose its spine incidences, page register, and omitted edges freely. This strengthens the earlier local statement about the chosen 25-wire branch. It does not bound matching counts for arbitrary other hyperbolic eight-site tables. The family furnishes infinitely many tables (its limit at \(p=0\) is collinear, whereas every physical member is noncollinear).

The boundary is the certified simple root of the axis-depth equations, at \(x_1=-1,x_7=-5\), \(h_i=pH_i\), with \(t=1/\lambda\) and positive normalized heights \(H_i\). To verify the guards of the exterior-cross matching criterion for actual \(p>0\), it is enough to compute leading coefficients that are uniformly separated from zero at this precise boundary point.

## Leading squared hyperbolic distances

Use \(d_i=\lambda-x_i>0\), \(A_i=-B_{i3}\) for \(i\ne3\), \(A_3=0\), so \(A_i=e^\lambda\sin(\theta_i/2)/p\) in the actual polar placement, and put \(x_8=\lambda,H_8=0\). Coordinates and normalized depths here are evaluated on the analytic family unless a subscript \(0\) indicates their boundary values. Define \(R_{ij}\) at \(p=0\) by the asymptotic identity
\[
d_{\mathbb H,p}(i,j)^2=(x_i(p)-x_j(p))^2+p^2 R_{ij}+o(p^2).
\]
For the retained ordinary pairs it is exactly \(R_{ij}=(H_i+s_{ij}H_j)^2\) at the boundary, with \(s_{ij}\) the actual same-/cross-page sign. For spine pairs \(R_{i8}=H_i^2\) and \(R_{ii}=0\). These equalities use the already proved exact retained wires, not comparison of an omitted distance with the book.

For an omitted pair of nonspine marks, use the cosine rule in the real polar placement:
\[
\cosh d_{\mathbb H,p}(i,j)=
\cosh(L_i-L_j)+2e^{-2\lambda}p^2\sinh L_i\sinh L_j\,(A_iC_j-A_jC_i)^2,
\]
where \(C_r=\sqrt{1-e^{-2\lambda}p^2A_r^2}\), \(L_r=\sqrt{d_r^2+p^2H_r^2}\). The squared radial difference is
\[
(L_i-L_j)^2=(x_i-x_j)^2+
p^2(d_i-d_j)(H_i^2/d_i-H_j^2/d_j)+o(p^2).
\]
Since \((\cosh\sqrt z)'=\operatorname{sinhc}(\sqrt z)/2\), the actual squared hyperbolic coefficient is
\[
R_{ij}=
(d_i-d_j)(H_i^2/d_i-H_j^2/d_j)
+\frac{e^{-(x_i+x_j)}(1-e^{-2d_i})(1-e^{-2d_j})(A_i-A_j)^2}
       {\operatorname{sinhc}(x_i-x_j)} .
\]
All quantities on the right are evaluated at the boundary. The factor \(e^{-(x_i+x_j)}(1-e^{-2d_i})(1-e^{-2d_j})\) is exactly \(4e^{-2\lambda}\sinh d_i\sinh d_j\). The expansion subtracts the longitudinal difference at the **same** \(p\), so it does not ignore the motion of \(x_i,x_j\) or \(\lambda\).

## Gram, three-anchor, and cross-product guards

For a quartet based at label \(i\), let \(X(p)\) be the column of the three longitude differences from \(i\), and let \(Q_{uv}=(R_{iu}+R_{iv}-R_{uv})/2\). Its candidate Euclidean Gram matrix has the exact form \(G(p)=X(p)X(p)^{\mathsf T}+p^2Q(p)\) for \(p>0\), with \(Q(p)\to Q\). The rank-one determinant identity gives
\[
p^{-4}\det G(p)
= X(p)^{\mathsf T}\operatorname{adj}(Q(p))X(p)+p^2\det Q(p)
\ \longrightarrow\
\det(Q+X_0X_0^{\mathsf T})-\det Q .
\]
This needs no invertibility assumption on \(Q\). The exact replay computes the rightmost expression on all 70 quartets inside the certified boundary root box. Exactly 65 have signed intervals with absolute lower bound \(>.1245\). The remaining five are the original anchor triple \(T=\{3,5,8\}\) with one exterior point; those are exactly planar in the real positive-depth family by the retained anchor geometry.

Area determinants of the reference folded plane triples divide by \(p\) directly: use the points \((x_i,\pm H_i)\), with the legitimate same arrow of signs (all exterior folded heights are negative, all anchor heights positive or zero). Absolute sign is unchanged if every sign in a triple is reversed. At the boundary these directed tests give either orientation with absolute lower \(>11.8\) for the anchor triangle, and \(>.0042\) for every exterior triple. For \(ij=17,26,47\), the limiting exterior product ratio from the matching criterion is
\[
\frac{d_{\mathbb H,p}(i,j)^2-|Z_i(p)-Z_j(p)|^2}{4h_i(p)h_j(p)}
\ \longrightarrow\
\frac{R_{ij}-(H_i-H_j)^2}{4H_iH_j}.
\]
The directed intervals for these three values are respectively
\[
(.3173,.3174),\qquad(1.0319,1.0320),\qquad(1.0017,1.0018).
\]
In particular every exterior cross mismatch persists for all sufficiently small \(p>0\). Note the \(47\) ratio is above 1 here, but below 1 in the main R164 table.

All strict leading signs therefore give the literal geometric hypotheses of the guarded exterior-cross criterion for each sufficiently small positive member. Its bad cross set consists of the three edges \(17,26,47\), not contained in any two-edge matching. Even an alternate realization of 26 with arbitrary spine assignment and omissions is impossible. The constructed 25-wire realization supplies equality. The same conclusion persists under a sufficiently small common perturbation of the \(x_7\) parameter of the local smooth chart; no explicit width for \(p\) or that perturbation is asserted.

The standalone supplement \(\texttt{atg-r165-finite-25-axis-depth-germ-sharpness-q54.mjs}\) repeats the exact boundary contraction and then verifies the leading Gram, area, and product intervals with directed fixed-point arithmetic. No high-order cancellation is estimated by a numerical \(p\)-sample.
