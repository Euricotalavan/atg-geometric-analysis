# The actual flat order-five two-cusp parent has an exact marked two-peripheral presentation

Use the genuine two-cusp parent \(V\) with the explicit flat two-scar co-core \(\delta_0\) and true scar coordinates \(\ell,\eta\) of the [fixed-reference construction](poincare-r03-one-explicit-actual-two-scar-order-five-family-has-no-finite-original-group.md). The following is a presentation of its original fundamental group with both actual peripheral maps, including the true orientation of its outer meridian. Consequently every marked double filling is given by two explicit peripheral words, and its integral first homology is zero exactly when
\[
                         |5bv-7bu-20au|=1,
\]
where the literal slopes in the stated signed markings are \(u\mu+v\sigma\) outside and \(a\ell+b\eta\) inside. This assertion covers arbitrary primitive slopes on these two true tori, not just the distance-one stripe.

## 1. Drill the genuine core, with the two actual longitudinal tracks

Use the physical \(W=S^1_s\times[-1,1]_X\times[-1,1]_Y\) of the fixed annular parent. Drill a small tubular neighborhood of its actual core \(S^1_s\times\{(0,0)\}\), leaving \(T^2\times I\) with both original \(X=\pm1\) port annuli on its outside face. Glue those same annuli to the original lower and upper \(a,b\) feet of \(R=F\times I\). Before the lower handle the resulting space has the old genus-two level and the actual new outer boundary torus. Attaching the true two-handle of \(\delta_0\) on the old level compresses it to the inner cusp. This is exactly the original two-cusp construction \(R\cup_S C_{\delta_0}\) up to adding a boundary product collar: when the old full \(W\) is present, its four real rectangle faces glue to the two actual annular strips in \(R\) and the two actual annular strips in \(C_{\delta_0}\). Together they make the whole original outer torus of \(R\cup_S C_{\delta_0}\); the other true torus is its lower torus after the actual compression. Deleting the interior core tube from that full \(W\) just attaches the genuine \(T^2\times I\) collar to this entire original outer torus, using its four faces with the same labels. Rebracketing the same actual attachment alternatively gives the drilled annular parent with its \(\delta_0\) handle and the unfilled lower torus, as used here. This is the [fixed-\(V\) setup, §1](poincare-r03-one-actual-two-cusp-parent-realizes-hyperbolic-original-order-five-homology-spheres-with-a-fixed-cyclic-auxiliary.md#1-keep-the-actual-compressionbody-unfilled-and-prove-both-cusps-are-hyperbolic).

Keep the actual \(z\)-base at the lower \(a\)-foot and write \(t=t_0\) for the genuine based path consisting of the vertical \(z\)-track to the upper \(b\)-foot and its return through \(W\) along the fixed-longitude \(Y=-1\) strip, with the short transverse port intervals at \(s=0\). Let \(t_1\) be the same path with the \(Y=+1\) return. Then
\[
                       \mu=t_0^{-1}t_1,\qquad t_1=t\mu .
\]
Indeed the two common vertical segments cancel, leaving the old meridian rectangle perimeter at \(s=0\), winding once around the drilled core. This chooses the sign of the genuine meridian \(\mu\), and the positive lower port \(x\) is the genuine common longitude \(\sigma\) on the same torus, transported along its product collar. These two actual peripheral paths commute. With this basis the strip transport \(\alpha_d=\mu+2d\sigma\) has the positive sign (if an earlier outer meridian orientation is reversed, the corresponding sign notation \(\kappa\) reverses).

Van Kampen before the \(\delta_0\)-handle gives the two-vertex graph of groups with one vertex the true \(F(x,y)\) and one the true torus vertex \(\langle x,\mu\mid[x,\mu]=1\rangle\). The tree annulus is the lower actual \(a\)-foot; the non-tree annulus uses the actual single crossing \(t\) and the upper based foot \(b=yxy^3xy\). Thus the two relations there are \([x,\mu]=1\) and \(txt^{-1}=yxy^3xy\). The even involution \(j\) exchanges the two real transverse returns, \(j(t)=t_1\), while the one full annulus twist adds a positive lower \(x\)-turn to either real return; its longitude rotation profile preserves the drilled tubular neighborhood. Hence the literal odd action on the \(z\)-based letter is \(r_z(t)=t\mu x\). The based corrections along \(h:z\to d\) are exactly the old \(r(h)h^{-1}=y\), supported in the original lower lid and unaffected by drilling. For the actual connected \(\delta_0\) smoothing this gives
\[
                 w=yt,\qquad \bar w=y^{-2}t\mu x y,\qquad
            \pi_1(V)=\langle x,y,t,\mu\mid txt^{-1}=yxy^3xy,\ [x,\mu]=1,\ w\bar w=1\rangle .
\]
In particular the \(\mu\)-fill restores exactly the previous first actual co-core word, not just its homology class. The positive strip transport is also verified directly: after the real \(J^d\) crossing replacements the two halves are \(ytx^d\) and \(y^{-2}t\mu x^{1-d}y\). Rebase \(t'=tx^d,\ \mu'=\mu x^{-2d}\) on the fixed co-core presentation. The original restoring \(\mu=1\) becomes the literal slope word \(\mu' x^{2d}\), agreeing with the fixed normalized outer stripe.

## 2. Keep the actual scar-chord words and abelianize all fillings

Let \(E=wxw^{-1}\). The [old cut-chord paths](poincare-r03-one-explicit-actual-two-scar-order-five-family-has-no-finite-original-group.md#2-read-the-second-meridian-from-genuine-scar-chords) lie on the original level, and the same chords lie in the real two \(\delta_0\) scar disks. The \(e_0\) prefix still reads \(E\). After \(w\bar w=1\), the \(e_1\) contribution using the initial \(w\) is still \(r_d(x)^{-1}=y^{-1}xy\); only the new \(\bar w\), which cancels, now uses the opposite real meridional track. The first central half \(C_1\) uses the same short lower arcs so still has \(x^{-1}\), with the full second-scar access corrected by \(w^{-1}\) as before. Thus the actual inner peripheral words in the drilled group are
\[
                        L=E y^{-1}xy,\qquad N=E x^{-1}w^{-1}.
\]
They represent the genuine basis \(\ell,\eta\) of the inner torus, based by these actual accesses, and commute there. Hence true outer and inner fillings add exactly the relations \(\mu^u x^v=1\), \(L^aN^b=1\), respectively, by van Kampen with the two attached solid tori.

For the signed abelianization the first relation gives \(x=-5y\), and the third gives \(\mu=5y-2t\). There are no other abelian relations, so \(H_1(V)=\mathbb Zy\oplus\mathbb Zt\). In these genuine based coordinates the two inner classes are \(L=-10y,\ N=-y-t\), and the filling columns are
\[
                       (5(u-v),-2u),\qquad (-10a-b,-b).
\]
Their determinant is \(5bv-7bu-20au\). Since the closures are oriented closed 3-manifolds, vanishing integral first homology is equivalent to being an integral homology sphere; the zero determinant, rank-one and torsion cases are governed by the same two-column integral matrix. In particular \(\eta\) has \(a=0,b=1\), and the known solid-torus stage in the explicit model has the independent [actual standard-sphere determinant test](poincare-r03-the-explicit-actual-flat-order-five-two-cusp-parent-has-an-exact-standard-sphere-filling-curve.md), now with \(\kappa=+1\). The present presentation does not recognize manifold type merely from its determinant.
