# Orthogonal cusp tags: signed Fermi relays through arbitrary finite shared-start rosters

**Theorem (only the listed metric rows).** Let \(B=\mathbb H^2\) be a totally geodesic plane in \(\mathbb H^3\) and \(t\) its signed Fermi phase. Consider finitely many target geodesics crossing \(t=0\) positively and regularly, with arbitrary finite initial projected speeds and possibly repeated initial feet. Remove duplicate oriented tracks (they represent the same target line through their common foot). For a sufficiently short band \([-T,T]\), the following have one joint fixed-field compatible price, retaining the whole genuinely invariant old wide \(B\times_2\mathcal H\) price without horizontal rescaling:

* Every track starts at its actual old point \((b_i(0),0)\), with the stipulated literal coalescences; every same-track signed distance is its exact target hyperbolic distance.
* At any single signed phase \(t\), the distinct tracks have the prescribed native pure product distances from the explicit formula below. For tracks with a common initial point, their actual positive-ray initial angle, and separately their negative-ray initial angle, agrees with the target angle.

Other inter-track target wires are not prescribed. Same-phase native product distances are not generally the hyperbolic same-phase distances. An added terminal is not asserted to be outside the entire old enlargement as an unlabeled site, and angles with arbitrary other rays of the old product are not asserted.

This combines the exact unscaled-source relative selector in `R190-unscaled-base-orthogonal-tag-near-normal-relays.md` with the common-central-page lower bound of `R190-fermi-coalescing-directions-signed-track-relays.md`. The cusp replaces the equal-speed angular aperture condition; its only nonsmooth phase is never an optical station.

## 1. Actual graph, including genuine first derivatives at zero

Write \(C=\cosh t,\ S=\sinh t,\ H=\tanh t\). The projected path \(b_i(t)\) lies on one real \(B\)-geodesic with signed arclength speed \(p_i\) satisfying
\[
 w_i=\sqrt{1+C^2p_i^2},\qquad C^2p_i/w_i=\mathrm{const},\qquad
 \frac{p_i'}{p_i}=-H(2+C^2p_i^2)
\]
when \(p_i\not\equiv0\). Pick an orthogonal two-plane in the Hilbert factor for each track and one common orthogonal scalar axis. Let \(c>0\) be chosen shortly, and use
\[
 q(t)=c\,t\sqrt{|t|},\qquad
 \theta_i(t)=\int_0^t\frac{S(v)p_i(v)}{q(v)}\,dv,\qquad
 Y_i=q\,u_i(\theta_i),\qquad
 Z'=\sqrt{1-(q')^2},\quad Z(0)=0.
\]
The integrand is \(O(|t|^{-1/2})\) and hence integrable on both signs. If \(p_i=0\) set \(\theta_i=0\). The \(u_i\) are unit circle vectors in distinct orthogonal planes, \(J u_i\) their oriented unit tangents. Choose \(T>0\) so that \(|q'|<1/2\). On either open sign interval all coordinates are smooth and
\[
 Y_i'=q'u_i+S p_i J u_i,\qquad
 X_i(t)=(b_i(t),Y_i(t),Z(t)),\qquad
 |X_i'(t)|_P^2=p_i^2+|Y_i'|^2+(Z')^2=w_i^2 .
\]
At \(t=0\) these real product curves are \(C^1\): \(Y_i'\to0\), \(Z'\to1\), and \(b_i\) smooth. Thus \(X_i(0)=(b_i(0),0)\) and its tangent in the genuine old product is \((\dot b_i(0),e_Z)\), the unscaled hyperbolic tangent under the natural tangent identification. No curvature or second-derivative matching at phase zero is needed.

## 2. Both-sign aperture from \(q q''\), including collisions of the base projections

Fix a sign and trim to \(\epsilon\le|t|\le T\). At a smooth optical station use the real folded coordinates and exact central-difference formulas of the unscaled-source note. For \(p_i\ne0\) let \(E=N-(N_B/W_B)W,\ e=E/\|E\|\), using the true outgoing unit rays. The required aperture divided by mesh size tends to
\[
 B_i(t)=|H|\sqrt{C^2p_i^2+(q')^2}/Z' .
\]
For another same-phase gate let \(L_{ij}=\sqrt{d_B(b_i(t),b_j(t))^2+2 q(t)^2}\). It is strictly positive on each trim even if their actual base paths coincide there. Orthogonality of the two tag planes gives the exact same track factor dot:
\[
 \langle Y_i''-(p_i'/p_i)Y_i',Y_i-Y_j\rangle
    =q q''-S^2p_i^2-(p_i'/p_i)q q'.
\]
On either sign \(q q''=\tfrac34c^2 |t|\) and
\[
 (p_i'/p_i)q q'= -\tfrac32 c^2 H\,t|t|(2+C^2p_i^2)\le0 .
\]
Thus the numerator is bounded below by \(\tfrac34 c^2|t|-S^2p_i^2\). Choose \(P>1+\max |p_i(0)|\) and \(D>1+\max d_B(b_i(0),b_j(0))\), then choose a fixed \(c>0\) so \(c^2/(4D)>\sqrt{4P^2+1}\). Shrink \(T\) so \(C\le2\), \(|p_i|\le P\), \(0\le |q'|<1/2\), \(L_{ij}\le D\), and \(4P^2T\le c^2/4\), using \(|S|\le2|t|\). The limiting ratio of gap to \(h\) times transverse distance is therefore
\[
 A_{ij}(t)\ge
 \frac{(c^2/2)|t|}{2 Z' L_{ij}}
 \ge \frac{c^2|t|}{4Z'D}
 > B_i(t) .
\]
For \(p_i=0\), use the actual factor normal \(N/\|N\|\), so the required slope is zero and the exposure is proportional to \(q q''>0\). These are strict for every nonzero chosen phase and uniform on each fixed trim, not a Taylor claim uniform up to zero.

Choose mesh sufficiently fine after each trim. At each gate the exact one-sided shared tangent endpoint has its geometric equality aperture; all other finite endpoints retain strict margins by choosing the tangent arms positive and sufficiently short. Then the ordinary exact exposed-cone capacity and actual-old-port multigraph matching apply to the one common finite controller of that station. Each side consists of actual registered product rays. Opposing exact normals plus the shared one-sided pure tangent prove opposing oblique directions via the CAT(1) link; hence each trimmed wing follows a true CAT(0) geodesic. The whole old host price and the native price of every added pure page are preserved. The tag contribution has not been used as an ambient hyperbolic distance comparator.

## 3. One central page, signed distances, fixed-price completion and actual angles

Use the very same old actual product page as the central page. For each track it contains \(X_i(0)\), the two starts \(X_i(\epsilon),X_i(-\epsilon)\), and the initial positive and negative real pure chords (to the next respective mesh nodes). Construct one wing by relative extensions, then the other while keeping the entire selected old host, using its actual old central product ports. All needed starting arms are genuinely in the same flat \(g_i\times\mathcal H\) inside that old page, where \(g_i\) is the one actual base line of track \(i\); for \(p_i=0\) a constant base fibre suffices.

For positive and negative later marked points on track \(i\), let \(x(s),y(s)\) be their constant-speed geodesics outward from the two central starts. They have \(L_+,L_-\) as their respective chord sums and central initial unit velocities \(v_+,v_-\). If \(d\) is the unit direction from negative to positive start in the common flat, then convexity of \(f(s)=d(x(s),y(s))\) gives
\[
 d(x(1),y(1))\ \ge\ f(0)+f'_+(0)
     =f(0)+L_+\langle d,v_+\rangle-L_-\langle d,v_-\rangle .
\]
The equality uses only the true pure initial intervals of these two geodesics in that one flat. The upper bound is \(f(0)+L_++L_-\). As the trim and meshes tend to zero, the genuine \(C^1\) track at zero makes \(v_\pm\to\pm d_0,\ d\to d_0\) and \(f(0)\to0\); the chord sums converge to the target signed arm lengths. Thus the exact opposite-side wire survives, besides exact within-wing and zero-to-wing wires from chord sums and the vanishing central trim. This argument never needs a positive exposure bound at the zero gate.

Use a successively divisible uniform mesh for finite dense phase rosters on both signs, choosing \(h\) after \(\epsilon\), both tending to zero, and retain entire old prices at every stage. Unknown new marked distances are bounded by joint actual routes through the respective old feet, so finite-menu fixed-field compatible-price compactness and completion retain the old full product and all specified rows, including all real phases. For \(i\ne j\) the same-phase squared pure distances are exactly \(d_B(b_i(t),b_j(t))^2+2q(t)^2\); this is positive for every \(t\ne0\). Each joint marked graph curve is continuous along its exact signed track metric. Same foot and same chosen orientation/initial tangent meant one target track and were merged before tag assignment.

If the old foot is common, the same-phase distance divided by \(|t|\) tends to \(\|\dot b_i(0)-\dot b_j(0)\|\) because \(q(t)/t\to0\) and the genuine base geodesics are smooth. The two radial distances divided by \(|t|\) tend to \(\sqrt{1+p_i(0)^2}\), \(\sqrt{1+p_j(0)^2}\). The Euclidean comparison law of cosines and the definition of the Alexandrov angle along actual rays give the target angle of the vectors \((\dot b_i(0),e_Z)\), \((\dot b_j(0),e_Z)\) (or both negated). Distinct same-sign rays at the same foot cannot share any noncentral point because their angle is positive. Opposite-sign rays of different tracks likewise cannot share a noncentral point: otherwise a positive ray would coincide initially with another track's negative one, making its angle to that track's positive ray equal to \(\pi\), whereas their true same-sign angle is \(<\pi\) by positive vertical components. For distinct feet shorten \(T\) so the two very short arms are disjoint by the old positive foot distance and the triangle inequality. Hence the target labeling has no noncentral merger with a different tracked point. The construction gives no further formula for cross-track unequal phase distances.
