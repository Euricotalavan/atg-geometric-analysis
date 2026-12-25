# Actual isolated-involution regluings have arbitrarily large Hempel distance with no bounded finite witness

For each integer \(B_0\ge2\), there is a genuine orientation-preserving boundary homeomorphism \(f\) of the explicit genus-three level in the [known-sphere symmetric stabilization](poincare-r03-no-bounded-finite-target-roster-detects-every-actual-strong-genus-three-isolated-involution-regluing.md), such that the actual closed gluings \(Q_j=A\cup_{f^j}B\) have the following properties.

* Each \(Q_j\) is an integral homology sphere. Its actual carried orientation-reversing involution preserves the two banks, is free on the level, and has the unchanged two isolated fixed points in one bank.
* Every homomorphism \(\pi_1(Q_j)\to K\) is trivial for every finite group \(K\) of order at most \(B_0\).
* The genuine Hempel distance of the displayed genus-three splitting tends to infinity as \(j\to+\infty\). In particular its genus equals the minimum Heegaard genus of \(Q_j\) for all large \(j\). At distance above six, the displayed level is unique up to isotopy among genus-three Heegaard splitting surfaces.

This is an actual occurrence result beyond a single paired multitwist. It does not assert simple connectivity, \(SU(2)\)-cyclicity, or anything about a general hypothetical minimal level. A separate geometric application is not needed for the distance or finite-target statements.

## 1. Construct an actual commuting pseudo-Anosov from twist powers

Use the actual old \(S^3=A\cup_F B\), its free orientation-reversing deck action \(\tau|_F\), and the exact disjoint nonparallel pair \(c,d=\tau c\) of separating curves from the cited stabilization. Both curves are diskbusting in both real banks. Let \(L=\operatorname{lcm}(1,\ldots,B_0)\) and take the actual homeomorphism \(h=T_c^L T_d^{-L}\) in disjoint exchanged annuli, with one twist the literal conjugate by \(\tau\) of the other. Thus \(h\) commutes with \(\tau|_F\) as a map. Both twists act trivially on integral \(H_1(F)\). This uses the genuine separating type, preserved by the preliminary surface homeomorphism of the stabilization.

In the component of \(F\setminus d\) containing \(c\), the curve \(c\) is essential and not boundary-parallel. Choose a genuine essential simple closed curve \(r\) inside that component with \(i(r,c)>0\). Explicitly each side of the separating \(c\) in that component has an essential returning proper arc based at \(c\): the side containing the \(d\) boundary is not an annulus, since \(c,d\) are nonparallel, and the other side is not a disk. Choose one arc on each side, match their endpoints and smooth. The resulting embedded rim crosses \(c\) twice without bigons (each returning arc is essential relative to the \(c\) boundary). Thus \(i(r,d)=0\). Write \(r_k=T_c^{kL}r\).

The actual quotient \(F/\langle\tau\rangle\) is nonorientable of genus four by Euler characteristic, and \(F\) is its orientation double cover. [Liechti–Strenner, Corollary 2.9, genus-four row](https://arxiv.org/pdf/1806.00033#page=11) supplies an actual pseudo-Anosov homeomorphism on this quotient. Its canonical orientation-preserving lift \(P\) on \(F\) commutes exactly with the deck transformation; pull back its two invariant measured foliations to see that \(P\) is pseudo-Anosov (also their discussion on [physical page 4](https://arxiv.org/pdf/1806.00033#page=4)). Denote its two projective fixed laminations by \([\nu_+],[\nu_-]\); each is filling and uniquely ergodic.

For large positive \(k\) the fixed-point pairs of \(P\) and \(h^kPh^{-k}\) in projective measured lamination space are disjoint. Here is a direct check, without a stabilizer assumption. Normalize \(\nu_\pm\) by \(i(\nu_\pm,c)=1\), which is possible since both fill. Because \(h\) fixes \(c\), projective equality \(h^k[\nu_\sigma]=[\nu_\rho]\) would then be equality of the normalized laminations. But invariance of ordinary intersection and \(i(r,d)=0\) give
\[
 i(h^k\nu_\sigma,r_k)=i(T_d^{-kL}\nu_\sigma,r)=i(\nu_\sigma,r).
\]
In contrast, the single-twist case of [Farb–Margalit, Proposition 3.4](https://pagine.dm.unipi.it/~a019210/Farb%20Magalit_Primer%20on%20Teichmuller%20theory.pdf#page=84) gives
\[
 i(\nu_\rho,r_k)\ \ge\ kL\,i(\nu_\rho,c)i(r,c)-i(\nu_\rho,r).
\]
The single-twist inequality for measured laminations follows from its curve form by summing over weighted multicurves and continuity in the measured lamination space; only one twist occurs in this inequality. Its right side grows, while the preceding displayed value is fixed. Take one \(k\) working for all four signs.

By [Farb–Mosher, Theorem 1.4 and its preceding independence discussion](https://math.uchicago.edu/~farb/papers/schottky.pdf#page=6), sufficiently high positive powers of these two independent pseudo-Anosovs freely generate a purely pseudo-Anosov subgroup. Hence for one large \(n\) the actual homeomorphism
\[
 p=P^n(h^kPh^{-k})^{-n}=P^n h^kP^{-n}h^{-k}
\]
represents a pseudo-Anosov class. It commutes exactly with \(\tau|_F\). It is Torelli because it is a product of a conjugate of the Torelli class \(h^k\) and its inverse. Moreover it is a literal product of twists with exponents divisible by \(L\), supported on the true pair \(P^n(c),P^n(d)\) followed by the original pair; this follows by conjugating the actual annular twist maps, not by assuming \(P\) extends over either bank.

## 2. Move both endpoints outside both true disk-set closures

Write \(\mathcal D_A,\mathcal D_B\) for the full disk sets of the originally marked handlebodies. The annulus of \(c\) is a hole for each disk complex, since every essential meridian cuts it. [Masur–Schleimer, Theorem 10.1](https://sschleimer.warwick.ac.uk/Maths/2012geom_disk_complex.pdf#page=19) bounds the two annular projection diameters. Taking one fixed disk reference in each bank and the fixed \(r\), the annular arc distance and twist translation of [Masur–Minsky, §2.4](https://arxiv.org/pdf/math/9807150#page=16) give, with a constant \(D\) independent of \(k\) and the actual disk \(\delta\),
\[
 d_c(\delta,r_k)\ \ge\ kL-D\qquad(\delta\in\mathcal D_A\cup\mathcal D_B).
\]
Indeed the projection of \(T_c^{kL}r\) moves linearly relative to the fixed projection of \(r\), and those of all disks of either bank remain in a fixed bounded set relative to that projection. The \(c\) projections are nonempty throughout. For large \(k\), use the per-arc lower bound in the proof of [Watanabe, Lemma 3.2](https://arxiv.org/pdf/1709.03047#page=8): there are \(i(\delta,c)i(r,c)\) actual arc pairs in the \(c\) collar and at least \(d_c(\delta,r_k)-5\) intersections for each pair. In particular, after increasing \(D\) by a fixed constant if needed,
\[
 i(\delta,r_k)\ \ge\ (kL-D)i(\delta,c)i(r,c).
 \tag{*}
\]
For a fixed \(k\) this is a homogeneous closed inequality in \(\delta\), by continuity of ordinary measured-lamination intersection. It therefore holds for measured representatives of every projective limit in either actual disk-set closure. This passage uses no continuity of annular projection to laminations.

Let \([\lambda_+],[\lambda_-]\) be the two invariant projective laminations of \(p\). For either one, \(i(\lambda_\sigma,c)>0\), and the same exact intersection calculation here gives
\[
 i(h^k\lambda_\sigma,r_k)=i(\lambda_\sigma,r),\qquad
 i(h^k\lambda_\sigma,c)=i(\lambda_\sigma,c).
\]
Thus \(h^k[\lambda_\sigma]\) violates \((*)\) for every sufficiently large \(k\), and in particular belongs to neither actual disk-set closure. Choose one such \(k_0\) for both signs and put
\[
                       f=h^{k_0}p\,h^{-k_0}.
\]
The map still commutes on the nose with \( \tau|_F\), is Torelli, and is a product of actual twists with exponents divisible by \(L\). Both its fixed projective laminations avoid both closures.

## 3. Actual closure, finite markings, and distance

Use the old opposite boundary orientations on the two copies of the actual level; the closed gluing by the orientation-preserving map \(f^j\) gives an oriented \(Q_j\). Since \(f^j\) commutes with the actual boundary involution, the old bank maps glue to the same kind of global orientation-reversing involution. Their interiors and hence their genuine fixed sets are unchanged, and no new fixed point lies on \(F\). The induced map on \(H_1(F;\mathbb Z)\) is unchanged from the identity gluing. Mayer–Vietoris and duality give the homology of the old standard sphere.

For any \(|K|\le B_0\), every element of \(K\) has \(L\)-th power one. Each actual twist with exponent divisible by \(L\) acts trivially on evaluation under any homomorphism \(\pi_1(F)\to K\): choose a basepoint off the twisting collars, and a transverse loop receives only conjugates of the corresponding signed \(L\)-multiple powers. This holds for every factor, even when the supports of different factors intersect. For a fixed finite product choose one basepoint off the finitely many support curves and shrink their collars. The supported representatives give the same outer actions as the actual gluing, so any remaining paths or isotopies only conjugate the evaluated relators. By van Kampen, using the surjection \(\pi_1(F)\to\pi_1(A)\), a map \(\pi_1(A)\to K\) factors through \(\pi_1(Q_j)\) exactly when it kills the transported \(B\)-meridians. The preceding evaluation test is exactly the same before regluing. Thus all such \(\pi_1(Q_j)\)-representations are the old trivial ones from actual \(S^3\). This is a literal finite-target argument and does not infer any statement for an unbounded roster.

For the distance, let \([\mu_+]\), \([\mu_-]\) be the attracting and repelling projective laminations of \(f\). Suppose there are infinitely many \(j\to\infty\) with distance of \(\mathcal D_A\) from \(f^j\mathcal D_B\) bounded by an integer \(s\). Pick paths of that length or less, padding by repeated vertices so they have a fixed length. Their last vertices have the form \(f^j b_j\) with \(b_j\in\mathcal D_B\). The compact original \(B\)-disk closure misses \([\mu_-]\), so uniform pseudo-Anosov north–south dynamics sends this sequence to \([\mu_+]\). One can also check this directly by taking \(f\mu_\pm=a^{\pm1}\mu_\pm\), \(a>1\): for normalized \(b_j\) the positive \(i(b_j,\mu_-)\) is bounded away from zero on the compact disk closure, and
\[
 \frac{i(f^j b_j,\mu_+)}{i(f^j b_j,\mu_-)}
   =a^{-2j}\frac{i(b_j,\mu_+)}{i(b_j,\mu_-)}\longrightarrow0.
\]
Normalizing the output on any compact level of the measured-lamination cone shows that every projective accumulation point has zero intersection with \(\mu_+\). A pseudo-Anosov’s invariant lamination is filling and uniquely ergodic, so the only such projective point is \([\mu_+]\).

Pass to a subsequence on which each of the other finitely many positions of the paths converges projectively. Adjacent limits have zero intersection by continuity. Inducting backwards from the last position with the same filling and unique-ergodicity fact makes every limit \([\mu_+]\), including the first vertex limit in the actual \(A\)-disk closure. This contradicts §2. Thus the displayed Hempel distance tends to infinity. This is the two-bank version of the compactness argument in [Abrams–Schleimer, §2](https://msp.org/gt/2005/9-1/gt-v9-n1-p02-s.pdf#page=5).

For large \(j\), [Scharlemann–Tomova, Corollary 4.5](https://msp.org/gt/2006/10-1/gt-v10-n1-p16-p.pdf#page=20) applied to the true closed orientable gluings excludes a lower-genus splitting once the displayed distance exceeds four; a genus-zero splitting would already give the actual standard sphere, whose genus-three splitting is stabilized by Waldhausen, also contradicting positive distance. When distance is above six the same corollary excludes any nonisotopic splitting of genus three, since stabilizing our genus-three splitting raises its genus. The proof uses actual gluing and measured lamination dynamics only, not recognition of an unknown homotopy sphere.
