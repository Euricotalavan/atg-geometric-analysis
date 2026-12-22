# A six-site rank-two obstruction to the quadric test, with an exact positive price

There are unscaled H³ six-site tables for which every five-label face passes the PSD quadric-level certificate but the whole table does not. The obstruction is genuinely \(4+2\) in the semidefinite dual, not a dominant single label. Nevertheless a finite product of genuine hyperbolic books prices this whole six-site family (for all sufficiently large tetrahedral radius), including a selected complete axis. This distinguishes two existing sufficient compilers; it is no universal six-site theorem.

## 1. The actual Lorentz configuration and exact PSD obstruction

Let \(B_1,\ldots,B_4\) be the future hyperboloid representatives at a common positive radius in four regular-tetrahedron directions about O. Put \(g>1\) for their common pairwise hyperbolic cosine; any \(g>1\) occurs by choosing the radius since \(g=1+\frac43\sinh^2 R\). In their basis the Lorentz Gram is \(G=(g-1)I_4-g\mathbf1\mathbf1^{\mathsf T}\), which has index one and is nonsingular. Fix \(\kappa=51/100\), set
\[
 \rho^2=\frac{1+(g-1)\kappa^2}{3g+1},\quad a_+=(\kappa+\rho)/2,\quad a_-=(\kappa-\rho)/2
\]
with \(0<\rho<\kappa\) for sufficiently large g. Use two further true points \(V=\sum_i v_i B_i,\ W=\sum_i w_i B_i\), with
\[
 v=(a_+,a_+,-a_-,-a_-),\qquad
 w=(a_+,-a_-,a_+,-a_-).
\]
Their squared Euclidean coefficient norms are \(\kappa^2+\rho^2\), their coefficient inner product \(\rho^2\), and their sums are \(2\rho>0\). Hence \(v^{\mathsf T}Gv=w^{\mathsf T}Gw=-1\); time coordinates are positive because all four \(B_i\) have the same positive time coordinate. Their mutual hyperbolic cosine is \(D_g=1+(g-1)\kappa^2\).

The exact dual witness in this basis is
\[
               \tfrac14 I_4-\tfrac12(vv^{\mathsf T}+ww^{\mathsf T})\succ0.
\]
Indeed the largest eigenvalue of the removed rank-two term is \((\kappa^2+2\rho^2)/2\), strictly below \(1/4\) for all sufficiently large g: \(2(\kappa^2+2\rho^2)\to (10/3)\kappa^2<1\). This witness is congruent in original physical Lorentz coordinates to the zero-sum combination \(\frac14\sum B_iB_i^{\mathsf T}-\frac12(VV^{\mathsf T}+WW^{\mathsf T})\). It prevents any common nonzero PSD level by the [finite semidefinite alternative](R190-unscaled-five-site-lorentz-circuit-quadric-test.md).

In contrast none of the six is in the strict absolute convex hull of the other five. For each \(B_i\) use its coordinate functional in the B basis: its value is 1 on \(B_i\), less than 1 in absolute value on all other labels. For V use the coefficient sign functional \((1,1,-1,-1)\), of value \(2\kappa>1\) on V, zero on W, and absolute value 1 on each \(B_i\). For W use its analogous functional. Hence no five-label face can have a strictly dominant coefficient (the dominant label would belong to the strict absolute convex hull of the other four labels). Every five-face spans: removing V or W leaves the four B's; removing \(B_i\) leaves three independent B's and V with nonzero \(i\)-coordinate. The exact five-site PSD alternative therefore prices every face by a quadric; no relative compatibility across those independently chosen face prices is claimed.

## 2. One true finite book product prices all six

Choose the actual complete axis through V and W. In its Lorentz Fermi frame use the unit timelike vector \((V+W)/\sqrt{2(1+D_g)}\) and spacelike direction \((V-W)/\sqrt{2(D_g-1)}\). Let \(r_i,z_i\) be the true transverse radii and feet of the four \(B_i\)'s. The normalized book separation entries below are those of the [R188 exact fixed-axis criterion](R188-entire-axis-and-transverse-rosters-by-hyperbolic-book-products.md). Since \(V-W=\kappa(B_2-B_3)\), the projected normal vectors of \(B_2,B_3\) are equal, so \(W_{23}=0\). The tetrahedral reflection interchanging \(B_2,B_3\) fixes \(B_1,B_4\) and interchanges V and W; therefore both repeated rows agree exactly, \(W_{12}=W_{13}\) and \(W_{42}=W_{43}\). It suffices to check the three-coordinate partition test after merging labels 2 and 3.

The coordinates of \(B_i\) in the displayed actual Fermi frame are \((\cosh r_i\cosh z_i,\cosh r_i\sinh z_i)\). Pair their Lorentz representations directly with those two axes; using \(\rho\to\kappa/\sqrt3\) gives
\[
 z_1=z_4=0,\quad
 \cosh r_1/\sqrt g\to k_1=(\sqrt3-1)/\sqrt2,\quad
 \cosh r_4/\sqrt g\to k_4=(\sqrt3+1)/\sqrt2,
 \quad
 \cosh r_2/\sqrt g\to1,\quad \cosh z_2\to C=\sqrt{3/2}.
\]
For clarity the time numerators for \(B_1,B_4\) are \(4g\rho-2(g-1)a_+\) and \(4g\rho+2(g-1)a_-\), respectively, divided by \(\sqrt{2(1+D_g)}\). For \(B_2\) the time numerator \((3g+1)\rho\) has that same denominator, and the absolute spatial component is \(\sqrt{(g-1)/2}\). These give all the stated limits, with \(k_1k_4=1\).

For \(i=1,4\) paired with \(B_2\), the Fermi lower and upper hyperbolic cosines divided by g tend respectively to \(k_i(C-1)\) and \(k_i(C+1)\); the target cosine equals g. Using \((\operatorname{arcosh}(gA+o(g)))^2=(\log(2g))^2+2\log(2g)\log A+o(\log g)\) for \(A>0\),
\[
 W_{i2}\to \frac{\log(1/(k_i(C-1)))}{\log((C+1)/(C-1))}.
\]
These two limits are strictly in \((0,1)\): \(C+1>k_4\) and \(C-1<k_1\), and \(k_1k_4=1\). Their sum is strictly above one because \(C^2-1=1/2<1\), comparing \(\log((C-1)^{-2})\) to the positive denominator. Meanwhile \(W_{14}\to1\): their foot is common, their radial difference bounded, and their upper opposite-side squared distance and target squared distance both equal \(\log^2 g+O(\log g)\). Hence for sufficiently large g the reduced triple obeys all three strict triangle inequalities and lies in \([0,1]^3\). Apply its exact partition criterion and duplicate its merged label at the actual different foot of \(B_3\). This gives exactly the four-label normalized table. The already audited R188/R187 genuine finite book-product price therefore gives the entire original fixed-scale six-site table with the chosen axis, not merely the separately priced five-label faces.


**Review status.** Analytic proof checked with explicit stated scope and assumptions; not Lean-formalized.
