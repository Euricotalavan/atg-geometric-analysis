# A short alternating common-kernel systole gives actual weak reduction

**Status:** independently reviewed within the stated hypotheses. No Lean formalization or new universal Poincaré proof is claimed.

**Conditional theorem.** In the common-kernel setup, suppose a shortest noncontractible c of length L has two strictly alternating crossings with opposite pure nonzero deck labels s=(a,1), t=(1,b) (take their positive representatives). If

    L ≤ 2 arcosh(251/9),

then the Heegaard splitting is weakly reducible. This uses no restriction on additional projected crossings, and does not require the subgroup pants to embed in the bottom surface Σ. No existence of such a short systole or of alternating pure labels for an arbitrary splitting is asserted.

## 1. Exact pants trace in the actual subgroup cover

The [alternating-square cuff theorem](R196-alternating-square-actual-cuffs-in-subgroup-cover.md) gives an embedded geodesic-boundary pair of pants in the actual subgroup cover; its three actual peripheral classes are S,T,ST up to conjugacy and inverses, with S,T projecting to s,t. Write A,B,C>0 for its boundary lengths in that order. In particular its inclusion into the subgroup cover carries the full free group H. The common-kernel geodesic represents [S,T] up to inversion. Choose a convenient oriented peripheral free basis U,V for the first two cuffs, based along their common seam. The rank-two commutator invariance under basis change gives the same commutator length L; it is not necessary that the two individually chosen generators are a simultaneous conjugate of S,T.

Put x=2cosh(A/2), y=2cosh(B/2), z=2cosh(C/2). Give U,V the lifts to SL(2,ℝ) of positive trace. In the right-angled hexagon of the pants, the seam length d satisfies cosh d = [cosh(C/2)+cosh(A/2)cosh(B/2)]/[sinh(A/2)sinh(B/2)]. For example [Hide–Magee, right-angled hexagon formula in Appendix B](https://arxiv.org/pdf/2102.05581#page=43) records this standard identity. The two oriented boundary axes at the seam ends have opposite directions when compared by the perpendicular transport. In upper-half-plane coordinates take U=diag(e^(A/2),e^(−A/2)), and V=P diag(e^(−B/2),e^(B/2)) P⁻¹ with P entries cosh(d/2) on the diagonal and sinh(d/2) off it. Multiplication gives half the product trace as cosh(A/2)cosh(B/2)−cosh d·sinh(A/2)sinh(B/2)=−cosh(C/2), so the actual trace is **−z**. The usual determinant-one trace identity, obtained by using M+M⁻¹=(tr M)I, gives

    2cosh(L/2) = tr[U,V] = x²+y²+z²+xyz−2.             (1)

The right side is positive, so there is no absolute-trace ambiguity. Since A,B,C>0, x,y,z>2. In particular (1) gives L>2 arcosh 9; the short bound is not contradicted by the universal pair-of-pants commutator minimum (abstract pants with all three cuffs sufficiently small meet it).

## 2. Two actual downstairs disjoint or once-crossing meridians

By (1), if any one of A,B,C is at least 2 arcosh 3, the right side is greater than 6²+2²+2²+6·2·2−2=66. But our bound on L bounds it by 502/9<66. Therefore A,B are strictly below 2 arcosh 3. If S or T is a proper power in the full surface group, take its primitive root there; its geodesic length is at most A or B and its deck image still lies in the same pure factor and is nonzero, since the factors are torsion-free. The resulting primitive geodesics on Σ are simple: the universal lower bound for a nonsimple primitive geodesic is 2 arcosh 3, attained by the figure-eight on the ideal pants. See [Yamada's theorem as stated, and the ideal-pants length formula, in Basmajian–Parlier–Vo, pp. 2–4](https://arxiv.org/pdf/2210.12966#page=2). Their two images in Σ are distinct unoriented geodesics, since nontrivial opposite pure labels cannot be conjugate powers or each other's inverses.

Suppose these two simple geodesics meet at least twice. By the [embedded collar lemma](https://link.springer.com/article/10.1007/s00526-018-1386-y), each crossing uses a distinct passage across the other geodesic's two-sided collar of half-width w(ℓ)=arsinh(1/sinh(ℓ/2)). Indeed any connected geodesic portion inside the collar lifts into the strip about one line, whose core it crosses at most once, and a transverse crossing must travel from one boundary side to the other. An entire closed geodesic lying in the annulus would be the same primitive core. One can first use collars slightly below maximal width and take limits. Thus the primitive lengths obey A′≥4w(B′), B′≥4w(A′). Since A≥A′, B≥B′ and w decreases, A≥4w(B), B≥4w(A). Using sinh(A/2)=√(x²−4)/2 and sinh(A/4)=√(x−2)/2 yields

    (x²−4)(y−2) ≥ 16,    (y²−4)(x−2) ≥ 16.

Multiply and take a square root. For m=(x+y)/2, AM–GM gives

    16 ≤ (x−2)(y−2)√[(x+2)(y+2)] ≤ (m−2)²(m+2).

The rightmost function is strictly increasing for m>2 and equals 425/27<16 at m=11/3. Hence x+y>22/3. Since z>2, (1) is greater than (x+y)²+2>502/9, a contradiction.

The two simple geodesics on Σ therefore have zero or one crossing. Their opposite pure labels place them in the two appropriate handlebody kernels, so each bounds a properly embedded compressing disk by Dehn's lemma. If disjoint, this is weak reduction. If they meet once, a closed regular neighborhood of their union is a one-holed torus in Σ, with essential boundary because g(Σ)≥2. Push that torus to each respective side, and compress it along the corresponding nonseparating meridian disk (use two parallel copies in the usual cut and cap construction). The resulting proper disk on each side has the same boundary, giving a common compressing circle. Thus the once-intersection case also implies weak reduction, without any S³ or Geometrization input.

The conclusion is conditional on the actual measured length and the alternating pure pair. In particular the argument does not prove that a metric can always be chosen to enter this range.