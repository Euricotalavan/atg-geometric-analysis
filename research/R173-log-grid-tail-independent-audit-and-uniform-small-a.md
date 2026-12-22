# Independent review: logarithmic-grid tests and full-price point tails

The finite signed-grid criterion passes. Its assumptions are one jointly priced witness over a fixed admitted field with exact axial distances and one physical scale internally; no price agreement is inferred between independently reselected witnesses. When the grid starts at \(B_0>0\), the exact core \(|t|\le B_0\) is an additional premise **in that same complete priced host or enlargement**. Exactness on the continuum core is not inferred from the finitely many outer grid wires. Without the core premise the signed conclusion only covers \(|t|\ge B_0\).

## Geometry and directed errors

Exact consecutive Y distances and exact endpoints saturate the triangle inequality, so all grid labels occupy the required fractions of one actual geodesic in the complete priced CAT(0) enlargement. On each ray \(f(t)=d(X_a,Y_{\pm t})\) is convex. The target has
\[
 h_{tt}=\frac{\cosh h\,\sinh^2a}{\sinh^3h}\ge0 .
\]
For \(t\le1\), this is at most \(\coth a\), its value at zero, by monotonicity of \(\cosh h/\sinh^3h\). For \(t\ge1\) using \(\sinh h\ge\cosh a\sinh t\) gives \(h_{tt}<8e^{-2t}\) (use \(e^2>7\)). Thus \(C=\max(e^2\coth a_{\min},8)\) is a valid global constant as stated.

On a grid cell of length \(d\) the upper chord costs at most \(\epsilon+Kd^2/8\), and an exterior guard of length \(\ell\) costs at most \((1+2d/\ell)\epsilon+K(d^2+d\ell)/2\) for the lower extrapolation, with \(K\) the curvature bound on the full guard-plus-cell. For a cell with label \(2\le k<n\), using the preceding guard gives \(d\le1/(k-1)\), \(\ell\le d\), and \(d/\ell\le(k+1)/(k-1)\le3\). The left end of the guard gives \(K\le C e^{-2B_0}(k+1)^2/n^2\). The first cell uses the next guard when \(n\ge3\); here \(d/\ell\le1\) and \((d^2+d\ell)/2\le27/(8n^2)\), with the rational comparison largest at \(n=3\). These prove \(7\epsilon+9Ce^{-2B_0}/n^2\). All errors here are in distances, not squared distances.

## Why no price is lost at the two artificial tails

The allowed point attachment is the primary [Grenfell, *Shared-label prices in the asymptotic spectrum of tensors*, v1, Theorem 10.1, PDF p. 21](https://hexagonmath.org/pdf/2612.03435v1#page=21), applied to actual pointed spectral spaces over the same field, twice. The attached half-rays carry the same-field real-tree system by [Theorem 1.1, PDF p. 1](https://hexagonmath.org/pdf/2612.03435v1#page=1). No extrapolation of an old optical graph or comparison of two separately selected character systems is needed.

Precisely, on each joint finite list the two physical normalizing scales are \(c_X,c_Y\); the proof uses the weight \(c_X/(c_X+c_Y)\) from [Theorem 9.2, PDF p. 17](https://hexagonmath.org/pdf/2612.03435v1#page=17) and restores physical scale \(c_X+c_Y\). The theorem constructs one full spectral semiring homomorphism; it is not an assumption that a geometric mean of characters is additive. [Section 9.3, PDF p. 20](https://hexagonmath.org/pdf/2612.03435v1#page=20) includes every nonzero one-sided tensor (flattening rank one across the split), whose opposite projection is a one-site tensor of price zero; zero itself is handled by the homomorphism. Wires across the root are shared labels in the permitted class and have the sum of the root distances. Theorem 10.1 verifies compatibility across finite restrictions and repeated sites simultaneously, so the first attachment is preserved by the second as well as the original full price.

On a new tail the mixed distance is \(f(B)+(t-B)\). The residual \(q_a(t)=h(a,t)-t-\log\cosh a\) is nonnegative, decreasing, and bounded above by \(e^{-2t}\), directly from the exact radical or \(h_t<1\) and its limit; hence the tail error is at most \(\epsilon+e^{-2B}\). The two point attachments preserve the exact signed Y-axis and all old X distances. The two-zone corollary is distinct: in a *previously joint* host with exact eventual signed rays, the common axis is the union of the nested genuine intervals between opposite endpoints. The quantity \(f(t)-t\) is nonincreasing and squeezed between its value at the exact core endpoint and its limit along the already priced tail; this gives the stated \(\log(1+e^{-2B_0})\) bound without replacing any old tails. With no exact middle witnesses it gives no exact middle wires.

## Optional small-\(a\) improvement for growing X grids

The same finite test can avoid a divergent constant as the smallest \(a\) tends to zero, by changing the Y grid. This is a stronger conditional test, not an optical construction. Use \(n\ge4\),
\[
 t_i=-\log\!\bigl(1-(i/n)^2\bigr),\quad 0\le i\le n-1,
 \qquad B=t_{n-1}\longrightarrow\infty .
\]
For every \(a>0\) and \(t>0\) put \(u=\tanh a\). The curvature can be written
\[
 h_{tt}=\frac{\cosh t\,u^2}{(\sinh^2t+u^2)^{3/2}}
 \le \frac{2}{3\sqrt3}\coth t .
\]
The constant follows by maximizing \(v^2/(1+v^2)^{3/2}\) over \(v\ge0\). For \(0<t\le1\), \(t\coth t\le\coth1<4/3\) implies \(h_{tt}<1/t\); this also follows from \(t\coth t\) increasing. For \(t\ge1\) use the preceding \(8e^{-2t}\) bound. Together these give the convenient all-\(t\) bound
\[
 h_{tt}\le \frac{8e^{-2t}}{1-e^{-t}}\qquad(t>0).
\]

The first two cells use only the fact that both \(f,h\) are \(1\)-Lipschitz on the exact axis: nearest-node interpolation costs at most \(\epsilon+t_2\le\epsilon+16/(3n^2)\). For a later cell \(i\ge2\) use its immediately preceding guard. Write \(d=t_{i+1}-t_i,\ \ell=t_i-t_{i-1}\). The derivative of \(-\log(1-v^2)\) is \(2v/(1-v^2)\), increasing on \([0,1)\); so
\[
 d\le\frac{2(i+1)}{n^2-(i+1)^2},\qquad
 \ell\ge\frac{2(i-1)}{n^2-(i-1)^2},\qquad
 \ell\le d,\qquad\frac d\ell\le9.
\]
The last bound uses \((i+1)/(i-1)\le3\) and
\((n^2-(i-1)^2)/(n^2-(i+1)^2)\le3\) for \(2\le i\le n-2\).
On the union of guard and cell the curvature is at most \(8(n^2-(i-1)^2)^2/(n^2(i-1)^2)\), giving \(Kd^2\le2592/n^2\). Thus the same guarded secant proof gives universal error \(19\epsilon+2592/n^2\) on the whole compact grid interval, with no lower bound on \(a\). The point tails add no worse error because \(e^{-2B}=(2/n-1/n^2)^2<4/n^2\). The constants are deliberately crude. With these Y grids and separately supplied exact-axis growing X meshes, fixed-field completion can be applied to jointly realized finite approximations; the new estimate is independent of X cardinality and its minimum positive magnitude. It does not supply joint witnesses at these grids.

## Two refinements for a growing cross

**A single joint finite test for both complete axis rails.** Apply the preceding small-\(a\) estimate to both rails. Let \(n_X,n_Y\ge4\), with the two literal signed quadratic-logarithmic grids and end magnitudes \(A,B\). One finite joint witness must have exact X and Y axial distances and sampled mixed distance error at most \(\epsilon\); it is not enough to have witnesses per row, signs, or pair of radii. First interpolate the X-axis on each sampled Y mark, using the symmetry of \(h\). Then, for every actual intermediate X point, interpolate along its actual Y segment. Both interpolations are in the same previously enlarged priced host. The compact rectangle error is at most
\[
 E=361\epsilon + 19\cdot2592/n_X^{2}+2592/n_Y^{2}.
\]
The origin wire is exact and its comparator along either ray is linear. Attach both X half-rays to \(\pm A\) first; for every compact Y phase the error is then at most \(E+e^{-2A}\) uniformly on the enlarged X rail. Next attach the two Y half-rays to \(\pm B\); using the already enlarged joint witness gives final error at most \(E+e^{-2A}+e^{-2B}\) everywhere on both rails. Each of these four point attachments retains the entire preceding priced host; adjoining the first tail does not require choosing another copy of any old price. Thus an unbounded pair of grid sizes and vanishing sampled joint error is sufficient, and existence of the exact full perpendicular cross is conversely sufficient by restriction. This concerns only the union of the two axes, not all of the hyperbolic plane. No cofinal witnesses are asserted.

**What the verified R146d fine meshes already approximate.** In that already joint host, the two exact unbounded signed Y tails and the origin supply the whole actual axis by unique-geodesic enlargement. For any old radius \(a\), on each ray \(f(t)=d(X_{\pm a},Y_{\pm t})\) has \(f(0)=a\), and \(f(t)-t\) is nonincreasing with limit \(\log\cosh a\), because its sufficiently late wire is exact. The target has the same endpoint and limit. Hence all omitted mixed distances, in that very host, satisfy
\[
 |f(t)-h(a,t)|\le a-\log\cosh a<\min(a,\log2).
\]
This is uniform in the Y cutoff and X mesh, but it is not a vanishing bound on any fixed nonzero X window. Therefore the existing fine X meshes with independently drifting tail cutoffs do not yield cofinal exactness from this estimate alone. The R82 two-radius results also do not imply a common witness for an increasing grid: a witness for each two-radius overlap need not preserve the same full normalized restrictions, nor provide mixed distances between marks introduced by different hosts. The applicable point attachment theorem only identifies one root and adds its two distances; it is not a segment or arbitrary overlap gluing theorem.
