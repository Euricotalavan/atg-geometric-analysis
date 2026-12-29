# Every actual compatible simple-threefold boundary kernel has an exact ramified-singleton total trajectory relation and a relative mod-two stationary-ramified obstruction

**R708 portable actual necessary kernel invariant, independently derived. No unsigned sweep bound.** Supply the genuine connected oriented simple-threefold branched covering of a closed oriented genus-g surface (p:F_g\longrightarrow S^2), (g\ge1). Its lower branch set has (N=2g+4) points, with actual disjoint upper ramified and singleton sets (M_R,M_J) of N points each. Let ((\phi,h)) be any actual compatible orientation-preserving endpoint pair (p h=\phi p), with h ordinarily isotopic to identity. Supply an ordinary upper isotope (h_t:1\to h). Its R and J configurations both have actual closed trajectories, allowing common endpoint permutation. Denote the sum of their oriented absolute trajectory classes in (H_1(F_g;\mathbb Z)) by (omega_R,omega_J). Then:

1. There is an actual integral class (v\in H_1(F_g;\mathbb Z)) with
\[
                  \omega_R=2v,\qquad
                  \omega_J=(N-4)v=g\omega_R.
\tag{1}
\]
These are simultaneous identities for the same actual endpoint pair and the same chosen isotope, not separately realized trajectory classes.

2. In the stationary-ramified pure kernel (the chosen isotope fixes every R point throughout), write (J_i(t)=h_t(j_i)) for its genuine pure singleton loops in (S=F_g\setminus M_R). Then
\[
                  \sum_i[J_i]=0\quad\text{in }H_1(S;\mathbb F_2).
\tag{2}
\]
In particular their integral absolute total is zero and their relative meridian total has all puncture coefficients congruent modulo two (the constant coefficient represents zero by the single meridian relation). This is necessary for every actual compatible stationary-R point-push class, not just the displayed odd-partition or double-star operations of R707.

Neither assertion controls individual geometric intersection counts, relative nonabelian trajectories, or a complete description of the true kernel. No general bound on the genuine matching coset radius or on the number of actual disk hits follows.

## 1. Genuine mapping tori and vertical divisor identities

Take the actual upper and lower mapping tori
\[
 M=(F_g\times[0,1])/(x,1)\sim(h(x),0),\quad
 L=(S^2\times[0,1])/(y,1)\sim(\phi(y),0).
\]
The actual compatible identity gives a genuine fiberwise simple-threefold branched covering (P:M\to L), defined on the cylinder by ((x,t)\mapsto(p(x),t)). Its actual ramified, singleton and lower branch track unions will be denoted (R_M,J_M,B_L). Orient these track curves in the positive base time direction (each actual closed component covers the base circle with its true permutation length). They are disjoint in the upper mapping torus and have exactly their genuine normal moving/singleton local branches.

We may compute vertical Euler classes using smooth compatible representatives without changing the actual trajectory classes or marking. To explain the local guard, put an ordinary smooth structure on the lower surface and choose genuine normal oriented complex branch charts around its finite marked points; their lifted ramified (z\mapsto z^2) and singleton ordinary coordinates define a compatible smooth structure on the upper surface. Isotope the lower endpoint homeomorphism relative its entire branch set to a smooth endpoint, chosen to be complex-linear in centered marked charts near each branch point. The usual oriented disk collar interpolation and smoothing of a surface homeomorphism permit this relative operation, fixing the marked images throughout. Lift the lower isotopy starting at the actual compatible h on the ordinary coverings and extend uniquely in the marked normal branch disks. This produces an ordinary upper endpoint isotope relative the already fixed marked images, hence adds no R or J trajectory class to the supplied (h_t) (the same marked permutation is preserved). At a ramified marked point the new upper lift is itself complex-linear in the branched chart, up to the chosen square-root sign; at its singleton it is the ordinary smooth lower copy. Elsewhere it is smooth by the ordinary covering charts. Thus the mapping-torus vertical Euler/divisor computation with these representatives is on the actual same marked covering and tracks up to genuine relative identification. Alternatively one may read the computation as the usual oriented vertical topological Euler obstruction; the indicated smoothing makes the zero divisor literal.

Write (T_v M,T_v L) for their oriented real rank-two vertical tangent bundles. Equip the lower vertical bundle with compatible complex structures that are the actual standard ones in the local normal branch charts along (B_L); they patch along time since the endpoint maps there are complex-linear. Outside these chart regions the space of compatible oriented complex structures on a plane bundle is contractible, so they extend. Pull them back via the vertical derivative on the ordinary upper charts and use the ordinary standard local branched derivative near (R_M); this extends a complex structure smoothly across each actual branch line (in its genuine fiber coordinate the model is exactly (z\mapsto z^2)). The vertical derivative is now a complex-linear section of the actual complex line bundle (\operatorname{Hom}_{\mathbb C}(T_vM,P^*T_vL)). It is a genuine nonzero section off (R_M), and in every actual ramified disk it has a positive first-order zero along its real ramified core, derivative (2z). Its oriented zero divisor therefore represents the first Chern class, or oriented Euler class, of that line bundle. With time-oriented track curves and the upper fiber normal orientation this proves
\[
                  e(T_vM)=P^*e(T_vL)-\operatorname{PD}[R_M].
\tag{3}
\]
This is the Euler identity with a *single* ramification contribution at every actual simple branch; the ordinary singleton contributes none to (3).

The actual lower orientation-preserving sphere endpoint is ordinarily isotopic to identity, so (L\cong S^2\times S^1) as a true surface bundle. Let (u\in H^2(L;\mathbb Z)) be the class restricting to the positively oriented point-dual generator on the sphere fiber. It generates (H^2(L;\mathbb Z)\cong\mathbb Z), and (e(T_vL)=2u). The lower branch track's intersection with a genuine fiber is N, so (\operatorname{PD}[B_L]=Nu). Pull this divisor back under the actual map P: in its true ramified normal disk a positive lower meridian winds twice, in its singleton disk once, and there are no other preimage branches. This is an integral divisor pullback identity, obtained for example by pulling back the Thom meridian class in each genuine tube, and gives
\[
               2\operatorname{PD}[R_M]+\operatorname{PD}[J_M]
                  =N P^*u .
\tag{4}
\]
The number two here is the true local branching degree, unlike the first-order zero coefficient in (3).

Trivialize the actual upper mapping torus by the supplied ordinary isotope:
\[
              [x,t]\mapsto (h_t(x),[t])\in F_g\times S^1.
\]
This formula respects the actual gluing. The divisor tracks now are literally the supplied configurations (h_t(M_R),h_t(M_J)). Under (H_1(M;\mathbb Z)\cong H_1(F_g;\mathbb Z)\oplus\mathbb Z) their time-oriented classes are respectively ((\omega_R,N),(\omega_J,N)). The upper vertical Euler class becomes the pullback of (e(TF_g)) (equivalently the ordinary vertical bundle of the product), with Poincare dual ((0,2-2g)). This holds also in the topological trivialization induced by the original ordinary isotope; the relative endpoint smoothing adds no additional marked trajectory and the vertical Euler class is invariant under oriented bundle homeomorphism. Put (x=P^*u). Its restriction to an upper ordinary fiber has integral degree 3, so its dual has form ((v,3)) for an integral horizontal class v. Applying actual integral Poincare duality in (3) and (4) gives
\[
 (0,2-2g)=2(v,3)-(\omega_R,N),\qquad
 2(\omega_R,N)+(\omega_J,N)=N(v,3).
\]
The vertical coordinates agree with the genuine simple Riemann-Hurwitz equality (N=2g+4). The horizontal coordinates give (\omega_R=2v) and (\omega_J=Nv-2\omega_R=(N-4)v=g\omega_R). This proves (1) for the same actual isotope. In particular for any stationary-R isotope its actual total absolute singleton class vanishes integrally. We did not prescribe an arbitrary lower branch isotopy or read homology solely from an abstract sheet permutation.

## 2. Genuine companion double and the relative puncture obstruction

Now suppose (h_t) is stationary on every R mark. Compatibility implies its endpoint fixes every lower branch mark and each corresponding unique singleton individually, hence the actual J trajectories are pure. In the upper product (M=F_g\times S^1) of the indicated trivialization, (R_M) consists of the actual fixed vertical curves (r_i\times S^1), whereas (J_M) consists of the genuine closed disjoint singleton braid tracks.

We use a genuine companion two-cover of the upper mapping torus, not an assumed product covering. Away from R and J, for each upper point x the choices are its two other actual inverse points of (P(x)). The ordinary local covering gives an actual double covering there. Near a singleton point x over a lower branch coordinate w, its two companion choices are the two moving ramified coordinates (z=\pm\sqrt w); the actual transverse lower branch chart completes this double as a simple branching over (J_M). Near the ramified locus (R_M), one choice for a nearby x is its moving mate (in the true local chart (-z)), the other is its ordinary singleton section; these extend as two distinct abstract companion lifts over the actual ramified point, even though the mate's upper second-coordinate limit equals x. The two choices are intrinsically distinguished in the real neighborhood of the ramified core: one is the nearby moving mate, the other lies on the true distinct singleton branch. These distinctions agree along the actual continuation of every ramified core, including the actual mapping-torus gluing. Thus the companion cover is ordinary and **split on each ramified track**. No injectivity of its second-coordinate projection is needed. One may construct it from the ordinary companion fibers directly with the just specified normal completions.

Let (chi:\pi_1(M\setminus J_M)\to\mathbb F_2) denote the monodromy of this actual companion double on the branch complement, including its ordinary extension across (R_M). Every true small meridian of (J_M) has value 1, and the actual vertical core loop of each (r_i\times S^1) has value 0 because both companion choices return individually by the intrinsic moving-mate versus singleton distinction. We use only these genuine monodromy values; the cover may have other nontrivial ordinary holonomy elsewhere.

Take any two distinct fixed R marks (r_a,r_b) and an actual simple embedded surface arc (gamma) joining them, with interior disjoint from all R marks. Choose it also missing the finitely many singleton base positions at its endpoints in time and generic transverse to the projected singleton trajectories, after ordinary tiny generic perturbation of the trajectory representative rel its endpoints if needed. Equivalently perturb the actual product annulus below rel its two boundary loops to get transverse intersections; the mod-two intersection number is unchanged. In the true product M, use the annular chain (C_\gamma=\gamma\times S^1). Its two actual boundary loops are the fixed vertical R cores. It meets (J_M) transversely in finitely many genuine points; its interior may harmlessly be perturbed away from other axes. Remove small pairwise disjoint disks around those true intersections. On the resulting punctured annulus, the sum mod-two of its true boundary circles is zero in first homology. Evaluate the actual character (chi): the two R boundary values are zero and each of the removed disks contributes the small J meridian of value one. Hence
\[
                        \#(C_\gamma\cap J_M)=0\pmod2 .
\tag{5}
\]
This intersection count is exactly the mod-two surface intersection of (gamma), considered as a relative arc ending at the R punctures, with the total projected singleton trajectory (sum_i[J_i(t)]\) in (F_g\setminus M_R). For an actual generic product count each intersection of one J time-track with (gamma\times S^1) corresponds to its transverse singleton point-passage across (gamma), with the same parity. Relative perturbation leaves the homological pairing unchanged. Thus this statement uses all marked J trajectories simultaneously, not their pairwise forgotten projections.

By (1) the total projected singleton class maps to zero in (H_1(F_g;\mathbb Z)), hence also in the mod-two absolute group. In the punctured surface its mod-two class is therefore a meridional class (sum_j c_j\mu_j), (c_j\in\mathbb F_2), where (mu_j) is a true small puncture circle and the only relation in this meridional subgroup is (sum_j\mu_j=0). This follows from the actual relative disk-capping homology sequence, or cutting off the true N small puncture disks from F. A genuine arc (gamma) from (r_a) to (r_b) pairs mod-two with (mu_a,mu_b) once and with every other small meridian zero; shrink those real circles around the fixed endpoints. The parity in (5) thus gives (c_a+c_b=0). Such actual arcs exist between every pair of fixed punctures, so every coefficient is equal. The constant coefficient class is zero by the single meridian relation. This proves (2).

## 3. Interpretation and exact limitations

In the genuine pure singleton point-push group (L_J=\pi_1(\operatorname{Conf}_N(F_g\setminus M_R))), let (K\) denote the actual pointwise-ramified compatible kernel trajectory image used in the R707/R708 matching coset problem. The total absolute map (L_J\to H_1(F_g;\mathbb Z)) and total relative mod-two map (L_J\to H_1(F_g\setminus M_R;\mathbb F_2)) are homomorphisms under concatenation of the true pure trajectories. Equations (1),(2) place the whole genuine K in their joint kernel, also for the inverse-track convention (inverse negates the total). In particular not every pure singleton configuration word can be produced by a stationary-ramified compatible map. This gives a genuine constraint separate from the available double-star meridional generator lattice (whose total relative mod-two class indeed vanishes), and is not a claim that these homological conditions characterize K or its action on matching classes.

Since the target actual chamber subgroup allows cost-zero paths off the supplied matching, these necessary total identities alone need not obstruct a given double-coset short representative. In particular they supply no upper bound on the true unsigned shadow sweep length, no assertion about existence of a clean complement excursion, and no arbitrary-source contact or recognition theorem. The remaining nonabelian coset and actual geometric forcing remain open. QED.

**Status:** exact author proof, independently rederived mapping-torus Euler identity; seek two literal hostile reviewers of the local vertical complex/branch smoothing, integral divisor pullback, and actual companion extension/split over vertical R tracks. No native computation or external theorem beyond elementary oriented bundle Euler/Thom and ordinary surface marked isotopy.
