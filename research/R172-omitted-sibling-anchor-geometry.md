# R172: take the omitted siblings as the anchor pair

This is an exact parameterization and two mathematical diagnostics for the 27-wire question. No 27-wire witness is asserted. The first and regular small-scale statements concern the \(3+2+2+1\) slate with the only omitted wire between two marks of its triple page. The local lift criterion also applies when a singleton is doubled to give \(2+2+2+2\). All objects here are literal finite Euclidean-book and hyperbolic metrics.

## Exact inverse coordinates with distinct anchor widths

Let book anchor siblings \(p,q\) of the triple page have coordinates \((0,0),(L_B,0)\). Their putative H distance \(L_H>0\) is an independent parameter. In the planar unfolding against the triple page, put the remaining six folded labels \(v_i=(x_i,y_i)\) on the designated sides of one affine spine. The mark \(T_0\) of the triple stays on the anchor side; the other five labels are in two double pages and a singleton, all in the opposite-side unfolded plane. Both anchor feeds are Euclidean:
\[
 r_i=|v_i|,\qquad s_i=|v_i-(L_B,0)|.
\]
For each strict triangle \(|r_i-s_i|<L_H<r_i+s_i\), actual Lorentz reconstruction in an oriented H frame gives
\[
 U_{i0}=\cosh r_i,\quad
 U_{i1}=(\cosh L_H\cosh r_i-\cosh s_i)/\sinh L_H,\quad
 U_{i2}=\sigma_i\sqrt{U_{i0}^2-U_{i1}^2-1},
\]
with independent transverse signs, modulo an overall reflection. This is the ordinary hyperbolic triangle law, not a comparison surrogate. The \(\cosh\) distances of the six candidate labels are their Lorentz products \(U_{i0}U_{j0}-U_{i1}U_{j1}-U_{i2}U_{j2}\). To match the 15 remaining wires, compare these to the cosh of ordinary Euclidean folded distance on the same page or between opposite unfolded sides, and to the cosh of \(\sqrt{|v_i-v_j|^2+4H_iH_j}\) for exterior labels in distinct pages, where H_i,H_j are true positive depths. Finite distinctness, strict page inequalities and strict mismatch \(L_H\ne L_B\) give exactly 27. This has 16 continuous parameters (two anchor widths, two spine parameters and twelve folded coordinates), and all fifteen residuals are actual H wires. It differs from retaining an untouched anchor double and changing the omission elsewhere.

## Regular small scale with almost matching anchor widths

Let \(L_B=\varepsilon L\), with L fixed positive, and \(L_H=\varepsilon L+\varepsilon^3\alpha+o(\varepsilon^3)\). Assume as \(\varepsilon\to0\) that the five exterior folded coordinates divided by \(\varepsilon\) converge to distinct points on a limiting affine spine \(\mathcal L\). The two limiting anchor positions \(0,q_0=(L,0)\) lie strictly on the same side, and all six limiting nonanchor raw ordinates \(y_i\) are nonzero. The limiting \(T_0\) may be on or off \(\mathcal L\). Suppose that the physical exterior depths are \(O(\varepsilon^2)\), and two exterior marks in distinct pages have positive limiting depth after division by \(\varepsilon^2\). Then this family cannot match 27.

The exact distances among the six points have ordinary Euclidean leading squares after rescaling, since any reflection correction is \(O(\varepsilon^4)\). The leading Lorentz reconstruction therefore uses the same y-sign as each raw ordinate, up to one global reflection: if two nonzero ordinates were independently flipped relative to each other, their leading squared distance would change by a nonzero product of ordinates. Use geodesic logarithm coordinates at p, with H q on the positive horizontal axis. For book inputs \(\varepsilon v_i\), allowing \(v_i\) to vary and pass to its limit, the calibrated H coordinates are
\[
 \varepsilon(v_i+\varepsilon^2\delta_i+o(\varepsilon^2)),\qquad
 \delta_{i,x}=\alpha(1-x_i/L)+Ly_i^2/6,\quad
 \delta_{i,y}=-x_i\delta_{i,x}/y_i .
\tag{1}
\]
This follows directly from the hyperbolic cosine law. Equivalently, for bounded logarithm vectors \(v,w\),
\[
 d_H(\exp_p(\varepsilon v),\exp_p(\varepsilon w))^2
 =\varepsilon^2 |v-w|^2+\frac{\varepsilon^4}{3}\det(v,w)^2+O(\varepsilon^6).
\]
Expand the two cosh terms for this identity; the error remains uniform at zero angle or coincident vectors by using cosh squared-distance as its analytic variable. The first exact anchor feed gives \(v_i\cdot\delta_i=0\). The second, to \(q_H\) with logarithm \(\varepsilon Le_x+\varepsilon^3\alpha e_x+o(\varepsilon^3)\), gives \(-2L\delta_{i,x}-2\alpha(x_i-L)+L^2y_i^2/3=0\). Smooth solvability follows from the nonzero y guard in the strict signed branch. This proves (1).

Write \(D_i=\delta_{i,x}/y_i\), with values at the limits. The limiting order-\(\varepsilon^4\) H squared defect relative to ordinary folded distance is
\[
 C_{ij}=\det(v_i,v_j)
       \left[2(D_i-D_j)+\det(v_i,v_j)/3\right].
\tag{2}
\]
For an exterior same-page pair this must vanish. It implies \(\alpha\ne0\): otherwise \(D_i=Ly_i/6\) and the bracket becomes \(\det(v_i-q_0,v_j-q_0)/3\). Both determinants are nonzero for distinct points on \(\mathcal L\) because neither anchor lies there.

The five exact \(T_0\)-exterior wires are all direct folded wires. Since \(v_0\ne0\) by its nonzero raw ordinate and \(p_0=0\) is not on \(\mathcal L\), at most one exterior point is on the line through \(0,v_0\). Therefore for at least four distinct points on \(\mathcal L\), (2) requires
\[
 D_i=D_0+\det(v_0,v_i)/6 .
\tag{3}
\]
The right side is affine along \(\mathcal L\). If \(\mathcal L\) is not horizontal, y is a nonconstant affine coordinate on it. By (1), \(D_i\) equals an affine function plus a genuine term \(c/y_i\). Indeed the line meets \(y=0\) at \(x_*\ne L\), so the coefficient is \(\alpha(1-x_*/L)\ne0\). This cannot equal an affine function at four distinct nonzero y values (multiply by y to get a nonzero quadratic). This also covers vertical \(\mathcal L\).

Hence \(\mathcal L\) is horizontal, \(y=h\ne0\). An exterior same-page pair in (2) forces \(\alpha=Lh^2/6\). Slopes in (3) then force \(\alpha=Lhy_0/6\), hence \(y_0=h\). More importantly, all exterior \(C_{ij}\) now vanish, contradicting the two different-page labels whose rescaled physical depth product has a positive limit. The statement does not cover collapsed limiting longitudes, ordinates at the anchor axis, an order-\(\varepsilon\) mismatch, or depths \(o(\varepsilon^2)\).

## A local collapse diagnostic and conditional lift

Take any nondegenerate exact seven-label book/H table, with a positive open-page site p paired with P in H. Suppose one tries to create an eighth site q in p's same book page, with only the p–q distance omitted. Thus the book and H widths of the split may differ. Let \(e_i\in\mathbb R^2\) be the unit directions from p toward the six old labels in the common unfolded view of p's page, and \(h_i\in T_P H^2\) the actual six H unit directions, expressed in an orthonormal local frame. Assume distances to the old labels stay bounded away from zero. Write E,H for the six-by-two row matrices. If a sequence of such split sites coalesces to p in the book, its H counterpart coalesces to P provided three of the six H feed labels, excluding P, are noncollinear: their exact limiting equal distances to P and the new label distinguish P by Lorentz reconstruction. One may keep the entire old table moving toward its stipulated limit. Smoothness remains valid because the old site is off the spine and all target distances are positive.

Take unit book and H chord directions u and v, and let the two split widths be \(\ell_B,\ell_H\). The exact distance differences to the six old labels are the same in both metrics. Dividing by the respective widths and integrating the smooth gradients along the chords gives \(E_n u_n=(\ell_H/\ell_B)H_n v_n\), where the rows tend to E,H. If each matrix has rank two, its smallest singular value bounds these vectors below and its norm bounds them above. Hence \(\lambda=\ell_H/\ell_B\) stays bounded away from zero and infinity. Subsequence limits must give
\[
 E u=H w,\qquad |u|=1,\quad |w|=\lambda>0 .
\tag{4}
\]
Thus \(\mathrm{rank}[E\mid-H]\le3\) is necessary. Any nonzero four-row determinant is a robust obstruction to this collapse even when the own width is omitted. The assertion is local, not a claim against separated siblings.

Conversely suppose there is a verified smooth three-parameter family \(\xi\mapsto\) exact seven, and at one member (4) holds with rank three. Let \(p_B,p_H\) denote its two old positions as functions of \(\xi\); write u=u(θ) for a unit book heading and use smoothly parametrized H tangent frames. Seek a new book label \(p_B+\varepsilon u\) and H label \(\exp_{p_H}(\varepsilon w)\). For the six old labels other than p define the divided distance residuals
\[
 R_i(\xi,\theta,w,\varepsilon)=
 \frac{D_B(p_B+\varepsilon u,A_i)-D_B(p_B,A_i)
      -D_H(\exp_{p_H}(\varepsilon w),A_i)+D_H(p_H,A_i)}
      {\varepsilon}.
\]
The numerator here is the book increment minus the H increment. Integration along the chords extends the residual smoothly at zero, with limiting rows \(-E_i u+H_iw\). If the derivative with respect to six variables \((\xi_1,\xi_2,\xi_3,\theta,w_1,w_2)\) is invertible there, the ordinary implicit function theorem gives exact 27 for every sufficiently small positive \(\varepsilon\), provided \(|w|\ne1\) at the limiting root. Then the omitted widths are exactly \(\varepsilon\) and \(\varepsilon|w(\varepsilon)|\), so their strict mismatch and distinctness persist. The seven old distances stay exact by construction, and the six added distances are the residual rows. No condition about a preassigned tensor price is involved.

There is a compact derivative test. Locally solve two independent H rows for w as a function of \(\xi,u\), leaving a smooth four-by-two projected matrix \(A(\xi)\) acting on u. At a rank-one A, use a nonzero pivot in one column to eliminate the ratio of u's two coordinates, giving three Schur complement residuals in \(\xi\). Invertibility of their three-by-three derivative suffices for the six-by-six derivative above: the eliminated two H rows and one nonzero projected directional row supply an invertible three-coordinate block in \(w_1,w_2,\theta\). This is a conditional test only, no rank-one root is asserted.

If p already has a same-page mate \(T_0\) and another old page has two marks, with all the following unfolded triangles noncollinear, then a solution of (4) cannot have \(\lambda=1\). Indeed (4) then identifies each H unit direction with its folded plane direction or its reflection across the split heading, after identifying the H heading with the book heading. Two Euclidean directions in the same angular half across that line cannot have their angle made strictly smaller by those choices: retaining the same relative half makes the angle equal, and choosing opposite halves makes it at least as big. A direction on the heading gives equality with every comparator. But for an exact hyperbolic triangle with the Euclidean unfolded sides, the H angle at the split source is strictly smaller. The triangles consisting of p, \(T_0\), and each other old label are planar in the unfolded book. Hence \(T_0\)'s direction must lie in the angular half opposite from all other five. Any other double's two directions then lie in the same half, yet their exact triangle with p is again planar, contradiction. Thus for this general-position triple-page route the strict missed-width requirement is automatic at a regular tangent solution.


**Quantified omitted-width gap.** In the general-position triple-page doubling case above, let \(\delta>0\) be the minimum of the strict Euclidean-minus-H angle gaps at p for the five planar triangles using \(T_0\) and one of the other old labels, and for one planar triangle using a complete other-page double. At any solution of (4), with \(\lambda=|w|>0\), one has
\[
 \frac{|\lambda-1|}{\lambda}\ \ge\ 1-\cos(\delta/2)>0 .
\tag{5}
\]
For any heading u, at least one of these six comparison pairs lies in a common closed Euclidean angular half (if \(T_0\) shares a half with any other direction, use that pair; otherwise the other five lie in the half opposite \(T_0\)). For any individual angle with folded elevation \(\theta\in[0,\pi]\) from u and H elevation \(\phi\) from \(w/\lambda\), (4) gives \(\cos\phi=\cos\theta/\lambda\). Since
\[
 |\cos\theta-\cos\phi|
 =2\sin((\theta+\phi)/2)\sin(|\theta-\phi|/2)
 \ge1-\cos|\theta-\phi|,
\]
an individual elevation moves by at most \(\arccos(1-d)\), where \(d=|\lambda-1|/\lambda\) if \(d\le2\). For the selected same-half Euclidean pair its included angle is the absolute elevation difference. Irrespective of the two H side signs, the H included angle is at least its absolute elevation difference. Thus its book-minus-H angle gap is at most \(2\arccos(1-d)\). This proves (5), trivially also when \(d>2\). On compact guarded general-position cores the minimum angle gap stays positive. This quantifies a regular split consequence, not a sufficient rank-drop condition.
