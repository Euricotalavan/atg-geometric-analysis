# The actual three-cusp opposite-lid drill fibers in no direction

Use any actual hyperbolic three-cusp exterior \(W_3\) of the supplied odd equivariant central solid-torus grid, with the [genuine \(P\)-and-pants-product marking](poincare-r03-the-actual-solid-torus-central-cap-of-a-three-cusp-grid-is-a-marked-pants-product.md). Every connected finite abelian unbranched cover of it with deck group of order \(d\) has first Betti number at least \(d+2\). In particular \(W_3\) is not a bundle over the circle in **any** direction. Its maximal free abelian Alexander module has rank exactly one over the three-variable Laurent ring (so its ordinary Alexander order is zero), not merely a known positive rank. This concerns the actual drilled exterior; it does not imply a statement about fibering or the group of an arbitrary original closed filling.

## 1. Every nontrivial character gives actual first homology

The actual one-vertex gluing of \(P\) has one product connector from the two true \(C,b_+,b_-\) pants. The genuine pants group maps trivially to \(H_1(P;\mathbb Z)\): its three boundary classes are the named cuffs, all in \(L_P\), and two generate its first homology. In particular restriction to that group of any character \(\chi:H_1(W_3;\mathbb Z)\to\mathbb C^\times\) is trivial. The genuine HNN description also gives
\[
          H_1(W_3;\mathbb Z)=H_1(P;\mathbb Z)\oplus\mathbb Z\langle t_W\rangle
                           \cong\mathbb Z^3
\]
by Mayer–Vietoris, with \(t_W\) any actual access and single traversal of the product. In particular its character value can vary independently of the restriction to the actual \(P\) vertex.

Use the ordinary Mayer–Vietoris sequence of this actual graph of spaces with the rank-one local system \(\mathbb C_\chi\). In the relevant degrees it contains
\[
 H_1(\Pi;\mathbb C)\longrightarrow H_1(P;\mathbb C_\chi)
 \longrightarrow H_1(W_3;\mathbb C_\chi)
 \longrightarrow H_0(\Pi;\mathbb C)\longrightarrow H_0(P;\mathbb C_\chi).
\]
The first map is the difference of the two actual inclusions with the stable/access character factor on one inclusion. This is obtained by cutting the true product at one level and using its two actual endpoint identifications. If \(\chi\) is nontrivial on \(P\), then \(H_0(P;\mathbb C_\chi)=0\), so \(H_1(W_3;\mathbb C_\chi)\twoheadrightarrow H_0(\Pi;\mathbb C)\). Thus the first homology has dimension at least one.

If \(\chi\) is trivial on \(P\) but genuinely nontrivial globally, then it is nontrivial on \(t_W\). Both ordinary pants \(H_1\) maps in this marking are zero. The degree-zero map is multiplication by \(1-\chi(t_W)^{\pm1}\), which is a unit. In this case \(H_1(W_3;\mathbb C_\chi)\cong H_1(P;\mathbb C)=\mathbb C^2\). The trivial character has first Betti number exactly three by the actual meridian basis or the displayed ordinary splitting.

For any actual finite abelian deck quotient \(D\) of order \(d\), decompose its complex regular local system into its \(d\) distinct characters. Their pullbacks to the original exterior are distinct, because the specified deck map is onto. Shapiro's cellular covering identification gives the cover homology as the direct sum of these genuine twisted groups. The trivial term contributes three and every other term contributes at least one, giving \(b_1\ge d+2\). If the actual exterior had a fibration with connected compact fibre \(F_*\), its primitive fibre character would give a genuine degree-\(d\) cyclic cover for every \(d\), each the mapping torus of the \(d\)-th return map on the **same** compact \(F_*\). Its first Betti number is at most \(1+b_1(F_*)\) by the mapping-torus exact sequence, a contradiction. If a fibration is first presented with disconnected compact fibre, connectedness of the total space permutes the components cyclically; take one component and its actual cyclic return to obtain a fibration with connected fibre. Thus no fibration direction escapes the argument.

## 2. Compute the exact generic rank in the genuine two-level gluing

Use the fraction field \(K=\mathbb Q(u,v,t_W)\) of the Laurent ring of the actual abelianization, with \(u,v\) a genuine basis of the \(P\)-vertex abelianization and separate \(t_W\)-coordinate. Work first over \(K_0=\mathbb Q(u,v)\) on \(P\). By the [actual opposite-lid annular cut](poincare-r03-every-actual-opposite-lid-product-parent-with-coprime-rim-difference-has-negative-curvature-daughters.md#1-the-true-attached-rim-and-the-exact-integral-cap-criterion), \(P\) has the other genuine graph-of-spaces structure, with \(R=F_{1,1}\times I\) as vertex and the two old primitive foot collars as ends of a single annular connector. In this actual abelian marking the genuine lower generator \(x\) maps to \(u^{-p}\) (after orienting \(u\)); the upper \(b\)-foot has the same nontrivial character value. The old annulus therefore has zero twisted homology in all degrees, since its single circle boundary operator is \(1-u^{-p}\ne0\) over \(K_0\). By Mayer–Vietoris the actual \(R\)-inclusion identifies \(H_1(P;K_0)\) with \(H_1(F_{1,1};K_0)\), which is one-dimensional (a rank-two rose with nonzero degree-one boundary row). Also \(H_0(P;K_0)=0\).

The actual \(C\)-rim in each of the two old pants is a copy of the genuine puncture boundary of \(F_{1,1}\), in the actual old \(R\)-marking up to a base path. In the rank-two rose basis \(x,y\), its based word is a commutator up to inversion and conjugation. The cellular twisted cycle of the commutator \([x,y]\) is
\[
                       (1-\chi(y),\ \chi(x)-1) .
\]
This is nonzero since \(\chi(x)=u^{-p}\ne1\), and represents a nonzero homology class because the rose has no two-cells. Inversion or a native change of access multiplies this cycle by a nonzero field scalar, so each of the two true pants-face \(C\)-directions has nonzero image in \(H_1(P;K_0)\). The true difference map on the corresponding \(C\)-basis direction from the connector to the vertex therefore has form \(A-t_W^{\pm1}B\) with \(A,B\ne0\) in \(H_1(P;K_0)\) (any actual scalar basepath factors in \(P\) are absorbed there). The independence of the stable \(t_W\) makes this nonzero over \(K\). The edge \(H_1\) map is consequently onto the one-dimensional vertex \(H_1(P;K)\).

Now the same exact sequence as in §1 gives \(H_1(W_3;K)\cong H_0(\Pi;K)=K\) since \(H_0(P;K)=0\). Tensoring the actual maximal free abelian cover chain complex with its Laurent fraction field gives precisely these local coefficient chains; the localization is flat. Hence the genuine Alexander module has rank exactly one as stated. This calculation distinguishes the two different actual splittings of the exterior and of the vertex and does not substitute one graph of spaces for the other.