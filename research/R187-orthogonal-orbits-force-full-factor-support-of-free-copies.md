# Orthogonal orbits force factor support for every finite controller

**Theorem (one actual isotropic product price).** Let \(P=B\times_2 H\) already be genuinely compatibly priced over one fixed admitted field, with \(H=\ell^2_{\mathbb R}\) and with the full old price invariant under every displayed orthogonal H motion, holding base sites fixed. Common factor translations preserve any actual product price by geodesic convexity and transport. Let \(S=\{(b_i,u_i)\}\) be any finite nonempty controller, not necessarily horizontal or flat. Then
\[
 M_S((b,u))\ \ge\ d_H\bigl(u,\operatorname{conv}\{u_i\}\bigr).    \tag{1}
\]
Moreover in **every** aligned actual product enlargement \(C\times_2 H\) retaining this full old price, the H projection of every actual free point over S belongs to that same ordinary Euclidean convex hull. No freeness-preserving projection into the old base B is inferred. A tilted epigraph controller whose target direction projects into its own occupied height interval need not be saturated by (1).

## 1. Quantitative finite directional bound before taking n large

Fix a unit direction \(v\in H\). Translate all factor labels by the midpoint of their two extreme \(v\)-coordinates in S. Then
\[
 u_i=w_i+t_i v,\quad w_i\perp v,\quad -r\le t_i\le r,
 \quad A=\{(b_i,w_i)\}.
\]
For a target \(a=(b,w+b_0v)\) with \(w\perp v,\ b_0>0\), choose any actual \(n\)-dimensional Euclidean subfactor \(E_n\) containing \(v\) and perpendicular to every \(w_i,w\). Every orthogonal motion of \(E_n\), identity on its orthogonal complement, preserves the full literal old price. Write \(\gamma_n=\sqrt{2\pi}\,\mathbb E\|G_n\|\) for a standard Euclidean Gaussian. We prove the useful finite inequality
\[
 M_S(a)\ \ge\ b_0-r-W(A)/\gamma_n.                         \tag{2}
\]
The proof only needs these orthogonal motions if the actual displayed factor was finite-dimensional.

If \(\delta=b_0-M_S(a)\le0\) the inequality is immediate; otherwise use a finite fine net of directions \(e\) in the unit sphere of \(E_n\). For each e rotate \(v\) to \(e\), keeping all perpendicular marks fixed. Each moved controller
\[
 S_e=\{(b_i,w_i+t_i e)\}
 \quad\text{and}\quad a_e=(b,w+b_0e)
\]
is genuine old geometry, and \(M_{S_e}(a_e)=b_0-\delta\) by full-price invariance. Fit the finite list of exact free optimizers in **one** price-preserving extension, and localize them all to one actual parallel product \(C_n\times_2 E_n\) aligned with the displayed old subfactor, treating the remaining old coordinates as part of its base. This is exactly the existing common finite optimizer theorem; no choices for one controller change the given native rate at another.

Let \(u_e^\star\in E_n\) be the displayed Euclidean coordinate of that optimizer. Product distance gives
\[
 \langle u_e^\star,e\rangle\ge\delta,\qquad
 \|u_e^\star\|\le W(S)+r .
\]
For the first use \(b_0-\langle u_e^\star,e\rangle\le d(o_e,a_e)=b_0-\delta\). For the second, any actual mark of \(S_e\) is at distance \(\le W(S)\) from its free optimizer by deletion from the common diagonal, and its old \(E_n\)-coordinate has norm \(\le r\). Thus an arbitrarily fine finite net gives an optimizer shadow whose convex hull contains a centered ball of any radius \(0<\delta'<\delta\): for every unit direction choose a net direction within \((\delta-\delta')/(W(S)+r)\) and take the displayed support inequality. If the denominator vanishes, the original positive deficit is impossible directly.

Let \(S'=\bigcup_e S_e\), an actual old finite set. Every \(o_e\) is already free over its \(S_e\subseteq S'\); intersecting submodularity implies that all the optimizing labels together add zero shared width over \(S'\). Its price is still the same old price. Put \(K_n=\operatorname{conv}\{t_i e:\ i,e\}\subseteq \overline B_{E_n}(0,r)\). Then \(S'\subseteq A+K_n\). Combining monotonicity, copying freely in each actual factor convex hull, and the exact R183 vertical Minkowski width additivity yields
\[
 W(\{o_e\})\le W(S')\le W(A+K_n)
          =W(A)+\operatorname{mw}(K_n)\le W(A)+r\gamma_n.
\]
On the other hand the new genuine projection-width theorem (attach an actual registered factor-fibre interval and use late pure Euclidean mean width Jensen) gives
\[
 W(\{o_e\})\ge\operatorname{mw}(\{u_e^\star\})
                  \ge \delta'\gamma_n .
\]
The case of a one-point base for applying that theorem is already pure Euclidean; otherwise its proof uses a true finite old base segment. Neither price comparison newly assumes freeness under projection: this is only the diagonal width of the actual localized \(o_e\). Send \(\delta'\uparrow\delta\) to get (2). The net can be arbitrarily large but is always finite and all widths concerned are same-price compatible.

## 2. Pass to H and recover actual factor support confinement

For a proposed \(u\notin K=\operatorname{conv}\{u_i\}\), choose \(v=(u-\pi_K u)/d(u,K)\); the closed Euclidean projection inequality gives
\(\langle u,v\rangle-\max_i\langle u_i,v\rangle=d(u,K)>0\).
After the common translation, its coefficient \(b_0\) satisfies \(b_0-r=d(u,K)\). There are arbitrarily large allowed \(E_n\) perpendicular to the finitely many \(w_i,w\), and A is fixed as n varies. Since \(\gamma_n\to\infty\), (2) proves (1). For \(u\in K\) it is just nonnegativity.

Suppose now an actual \(z=(c,u_z)\) free over S in an aligned same-price \(C\times H\) had factor support outside K. Take a separating v, recentre as above, and write \(t_z=\langle u_z,v\rangle>r\). For any old transverse reference \(b_*\) the old targets \(a_T=(b_*,Tv)\) obey (1), hence \(M_S(a_T)\ge T-r\) for all sufficiently large T. But using z itself as a free point in this preserving extension,
\[
 M_S(a_T)\le d(a_T,z)=T-t_z+o(1),
\]
by the actual product norm with fixed transverse and perpendicular displacements. This is impossible. Consequently all such true free projections lie in K.

## 3. A concrete epigraph normal consequence and its limitation

In a genuine isotropic \(\mathbb H^2\times H\) price take the actual optical graph \(q_i=(b_i,hG(b_i)e)\) along one fixed unit direction \(e\), and S the finite set of these contacts (or additional actual contacts whose displayed heights are not lower than the chosen one). For a **lowest-height** controller contact \(q_j\), the true product normal probe of length s pointing out of \(y\ge hG(b)\) lies below the controller's factor-coordinate interval by exactly
\[
 s\bigl(1+h^2\|\nabla G(b_j)\|^2\bigr)^{-1/2}.
\]
Thus (1) gives this lower bound for its genuine native capacity, with upper s through \(q_j\). For \(G=1/z\) and a fixed bounded source patch, the relative deficit is \(O(h^2)\) at such a contact, even for many macroscopically separated nonflat controller sites, in the one selected isotropic price. If the displayed contact heights are identical, every one is a lowest site. More generally, choosing a *disjoint* Euclidean direction perpendicular to the controller's entire occupied factor span gives exact normal saturation at any common foot. Neither fact treats a required higher graph contact directed into the occupied height interval. No full epigraph selector, total \(o(s)\) deficit for arbitrary fixed-mesh contacts, arbitrary product closure or H³ existence follows.