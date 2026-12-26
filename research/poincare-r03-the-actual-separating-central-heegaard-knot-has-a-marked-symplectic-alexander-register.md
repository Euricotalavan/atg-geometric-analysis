# The actual separating central Heegaard knot has a marked symplectic Alexander register

**R567 — a supplied separating central vertex of the genuine minimal residual.** Retain the actual situation and notation of the [separating central-vertex theorem](poincare-r03-a-genuine-separating-central-heegaard-vertex-forces-a-hyperbolic-nonfibred-low-genus-knot.md). Its two actual truncated level surfaces \(F_1,F_2\) have genera \(h,g-h\); choose the smaller side as \(F_1\). There is an exact \(2h\)-square integral Laurent presentation \(I+(t-1)S\) for the infinite cyclic Alexander module of the **actual** drilled knot, with \(S\) defined below by its true two meridian homology lattices and its true marked level cut. In genus three, \(h=1\), and the genuine symmetrized Alexander polynomial is
\[
                        \Delta_K(t)=1+a(t+t^{-1}-2),\qquad a=\det S\in\mathbb Z .
\]
For this genus-one case, the genuine full cyclic branched degree-\(m\) cap is a rational homology sphere except precisely when \(a=1\) and \(6\mid m\); there it has \(b_1=2\). If \(a=0\), the genuine integral Alexander module is zero. No occurrence of a separating central vertex, or arithmetic restriction on \(a\) beyond these conclusions, is asserted.

## 1. The actual two-edge cut and its integral cyclic chains

Write \(V=H_1(\Sigma;\mathbb Z)\) with its genuine unimodular symplectic intersection form \(\omega\), and \(V=V_1\oplus V_2\) with \(V_i=H_1(F_i;\mathbb Z)\) identified with its genuine surface subsummand. The two summands are orthogonal and symplectic: their intersection forms are the internal forms of actual oriented one-boundary surfaces on opposite sides of the separating level cut. Cutting and gluing that one separating circle (zero in each first homology) identifies their direct sum with \(V\). Let \(j_\pm:V\to H_1(H_\pm;\mathbb Z)\) be the true inclusions of the old level into its banks. The map \(j=(j_-,j_+)\) is an integral isomorphism by actual Mayer–Vietoris in the original closed integral homology sphere; the sign on one summand in Mayer–Vietoris is removable by an integral unit. Its two kernels \(L_\pm=\ker j_\pm\) are the true complementary rank-\(g\) meridian Lagrangians.

The genuinely drilled exterior has the two-edge graph of spaces in the separating central-vertex theorem. The true native degree is trivial on each vertex (actual spanning \(F_1\) is disjoint from the bank interiors), and primitive on the underlying graph. Choose the \(F_2\) edge as spanning-tree edge; the \(F_1\) edge then changes the deck step by exactly one. Choose the generator \(t\) of that infinite cyclic covering in this signed direction, allowing its inverse if needed. Over \(\Lambda=\mathbb Z[t^{\pm1}]\), the Mayer–Vietoris map on first homology from the two actual edge-orbit families to the two actual bank-orbit families is, up to the harmless overall sign on one bank,
\[
                        D(t)=
             \begin{pmatrix}
                  j_-|_{V_1}&j_-|_{V_2}\\
                  t j_+|_{V_1}&j_+|_{V_2}
             \end{pmatrix}.
\]
Indeed there is just one translated incidence on the displayed \(F_1\) edge, while the genuine \(F_2\) incidence meets the chosen bank lifts without a shift. On \(H_0\) the corresponding two connected edge orbits and two connected bank orbits have incidence map with determinant \(\pm(t-1)\). It is injective over the Laurent domain (equivalently the true lifted graph is a tree). Thus the full actual \(H_1\) of the infinite cyclic exterior is exactly \(\operatorname{coker}D(t)\) over \(\Lambda\), and \(D(1)=j\) is unimodular. This is not a presentation of the group obtained by ignoring the loop in the base graph.

## 2. The actual symplectic projection and the branched Betti register

Let \(P_1:V\to V_1\) be the projection along \(V_2\), also viewed as a projection endomorphism of \(V\). Put
\[
                        T=j^{-1}P_+ j,\qquad S=P_1 T|_{V_1},
\]
where \(P_+\) is projection onto the second bank homology in \(H_1(H_-)\oplus H_1(H_+)\). The operator \(T\) projects onto \(L_-\) along \(L_+\). Thus for \(v=v_-+v_+\), \(w=w_-+w_+\) with \(v_\pm,w_\pm\in L_\pm\),
\(\omega(Tv,w)=\omega(v_-,w_+)=\omega(v,(I-T)w)\), since each Lagrangian has zero internal pairing. The symplectic adjoint is therefore \(T^*=I-T\). Since \(V_1,V_2\) are orthogonal, it follows that \(S^*=I-S\) on \(V_1\).

Now \(j^{-1}D(t)=I+(t-1)TP_1\). In the genuine block decomposition \(V_1\oplus V_2\) it is lower triangular with blocks \(I+(t-1)S\) and \(I\), and with a single possibly nonzero lower off-diagonal block. Right multiplication by a lower unitriangular block matrix subtracts from the first group of columns the appropriate multiples of the latter identity columns, removing the lower block. Hence the exact module presentation reduces to \(I+(t-1)S\). Its determinant \(F(t)\) is nonzero since \(F(1)=1\). Symplectic adjoint preserves determinant, and \(I+(t-1)S^*=tI+(1-t)S=t(I+(t^{-1}-1)S)\), so \(F(t)=t^{2h}F(t^{-1})\). The genuine normalized order is \(t^{-h}F(t)\), independent of reversing \(t\).

If \(h=1\), a rank-two symplectic adjoint satisfies \(S+S^*=(\operatorname{tr}S)I\); hence \(\operatorname{tr}S=1\) and \(F(t)=t+a(t-1)^2\). This gives the displayed normalized order. If \(a=0\), \(F(t)=t\) is a Laurent unit, so the square presentation is invertible over \(\Lambda\) by its adjugate and the integral module vanishes.

For the actual ordinary degree-\(m\) exterior, the cyclic Wang sequence gives the module coinvariants under \(t^m-1\) plus a split copy of \(\mathbb Z\) represented by the actual covered meridian. The genuine full branched cap kills precisely this latter generator. Over \(\mathbb C\), \(t^m-1\) has distinct roots. At a root of unity \(z\), the normalized determinant can vanish only when \(a\ne0\) and \(z+z^{-1}=2-1/a\). The left side is an algebraic integer in \([-2,2]\), while the right side is rational, hence it is an integer. This forces \(a=\pm1\); \(a=-1\) would give \(3\), impossible. For \(a=1\) the only possibilities are the two primitive sixth roots, and both are simple determinant zeros. At each such simple zero the \(2\)-square specialized matrix has rank exactly one: rank zero would make its determinant vanish to order at least two. The coinvariant homology thus has dimension two if they occur (\(6\mid m\)), and zero otherwise. Genuine closed orientable duality gives precisely the stated rational homology conclusion. \(\square\)