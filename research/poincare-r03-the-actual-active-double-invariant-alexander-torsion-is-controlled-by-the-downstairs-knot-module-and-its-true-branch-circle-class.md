# The actual active-double invariant Alexander torsion is controlled by the downstairs knot module and its true branch-circle class

**R595 — exact mod-two Laurent sequence and torsion-factor arithmetic.** Use the actual filled active-double exterior map \(g:E\to Y\), both ordinary degree-one inverse knots \(A,C\) individually disk-bounding off the fixed branch, and its primitive invariant character \(\phi=g^*\beta\), as in the [actual cyclic Betti register](poincare-r03-an-actual-active-double-pair-with-inertia-free-individual-disks-has-linearly-growing-mod-two-cyclic-homology-and-no-invariant-direction-fibration.md). Thus \(Q\) is the supplied simply connected closed oriented manifold, \(Y=Q-\operatorname{int}\nu D\), \(E=N-\operatorname{int}\nu(A\cup C)\), and \(\beta(J)=0\) for the actual single branch knot \(J\) of this twofold quotient. With \(\Lambda=\mathbb F_2[t,t^{-1}]\), write \(M_Y=H_1(Y_\beta;\mathbb F_2)\), \(M_E=H_1(E_\phi;\mathbb F_2)\) for the actual connected infinite cyclic cover modules. Let \(u\in M_Y\) be the class of one chosen actual degree-one \(J\)-elevation in \(Y_\beta\), with its translates indexed by \(t\).

Then the following is a genuine exact sequence of \(\Lambda\)-modules (the displayed direct-sum identification is algebraic, not a topological splitting):
\[
       0\longrightarrow\Lambda\oplus(M_Y/\Lambda u)
           \longrightarrow M_E\longrightarrow M_Y
           \longrightarrow0 .                                    \tag{1}
\]
In particular \(M_Y\) is torsion, \(M_E\) has free rank exactly one, and its torsion submodule has order dividing the square of the downstairs Alexander order. More precisely write \(\Delta_Y=\operatorname{ord}_\Lambda(M_Y)\) and \(\Delta_{E,\mathrm{tor}}=\operatorname{ord}_\Lambda(\operatorname{Tor}_\Lambda M_E)\) with the zero module having order \(1\). There exist true factors \(a,b\in\Lambda-\{0\}\), each dividing \(\Delta_Y\), such that
\[
                        a\,b\,\Delta_{E,\mathrm{tor}}=\Delta_Y^2  \tag{2}
\]
up to the Laurent units. Here \(b\) is the order of the true cyclic submodule \(\Lambda u\), and \(a\) is the cyclic index of the free-line injection induced by (1) modulo torsion. This is a mod-two module statement. It does not assert a splitting of (1), an ordinary nonzero Alexander polynomial for \(E\), or any link separation. In the actual known-unknot downstairs case, or more generally whenever \(M_Y=0\), the exact module is \(M_E\cong\Lambda\).

## Proof

Use compatible actual infinite cyclic coverings and the genuine pullback construction, as in the finite-cover proof. The actual branch inverse \(J_\infty\subset Y_\beta\) consists of one freely indexed \(\mathbb Z\)-orbit of compact degree-one circles (because \(\beta(J)=0\)). Its homology in degrees zero and one, with \(\mathbb F_2\)-coefficients, is the free rank-one module \(\Lambda\) in both degrees. The actual double quotient of \(E_\phi\) is \(Y_\beta\), with precisely this branch. The \(\mathbb Z\) covering translations commute with the double quotient and all true local branch markings. Lift the actual finite adapted chain construction to these ordinary infinite cyclic covers; its paired off-branch cells again give
\[
 0\longrightarrow C_*(Y_\beta,J_\infty;\mathbb F_2)
    \longrightarrow C_*(E_\phi;\mathbb F_2)
    \longrightarrow C_*(Y_\beta;\mathbb F_2)\longrightarrow0
\]
of genuine \(\Lambda\)-chain complexes. Each cell has finitely supported ordinary chains; the mod-two cancellation of actual branch faces is the exact same local calculation as for the finite cyclic covers. In particular no locally infinite sum is taken.

As proved in the prior true finite-cover formula, \(M_Y\) is torsion since \(b_1(Y;\mathbb F_2)=1\) and the actual character is primitive. Also \(H_2(Y_\beta;\mathbb F_2)=0\). For the latter, the actual compact three-manifold \(Y\) has nonempty boundary, so it has a finite two-dimensional spine: in a genuine finite triangulation choose a spanning tree of the tetrahedron dual adjacency graph joined to a boundary face, and collapse tetrahedra successively starting from that boundary, along a free face toward the already reached tetrahedron/boundary at each step. Each shared face to a not-yet reached child remains after the parent collapse. This supplies a finite two-complex homotopy equivalent to \(Y\); lifting the elementary collapses supplies the corresponding genuine infinite cyclic CW equivalence. Thus its \(H_2\) module is a submodule of a finite free \(\Lambda\)-module and is torsionfree. Localizing by \(\mathbb F_2(t)\), the Euler characteristic is the actual \(\chi(Y)=0\), with both \(H_0(Y_\beta)=\Lambda/(t-1)\) and \(H_1(Y_\beta)=M_Y\) torsion. Hence the \(H_2\) rank is zero, and torsionfreeness gives the asserted vanishing.

The ordinary pair exact sequence in degrees one and zero now gives
\[
 0\longrightarrow M_Y/\Lambda u\longrightarrow
 H_1(Y_\beta,J_\infty;\mathbb F_2)\longrightarrow
 \ker\{\Lambda=H_0(J_\infty)\to H_0(Y_\beta)=\Lambda/(t-1)\}
 \longrightarrow0 .
\]
Here \(H_1(J_\infty)\to M_Y\) sends the actual chosen generator to \(u\), hence its image is precisely \(\Lambda u\). The indicated map on \(H_0\) sends a true component to the unique connected ambient component and is the augmentation quotient; its kernel is \((t-1)\Lambda\cong\Lambda\), a free rank-one module. Therefore this short exact sequence splits algebraically with middle module \((M_Y/\Lambda u)\oplus\Lambda\). Also the relative \(H_0\) is zero. The earlier branched chain sequence's long exact sequence, using \(H_2(Y_\beta)=0\) and relative \(H_0=0\), is exactly (1). The rank conclusion follows at once.

For the torsion claim set \(T_E=\operatorname{Tor}_\Lambda M_E\), \(T_Y=M_Y\), and \(T_B=M_Y/\Lambda u\). The injection in (1) identifies \(T_B\) with the torsion subgroup of its image and hence with the intersection of that image with \(T_E\). Quotienting by torsion gives an injective map of free rank-one modules \(\Lambda\to M_E/T_E\cong\Lambda\), whose image has cyclic index module \(\Lambda/(a)\) for a nonzero \(a\), well-defined up to a unit. There is consequently the genuine exact sequence of torsion modules
\[
             0\to T_B\to T_E\to T_Y\to\Lambda/(a)\to0 .
\]
Indeed the last term is the cokernel after restoring the image of the free line, or the quotient \(M_E/(\operatorname{im}(1)+T_E)\). It is a quotient of \(T_Y\), so \(a\) divides \(\Delta_Y\). Likewise \(\Lambda u\) is a cyclic torsion submodule of \(T_Y\), with order \(b\mid\Delta_Y\). Order multiplicativity over the Laurent PID yields \(\operatorname{ord}(T_B)=\Delta_Y/b\) and \(a\,\operatorname{ord}(T_E)=\operatorname{ord}(T_B)\Delta_Y\), proving (2). If \(M_Y=0\), (1) says \(M_E=\Lambda\) exactly. All modules and inclusions used are the actual cyclic-cover modules, with no assumption that an arbitrary knot exterior group is linear or residually finite. \(\square\)
