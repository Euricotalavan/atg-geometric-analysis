# Countably many fixed compact normal fibres via Crofton shared prefixes

**Theorem.** Fix a finite or countable family of distinct bearing directions in a curvature −1 base H², each direction separated by a positive angular distance from the other directions individually. (For example, directions \(2^{-i}\) are allowed; no uniform angular separation is assumed.) Fix one finite bound T on all signed normal offsets. There exist lower thresholds \(R_i^*<\infty\) such that for every independent choice \(R_i\ge R_i^*\), the union of all the prescribed compact normal intervals in curvature −1 H³ over these **fixed** feet has one compatible fixed-field price for its actual entire ambient metric. The intervals may vary inside \([-T,T]\). No finite-menu-dependent choice of the feet is made, including for the countable union. This is not a dense H³ chart or coverage of a whole unbounded line at any fixed foot.

The ingredients are the audited fixed finite compact normal-segment hinge inverse and true finite tree-product price, plus the following topology and uniform estimates. We construct compatible approximants for each finite menu and appeal to their fixed-field closure; independent off-menu auxiliary tree laws do not need to be registered.

## 1. One Crofton cap gives the exact shared-prefix means

Let \(o\) be the common bearing origin and \(x_i\) be the chosen feet. Write \(R_i=d_B(o,x_i)\), \(d_{ij}=d_B(x_i,x_j)\), \(c_{ij}=d_{ij}-R_i-R_j\le0\). Let \(\delta_i>0\) be the infimum of angular distances from bearing i to the others. The cosine law as in the independent-radii supplement gives
\[
 0\le-c_{ij}\le \min(C_i,C_j),\qquad C_i=-\log[\sin^2(\delta_i/2)/2]<\infty .
 \tag{1}
\]
A singleton family is trivial; otherwise \(0<\delta_i\le\pi\). Choose \(R_i\ge2C_i\), so \(d_{ij}\ge(R_i+R_j)/2\).

Use the unoriented geodesic [hyperbolic Crofton measure (Robertson, Proposition 2.1 and its separation interpretation in Corollary 2.5)](https://arxiv.org/pdf/1302.5790), normalized so the measure of lines separating two points is their distance. Lines through any fixed marked point have measure zero, as in Proposition 2.1 at a singleton; the entire bearing family is countable, so these boundary conventions are harmless. For a geodesic line g not through o, its side not containing o will be called its far cap. If \(A_i\) is the set of g whose far cap contains \(x_i\), Crofton gives \(\mu(A_i)=R_i\) and \(\mu(A_i\triangle A_j)=d_{ij}\), so
\[
 \mu(A_i\cap A_j)=-c_{ij}/2 .
 \tag{2}
\]
In the disk model with center o, write g by its two ideal endpoints \(\alpha-u,\alpha+u\) of the shorter cap arc, \(0<u<\pi/2\), and \(\alpha\bmod 2\pi\). Diameter geodesics are null. The invariant Liouville density is a fixed positive multiple of \(d\alpha\,du/\sin^2u\): the boundary endpoint density \( |d\xi||d\eta|/|\xi-\eta|^2\) is Möbius invariant and in these coordinates its Jacobian is constant and the chord length is \(2\sin u\); invariance determines the same Crofton measure up to normalization. Take \(P\) the uniform probability on the \((\alpha,u)\) cylinder and put \(\eta(g)=d\mu/dP\). If a cap contains both \(x_i,x_j\), both radial bearings belong to its short ideal arc (immediate from its supporting chord in the Klein disk), so \(u\ge\delta_i/2,\delta_j/2\). Hence
\[
 \eta(g)\,1_{A_i\cap A_j}\le \min(B_i,B_j),\qquad
 B_i=C/\sin^2(\delta_i/2)<\infty .
\]
Choose one cap per actual tree factor, independently of the hinge tuple. In that tree make **all selected feet contained in the cap** share a single real initial stem prefix of length \(\eta(g)\) if at least two lie there, with their pairwise disjoint suffixes beyond it; other stems diverge from the common root. Each complete stem length is \(R_i+z_i\) for the bounded corrections below. Choosing \(R_i\) above \(B_i+\sup|z_i|\) guarantees genuine positive suffixes on every type; an empty/singleton cap uses no prefix. Attach each actual group's complete line to its own stem end exactly as before. Then true mixed distance is
\[
 R_i+R_j+z_i+z_j+F(\tau_i,t)+F(\tau_j,s)-2\eta(g)1_{A_i\cap A_j}.
 \tag{3}
\]
The mean correction in (3) equals \(c_{ij}\) by (2). Its second moment is bounded by a fixed constant times \(\min(B_i C_i,B_j C_j)\), using \(\eta^2 1_{A_i\cap A_j}\le \min(B_i,B_j)\eta 1_{A_i\cap A_j}\) and (1),(2). Nothing requires a countably branching product to be priced in one step; a finite menu uses finitely many active groups.

## 2. Uniform conditional inverse without summing order-one shifts

Use the same symmetric hinge law \(\nu\) for all groups, on \(\Omega=[-T,T]\) plus two isolated outer atoms, with \(S\in(\tanh T,1)\), \(v=1-S^2>0\), \(F(\tau,t)=S|\tau-t|\) and \(E_\nu F(\tau,t)=A(t)-b\). The prior hinge inverse and its mixed correction use exact base \(d_{ij}\) as in the independent-radii supplement. On each finite group set I the corrected law \(p\) has the single marginal \(\nu\) and each pair marginal \((1+q_{ij})\nu^{\otimes2}\), with \(\|q_{ij}\|_\infty\le C_T d_{ij}e^{-d_{ij}}\), both zero-marginal corrections pointwise. The fixed radii can enforce
\[
 \sum_{i\ne j} d_{ij}e^{-d_{ij}} \quad\text{arbitrarily small}
 \tag{4}
\]
by \(d_{ij}\ge(R_i+R_j)/2\) and sufficiently rapidly growing lower thresholds, independently of the selected I. Thus every such finite p is strictly positive. Set \(Q_{ij}f(t)=\int q_{ij}(t,\tau)f(\tau)\,d\nu(\tau)\), defined on all \(\Omega\) when needed. It is exactly the correction to the conditional mean of a one-coordinate function; its operator norm is bounded by \(\|q_{ij}\|_\infty\). Let \(\mathscr E\) be any centered bounded extension from \(C([-T,T])\) to \(\Omega\), for example preserving the interval values and using equal atom values chosen to center the law (positive atom weights give a fixed bound).

Fix \(K>0\) and \(\bar z=b-K/2\). In the conditional equation for the required residual curvature \(2v\) in variable i, the independent cap replaces the nominal \(R_i+R_j\) by the actual \(d_{ij}\). As in the previous proof its right side, after subtracting \(2\bar z\), is
\[
 g(t)+r_{ij}(t),\qquad g(t)=A(t)-1-b+K,\qquad
 \|r_{ij}\|_\infty\le C_T d_{ij}e^{-d_{ij}} .
\]
This uses the exact quotient \((\partial_t^2 D_{ij}(t,0)^2-2)/(2A''(t))=d_{ij}+A(t)-1+O(d_{ij}e^{-d_{ij}})\) and the perturbed conditional \(E_p F(\tau_j,0)=-b+O(\|q_{ij}\|_\infty)\). A self function g, rather than one order-one function for each other foot, handles the entire leading term.

For \(j\ne i\) let \(U_{j,i}\in C([-T,T])\) be unknown, put \(h_j=g-\sum_{k\ne j}Q_{jk}\mathscr E U_{j,k}\) on the interval, and set
\[
 z_j=\bar z+\mathscr E h_j(\tau_j)+
                       \sum_{k\ne j}\mathscr E U_{j,k}(\tau_k).
\]
Marginals give the exact fixed means and \(E[z_i\mid\tau_i=t]=\bar z+g(t)\) for interval t. The remaining equations are
\[
 U_{j,i}+\sum_{k\notin\{i,j\}}Q_{ik}\mathscr E U_{j,k}
   -Q_{ij}\mathscr E\!\left(\sum_{k\ne j}Q_{jk}\mathscr E U_{j,k}\right)
       =r_{ij}-Q_{ij}\mathscr E g .
 \tag{5}
\]
They decouple by fixed j and are linear on that row with norm \(\sum_{i\ne j}\|U_{j,i}\|_\infty\). By (4), the column sums \(\sum_i\|Q_{ik}\|\) and each \(\|Q_{ik}\|\) are bounded by one arbitrarily small constant \(\beta\), uniformly in I. The two correction terms in (5) have row-operator norms at most \(\|\mathscr E\|\beta\) and \(\|\mathscr E\|^2\beta^2\), respectively. For the second estimate sum \(\|Q_{ij}\|\) over i and bound each \(\|Q_{jk}\|\le\beta\). Hence a Neumann inverse gives exact solutions, with the **total** \(\sum_{j,i\ne j}\|U_{j,i}\|_\infty\) bounded by a constant times (4). Thus \(\sup_{j,\tau}|z_j|\) is uniformly bounded independent of size of I, which validates all tree stems in §1 by our radial thresholds.

Double-centering (3) squared still retains exactly only the hinge cross term of the audited finite theorem, since the cap is independent and all terms involving z or the prefix are additive in the displayed variables. Combining its hinge inversion with (5) therefore gives the exact residual polynomial
\[
 C_{ij}(t,s)=a_{ij}+\ell_{ij}t+\ell_{ji}s+v(t^2+s^2),\quad i\ne j,
 \qquad C_{ii}(t,s)=v(t-s)^2 .
 \tag{6}
\]

## 3. Uniform mass and first-moment form across arbitrarily many groups

Equation (3) has expectation \(d_{ij}+A(t)+A(s)-K\). The variance is bounded by \(O_T(1+\min(B_iC_i,B_jC_j))\) using the bounded shift functions and the prefix second moment of §1. Hence by the exact Fermi asymptotic in the prior proof,
\[
 a_{ij}=2K(R_i+R_j)+O_T(\min(V_i,V_j)),\qquad V_i=1+C_i+B_i C_i .
\]
We may impose \(\sum_i V_i/R_i\) arbitrarily small in addition to (4). For a total-zero group mass vector g, the leading term is \(-4K\sum_i R_i g_i^2\). The error is bounded by a constant times
\[
 \left(\sum_i \sqrt{V_i}|g_i|\right)^2
              \le \left(\sum_i V_i/R_i\right)\sum_i R_i g_i^2 .
 \tag{7}
\]

For the mixed group/first-moment block, let \(f(\tau)=\partial_t F(\tau,0)\), with arbitrary value at the zero-measure \(\tau=0\). Its \(\nu\)-mean is zero. The true target \(\partial_t D_{ij}(t,0)^2|_{t=0}=0\) by evenness. Differentiating the expected square of (3) at \(t=s=0\) gives
\[
 \ell_{ij}=a_i^{\rm own}+b_{ij}^{\rm off},\quad
 a_i^{\rm own}=-2E_p[f(\tau_i)(z_i+F(\tau_i,0))],\quad
 b_{ij}^{\rm off}=-2E_p[f(\tau_i)(z_j+F(\tau_j,0))].
\]
The independent cap and all constants vanish against the zero mean of f. The own coefficients are bounded uniformly. Using the one-coordinate conditional law and the explicit z_j gives
\[
 |b_{ij}^{\rm off}|\le C_T\left(\|U_{j,i}\|+\|Q_{ij}\|+
                       \sum_{k\notin\{i,j\}}\|Q_{ik}\|\|U_{j,k}\|\right),
\]
using the centered extensions also at the two outer atoms. Its total sum over i≠j is uniformly bounded by (4),(5). Thus the off coefficient matrix has bounded \(\ell^2\) operator norm (its entrywise absolute sum suffices). The own term contributes \(-\sum_i a_i^{\rm own}p_i^{(1)}g_i\) to the mixed form up to the common factor 2, by \(\sum_i g_i=0\). Consequently the entire mixed form is at most a fixed constant times \(\|g\|_2\|p^{(1)}\|_2\), independently of number of groups. As in the preceding exact continuum proof, every second moment cancels in the full residual form (6), and the internal block is \(-2v\|p^{(1)}\|_2^2\). Choose the lower radii with (7) small enough and with uniformly large minimum radius, and complete the square to prove CND for every finite selection. The same thresholds cover all finite submenus.

For each finite target menu the hinge/cap topology integral of true squared tree distances uses bounded measurable functions on its fixed finite labels (even though \(\eta\) itself is unbounded on unused small caps). A finite positive weighted joint quadrature to arbitrary accuracy follows by approximating the single bounded measurable vector of all desired squared distances by a finite simple sampling of its range. Scale actual tree factors by square roots of weights. Add the centered real Hilbert correction furnished by that menu's CND residual. The audited finite tree-product and fixed-field compatible finite-menu closure give one compatible full price on the countable union of complete compact intervals, not merely separately priced finite prefixes or independently fitted pair distances.