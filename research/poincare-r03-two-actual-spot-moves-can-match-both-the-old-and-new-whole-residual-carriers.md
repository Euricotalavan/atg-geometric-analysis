# Two actual spot moves can match both the old and new whole residual carriers

Fix a genuine handlebody \(A\) of genus \(g\ge2\), a true nonseparating meridian \(a\), one actual initial spot bridge \(e\) for its two spots, and its true once-spotted residual carrier \(R\). Fix a genuine nonseparating residual disk rim \(s\subset R\). For every fixed surface pants vertex \(Q\), one can choose an actual new bridge \(e'\), with true carrier \(R'\) and true residual rim \(s'\subset R'\), so that **every** genuine meridional pants completion \(P\) containing \(a,e',s'\) satisfies
\[
                 d_R(P,Q)\le 48,\qquad d_{R'}(P,Q)\le 48 .
\]
One may keep the initial bridge when its supplied disk \(s\) is already close to the target. Otherwise the actual motion is a composition of two one-spot band maps with signed exponents of absolute value \(16\). It fixes \(a\) and leaves \(Q\) unchanged. The new disk can be the transported \(s'=u(s)\); the old \(s\) need not stay a cuff in the selected pants. The two controlled domains are their **whole** carriers, in the original marking. No claim is made for separately tracking all domains hit by both bridges, or for every proper subdomain of either whole residual.

## 1. Two actual spot-band annuli and their exact projection comparison

Write \(d_Z\) for the union-diameter convention for the genuine subsurface \(Z\), with usual annular cover or Farey convention where applicable. Choose \(q\in\pi_R(Q)\). If \(d_{\mathcal C(R)}(q,s)\le40\), take \(e'=e,\ R'=R,\ s'=s\) and complete the disjoint disks. The simplex projection diameter bound two for \(Q\) and \(P\) gives both coefficients at most \(44\).

Otherwise choose a curve \(t\) in the actual \(R\) with \(d_{\mathcal C(R)}(q,t)=20\). It exists along the first twenty steps of a geodesic to an arbitrarily distant vertex; the curve graph of this positive-genus once-spotted surface, including the Farey case, has infinite diameter [Masur–Minsky I, §2.2 and Proposition 3.6](https://arxiv.org/pdf/math/9804098#page=3). The probe \(t\) need not bound a disk. Both \(t\) and \(s\) are genuine essential nonperipheral level curves in \(R\), with \(d_{\mathcal C(R)}(t,s)>20\).

For \(z\in\{s,t\}\) take the actual one-spot band from \(z\) to a designated old \(a\)-spot. Its genuine third rim is \(c_z\). This is [the actual band of the fixed-bridge proof, §1](poincare-r03-a-fixed-actual-spot-bridge-can-force-large-residual-cost-even-under-sphere-remarking.md): its \(R\)-return has \(z\) as an arc-surgery frontier, its physical other return separates the two real spots before they are joined back, and the two returns remain essential. If \(t\) separates \(R\), choose the access to it on the side containing the true boundary of \(R\); the same regular-neighbourhood construction and cap proof work, since they only need the actual essential nonperipheral return with frontier \(t\). The two band constructions are separate; their supports are not required to be disjoint from each other. Each gives
\[
 i(e,c_z)=2,\qquad i(z,c_z)=0,\qquad d_R(z,c_z)\le2 .
\]
The boundary map \(w_z=T_{c_z}T_z^{-1}\) is a genuine \(A\)-extension fixing the original \(a\)-handle: the two twisting curves become the boundaries of one actual annulus upon capping the selected spot, so their twists cancel on the capped boundary and the old two spots can be restored by the identity. This extension uses no assertion that \(z\) is an \(A\)-disk. The two twists within each \(w_z\) commute. Also \(T_z\) fixes \(e\) as a curve class.

Use \(C_z\) for the annulus with core \(c_z\). The annuli overlap each other: otherwise \(d_R(c_s,c_t)\le2\) by the disjoint-union projection bound, contradicting \(d_{\mathcal C(R)}(t,s)>20\) and the two comparisons above. Each overlaps \(R\) since its core crosses \(e=\partial R\). The genuine oppositely indexed cores and the old \(e\) thus both project to each \(C_z\).

Choose \(N,M\in\{-16,16\}\) so that
\[
       d_{C_t}(c_s,T_{c_t}^{-N}e)\ge16,\qquad
       d_{C_s}(c_t,T_{c_s}^{M}e)\ge16.                         \tag{1}
\]
The two signs can be chosen independently. For either annulus the two opposite twists of the actual crossing \(e\) have mutual union diameter \(2+32\) by [Masur–Minsky II, equation (2.6), PDF p. 17](https://arxiv.org/pdf/math/9807150#page=17); in particular at least one is at distance \(\ge16\) from the given other core. Define the actual group action in right-to-left composition order by
\[
                            u=w_t^Nw_s^M .
\]

We detail the forward estimate. The intermediate curve \(x=w_s^M e=T_{c_s}^{M}e\) crosses \(c_s\). It also crosses \(c_t\), since otherwise the shared \(C_s\)-projection of the two disjoint curves \(x,c_t\) (including equality) would have diameter at most one, contrary to (1). Complete \(x\) to a clean marking used only for projection. Neither \(c_t\) nor \(c_s\) is a base cuff, so the projections of this marking contain the respective projected arcs of \(x\). By the annulus-to-annulus instance of [Clay–Leininger–Mangahas Proposition 3.5, PDF p. 10](https://arxiv.org/pdf/1007.1129#page=10), the second inequality of (1) gives
\[
                            d_{C_t}(c_s,x)\le4 .
\]
Since \(T_t\) preserves \(C_t\), commutes with \(T_{c_t}\), and fixes \(e\), equivariance gives exactly
\[
 \begin{split}
 d_{C_t}(e,w_t^N c_s)
    &=d_{C_t}(e,T_{c_t}^{N}c_s)\\
    &=d_{C_t}(T_{c_t}^{-N}e,c_s)\ge16 .
 \end{split}
\]
The comparison between \(w_t^N x\) and \(w_t^N c_s\) is still at most four in \(C_t\), so \(d_{C_t}(e,ue)\ge12\). In particular \(ue\) crosses \(e\) (otherwise the diameter of their nonempty \(C_t\)-projections would be at most one). Its nonannular \(R\)-projection is therefore nonempty. Apply Behrstock again, now between \(C_t\) and \(R\), with \(\partial R=e\) and a clean marking based on \(ue\) and other cuffs. This gives
\[
                  d_R(c_t,ue)\le4,\qquad d_R(t,ue)\le6 .       \tag{2}
\]
The genuine arc \(ue\) is used in the marking only through its actual curve projection. For the inverse \(u^{-1}=w_s^{-M}w_t^{-N}\), interchange \(s,t\) and replace \((N,M)\) by \((-M,-N)\) in this same argument. Its two required inequalities are precisely (1) in reverse order. It gives
\[
                              d_R(s,u^{-1}e)\le6 .             \tag{3}
\]
All projections in these two applications are nonempty; choosing additional marking transversals does not change the base's nonannular projection.

## 2. Finish on the two actual original carrier marks

Take \(e'=u(e),\ R'=u(R),\ s'=u(s)\), using the genuine extension. Thus \(e'\) is the transported actual bridge disk and \(s'\) bounds the transported genuine residual disk. These are disjoint from \(a\) and from each other, and extend to a true \(A\)-meridional pants system. Since \(e'\) crosses \(e\), the two whole residuals overlap. In \(R\), (2) and the defining probe distance give
\[
                             14\le d_R(Q,e')\le28 .
\]
Apply nonannular Behrstock to the overlapping genuine \(R,R'\) with the marking based on the fixed actual \(Q\). It yields \(d_{R'}(Q,e)\le4\). Equation (3) and actual equivariance give \(d_{R'}(e,s')\le6\), hence \(d_{R'}(Q,s')\le10\). The first bound is already addressed by the true \(e'\)-projection of every such \(P\), and the second by its true \(s'\)-projection. Adding the simplex projection diameter at most two produces the asserted simultaneous estimates. The fixed target was not physically moved in this construction; \(u^{-1}e\) was used only for the comparison in the original chart.
