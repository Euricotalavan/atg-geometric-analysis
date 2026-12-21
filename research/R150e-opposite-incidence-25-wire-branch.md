# R150e: an opposite-incidence branch with 25 exact wires

This is a distinct positive control, not a 26-wire construction. Retain the exact R147 seven and put \(E\) on the same fourth page as \(D\). The four new exact wires are now \(DE,P_-E,P_+E,Q_-E\). The unmatched wires are \(AE,BE,Q_+E\), each strictly too long in the book. In particular, this alternative drops both \(A,B\) from the prescribed new anchor set and retains both \(P\) wires. All three new two-double quartets satisfy strict interiority in their true book unfoldings.

## Exact construction

From the fourth page, use the raw coordinates \(a,b,d\) of \(A,B,D\) and the truly spine-reflected coordinates of \(P_\pm,Q_\pm\). Denote the resulting seven planar foci by \(p_i\) and the seven old Lorentz vectors by \(H_i\); \(\langle u,v\rangle=-u_0v_0+u_1v_1+u_2v_2\). The new variable \(e\) is a raw fourth-page coordinate. Let \(c_i(e)=\cosh|e-p_i|\).

Use anchors \(D,P_-,P_+\). The three signed Lorentz rows \((H_{i,0},-H_{i,1},-H_{i,2})\) have determinant about \(-0.3956341\), strictly nonzero in the certified old enclosure. Cramer's rule gives the unique \(U(e)\) satisfying \(-\langle H_i,U\rangle=c_i(e)\) for all three. The new two-dimensional exact system is
\[
 F(e)=\bigl(-\langle U,U\rangle-1,\ c_{Q_-}(e)+\langle H_{Q_-},U\rangle\bigr)=0.
\]
At its certified solution \(U_0>1.9\), so \(U\) is an actual future-sheet hyperbolic point. Each candidate book distance used here is in the same genuine four-page geometry.

The standalone checker first reproduces R147 on its old radius-\(10^{-27}\) interval, then encloses the same old parameters throughout the new system. The radius-\(10^{-11}\) sup-norm box for \(e\) is centered at \((2.17560890983274345764\ldots,\,0.88425967356932948016\ldots)\). The rational preconditioner satisfies \(\|M F(e_0)\|_\infty<3.75\cdot 10^{-13}\) and \(\|I-MDF\|_\infty<5.646\cdot10^{-6}\) throughout the box, which gives the exact root by contraction. The fourth-page depth exceeds \(0.64\), \(DE>0.75\), and all 21 new hyperbolic triple determinants have absolute value greater than \(0.257\). Three remaining positive cosh defects in order \(A,B,Q_+\) exceed \(3.3087,0.51331,0.08686\).

## Strict chambers and limitation of continuation

For each old unfolded segment \(ab\) against \(DE\), exactly one of its supporting line and the supporting line of \(DE\) crosses the other open segment, as certified by products of orientation determinants. In this fixture, \(DE\)'s supporting line crosses the open \(A B\) and \(Q_-Q_+\) segments, while the \(P_-P_+\) supporting line crosses the open \(DE\) segment. In [R149b](R149b-fixed-seven-nonlocal-25-wire-fixture.md), the opposite incidence occurs at both \(AB\) and \(Q_-Q_+\); its \(E\) is strictly below line \(AB\) and the present \(E\) is strictly above it. In particular these fixtures cannot be joined by continuous fourth-page motion in the fixed R147 book while retaining strict interiority in the \(ABDE\) unfolding. A crossing would put \(A,B,E\) on one line, on which no strictly interior quartet of this type can lie. In any attempted deformation of *exact* configurations keeping these labels and the unfolded \(AB\) nondegenerate, with \(D\) always off line \(AB\), the intermediate three-collinear-plus-off-line Euclidean quartet is also impossible to match in \(\mathbb H^2\): the saturated triple forces hyperbolic collinearity, and the strict squared Fermi-distance comparison excludes the fourth distance profile. This is a chamber statement, not exclusion of any chamber individually.

The remaining fifth-wire closure is unresolved. No merely numerical continuation or shrinking-width path is used in the proof.

[Standalone exact replay](../experiments/check-r150e-alternate-25-four-feed-q54.mjs): `node experiments/check-r150e-alternate-25-four-feed-q54.mjs` from the repository root.
