# R146f: a complete four-page center metric and a seven-label family with exactly one unmatched wire

This is a finite hyperbolic metric result. It gives an exact five-center $2+1+1+1$ four-page book configuration of strictly positive heights. It then gives, for all sufficiently small positive widths, one book and one hyperbolic configuration of seven distinct labels with exactly 20 of their 21 pairwise distances equal. The only mismatch is $Q_-D$, which is strictly shorter in the book. Deleting $Q_-$ consequently gives a full exact non-tower six-site configuration occupying four pages. Neither a seven-site exact realization nor minimality of four pages for this new six-site metric is claimed.

## 1. The exact center seed

Follow [the R144 fixed-anchor comparison construction](R144g-finite-anchor-six-and-conditional-seventh.md) using $A=(1,0,0),B=(\cosh L,\sinh L,0)$ in the hyperboloid and $A_E=(0,0),B_E=(L,0)$ in the raw planar chart. The point $P$ has polar radius $r$ and $(\cos\theta,\sin\theta)=(3/5,4/5)$ about $A$. Use the positive raw comparison sign at $P,Q$, the reversed plus-null unit direction $v_P$ at $P$, and the forward minus-null unit direction $v_Q$ at $Q$. At width zero $Q_H=\exp_{P_H}(\ell v_{P,H})$ and $Q^\star=p_E+\ell v_{P,E}$, so the chosen spine is the perpendicular bisector of the raw $q_E$ and $Q^\star$. The normal $n$ is directed from the former to the latter. The resulting reflection in the spine is $S$.

Use [R145's B-signed singleton chart](R145d-noncollapsed-signed-singleton-branch.md). With
$$
 e_E = \frac{1-\tau^2}{1+\tau^2}n+\frac{2\tau}{1+\tau^2}Jn,\qquad
 e_H=(e_E\cdot v_{P,E})v_{P,H}-(e_E\cdot Jv_{P,E})Jv_{P,H},
$$
put $D_H=\exp_{P_H}(\rho e_H)$, $D^\star=p_E+\rho e_E$, and $d_E=S(D^\star)$. This matches the $PD$ distance and the $P$-directional cosine identically. The signed transverse ratios to anchor $B$ are opposite across the two geometries, so the unsigned angle $BPD$ also matches. The geometric setup and strict sign gates are as in R145, with a new choice of shape.

The five unknowns $(L,r,\ell,\tau,\rho)$ satisfy these five simultaneous rows:
1. the R144 incoming cosine residual at $Q$ to $P$ is zero;
2. the $BD$ hyperbolic cosh-distance minus the book cosh-distance is zero;
3. the opposite-signed $AD$ cosh-distance difference is zero;
4. $h_D=n\cdot D^\star-h=.044$ exactly;
5. $\cosh|D^\star-q_E|+\langle Q_H,D_H\rangle_L=0$, i.e. the $QD$ wire matches.

The standalone runner evaluates the exact analytic rows with directed fixed-scale integer intervals and forward automatic differentiation. It refines a rational center and checks the contraction $X\mapsto X-MF(X)$ over a closed sup-norm box of radius $10^{-14}$ around the resulting rational center. The preconditioner $M$ is numerical only as a proposal: the enclosure tests for $\|I-MDF\|_\infty<.000777$ and $\|MF(X_0)\|_\infty<2.1\cdot10^{-32}$ are directed and sufficient for existence and uniqueness of an exact zero in the box. The displayed coordinate center, rounded for reference, is
$$
 (1.422977696597863,\ 2.727362788437286,\
 2.300148908454638,\ .560826617090953,\ 1.795964751811459).
$$
Invertibility of $DF$ follows from the same contraction bound. The pages have strictly positive book depth: every old spine gate is $>.383$, and $h_D=.044$. The fourth-page candidate is not collapsed. The incoming cosine at $Q$ is in $(.67799,.67800)$, so the $Q$-split is non-tangent to $QP$. The $D^\star$ ray has signed transverse component $e_E\cdot Jv_{P,E}>.09$ and the prescribed $B$ transverse signs persist. All ten distances of $A,B,P,Q,D$ therefore agree.

At this exact root the $Q$-first variation toward $D$ does not match. In the raw $Q$ chart define $d=|D^\star-q_E|=d_H(Q,D)>0$ and
$$
 {\cal A}_Q=
 \operatorname{sinhc}(d)\,v_{Q,E}\cdot(D^\star-q_E)
       -\langle v_{Q,H},D_H\rangle_L.
$$
Since the $QD$ distance already matches, ${\cal A}_Q/\sinh d=\cos_E-\cos_H$ is the difference of the two directional cosines. The runner verifies $-.00918<{\cal A}_Q<-.00917$.

## 2. A finite P-double comparison keeps both singleton wires exactly

Use the R144 companion construction at positive small width $\epsilon$ with true centered hyperbolic endpoints $P_\pm$ and $Q_\pm$. In particular each pair takes its exact Euclidean chord length $2\epsilon$ in its chosen raw anchor comparison page. Use independent $\ell_E,\ell_H$ and the two scaled yaw variables to choose the live $Q_H$ and reflected midpoint $Q^\star$ as in R144. The actual spine bisects $Q^\star$ and the raw midpoint of the two $Q$ companions. The unit vector $v_{P,E}$ is the normalized raw companion chord at the midpoint $\bar p_E$. All its changes and the spine are analytic in the live variables.

Construct the live $D_H=\exp_{P_H}(\rho e_H)$ with the same displayed signed angular formula, using the live spine and $P$ chord directions. The Euclidean endpoint now uses the **actual finite P pair**, not simply the zero-width polar formula. Write $d_\pm=d_H(P_\pm,D_H)$, and set
$$
 x_D=\frac{d_-^2-d_+^2}{4\epsilon},\qquad
 y_D=\sqrt{\frac{d_-^2+d_+^2}{2}-\epsilon^2-x_D^2},
 \qquad
 D^\star=\bar p_E+x_Dv_{P,E}+y_D Jv_{P,E}.
$$
In this true planar chart the points $P_\pm$ are $\bar p_E\pm\epsilon v_{P,E}$. The formula is their two-circle intersection, so **both** $P_\pm D$ distances are exact when $D$ is put on its own fourth page with raw endpoint $d_E=S(D^\star)$. The quotient defining $x_D$ has a removable zero because the two squared distances are analytic and agree at $\epsilon=0$. First variation gives its value $\rho(e_E\cdot v_{P,E})$. Thus the $y_D$ radicand tends to $\rho^2(e_E\cdot Jv_{P,E})^2>0$, and its positive root recovers the intended signed zero-width point. This proves analytic extension and strict positive height in a neighborhood. No distance to $P_\pm$ is fitted independently of this one actual endpoint.

## 3. Coupled continuation of the other wires

With the bearing cosine $3/5$ still fixed, use eight real unknowns $L,r,\ell_H,\ell_E,\tau,\rho,u_E,u_H$. Enforce the four R144 Hadamard equations for $P_\pm Q_\pm$, and four further analytic rows: the actual $AD$ and $BD$ cosh-distance differences, height $h_D=.044$, and the actual $Q_+D$ cosh-distance difference. For the live $BD$ row use the TRUE dot product to $D_H$, not a cosine-law expression presuming an exact live hinge. Its zero-width value is exactly the certified $BD$ row because the matching signed ratio holds there for the whole local zero-width chart. Similarly all other live rows reduce to the certified center rows at width zero, except for the additional mean relation $\ell_E-\ell_H=0$.

At zero width the two normalized R144 yaw equations have their explicit nonzero solution and nonsingular $2\times2$ yaw Jacobian, using the verified non-tangency at $Q$. The remaining six rows are independent of the two yaw variables at zero width. On the diagonal $\ell_E=\ell_H$ their Jacobian is the certified $5\times5$ center Jacobian; the difference $\ell_E-\ell_H$ is the sixth independent row. Therefore the full eight-row analytic system has nonsingular derivative in the eight unknowns. The analytic implicit function theorem yields exact configurations for every sufficiently small positive width. The strict spine/height gates, distinct centers, and nonzero companion widths persist. Altogether 20 wires are exact: anchor pair and its wires, the two internal companion wires, all four cross-companion wires, both $P_\pm D$ wires, and $Q_+D$.

For the remaining wire, let $a_\pm=d_E(Q_\pm,D)-d_H(Q_\pm,D)$ in the live scenes. The normalized difference $(a_+-a_-)/(2\epsilon)$ tends by first variation to $-{\cal A}_Q/\sinh d$. Here the center motions cause no problem: take the centered endpoint difference with the live $D$, centers and directions fixed at each width, then pass to their limits. Thus $a_+=0$ by construction and
$$
 \lim_{\epsilon\downarrow0}\frac{a_-}{2\epsilon}=\frac{{\cal A}_Q}{\sinh d}<0.
$$
So the one excluded wire really does fail, with the sign asserted. No equality of all 21 is claimed.

Deleting $Q_-$ gives six marks sharing all 15 distances across the four pages. No four of those six can be collinear for sufficiently small positive width. A set with both anchors includes an off-anchor-line center; a set with one anchor and the two P companions cannot be collinear since the P null line is not radial to either anchor. A set consisting of one anchor with one P companion, $Q_+$, and $D$ has noncollinear limiting triple $P,Q,D$ (the $P$-transverse gate); the anchor-free quartet has that same noncollinear limiting triple. This is unrelated to the rigid four-collinear tower fixture.

[Standalone directed replay](../experiments/r146-noncollapsed-five-center-q54.mjs). It certifies the finite-dimensional center input for the analytic argument; it does not numerically substitute evaluations at small positive width for the implicit function theorem.

The exact seed, the analytic live continuation, and the count and sign of the unmatched wire were independently audited. This is not a Lean formalization.
