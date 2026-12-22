# Native free sites localize to their exposed tag face

Fix an actual \(B\times_2 H\) compatible full price over one admitted field, with the same full isotropy and infinite Hilbert factor as in [the exposed-tag remote-capacity theorem](R188-exposed-tag-remote-second-order-controlled-capacity.md). Let \(S=\{(b_j,u_j)\}\) be a nonempty finite controller. Fix a factor functional \(e\in H\) of norm 1 and let \(I\) consist of every label attaining its maximal value \(r_0\) on the tags \(u_j\). If \(z=(b,u)\) is an **actual native point** with \(\langle u,e\rangle=r_0\), then
\[
 z \text{ is free over }S
 \quad\Longleftrightarrow\quad
 z \text{ is free over }S_I=\{(b_j,u_j):j\in I\}.
 \tag{1}
\]
In particular, if the exposed tag face contains just two distinct old controller points, the native free sites over that face are **exactly the actual pure segment between those two points**. For a polytope with exactly one controller label per vertex and no additional roster labels on its edges, this determines the native projected one-skeleton. Interior factor tags are not covered unless the corresponding face is the whole roster, in which case the statement is tautological.

**Proof.** Monotonicity of freeness under enlarging the controller gives the reverse implication in (1). For the forward implication, translate the \(e\)-coordinate so that all old coefficients are \(t_j\in[0,r]\) with \(r=\max_j t_j\) and \(I=\{j:t_j=r\}\). The factor-coordinate coefficient of z is also r. In perpendicular coordinates denote their actual transverse positions by \(p_j,p_z\). Choose an actual \(n\)-dimensional \(E_n\) containing e and orthogonal to all of these perpendicular tags; choose a symmetric finite unit-sphere net \(N_n\) with support \(h_n(G)\ge\|G\|/2\). Rotate e into each \(v\in N_n\) holding all perpendicular data fixed. These are actual full-price-preserving motions of the entire old product, including z, so every \(z_v=(p_z,rv)\) is free over its actual rotated controller \(S_v\).

Write \(Q_j=\{(p_j,t_jv):v\in N_n\}\), \(Q_F=\bigcup_{j\in I}Q_j\), \(Q=\bigcup_jQ_j\), and \(Z=\{z_v:v\in N_n\}\). Freeness monotonicity and intersecting submodularity give
\[
 W(Q_F\cup Z)\le W(Q\cup Z)=W(Q)
 \le W(Q_F)+\sum_{j\notin I}\big[W(Q_i\cup Q_j)-W(Q_i)\big]
 \tag{2}
\]
for any fixed \(i\in I\), using diminishing increments from the inclusion \(Q_i\subset Q_F\). Each summand on the right tends to zero as \(n\to\infty\), exactly as in the exposed-tag theorem: it is computed on the true slab \([p_i,p_j]\times E_n\), extended if needed to a complete Euclidean flat by relative fibre interval grafts, and is bounded by
\[
 \sqrt{2\pi}\mathbf E\big(\ell_j g-(r-t_j)h_n(G)\big)_+
 \ \longrightarrow\ 0,\qquad \ell_j=d(p_i,p_j).
\]
Here \(g\) is a standard scalar Gaussian independent of the standard \(E_n\)-Gaussian \(G\), \(r-t_j>0\), and the summand is zero if \(\ell_j=0\).

In contrast, the two left-side/reference packets are actual **Cartesian products** with the same finite factor packet \(r N_n\):
\[
 Q_F=P_F\times rN_n,\qquad
 Q_F\cup Z=(P_F\cup\{p_z\})\times rN_n.
\]
The audited exact vertical Minkowski width additivity in a genuine product therefore cancels their \(rN_n\) width exactly. Formula (2) now gives \(W(P_F\cup\{p_z\})\le W(P_F)+o(1)\). These transverse widths do not vary with n; their pure rows are the original fixed \(B\times H\) rows. Thus they are equal by monotonicity. Putting back the common fixed scalar factor coordinate r is a single common translation, giving (1). For two controller marks use Chessa's [two-controller free-segment rigidity](https://hexagonmath.org/pdf/2612.04680v1#page=2); the pure physical segment is also directly free by convexity.

The crucial difference from the remote optimizer argument is that the putative z is **already native**, so all rotations have exactly the same transverse \(p_z\) in the same full price. One may similarly apply the proof inside a price-preserving aligned enlargement *if its whole relevant price is invariant under the literal factor rotations*, but such isotropy need not retain an arbitrarily given external free witness. In ordinary aligned optimizing extensions the base coordinates \(c_v\) can vary with v; the Cartesian cancellation is then not justified. Nothing here proves arbitrary free projection, full graph support, or exact intrinsic mixed distances.
