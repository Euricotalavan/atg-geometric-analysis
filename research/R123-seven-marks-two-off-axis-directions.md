# Two distinct off-axis directions in a single seven-point spectral configuration

## Statement

In the curvature \(-1\) hyperbolic plane, mark \(O\), \(X_\pm,Y_\pm\) at radius one on two perpendicular geodesics through \(O\), and \(D_+,D_-\) at radius \(r=1/5\) in directions \(\pi/4,3\pi/4\) from \(+X\) toward \(+Y\). There is one common-scale spectral point realizing all 21 distances. The construction uses the planar joint-detour hypotheses in [R121](R121-exact-six-mark-hyperbolic-diagonal.md) and the same-field relative selection described below. No two independently chosen six-point witnesses are identified.

Set
\[
 L=\operatorname{arcosh}(\cosh^2 1),\quad k=2-L,\quad
 H_\pm=\operatorname{arcosh}\!\left(\cosh1\cosh r\mp\frac{\sinh1\sinh r}{\sqrt2}\right),\quad
 b_\pm=1+r-H_\pm,\quad J=\tfrac12\operatorname{arcosh}(\cosh^2 r).
\]
The \(X\)-to-\(D\) wires are \(H_+\) when the signs agree, \(H_-\) when they disagree. The two \(Y_+\)-to-\(D\) wires both equal \(H_+\); the two \(Y_-\)-to-\(D\) wires both equal \(H_-\). The \(D_+\)-to-\(D_-\) distance is \(2J\) because their angle is \(\pi/2\).

## A shared planar core

Let \(B=b_++b_-\), \(C=b_+^2+b_-^2\), \(\lambda=r-b_--J\), \(U=\lambda B+b_+b_-\). Choose
\[
 t=\frac{U+\sqrt{U^2+4\lambda b_+b_-(b_--b_+)}}{4\lambda},\quad
 \rho=\frac{tB-C/2}{2t-B},\quad
 x=\rho-b_--\frac{\rho b_-}{t}+\frac{b_-^2}{2t},\quad
 y=\sqrt{\rho^2-x^2}.
\]
Use old planar gates \(O\), \(X_\pm^0=(\pm t,0)\), \(Q_\pm=(\pm x,y)\). The choice of \(\rho\) gives
\[
 |X_+^0-Q_+|=t+\rho-b_+,\qquad |X_-^0-Q_+|=t+\rho-b_-.
\]
Indeed, \(x=\rho A(b_-,t)=-\rho A(b_+,t)\) with \(A(b,t)=1-b/\rho-b/t+b^2/(2t\rho)\); squaring and the verified positive branch gives the two identities. The other two follow by reflection. Also \(x+r-\rho=J\): multiply that equality by \(t\), use the expression for \(x\), and substitute \(\rho\) to obtain
\[
 \lambda t(2t-B)=b_+b_-\bigl(t+(b_--b_+)/2\bigr).
\]
The displayed \(t\) is the positive-square-root branch of exactly this quadratic. Thus attaching the old terminal tails \(1-t\) to \(X_\pm^0\) and \(r-\rho\) to \(Q_\pm\) eventually gives the ten correct distances among \(O,X_\pm,D_\pm\). In particular the two true distinct \(D\) labels already have the correct distance from their shared plane and their own tails. The certificate proves \(r-\rho>.00001170905\); no signed or zero radial correction is used.

## Two actual triangle controllers on the same old plane

For the lower \(Y_-\) fold use ordinary coordinates, \(s=.99\) and \(b=b_-\). For the upper \(Y_+\) fold use local coordinates \((x,y)\mapsto(x,-y)\), \(s=.96\) and \(b=b_+\). In either set of local coordinates write \(Q=Q_+\), \(X=X_+^0\), and set
\[
 D_X=s+t-k,\qquad D_Q=s+\rho-b.
\]
The virtual focus \(V=(-p,-q)\) is selected as the positive-rotated intersection of the circles centered at \(X,Q\) with radii \(D_X,D_Q\). Explicitly, for \(e=(Q-X)/\lvert Q-X\rvert\), \(Re=(-e_y,e_x)\), let
\[
 \beta=\frac{D_X^2-D_Q^2+\lvert Q-X\rvert^2}{2\lvert Q-X\rvert},
 \qquad V=X+\beta e+\sqrt{D_X^2-\beta^2}\,Re.
\]
Then use \(d=(s^2-p^2-q^2)/(2(s-q))\), \(m=p/(s+q-2d)\), \(A=(0,-d)\), and folded site \(Z=(0,s-2d)\). The controller is the triangle
\[
 K=\operatorname{conv}\{A,(\tfrac7{20},-d-\tfrac7{20}m),(-\tfrac7{20},-d-\tfrac7{20}m)\}.
\]
As in R121, \(V\) is the reflection of \(Z\) in the right supporting line. The true chords \([V,X]\) and \([V,Q]\) hit its finite right edge at interior abscissas. They are respectively in \((.14966098,.14966099)\), \((.02276820,.02276821)\) for the upper fold, and \((.26928851,.26928852)\), \((.02811546,.02811547)\) for the lower fold. Every value is strictly below \(.35\) and strictly above zero. The exact checker verifies opposite signed heights and positive arm lengths. Reflection provides the lower bound for the triangulated detour through all of \(K\), and the actual crossing proves equality. By horizontal symmetry, the same logic handles \(X_-^0,Q_-\) in both folds. The horizontal supporting line through \(A\) reflects \(Z\) into \((0,-s)\), giving exact detours \(s\) to \(O\) and \(s-d\) to \(A\).

## One price witness, not two separate choices

Predeclare the five old gates, both triangles, and both folded physical sites in one genuinely priced Euclidean flat chart. Include currently unused second-fold geometry in this chart before the first selection. Form the first joint Chessa planar selection on its six old terminals \(O,X_\pm^0,Q_\pm,A_+\) and the copied new output \(W_+\). Form the second selection with its finite convex-controller and old endpoints in the *same retained planar chart*. In the second application of the relative selection rule keep the entire first finite spectral configuration, including \(W_+\), as the protected physical host. Its extra mark is not a physical input in the second detour tuple. The planar detour theorem supplies all six tight wire targets to the one new output \(W_-\); relative selection preserves the full first host rather than matching only some pairwise distances. More explicitly, use [Chessa, 2612.04680 v1, §§6.1–6.3, Lemmas 9–11](https://hexagonmath.org/pdf/2612.04680v1#page=12) with that finite host as the first pure page. The normalization uses its actual width, not the width of the planar subchart. For every product of the named mixed wires, including repeats, the folded tensor is supported entirely in the original Euclidean chart (the first copied output has unit dimension in these products). Its inherited price is therefore the planar price. Theorem 23 of [Chessa v4](https://hexagonmath.org/pdf/2612.02196v4#page=18) supplies the joint mixed products for the extension on the subsemiring generated by the pure pages and these wires, as in v4 Lemmas 24–25. In particular this does not apply a Euclidean-page corollary to the nonplanar host.

After these selections, in the common CAT(0) realization we have
\[
 d(W_\pm,O)=s_\pm,\qquad d(W_\pm,A_\pm)=s_\pm-d_\pm,\qquad d(O,A_\pm)=d_\pm.
\]
Therefore \([O,W_\pm]\) contains \([O,A_\pm]\). The two latter segments in the retained Euclidean chart are oppositely directed along its vertical axis. Hence \([W_+,O]\cup[O,W_-]\) is locally geodesic at \(O\), and the CAT(0) local-to-global property implies \(d(W_+,W_-)=s_++s_-\). No independent \(W_+W_-\) mixed constraint or unsupported planar gluing theorem is asserted.

Only now apply [Grenfell, Theorem 10.1](https://hexagonmath.org/pdf/2612.03435v1#page=21) to attach the six positive tails: two \(1-t\) at \(X_\pm^0\), two \(r-\rho\) at \(Q_\pm\), and \(1-s_+,1-s_-\) at \(W_+,W_-\). Each of the ten \(Y\)-to-old-mark wires is exact after adding its endpoint tail lengths; the final \(Y_+Y_-\) wire is \(2\). This gives the ten old wires, the ten \(Y\)-to-old wires, and their single remaining mutual wire, all 21 in one realization.

The accompanying standalone Q54 checker [`atg-r123-seven-two-off-axis-q54.mjs`](../experiments/atg-r123-seven-two-off-axis-q54.mjs) uses exact outward interval arithmetic for every strict branch, face, arm and tail condition. A [second checker](../experiments/atg-r123-seven-two-off-axis-independent-q54.mjs) verifies the calibration by an independent IVT bracket and recomputes both reflections. The distance equalities themselves follow from the displayed identities, not from numerical agreement. The result concerns this finite pattern, not arbitrary off-axis sets, the full hyperbolic plane, or a Lean verification.
