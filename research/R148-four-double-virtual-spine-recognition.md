# R148: virtual spine profile reconstruction for paired Euclidean-book pages

[Seven marks are known to fit](R147-seven-hyperbolic-points-in-four-euclidean-pages.md); eight remain open. This note proves an exact geometric reduction for the \(2+2+2+2\) architecture, not an eight-mark obstruction or a claim of any rank-generic statement about all hyperbolic placements. It applies to any fully specified distance table, not only a hyperbolic one.

## One exact affine transversal, with a strictly negative scale ordering

Let \(D_{uv}=d(u,v)^2\) be the squared distance matrix of \(2m\) distinct labeled sites arranged into \(m\) putative double pages. A choice of orders \(P_i^-,P_i^+\) means lower and higher **physical heights** in that page. First assume none of the double pairs has equal heights. Fix a reference label \(z_0\) and form row profiles
\[
 r(P)(z)=D_{Pz}-D_{Pz_0},\qquad r(P)(z_0)=0 .
\]
For page \(i\) its virtual spine point is the affine extrapolation with weights
\[
 w_i=(1+\mu_i)e_{P_i^-}-\mu_i e_{P_i^+},\qquad
 \mu_i=h_i^-/(h_i^+-h_i^-)>0.
\]
Thus the possible virtual profiles form the rays \((1+\mu_i)r(P_i^-)-\mu_i r(P_i^+)\) for \(\mu_i>0\). In a real book these rays meet a common affine line, because a spine vertex of coordinate \(a\) has profile
\[
 V_a(z)-V_a(z_0)=x_z^2+h_z^2-x_{z_0}^2-h_{z_0}^2-2a(x_z-x_{z_0}),
 \qquad V_a(z)=(x_z-a)^2+h_z^2 .
\]
The above affine combination of the actual labeled profiles indeed gives this virtual profile: the variance term in affine squared-distance polarization is independent of \(z\) and cancels at \(z_0\).

Suppose the chosen ray intersections are \(r_i=\eta+t_i v\), with \(v\ne0\), \(v(z_0)=0\), and at least two \(t_i\) unequal. Physical intercepts must be \(a_i=a_*+k t_i\) for some \(k\ne0\), and \((x_z-x_{z_0})=-v(z)/(2k)\). Since \(a_i\) is the affine-weighted spine coordinate of its two marks, their measured profile values must satisfy
\[
 w_i\cdot v=c-2k^2t_i ,
 \qquad c=-2k(a_*-x_{z_0}).
 \tag{1}
\]
In particular this discrete observable ordering is strictly negative, with one common scale. A raw line transversal is not sufficient. Any two distinct \(t_i\) fix \(k^2\), and the sign of \(k\) is global spine reflection only.

For any coefficient vector \(C\) satisfying \(\sum_i C_i=\sum_i C_i t_i=0\), the vector \(\lambda=\sum_i C_i w_i\) has zero-sum coordinates and yields a constant squared row \(\sum_u \lambda_u D_{uz}\) across all \(z\). There are at least \(m-2\) independent centered radical vectors this way (the supports of the \(w_i\)'s are disjoint). For three distinct ordered intercepts one gets a six-supported vector alternating \(+,-,+\) in page-wise factors and taking opposite signs within each pair; the constant-row condition must hold on all labels, not just that six. Given \(m=4\), at least one nonzero combination of the two centered radical vectors has zero constant and is in the kernel of the full \(8\times8\) squared-distance matrix. Coincident intercepts instead give four-supported differences \(w_i-w_j\).

## Reconstruction from a scaled transversal and six remaining scalar gates for eight

Conversely, suppose weights, line parameters and \(k\) satisfying the preceding equations are provided. Translate \(x_{z_0}=0\). Put
\[
 x_z=-v(z)/(2k),\quad a_i=-w_i\cdot v/(2k),\quad
 V_i(z)=w_i^\top D e_z-\tfrac12 w_i^\top D w_i .
\]
Then \(V_i(z)-(x_z-a_i)^2\) is independent of \(i\). To verify this without guessing normalization constants, note
\[
 \delta_{ij}^{\,2}:=w_i^\top D w_j-\tfrac12 w_i^\top D w_i-\tfrac12 w_j^\top D w_j
 =-\tfrac12(t_i-t_j)(w_i\cdot v-w_j\cdot v)=(a_i-a_j)^2.
\]
The first equality to the profile expression uses the zero sum of \(w_i-w_j\) to discard the reference coordinate. Write \(V_i(z)-V_j(z)=(t_i-t_j)v(z)+C_{ij}\). Evaluating by \(w_i\), the result is \(-\delta_{ij}^2\), so \(C_{ij}=a_i^2-a_j^2\). This proves consistency of the height squares \(h_z^2=V_i(z)-(x_z-a_i)^2\). If any height square is nonpositive, this positive-height architecture fails.

When all are positive, the old same-page pair distances are automatic. Put \(\ell_i=d(P_i^-,P_i^+)\), \(\Delta x_i=x_{P_i^+}-x_{P_i^-}\). Evaluating \(V_i\) at its two own endpoints gives \(\mu_i^2\ell_i^2\) and \((1+\mu_i)^2\ell_i^2\). Also \(a_i=(1+\mu_i)x_{P_i^-}-\mu_i x_{P_i^+}\). Therefore
\[
 h_i^-=\mu_i\sqrt{\ell_i^2-(\Delta x_i)^2},\qquad
 h_i^+=(1+\mu_i)\sqrt{\ell_i^2-(\Delta x_i)^2}.
\]
In particular \(h_i^-<h_i^+\) and the page-height moment of \(w_i\) is zero. The desired ordinary within-page norm is exactly \(\ell_i\).

Now let \(M\) be the squared distance matrix of the reconstructed literal book points. It agrees with \(D\) within each page and induces exactly the same \(V_i\) as \(D\), because the affine \(w_i\)-average of the page's two points is its spine point and the affine polarization constant \(\tfrac12 w_i^\top M w_i=\tfrac12 w_i^\top D w_i\) is already fixed by the within-page pair. Hence \(w_i^\top(D-M)=0\). By symmetry, the cross-page 2-by-2 residual block \(R_{ij}\) is annihilated by \(w_i\) on the left and \(w_j\) on the right. The only respective directions orthogonal to them are the two positive height vectors, so
\[
 R_{ij}=\gamma_{ij} 
 \begin{pmatrix}h_i^-\\h_i^+\end{pmatrix}
 \begin{pmatrix}h_j^-&h_j^+\end{pmatrix}.
\]
All four entries have the same sign when nonzero. Exactly **one** cross-wire equality per unordered page pair tests the whole residual block. This gives six such scalar gates for the four-double-page case, once the profile transversal, orientation scale, and positive heights are secured. If these gates pass, the reconstructed book points match the full table. Their existence is not inferred from the necessary transversal alone.

## Completing the case of one horizontal page

Apply the same transversal reconstruction to the three nonhorizontal pairs. It gives the same abscissas and consistent heights for all labels, including the horizontal pair. Add the following exact tests.

Write the horizontal pair as \(H_-,H_+\), \(\ell=d(H_-,H_+)>0\), \(u=e_{H_+}-e_{H_-}\), and \(\Delta x=x_{H_+}-x_{H_-}\). The exact additional gates are
\[
 u^\top D e_z-u^\top D e_{z_0}=c_H v(z)\quad\hbox{for every }z,\qquad (\Delta x)^2=\ell^2 .
\]
The first gate is necessary because equal heights make all squared height terms cancel in the horizontal row difference, including the cross-page terms; the second is the pure horizontal distance. Evaluating the first gate on \(u\) gives \(-2\ell^2=c_H[v(H_+)-v(H_-)]=-2kc_H\Delta x\), so \(c_H=\Delta x/k\) automatically. Since \(u^\top D e_{H_-}=\ell^2\), for any of the nonhorizontal pages,
\[
\begin{aligned}
 V_i(H_+)-V_i(H_-)&=u^\top D w_i\\
 &=\ell^2+c_H(w_i\cdot v-v(H_-))\\
 &=(\Delta x)^2-2\Delta x(a_i-x_{H_-})\\
 &=(x_{H_+}-a_i)^2-(x_{H_-}-a_i)^2 .
\end{aligned}
\]
Thus the reconstructed two heights are equal; no extra equality is needed. The within-page horizontal distance is \(\ell\).

Let \(M\) be the reconstructed literal book's squared matrix. As before, \(w_i^\top(D-M)=0\) for each nonhorizontal page. On the horizontal page, \(u^\top M\) has the same centered profile \(c_H v\), since its heights are equal and the two reconstructed abscissas differ by \(\Delta x\). Thus \(u^\top(D-M)\) is constant; it vanishes at the horizontal pair from their pure distance, so it vanishes everywhere. Consequently the \(2\times2\) residual block between any two pages still has the exact form \(\gamma_{ij} h_i h_j^\top\), with the horizontal block using \(h_H=(h,h)^\top\), which spans \(u^\perp\) in that pair. One actual wire equality per unordered page pair, six total, is necessary and sufficient to eliminate all remaining residual entries. This construction is an algebraic recognition criterion, not an assertion that any particular eight-point table passes.

## Why the stated degeneracies do not omit a hyperbolic four-double realization

In a genuine four-double realization of a hyperbolic metric, there cannot be two horizontal pairs: unfolding those two pages gives two nontrivial parallel segments in opposite open half-planes, with a convex quadrilateral as their union. The resulting Euclidean convex quartet is forbidden in \(\mathbb H^2\) by strict diagonal triangle comparison. There are therefore at least three nonhorizontal pages.

In any literal book a triple of marks on distinct pages with positive heights has strict triangle inequalities. For example
\[
 d(i,j)+d(j,k)\ge\sqrt{(x_k-x_i)^2+(h_i+h_k+2h_j)^2}>d(i,k)
\]
by the Euclidean triangle inequality in the unfolded coordinates. If two unions of page pairs that share a page were each collinear when unfolded, their hyperbolic realizations would be collinear by distance equality; the two shared distinct marks would force the same hyperbolic line. That would give a collinear triple from three distinct positive-height book pages, impossible by the strict inequality above.

If all spine coordinates \(x_z\) coincide, any two unfolded nonhorizontal page pairs would be collinear, so this is impossible. Because the profile direction is a nonzero multiple of the variation in \(x_z\), the profile line is nonconstant. If all (at least three) nonhorizontal page intercepts coincide, each two-page unfolding consists of two intervals on rays through the common spine point. If those two supporting lines are distinct, an invertible linear map sends their active rays to the two positive coordinate axes; the four endpoints form a proper convex quadrilateral (each of the two lines supports its pair and cannot contain an endpoint of the other pair). This is forbidden. Thus all these two-page unfoldings would have to be collinear, again forcing two collinear page-union edges that share a page. At least two nonhorizontal intercepts, and therefore two profile positions, must differ. These geometric exclusions apply to an actual hyperbolic realization, not arbitrary supplied distance tables.

## Lean check of the scalar gate

The [standalone Lean source](https://github.com/Euricotalavan/atg-geometric-analysis/blob/1b1cf488dbfce5fd6e6a0aa78ae8d37198421558/formal-r149/ResidualGate.lean) proves the scalar outer-product factorization from three annihilation equations over a field, and checks that any one zero entry forces the whole block to vanish if all four heights are nonzero. The [Lean 4.19.0 CI job](https://github.com/Euricotalavan/atg-geometric-analysis/actions/runs/50876463697/job/157036511197) succeeded. Both theorems report exactly the standard axioms `propext`, `Classical.choice`, and `Quot.sound`. This check does not formalize the preceding geometric reconstruction or assert an eight-point realization.
