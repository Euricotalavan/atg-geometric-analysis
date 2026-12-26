# An actual active double pair with inertia-free individual disks has linearly growing mod-two cyclic homology and no invariant-direction fibration

**R595 — the actual filled two-knot exterior; no assertion about arbitrary directions or splitting.** Let \(g:N\to Q\) be the genuine double quotient of a simple-threefold regular closure, with actual deck involution \(\tau\) and branch knot \(J\), and suppose the actual \(Q\) is a simply connected closed oriented three-manifold. Let an actual knot \(D\subset Q-J\) have two genuine ordinary degree-one oriented inverse knots \(A,C\subset N\), oriented from \(D\). Assume \(A,C\) individually have genuine oriented embedded spanning disks off the actual fixed branch inverse (in particular this holds in the full-forward-inertia-disjoint six-disk rows). No disjointness between the two disks or between either disk and its ordinary partner is needed.

Fill all forward inertia in \(N\), and keep only the actual two ordinary knot tubes deleted:
\[
       E=N-\operatorname{int}\nu(A\cup C),\qquad
       Y=Q-\operatorname{int}\nu D.
\]
Let \(\alpha_A\in H^1(E;\mathbb Z)\) be the actual signed intersection character of the punctured chosen \(A\)-disk, and \(\alpha_C=\tau^*\alpha_A\). The primitive invariant direction \(\phi=\alpha_A+\alpha_C\) is the true pullback under \(g\) of the preferred meridional generator \(\beta\in H^1(Y;\mathbb Z)\). For every positive integer \(n\), write \(E_n,Y_n\) for the genuine connected ordinary \(n\)-fold cyclic covers determined by \(\phi,\beta\) modulo \(n\). Let
\[
       J_n\subset Y_n
\]
be the actual full ordinary inverse of the downstairs branch \(J\), and define
\[
 d_n=\dim_{\mathbb F_2}H_1(Y_n;\mathbb F_2),\qquad
 r_n=\operatorname{rank}_{\mathbb F_2}
           \bigl(H_1(J_n;\mathbb F_2)\to H_1(Y_n;\mathbb F_2)\bigr).
\]
Then \(J_n\) consists of exactly \(n\) ordinary degree-one circles, and there is an exact mod-two integer register
\[
 b_1(E_n;\mathbb F_2)=n+2d_n-1-r_n-\epsilon_n,\qquad
       0\le r_n\le d_n-1,\quad 0\le\epsilon_n\le d_n-1,             \tag{1}
\]
where \(\epsilon_n\) is the rank of the actual Smith-chain connecting map specified below. In particular
\[
 b_1(E_n;\mathbb F_2)\ge n+1.
\]
For \(D\) an actual unknot in the independently known sphere (so \(Y\) is the known solid torus) equality holds for every \(n\). Thus \(\phi\) never fibres in \(E\). The one-variable Alexander module \(H_1(E_\phi;\mathbb F_2)\) of the actual infinite cyclic cover has free rank one over \(\mathbb F_2[t,t^{-1}]\); its mod-two order, with order zero for a module of positive rank, is zero. More precisely the Betti number in (1) is \(n+O(1)\), and for every \(a\ge0\),
\[
                    b_1(E_{2^a};\mathbb F_2)=2^a+1 .              \tag{2}
\]
The claim is for the specific primitive invariant direction and actual disks, not for arbitrary characters.

## 1. Actual pullback and the ordinary cyclic covers

The chosen actual \(A\)-disk can be made transverse to \(C\), and truncation by small actual ordinary tubes yields a proper oriented surface determining \(\alpha_A\). Its values on the genuine transverse meridians are \(1,0\), respectively; the actual transported disk yields \(\alpha_C\) with values \(0,1\). The pullback \(g^*\beta\) has values \(1,1\) from the genuine degree-one local maps on both ordinary tubes. Therefore \(\delta=\alpha_A+\alpha_C-g^*\beta\) kills both meridians and descends uniquely to an integral character on the actual \(N\) by meridional filling. Its descending class is \(\tau\)-invariant. The invariant rational \(H^1\) of \(N\) is rational \(H^1(Q)=0\): choose a genuine equivariant triangulation adapted to the actual branch and barycentrically subdivide to ensure pointwise simplex stabilizers; invariant rational simplicial cochains are the actual quotient's cochains and averaging commutes with their cohomology. The integral character group is torsionfree, so \(\delta=0\). In particular \(\phi=g^*\beta\) is primitive, both meridian values being \(1\).

The two genuine spanning disks avoid the fixed branch inverse, so their intersection characters evaluate to zero on that actual fixed circle. Since its restriction under the true double quotient is degree one onto \(J\), this gives \(\beta([J])=0\). Thus each actual \(J_n\) is exactly \(n\) disjoint degree-one circles, with no connected higher-degree elevation. The actual pullback of the ordinary cyclic cover \(Y_n\to Y\) along \(g\) is connected because the pulled-back \(\phi\) is primitive. It is precisely \(E_n\), with induced genuine double branched map \(g_n:E_n\to Y_n\) and branch \(J_n\), by the real local models of unbranched base change. One can choose genuine compatible tubes in \(Q,N\) since the \(D\)-tube and both its inverse tubes are ordinary. Thus \(Y_n\) is a genuine compact connected orientable manifold with torus boundary (one boundary torus, since the actual meridian character on the old torus surjects modulo \(n\)). Both \(Y_n,E_n\) have Euler characteristic zero and no absolute top-dimensional homology over \(\mathbb F_2\), because their boundaries are nonempty unions of tori. Consequently \(b_2(Y_n;\mathbb F_2)=d_n-1\).

For a check on the fixed set, the actual \(\tau\) lifts to an involution \(\tau_n\) fixing a chosen point over the actual fixed branch circle, because \(\phi\) is invariant. Its square is a covering map fixing the chosen point and so is the identity; it commutes with the cyclic deck group because its induced automorphism on the cyclic quotient of \(\pi_1(E)\) is trivial. The actual fixed locus is exactly the \(n\) degree-one circles over the branch (or equivalently the fixed locus in the genuine pullback description of \(g_n\)). No freeness or extra involution is inferred in a chart where the branch evaluation is nonzero.

## 2. Exact mod-two chain calculation, including the extra unit in the lower bound

Use a genuine finite simplicial or cellular triangulation of \(Y_n\) adapted to the actual tame branch \(J_n\), and take its actual branched inverse triangulation, subdividing equivariantly if needed. Over \(\mathbb F_2\) the actual quotient map on chains is surjective: each nonbranch cell has two inverse cells and is the image of either, while each actual branch cell has one inverse. Its kernel is exactly the sum of the two actual cells over each nonbranch cell. Taking their summed lifts on the nonbranch relative cells defines the following actual short exact sequence of chain complexes:
\[
 0\longrightarrow C_*(Y_n,J_n;\mathbb F_2)
   \xrightarrow{\ \mathrm{sum\ of\ lifts}\ } C_*(E_n;\mathbb F_2)
   \xrightarrow{\ (g_n)_*\ } C_*(Y_n;\mathbb F_2)
   \longrightarrow0 .                                             \tag{3}
\]
Indeed any branch faces of a nonbranch lifted pair appear twice and cancel modulo two, while the other faces give exactly the same paired-lift operation. Branch cells themselves contribute no quotient kernel. This is the ordinary chain form of the mod-two Smith sequence on the actual compact spaces, including their undisturbed boundary. No Smith calculation on a hypothetical sphere is needed.

Since \(J_n\) is nonempty, \(H_0(Y_n,J_n;\mathbb F_2)=0\). The genuine pair exact sequence gives
\[
           \dim H_1(Y_n,J_n;\mathbb F_2)=d_n-r_n+n-1
\]
because the map from the \(n\)-dimensional \(H_0(J_n)\) to \(H_0(Y_n)\) is surjective. The restricted integral character \(\beta/n\) on \(\pi_1(Y_n)\), defined by dividing the actual integer value on the projected loop by \(n\), is primitive: the true lifted \(n\)-fold meridional loop evaluates to \(1\). Its mod-two reduction is nonzero and annihilates each \(J_n\)-circle because \(\beta(J)=0\). Thus \(r_n\le d_n-1\).

The long exact sequence of (3) has the actual segment
\[
 H_2(Y_n;\mathbb F_2)\xrightarrow{\partial_n} H_1(Y_n,J_n;\mathbb F_2)
   \longrightarrow H_1(E_n;\mathbb F_2)
   \longrightarrow H_1(Y_n;\mathbb F_2)\longrightarrow0 .
\]
Set \(\epsilon_n=\operatorname{rank}\partial_n\); the domain has dimension \(d_n-1\). The dimension equality is exactly (1) and gives \(b_1(E_n)\ge n+d_n-r_n\ge n+1\). This one-unit improvement over the direct fixed-circle Betti inequality uses the real downstairs primitive character and its vanishing on all the actual branch circles. For a known solid-torus downstairs exterior, each cyclic cover is a known solid torus; \(d_n=1\) and \(r_n=\epsilon_n=0\), as asserted.

## 3. True cyclic Alexander free rank and the fibre obstruction

For either compact exterior \(Z=Y,E\) with the stated primitive character \(\psi\), set \(\Lambda=\mathbb F_2[t,t^{-1}]\) and \(M_Z=H_1(Z_\psi;\mathbb F_2)\) for its true connected infinite cyclic cover. The actual finite cellular chain complex lifted to this ordinary cover is finite free over \(\Lambda\), and its chain quotient by \(t^n-1\) is the complex of the actual finite cyclic cover \(Z_n\). In the exact sequence of multiplication by \(t^n-1\), its kernel on \(H_0(Z_\psi;\mathbb F_2)=\Lambda/(t-1)\) is one-dimensional over \(\mathbb F_2\). Hence
\[
       b_1(Z_n;\mathbb F_2)=1+\dim_{\mathbb F_2} M_Z/(t^n-1)M_Z.
\]
Over the actual Laurent polynomial PID write the finitely generated \(M_Z\) as free rank \(s_Z\) and finitely many cyclic torsion summands \(\Lambda/(f_i)\), taking nonzero polynomials without factors \(t\) in place of their equivalent Laurent representatives. The exact formula then is
\[
                   b_1(Z_n;\mathbb F_2)
                   =1+s_Z n+\sum_i\deg\gcd(f_i,t^n-1).              \tag{4}
\]
This is genuine homology of the actual cyclic covers, not a fixed formal substitution of an unrelated polynomial.

The actual closed \(Q\) is an integral homology sphere by simple connectivity and duality. Its genuine knot exterior \(Y\) has \(H_1(Y;\mathbb Z)=\mathbb Z[\mu_D]\) by the true knot-tube pair sequence. Taking \(n=1\) in (4) shows \(s_Y=0\) and every \(f_i\) is coprime to \(t-1\). Hence \(d_n\) is bounded independently of \(n\) by the finite sum of the torsion degrees plus \(1\). For \(n=2^a\) we have \(t^{2^a}-1=(t-1)^{2^a}\) over \(\mathbb F_2\), so \(d_{2^a}=1\); (1) gives the exact (2). In general (1) has both a lower bound \(n+1\) and an upper bound \(n+2d_n-1\), showing \(b_1(E_n)=n+O(1)\). Equation (4) for \(Z=E\) now forces \(s_E=1\) by division by \(n\) and passage to infinity. Thus the one-variable Alexander module for this actual character is nontorsion, with order zero in the stated convention. This is a mod-two conclusion; rational or integral torsion does not follow from it.

Finally, if the supplied primitive \(\phi\) were the character of a genuine fibration of \(E\) over the circle, its actual fibre \(F\) would be connected and compact. The ordinary degree-\(n\) cyclic cover \(E_n\) would be the genuine mapping torus of the \(n\)-th iterate of that same fibre monodromy. Its actual Wang exact sequence gives
\[
             b_1(E_n;\mathbb F_2)
                 \le 1+\dim_{\mathbb F_2}H_1(F;\mathbb F_2),
\]
independent of \(n\), contradicting \(n+1\). This proves the stated actual filled-exterior nonfibration without assumption on the ambient regular closure's geometry or group, and without a recognition or splitting implication. \(\square\)
