# Hyperbolic perpendicular-cross approximation by finite convex angular chains

**Proof submitted for independent audit.** Fix one field and the admissible full planar price of R145b. For every \(R>0\) there is a sequence of jointly priced positive axial crosses, with both actual arclength rails on \([0,R]\), whose mixed distances converge uniformly to
\[
 h(a,t)=\operatorname{acosh}(\cosh a\cosh t).
\]
In fact the proof gives mixed error \(O_R(N^{-1/3})\) with \(N\) actual convex controllers for large \(N\); away from zero radius it gives \(O(N^{-1})\). The construction uses finite overlapping chains, never a theorem about an infinite geometric glue, an arbitrary whole-overlap quotient, or independently selected cap prices. Section 5 states the positive fixed-field limit and the existing finite-menu sign procedure. It does not assert the whole hyperbolic plane is spectral.

## 1. A real capped convex controller through the actual O

Set \(\Theta=\pi/2,\ \delta=\Theta/N\), and
\[
 g(r)=\frac{\sinh r}{r},\qquad g(0)=1,\qquad
 \phi_\delta(r)=\frac{\delta}{2}(g(r)-1),\quad 0\le r\le R .
\]
The smooth extension of \(g\) is even and analytic. Fix \(0<\phi_*<\pi/8\). For sufficiently large \(N=N(R)\) the real radial curve
\[
 p(r)=r(\cos\phi_\delta(r),\sin\phi_\delta(r)),\qquad 0\le r\le R,
\]
has \(x'(r)>0\), ordinate \(y'(r)\ge0\), and angle \(<\phi_*/2\). These statements follow from bounded \(g,g'\) on \([0,R]\), \(\delta\downarrow0\), and the positive power series of \(g-1\). In particular \(\phi'\ge0,\phi''\ge0\). A direct calculation in the moving radial frame gives
\[
 \det(p',p'')=2\phi'+r\phi''+r^2(\phi')^3\ge0 .
\]
Consequently this is the graph \(y=f_\delta(x)\) of a nondecreasing convex function on \([0,x(R)]\). Define the actual compact controller in its reference coordinates by
\[
 C_\delta=
 \big\{(x,y):0\le x\le x(R),\quad
         f_\delta(x)\le y\le x\tan\phi_*,\quad x^2+y^2\le R^2\big\}.
 \tag{1}
\]
It is convex (an epigraph intersected with halfspaces and a disk), contains \(O=0\), and has positive diameter. Its polar fiber at each \(0<r\le R\) is exactly
\[
 \phi_\delta(r)\le \phi\le\phi_* .
 \tag{2}
\]
Indeed, for \(\phi\ge\phi_\delta(r)\) the abscissa is \(\le x(r)\le x(R)\) and the ordinate is \(\ge y(r)\), hence \(y\ge f_\delta(x)\). Conversely for \(0\le\phi<\phi_\delta(r)\), if \(x\le x(R)\) then \(x>x(r)\) and \(y<y(r)\), violating the lower graph. The remainder of (1) is the polar radius/angle cap itself. At \(r=0\) the point is the single O, regardless of any chosen direction. In particular O is shared but the controllers contain no Euclidean ball about O.

## 2. Genuine folded registrations and exact metrics of supported rows

Take \(N+1\) registered copies \(P_0,\ldots,P_N\) of the same genuine full Euclidean plane price \(J_{\rm pl}\), all over the same fixed admitted field and in common physical units. Unfolding maps are coordinate isometries only; they are not assumed to preserve arbitrary tensor prices. Set \(\theta_i=(i-\tfrac12)\delta,\ 1\le i\le N\), and \(\theta_0=0,\theta_{N+1}=\Theta\). Choose \(U_0=\mathrm{id}\) and \(U_i=\mathcal R_{\theta_i}U_{i-1}\), where \(\mathcal R_\theta\) is reflection in the actual Euclidean line through O of angle \(\theta\). In the common registered coordinates of \(P_{i-1},P_i\), the shared controller is
\[
 K_i=U_{i-1}^{-1}\big(\operatorname{Rot}_{\theta_i} C_\delta\big).
\]
It is the **same** set of actual registered points on those adjacent pages. Thus a point selected in this controller has angles \(\theta_i+\phi_i\) in the first unfolded page and \(\theta_i-\phi_i\) in the second unfolded page, at the same \(r_i,\ \phi_i\) in (2). This is a bookkeeping reflection of the shared site's coordinates, not a newly chosen different site or a change of full planar price. Different \(K_i\) can overlap; every one contains the shared O.

Apply only the adjacent extension of [R145b Lemma 1](https://raw.githubusercontent.com/Euricotalavan/atg-geometric-analysis/main/research/R145b-recursive-priced-planar-banks-and-separated-seams.md), recursively to the actual \(P_{i-1}\) and its already constructed old host. Each step keeps *every* earlier full price, copies the genuine full planar \(J_{\rm pl}\), and fixes the **whole adjacent** detour table through \(K_i\). Its hypotheses are one actual full planar input and a positive-diameter closed convex controller, without a consecutive-seam disjointness condition. The construction is its relative fixed-field extension (using [Chessa v4 Thm. 23 and Cor. 28](https://hexagonmath.org/pdf/2612.02196v4#page=26) on the actual folded pure placements), not an absolute two-page theorem applied to a nonplanar old host. We do not apply the later R145b theorem about arbitrary remote distances of a disjoint intrinsic chain.

In the first plane put \(X_a=U_0^{-1}(a,0)\); in the last put \(Y_t=U_N^{-1}(0,t)\), \(0\le a,t\le R\). O is shared at every attachment, so its wires and all same-ray axial wires are exactly arclength by the pure restrictions. For a mixed pair form the Euclidean broken-path minimization over the entire product \(K_1\times\cdots\times K_N\). Compactness supplies a minimizer. Put \(r_0=a,\ r_{N+1}=t,\ \phi_0=\phi_{N+1}=0\). The length of its leg in \(P_i\) is
\[
 \left[(r_{i+1}-r_i)^2+
   4r_i r_{i+1}\sin^2\!\left(\tfrac{\theta_{i+1}-\theta_i+\phi_i+\phi_{i+1}}2\right)
 \right]^{1/2},\quad 0\le i\le N .
 \tag{3}
\]
All angle differences here lie in \((0,\pi)\), since each \(\phi_i\in[0,\phi_*]\). For fixed radii the objective is nondecreasing in each \(\phi_i\), so one may always minimize with \(\phi_i=\phi_\delta(r_i)\). This still includes all minimizers relevant to the value when some radius is zero; it is not a local tangent calculation.

**Optical-to-actual certificate for the needed rows.** If a product minimizer has every \(r_i>0\), its consecutive legs are positive by (3). For each \(i\), minimizing globally implies that its contact \(p_i\) minimizes the exact two-leg Euclidean path from \(p_{i-1}\) to \(p_{i+1}\) through \(K_i\) with the neighboring points fixed. Those neighbors are respectively real on \(P_{i-1}\) and \(P_i\) by the adjacent registrations (or are the actual X,Y endpoints). The adjacent theorem prices that two-arm path as their exact distance. The common pure arm shared by two consecutive such adjacent geodesics has positive length, so their concatenation is a local geodesic at every join, hence a global geodesic in the complete CAT(0) price space. Therefore the actual distance equals the proposed product minimum. This proves it even if there are other overlaps or identifications elsewhere. It does not require non-grazing derivatives, positive clearance from every overlap, or the naive quotient metric for unsupported rows. The positivity of the minimizers needed here is proved below.

## 3. Uniform lower bound, including radii near O in the minimizer

Let \(D_i\) be the genuine hyperbolic distance between polar positions \((r_i,\theta_i),(r_{i+1},\theta_{i+1})\) about O. The hyperboloid cosine rule gives
\[
 \cosh D_i=\cosh(r_i-r_{i+1})+
 2\sinh r_i\,\sinh r_{i+1}\sin^2((\theta_{i+1}-\theta_i)/2).
\]
Since \(z\mapsto\cosh\sqrt z\) has derivative at least \(1/2\) on \(z\ge0\), it follows that
\[
 D_i^2\le(r_i-r_{i+1})^2+
   (\theta_{i+1}-\theta_i)^2\sinh r_i\,\sinh r_{i+1}.
 \tag{4}
\]
For an interior leg \(1\le i<N\), its angle difference in (3) with minimal \(\phi\) is exactly \(\delta(g(r_i)+g(r_{i+1}))/2\). Use \(4\sin^2(u/2)\ge u^2-u^4/12\) at these small angles, and the arithmetic/geometric mean inequality for the two positive \(g\)'s. The square of (3) is at least
\[
 (r_i-r_{i+1})^2+\delta^2\sinh r_i\,\sinh r_{i+1}-C_R\delta^4
 \ \ge\ D_i^2-C_R\delta^4 .
\]
Hence its length is at least \(D_i-\sqrt{C_R}\delta^2\), uniformly even if \(r_i\) or \(D_i\) is arbitrarily close to zero. There are only two end legs; each costs at least \(|r_i-r_{i+1}|\), while \(D_i\le |r_i-r_{i+1}|+(\delta/2)\sinh R\) by a radial-plus-circular hyperbolic path. Summing and then applying the hyperbolic triangle inequality, every product objective is at least \(h(a,t)-C'_R\delta\). No positive bound on a minimizing internal radius was needed for this lower bound.

## 4. Uniform upper bound and positivity of the arms

For \(a,t>0\), the true hyperbolic chord from \((a,0)\) to \((t,\Theta)\) has smooth polar radial profile
\[
 r(\theta)=\operatorname{atanh}
     \left[\left(\frac{\cos\theta}{\tanh a}+\frac{\sin\theta}{\tanh t}\right)^{-1}\right],
     \qquad 0\le\theta\le\Theta .
 \tag{5}
\]
This follows by writing the straight Klein-model chord. Its radius is at most \(\max(a,t)\le R\). Its true length is the integral of \(\sqrt{r'(\theta)^2+\sinh^2 r(\theta)}\), the hyperbolic polar speed. Thus taking \(r_i=r(\theta_i)\) is an admissible positive candidate at the lower graph points of all the controllers.

For \(\min(a,t)\ge\eta\) with \(0<\eta\le\min(1,R)\), differentiation of (5) gives \(|r'|\le C_R/\eta,\ |r''|\le C_R/\eta^2\). Indeed the reciprocal's denominator is bounded below by \(1/\tanh R\); its first two derivatives are \(O_R(1/\eta)\); the argument of atanh is at most \(\tanh R\). The polar speed has a Lipschitz constant \(O_R(\eta^{-2})\), by the Euclidean norm inequality on \((r',\sinh r)\).

Write \(\Delta_i=\theta_{i+1}-\theta_i\). For the sampled candidate the angle difference in (3) is \(\Delta_i g(r(\theta_i))+O_R(\delta^2/\eta)\). This is immediate from the mean of the two \(g\)'s on the interior legs. On the first leg the angle is \((\delta/2)g(r_1)\), on the last it is \((\delta/2)g(r_N)\), giving the same formula. The transverse component of (3) as a two-dimensional norm is \(2\sqrt{r_i r_{i+1}}\sin((\Delta_i+\phi_i+\phi_{i+1})/2)\). Since the geometric mean lies between the two radii, this is \(\Delta_i\sinh r(\theta_i)+O_R(\delta^2/\eta)\). Its other component is \(\Delta_i r'(\theta_i)+O_R(\delta^2/\eta^2)\). By norm Lipschitz continuity and the Riemann sum bound, the product minimum is therefore at most
\[
 h(a,t)+C''_R\,\delta/\eta^2.
 \tag{6}
\]

There is a constant \(\gamma_R>0\) with \(a+t-h(a,t)\ge\gamma_R\min(a,t)\) for \(0\le a,t\le R\). To check, suppose \(a\le t\); for \(0\le s\le a\) and \(t>0\), the derivative \(h_s(s,t)\) is \(z/\sqrt{1+z^2}\) with \(z=\sinh s\,\cosh t/\sinh t\le\cosh R\). Integrate from \(h(0,t)=t\). Now choose \(\eta=C_0\delta^{1/3}\) with a fixed sufficiently large \(C_0=C_0(R)\), so that \(C''_R\delta/\eta^2<\gamma_R\eta\); for large \(N\) also \(\eta\le\min(1,R)\). For radii at least \(\eta\), (6) is strictly below \(a+t\). Any product path with an internal zero radius visits the actual registered O at that index, and by the radial triangle inequality in each direction has length \(\ge a+t\). So every minimizing radius is positive. Section 2 now certifies exact pricing of the product minimum for **all these pairs in the same constructed price**. Combining (6) and the lower bound gives error \(O_R(\delta^{1/3})\) there (and \(O(\delta)\) on any fixed compact positive cap). When \(\min(a,t)<\eta\), the triangle inequalities with the exact old O wires bound BOTH the actual priced distance and the target \(h\) in \([|a-t|,a+t]\); the error is at most \(2\eta\), even if nothing is certified about an optical path for that row. This completes the stated uniform compact-window convergence.

## 5. Fixed-field limit and signed targets

For a prescribed finite positive-axis menu pick \(R\) containing it, then increase finite \(N\) in the just-proved single compatible price. Every metric error tends to zero in the same physical units, with exact axial rows already. The cofinal [fixed-field physical-price compactness theorem R143b](https://github.com/Euricotalavan/atg-geometric-analysis/blob/4a385f873980da741f99655714b8a33358f7fb71/research/R143b-finite-approximation-to-spectral-completion.md) gives an exact compatible price on the full positive perpendicular hyperbolic cross by finite dense menus and completion, or by directed finite menus. This does **not** take an infinite glue of the sheets or identify arbitrary preselected prices for distinct \(N\).

To get a finite signed table, work in a price-preserving complete CAT(0) enlargement of that exact positive host. Choose actual positive endpoints \(F=X_A,G=Y_B\), beyond all requested magnitudes. The prescribed positives are at the exact segment fractions of \([O,F]\), \([O,G]\). On the latter actual interval \(d(F,Y_s)=h(A,s)>A\) for \(s>0\), so O is its true unique projection of F. Apply the established positive-length **segment-copy** operation of [R144e](https://github.com/Euricotalavan/atg-geometric-analysis/blob/4a385f873980da741f99655714b8a33358f7fb71/research/R144e-quantitative-positive-quadrant-to-full-cross.md), as in the independently checked R162 signed-copies argument: copy F across \([O,G]\), retaining all requested old prices. The new \(F'\) satisfies \(d(F,F')=2A\), \(d(O,F')=A\); canonical hull identification on the matched priced triangle fixes \([O,G]\) and matches opposite X fractions. The distance to G along the common X diameter is now even (by that hull comparison) and convex, so its minimum is at O. Copy G across that actual full X diameter, retaining the enlarged finite host. The resulting \(G'\) gives the other diameter with O as midpoint, and its hull map fixes the X diameter, hence supplies every requested absolute-magnitude mixed equality in this **single** finite signed table. Take fixed-field cofinal compactness again to get the full signed cross on the admitted field. If retaining the particular selected positive character is desired, include all old price-test sites in each finite signed extension before those two copies. The segment-copy source, not arbitrary point gluing, is essential; no claim here extends beyond its established field hypotheses.

This theorem is about the perpendicular **cross metric**, not its hyperbolic convex hull or the entire plane. Every \(N\) is a legal finite relative pricing construction; uniform metric convergence replaces uniform derivative/curvature apertures.