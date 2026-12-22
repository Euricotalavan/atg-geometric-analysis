# Horizontally rescaled Fermi relay on a signed phase band

**Result.** Fix a compact real interval I=[t_-,t_+] in Fermi coordinates around a complete geodesic H² plane in curvature −1 H³. Fix finitely many distinct projected initial base positions in H². For every sufficiently small collection of nonzero or zero transverse momenta specifying monotone hyperbolic geodesic tracks across I from those positions at some common reference phase, all the lengths along the selected tracks between their two phase endpoints have one joint compatible price, over any fixed admitted field. More generally the base projections may run in any fixed compact set with a fixed positive lower pairwise distance, subject to a sufficiently small common bound on the base arclength speeds relative to phase. There is no absolute lower/upper separation regime as in R189 (4), and I may include or cross zero. This is a selected one-to-one relay theorem: endpoints in either phase page retain their actual source pure prices, not in general the H³ phase-slice distances, and unselected cross wires are not identified with H³. No collision or shared endpoints assertion is included.

## 1. Actual source and exact length graph

Write \(C=\cosh t,\ S=\sinh t,\ H=\tanh t\). In Fermi coordinates the hyperbolic target is \(dt^2+C^2 g_B\) with \(B=(\mathbb H^2,g_B)\). Take exactly the spherical Hilbert immersion of R189, \(\Phi:B\to H_1\) with \(\|\Phi\|=R\), \(\Phi^*\langle,\rangle=g_B\), and normalized kernel \(k(b,c)=\cosh(d_B(b,c)/2)^{-4/R^2}\). Choose R>0 so small that \(k\le 1/20\) for every pair in the allowed positive separation range, and \(R\sup_I |S|<1/2\). Neither delay depends on λ. Let \(0<\lambda<1/2\), and set
\[
 \rho_\lambda(t)=\sqrt{C^2-\lambda^2},\quad Y(b,t)=\rho_\lambda(t)\Phi(b),\qquad
 Z'(t)=\sqrt{1-R^2 \rho_\lambda'(t)^2}.
\]
For all sufficiently small λ this is smooth on and near I with \(Z'>0\). Use one actual priced product \(P=B_\lambda\times_2 H\), \(g_{B_\lambda}=\lambda^2g_B\), with the chosen fixed full price invariant under Hilbert motions and with the infinite spare factor. The ordinary metric scaling theorem, applied physically to the whole admitted \(B\times H\) product and identifying the rescaled Hilbert factor isometrically with H, provides this genuine source. λ rescales that auxiliary base only in the displayed physical product; the target curvature stays −1. Denote its marked graph by \(X=(b,Y,Z)\). Since the feature norm is constant, \(\Phi\) is orthogonal to its own differential and
\[
 X^*g_P = (\lambda^2+\rho_\lambda^2)g_B+
           (R^2(\rho_\lambda')^2+(Z')^2)\,dt^2= C^2g_B+dt^2 .
\]
This is a curve length statement, not a comparison of every product chord with every hyperbolic pair.

## 2. Actual rays and limit of the aperture test

On each track put \(p=d\ell/dt\), signed arclength speed along its actual projected B-geodesic, and \(w=\sqrt{1+C^2p^2}\). The ordinary warped-geodesic momentum \(C^2p/w\) is constant. Thus \(p=0\) identically or p has fixed nonzero sign on I, and in the latter case
\[
 \frac{\dot p}{p}-\frac{\dot w}{w}=-2H,\qquad
 \frac{\dot p}{p}=-H(2+C^2p^2).
\]
Use a fine phase partition with equal step h and reflect the scalar Z-coordinates between physical pages so the two pure outgoing scalar differences from a station are positive in its common folded chart; the Y-values are unchanged. This identification is a genuine Hilbert translation/reflection preserving the full source. For each station, both neighboring base positions lie on one complete real B-geodesic, so the two actual pure outgoing unit directions \(v_\pm\) live in its product-flat plane. Put \(N=(v_++v_-)/2,\ W=(v_+-v_-)/2\). They are perpendicular.

Suppose \(p\ne0\). Signed base log lengths of the two chords are \(\lambda(\pm hp+\tfrac12h^2\dot p)+O(h^3)\) along the same unit base tangent; full chord lengths are \(hw\pm \tfrac12h^2\dot w+O(h^3)\), by Taylor expansion of the product coordinates along this actual flat. Consequently \(c=N_B/W_B=-hH+O(h^2)\), and \(E=N-cW\) lies exactly in the Hilbert factor. Normalize \(e=E/\|E\|\); its Z-component is positive for small h. The factor components and the true needed cone slope are
\[
 E_Z=Z'/w+O(h^2),\quad
 E_Y=\frac{h}{2w}\big[\ddot Y-(\dot p/p)\dot Y\big]+O(h^2),\qquad
 \alpha=|c|\,\|W\|/\|N\|.
\]
Here \(E_Z\) uses cancellation of odd second-order increments in the average of the reflected differences. The bracket, with primes on \(\Phi\) indicating actual B arclength derivatives, is
\[
 \Gamma_p\Phi+2\rho_\lambda' p\,\Phi'
              +\rho_\lambda p^2\Phi'',\qquad
 \Gamma_p=\rho_\lambda''+H(2+C^2p^2)\rho_\lambda' .
\]
In particular,
\[
 \lim_{h\to0}\frac{\alpha}{h}
  =\frac{|H|\,\sqrt{C^2p^2+R^2(\rho_\lambda')^2}}{Z'} .
\]
Indeed \(\|W\|\to\sqrt{C^2p^2+R^2(\rho_\lambda')^2}/w\) and \(\|N\|\to Z'/w\), using the pullback metric and \(\Phi\perp\Phi'\). The formulas extend continuously to \(p=0\) as limits through nonzero p, including at t=0. Each fixed nonzero momentum has \(\min_I |p|>0\), giving uniform Taylor error on its track. If one wants uniformity over a compact family of momenta approaching zero, the actual signed base differences factor the momentum since \(p=m/[C\sqrt{C^2-m^2}]\); the divided ratio \(N_B/W_B\) then has a smooth continuation there. The zero momentum branch is treated separately below.

For a competing gate on another track at the same phase put \(d=d_B(b_i,b_k)\) and \(k=k(b_i,b_k)\). Set \(\ell_e\) to the actual transverse distance of this gate from q relative to factor direction e. Its limit is \(L=\sqrt{\lambda^2d^2+2\rho_\lambda^2R^2(1-k)}\), since e tends to the positive Z-direction. The exposed gap divided by \(h\ell_e\) tends to the dot product of the bracket with \(\rho_\lambda(\Phi_i-\Phi_k)\) divided by \(2Z'L\). Thus at \(p=0\), approached through nonzero p, its limiting value is
\[
 A_\lambda(0)=
 \frac{(\rho_\lambda''+2H\rho_\lambda')\rho_\lambda R^2(1-k)}
      {2Z'\sqrt{\lambda^2d^2+2\rho_\lambda^2R^2(1-k)}}.
\]
This expression is continuous at λ=0; the formal λ=0 is used only to choose a strict positive margin, never as the selected source. Put \(\Gamma=\rho_0''+2H\rho_0'=C+2S^2/C\). At λ=0,
\[
 A_0(0)=\frac{\Gamma R\sqrt{1-k}}{2\sqrt 2\,Z'},\qquad
 B_0(0):=\lim_{p\to0}\lim_{h\to0}\alpha/h=\frac{|HS|R}{Z'},\qquad
 \Gamma-3|HS|=\frac1C>0 .
\]
Since \(3\sqrt{1-1/20}>2\sqrt2\), these give a strict uniform \(A_0(0)>B_0(0)\) on any specified compact I, including where H or S vanishes. All gate/base tuple, compact phase and bounded-separation hypotheses give a uniform compact set for the real formulas; in particular L is bounded away from zero already at λ=0. Choose a fixed sufficiently small positive λ, then a positive uniform upper bound on |p|, so the strict comparison persists for all the selected tracks. For small h their true aperture beats \(\alpha\), with strict order-h room. No sign division by H, S or \(\rho_\lambda'\) occurs.

If \(p=0\) identically, \(N,W\) are already pure factor directions and use \(e=N/\|N\|\), so the required slope is exactly zero. Now \(E_Y=N_Y=h\rho_\lambda''\Phi/2+O(h^2)\), positive exposure at other gates because \(\rho_\lambda''>0\) uniformly for sufficiently small λ by compactness and \(\rho_0''=C>0\). W may vanish, which simply means no shared tangent is needed.

## 3. Full fixed-price relay and limit

At each chosen interior gate the actual normal n=N/|N| has the above cone slope. If W is nonzero, choose its sign with nonpositive e-component and make a short actual shared tangent segment from q along that W, including its endpoint in the finite controller. In the true two-dimensional pure plane, E lies in the span of N and W, so the transverse component of this chosen W points in the same direction as the transverse component of N whenever the latter is nonzero. Perpendicularity N·W=0 gives the neighbor's own exact aperture ratio \(-\langle e,W\rangle/\|\pi_{e^\perp} W\|=\alpha\). If \(\alpha=0\), this tangent point has the same exposing scalar level; the true factor-support capacity suffices for the pure e normal. Every other gate had a strictly higher aperture than its required slope; choose all inserted tangent lengths sufficiently small at this finite station to preserve these comparisons. Tangential geometry is that of the true pure product flat, not an independent identification of two unknown oblique wires.

Apply R188's exact exposed cone capacity and the reviewed R185 common-controller multigraph selection simultaneously to the needed normal lengths from both registered sides at all the station gates. It retains every full old price, including all earlier pages, and the registered whole pure fresh price. The two normals on either side of each gate are now exactly opposing rays up to chosen positive lengths. In the CAT(1) link at the gate, the pure half-plane arcs \(N_+\to W\to N_-\) form a shortest length-π arc since the extreme normals are opposing. The two oblique track directions \(v_+=N+W,\ v_-=N-W\), interpreted as actual unit rays in their respective registered pages, have a length-π local geodesic \(v_+\to W\to N_-\to v_-\) (local near W by the preceding arc, local near \(N_-\) by its true pure plane); it is globally geodesic in the link. For W=0 the directions are already opposing. This proves the requested concatenated track is an actual CAT(0) local, and hence global, geodesic in the one selected price across the finite sequence of stations.

The sum of the genuine pure chord lengths on each track converges by smoothness to its graph curve length, the exact target H³ distance. The endpoints within either phase page have their fixed pure native array, because the graph marks were fixed once λ was chosen and only phase partitions and auxiliary controller marks vary. Any other pair distance between the two end pages is uniformly bounded by the route through one tested track and these two fixed pure arrays. Fixed-field compatible-price compactness/completion takes a common convergent finite menu (and full price accumulation) giving every selected H³ wire exactly in one price; no claim is made about the untested H³ wires. The source scalings above are independent of the mesh h. A genuinely distinct projected initial roster stays in any chosen compact separated neighborhood for sufficiently small momenta, by the displayed exact momentum formula and ODE continuity.