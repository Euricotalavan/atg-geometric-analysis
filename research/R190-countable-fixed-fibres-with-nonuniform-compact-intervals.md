# Countably many fixed normal fibres with nonuniform compact interval lengths

**Theorem.** In curvature −1 H³, fix a finite or countable family of locally isolated bearings about a point in the common base H²: each bearing makes a positive angle with the rest, with no uniform angular minimum. Prescribe any finite \(T_i\ge1\) for each bearing (the list \(T_i\) may be unbounded) and any compact signed normal interval contained in \([-T_i,T_i]\). There exist independently finite lower radial thresholds \(R_i^*\) so that for every choice \(R_i\ge R_i^*\) the entire union of the prescribed compact normal intervals at those **fixed** feet has one compatible fixed-field price for the actual ambient H³ metric. No whole unbounded normal line at a fixed foot, no dense H³ chart, and no uniform radial threshold are asserted.

We extend the independently audited countable Crofton/hinge proof, with explicit unequal-interval weights controlling every finite submenu uniformly. It suffices to treat the entire centered intervals \(I_i=[-T_i,T_i]\).

## 1. Per-foot data and per-pair quantitative bounds

For each group use the earlier true hinge law \(\nu_i\) on \(I_i\) and its two isolated outer atoms, \(S_i=(1+\tanh T_i)/2,\ v_i=1-S_i^2>0\), \(F_i(\tau,t)=S_i|\tau-t|\), \(E F_i=A(t)-b_i\), \(A(t)=\log\cosh t\). Its signed hinge inverse constant \(C_{L,i}=\max(\cosh^2T_i,2/(1-\tanh T_i))\) and hinge supremum \(H_i=2T_i+1\) are as in the explicit finite threshold proof. Use a bounded centered interval extension \(\mathscr E_i\) with equal centering values on the two outer atoms. Its norm is at most the earlier left/right asymmetric bound, depending only on \(T_i\).

Fix \(K=1\) (any fixed positive K works). Put
\[
 \bar z_i=b_i-K/2,\qquad g_i(t)=A(t)-1-b_i+K .
\]
Choose a fixed finite \(W_i\ge1\) dominating \(v_i^{-1/2},H_i,|b_i|,|\bar z_i|,\|\mathscr E_i\|,\|\mathscr E_i g_i\|_\infty\), and \(1+T_i\). Enlarge constants below freely by fixed numerical factors, not by the size of a menu.

At target radii \(R_i,R_j\) let \(d=d_{ij}\) be their exact base distance. For \(d\ge4\) the elementary Cauchy-disk proof of the explicit threshold works on unequal rectangles: with \(L_{ij}=4\cdot16^4[10(T_i+T_j)+35]\), the target mixed squared distance minus \((d+A(t)+A(s))^2\), and all partial derivatives up to two in each variable on the rectangle, have absolute bound \(L_{ij}(d+1)e^{-d}\). Indeed the same disks of radius \(1/16\) give \(|D-(d+A(t)+A(s))|\le5e^{-d}\), \(|A(t)|\le T_i+1,\ |A(s)|\le T_j+1\), and \(2!2!16^4\) for the worst Cauchy derivative; the displayed constant bounds the product. Thus the pair density correction \(q_{ij}\) with respect to \(\nu_i\otimes \nu_j\) has zero marginals and relative sup norm at most
\[
 E_{ij}=\tfrac12 C_{L,i} C_{L,j}L_{ij}(d+1)e^{-d}.
\]
Write \(Q_{ij}f(t)=\int q_{ij}(t,\tau) f(\tau)\,d\nu_j(\tau)\) on \(\Omega_i\); then \(\|Q_{ij}\|\le E_{ij}\), and the transpose convention supplies \(Q_{ji}\) with the same bound. Once the prefix law below is included, the ordered conditional equation after subtracting \(\bar z_i+\bar z_j\) has right side \(g_i(t)+r_{ij}(t)\), where
\[
 \|r_{ij}\|_\infty\le
 \tfrac12\cosh^2 T_i\, L_{ij}(d+1)e^{-d}+H_j E_{ij}.
 \tag{1}
\]
This is precisely the squared-error quotient by \(2A''(t)\), plus the conditional expectation error of \(F_j(\tau_j,0)\).

Take any positive summable sequence \(\varepsilon_i\) with \(B=\sum_i\varepsilon_i\) sufficiently small. Impose for each pair
\[
 \|Q_{ij}\|,\ \|r_{ij}\|_\infty,\ \|r_{ji}\|_\infty,\
 L_{ij}(d+1)e^{-d}
 \ \le\ \frac{\varepsilon_i\varepsilon_j}{W_i^3 W_j^3}.
 \tag{2}
\]
All these pair constraints can be enforced by radial lower thresholds, even though the per-pair constants vary without bound: enumerate the bearings, and when choosing the j-th threshold satisfy the finitely many prior pairs using the monotone lower bound \(d_{ij}\ge(R_i+R_j)/2\). This lower bound follows upon also requiring \(R_i\ge2C_i\), \(C_i=-\log[\sin^2(\delta_i/2)/2]\) for the fixed individual angular isolation \(\delta_i>0\), since \(-C_i\le d_{ij}-R_i-R_j\le0\). All the tests only improve when any radius increases beyond its threshold. The same induction allows the extra separate summability and large-stem requirements below. In every finite submenu, the sum of pair densities has norm \(<1/2\) by (2), defining the positive jointly corrected hinge law p with every actual one-coordinate marginal unchanged.

## 2. Crofton prefix and weighted conditional inverse

Use exactly the independent disk-cap topology and Robertson Crofton identity of the audited countable proof. In polar ideal cap coordinates the prefix Radon–Nikodym factor is \(O(1/\sin^2 u)\). A cap that contains a fixed foot i and any other requires \(u\ge\delta_i/2\), so its actual prefix is at most \(B_i<\infty\) for foot i, where \(B_i\) depends only on this angle and the probability normalization. For a pair i,j the mean shared prefix is \((R_i+R_j-d_{ij})/2\) exactly, and the second moment is at most
\[
 \tfrac12\min(B_i,B_j)(R_i+R_j-d_{ij})
 \ \le\ \tfrac12 \min(B_i C_i,B_j C_j).
 \tag{3}
\]
The cap need not have bounded prefix where there are no two selected feet, and there its used prefix is set to zero. For any actual finite submenu, this yields genuine trees with one simultaneous shared prefix for its in-cap group, provided each full physical stem \(R_i+z_i\) exceeds \(B_i\). That follows from the shift bound below. The cross Fermi expansion uses exact \(d_{ij}\); the mean independent cap adjustment replaces \(R_i+R_j\) by \(d_{ij}\) in the conditional equations, and cap independence leaves the double-centering hinge inverse unchanged.

In a finite group set, set \(U_{j,i}\in C(I_i)\) unknown for \(i\ne j\), and
\[
 h_j(t)=g_j(t)-\sum_{k\ne j}Q_{jk}\mathscr E_k U_{j,k}(t),\qquad
 z_j=\bar z_j+\mathscr E_j h_j(\tau_j)+\sum_{k\ne j}\mathscr E_k U_{j,k}(\tau_k).
\]
Exactly as in the uniform countable proof \(E[z_i\mid\tau_i=t]=\bar z_i+g_i(t)\) for interval t. The remaining linear equations are
\[
 U_{j,i}+\sum_{k\notin\{i,j\}}Q_{ik}\mathscr E_k U_{j,k}
 -Q_{ij}\mathscr E_j\!\left(\sum_{k\ne j}Q_{jk}\mathscr E_k U_{j,k}\right)
      =r_{ij}-Q_{ij}\mathscr E_j g_j .
 \tag{4}
\]
Only finite systems are needed, but equip the j-th row with the unequal-interval norm
\(\|U_j\|_*=\sum_{i\ne j} W_i^2\|U_{j,i}\|_\infty\).
By (2) we have \(\sum_i W_i^2\|Q_{ik}\|\le B\varepsilon_k/W_k^3\). The first operator correction in (4) thus has norm at most \(B^2\), using \(\|\mathscr E_k\|\le W_k\) and the row weights. The second has norm at most \(B^4\): bound its outer sum by \(B\varepsilon_j/W_j^3\), its extension by \(W_j\), and each inner \(Q_{jk}\mathscr E_k\) by \(\varepsilon_j\varepsilon_k/(W_j^3 W_k^2)\). The right-hand side row norm is at most \(2B\varepsilon_j\) since \(\|\mathscr E_j g_j\|\le W_j\). Taking \(B^2+B^4<1/2\), the exact Neumann solution satisfies \(\sum_j\|U_j\|_*\le4B^2\), uniformly over finite submenus. Consequently \(|z_j|\le C W_j\) with an absolute C: the own baseline and mean are bounded by \(W_j\), the own feedback is bounded by the already estimated inner row correction times \(W_j\), and \(\sum\|\mathscr E_i U_{j,i}\|\le\|U_j\|_*\). The means remain exactly \(\bar z_j\). Choose \(R_j>B_j+CW_j+1\) as promised.

All ordered conditional equations and the exact pair hinge inverses now hold for every rectangle. The residual is consequently
\[
 C_{ij}(t,s)=a_{ij}+\ell_{ij}t+\ell_{ji}s+v_i t^2+v_j s^2
 \quad (i\ne j),\qquad C_{ii}(t,s)=v_i(t-s)^2 .
 \tag{5}
\]
They use the actual fixed physical radii and are exact to the ends of the intervals.

## 3. Weighted group and first-moment bounds

The cap/tree distance has expectation \(d_{ij}+A(t)+A(s)-K\). By the shift bound, (3), and true distance expansion (1), the residual differs from \(2K(R_i+R_j)\) by at most \(C(V_i+V_j)\) everywhere on its rectangle, where we may take
\[
 V_i=1+W_i^2+C_i^2+B_i C_i .
\]
Indeed the target remaining square is bounded by \(2(A(t)^2+A(s)^2)\); the tree remaining square about \(d_{ij}\) is bounded using its two shifts, two hinge amplitudes, \(c_{ij}\), and the uncentered second prefix moment; the true distance squared error is bounded by (2). The difference between \(2K d_{ij}\) and the displayed leading term is likewise bounded by \(2K\min(C_i,C_j)\). The group masses \(m_i\) with \(\sum m_i=0\) have exact leading \(-4K\sum_i R_i m_i^2\). The group error bound
\[
 \sum_{i,j}(V_i+V_j)|m_i m_j|
 \le 2\Big(\sum_i V_i^2/R_i\Big)^{1/2}
        \Big(\sum_i1/R_i\Big)^{1/2}\sum_i R_i m_i^2
\]
can be made arbitrarily small relative to the negative leading term through the separate thresholds.

As in the uniform case, let \(f_i=\partial_t F_i(\tau_i,0)\), with \(|f_i|\le1\) and mean zero. The true \(D_{ij}(t,0)^2\) is even. Thus
\[
 \ell_{ij}=a_i^{\rm own}+b_{ij}^{\rm off},\quad
 a_i^{\rm own}=-2E[f_i(z_i+F_i(\tau_i,0))],\quad
 b_{ij}^{\rm off}=-2E[f_i(z_j+F_j(\tau_j,0))].
\]
In particular \(|a_i^{\rm own}|\le C W_i\). Conditional expansion gives
\[
 |b_{ij}^{\rm off}|\le C\left(
      W_i\|U_{j,i}\|+W_j\|Q_{ij}\|
        +\sum_{k\notin\{i,j\}}\|Q_{ik}\| W_k\|U_{j,k}\|\right).
\]
Since \(v_i^{-1/2}\le W_i\), (2) and the total weighted row bound give a uniform finite \(\sum_{i\ne j}|b_{ij}^{\rm off}|/\sqrt{v_i}\). The own contribution to the mixed form reduces to \(-2\sum_i a_i^{\rm own}p_i m_i\) because the masses sum to zero, where \(p_i\) is the first moment of finite coefficients on group i. Relative to \(\|(\sqrt{v_i}p_i)\|_2 \|(\sqrt{R_i}m_i)\|_2\), its coefficient is bounded by \(2\sup_i C W_i^2/\sqrt{R_i}\), arbitrarily small by separate thresholds. The off contribution has coefficient at most \(2(\min R_i)^{-1/2}\sum_{i\ne j}|b_{ij}^{\rm off}|/\sqrt{v_i}\), also arbitrarily small.

All second moments in (5) cancel exactly after summing all groups, leaving the internal term \(-2\sum_i v_i p_i^2\). The weighted group and mixed controls prove CND by completing the square, uniformly over all finite submenus. For example impose \(\sum_i V_i^2/R_i\) small, \(R_i\ge L W_i^4\) with large fixed L, uniformly large \(\min R_i\), the prefix/stem bounds, and the finitely checked pair inequalities (2) at each increasing index. All \(R_i^*\) thus remain finite. Each coordinate corrected tree-distance integral is bounded and measurable on each fixed finite menu; joint positive finite quadrature, one Hilbert correction and fixed-field finite-menu closure apply exactly as in the uniform countable proof. This proves the entire prescribed union, including collections with \(T_i\to\infty\) over *different* feet.