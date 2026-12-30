# An actual one-prong knot braid with no interior singularities has an exact signed prong framing from the page line field

This computes the TRUE inner degeneracy framing in the classical meridian/longitude marking, not the framing of an abstract link polynomial. It is especially useful for a genuine pseudo-Anosov three-strand knot braid, whose four marked sphere points are all one-pronged and which has no other singularities by the Euler formula. The proof uses an actual continuous squared tangent-line direction map on the physical exterior.

Supply an actual classical oriented knot K presented as r-strand closed braid in the genuine solid torus exterior X of a classical unknot axis A, with coherent winding r≥3. Use oriented page disk coordinates and time so that λ_A is the actual positive page boundary, μ_A its once-time direction, and both actual classical linking conventions give lk(A,K)=r. Suppose its genuine suspended pseudo-Anosov has one prong at each of the r marked inner tips and NO interior singularities (the outer capped marked puncture then has k=r−2 prongs by the sphere Euler formula). Write the entire actual degenerate prong multiorbit on the outer torus as

                         D_A=k μ_A+d λ_A,

and on the knot cusp as the single true closed orbit of its unique prong transported around the actual knot,

                         D_K=λ_K+e μ_K.

Here w is the actual integer exponent sum (classical writhe) of the supplied r-braid. Then the actual signed classical prong framing is

                         e=2w−r d.

In particular for r=3, k=1, all genuine pseudo-Anosov knot braids satisfy e=2w−3d. For the central-free mixed alternating normal form σ₁^{a₁}σ₂^{-b₁}···σ₁^{a_m}σ₂^{-b_m} with all exponents positive, the true outer d is ZERO and e=2w. No finite-source, surgery, or representation hypothesis is needed for this framing formula.

## 1. Genuine tangent-line character on the physical exterior

Work first in the actual pseudo-Anosov compactified page suspension: the genuine singular Euclidean charts of a pseudo-Anosov stable foliation have stable tangent lines on the entire puncture-deleted surface because here there are no other singularities. The true return map preserves the line field, and the tangent line extends to the real blow-up boundary as a transverse radial line at each actual prong. One can use the usual prong local model in the punctured disk, and actual radial blow-up at a removed marked point: the prong is a radial ray where the stable tangent line is radial. Across the chart changes the tangent line is an unoriented direction. At a one-prong point the squared tangent direction has degree +1 on one positively oriented meridian: the standard local line model is the horizontal direction of dz²/z, angle arg(z)/2 up to a constant. This is topological index, invariant under the true orientation-preserving prong-coordinate identification.

To make the global line construction literal in the classical braid exterior E, use the physical page-preserving identification of the pseudo-Anosov real-blowup mapping torus with the actual classical braid complement, including its physical puncture and outer collar markings. This is the actual suspension identification used for the prong curves in @16:34:54.282136Z8379B. It can be taken smooth on the compact page surface away from any puncture center, since the pseudo-Anosov flat charts have affine return map there. At a puncture use the real polar blow-up local model before identifying the actual boundary tube (a one-prong local model is a quotient of a nonsingular linear chart by its central halfturn; on the real polar blowup the angular map and positive radial scaling are smooth). For the k-prong outer use the analogous Euclidean cone sectors and their actual boundary tangent directions. Equivalently trivialize the moving paged punctured disk by an isotopy between the actual braid monodromy and the real blow-up representative, with genuine smooth collar representatives. This is a *pagewise* smooth identification; it need not extend differentiably across the removed singular centers. In any such actual collar identification, a line transverse to the page boundary circle is homotopic there to the actual radial direction in the physical page frame, within transverse unoriented directions. Thus the winding evaluation along each real prong orbit is independent of a choice of local smoothing or radial parametrization. We use only this boundary evaluation and the interior line homotopy class, not any regularity of a flow in the removed tubes.

The actual pages of X sit in the product D²×S¹, and their tangent planes have the fixed oriented trivialization by the D² coordinates. In that actual frame, the squared unit direction of the stable tangent line on the real exterior is a continuous map

                         L:E→S¹.

The squared direction is needed because stable foliation need not orient globally. Let ℓ:H₁(E;Z)→Z be its degree character. It sends the actual positive small knot meridian to 1 from the above genuine one-prong local index. Put ℓ(μ_A)=m. The ordinary true classical H₁ longitude relations are [λ_A]=r[μ_K], [λ_K]=r[μ_A], not a braid framing.

## 2. Outer prong evaluation gives the time character

The actual D_A consists of the entire k prongs followed through the true time orbit (possibly several parallel components); it meets each old page in k actual prong points. At every such point the page tangent line is transverse to its genuine boundary circle, hence along D_A it can be homotoped in the radial frame to the ordinary radial line with no winding change. Its squared direction winds exactly twice the true meridional-page boundary angle: the total degree is 2d, even when the k prongs permute. The time direction μ_A in the chosen standard product framing contributes no radial angle winding. The character computed from its HOMOLOGY class gives ℓ(D_A)=k m+r d. Thus

                         k m+r d=2d.

Since k=r−2>0, this gives m=−d. This calculation uses the *total* multiorbit class, not the primitive representative divided by an unrecorded number of parallel components.

## 3. Inner prong evaluation uses the actual braid blackboard framing

The genuine true inner stable prong orbit goes once around the actual knot, including r old disk-time periods. Measure the ordinary radial offset angle of that actual orbit in the oriented D² frame near the moving knot point. Its integer winding along the knot, relative to the genuine constant direction field in the actual pages, is ν. Along the actual prong orbit the stable tangent line is transverse to the small circle around the tip and homotopic to this radial offset line. Hence ℓ(D_K)=2ν by the same doubled-angle evaluation.

The actual classical framing of the constant D² direction push-off is w, the true braid diagram writhe. To verify the geometric framing, use the ordinary closed braid annular diagram, projecting the two-dimensional disk pages to the radial direction in the annulus, with the other disk coordinate giving over/under. A sufficiently small constant radial page displacement gives the ordinary blackboard push-off: its projected displacement is transverse to each local braid strand because the strand tangent has nonzero positive angular time component. It is homotopic through transverse directions to the usual diagram normal, with no extra rotation. Around each actual signed braid crossing its two component crossings contribute the usual signed writhe term to oriented linking, and the annular closing collar introduces no extra crossings. Thus its classical linking with the original K is exactly w. This ordinary diagram push-off computes the physical framing on K, independent of the pseudo-Anosov structure; the class of the radial page push-off is λ_K+w μ_K. A different radial offset rotating ν times in that actual trivialized normal disk along the real knot represents λ_K+(w+ν)μ_K, with the positive meridian convention fixed by the oriented page. Our actual D_K therefore has e=w+ν.

On the other hand, its actual classical slope λ_K+e μ_K gives ℓ(D_K)=r m+e=−r d+e. Equate the two literal line-field evaluations:

                         −r d+e = 2(e−w).

Consequently e=2w−r d, as claimed. This equation has precisely the physical axial shear covariance: one actual positive full twist adds r(r−1) to w, adds k=r−2 to d, adds r² to the true classical e, so both sides change by r². Mirroring coherently reverses the signed framings.

## 4. Vanishing outer twisting for the actual mixed-sign normal form

For the central-free alternating word in the indicated two generators, apply A. V. Malyutin, *Twisted (closed) braids*, Algebra i Analiz16:5 (2004), 59–91; English St. Petersburg Math. J.16 (2005), 791–813, Proposition 13.1(1), original primary Russian p86/pdf p27 https://www.mathnet.ru/eng/aa631 (actual PDF https://www.mathnet.ru/links/cc17883ae0ac91298f349df48b501d68/aa631.pdf#page=28). It gives bounds −s_i≤τ(β)≤r_i when a braid word contains r_i positive and s_i negative occurrences of a fixed generator σ_i. The exact same statement is reproduced from Malyutin in Hubbard–Lee Proposition 9, primary https://par.nsf.gov/servlets/purl/10184339#page=8, and their §3.2 uses it precisely for these 3-braid words. Since σ₁ occurs only positively, τ≥0; since σ₂ occurs only negatively, τ≤0. Hence τ=0. By the actual degeneracy-orbit interpretation of the fractional Dehn twist coefficient (Boyer–Hu–Lecuire, *Recalibrating R-order trees*, J. Topology 2024, §2.3 eq(2.3.1), https://londmathsoc.onlinelibrary.wiley.com/doi/10.1112/topo.70005), τ=d/k in the corresponding coherent time/page basis, up to an overall convention sign which is irrelevant when zero. Thus d=0 for the actual central-free word. The actual computed inner framing is e=2w.

For a genuine pseudo-Anosov 3-strand closed knot braid, the sphere Euler formula ensures all conditions of the line-field proof: a single three-cycle of inner points forces p=1 there, and outer k=1, with NO interior singularity. Thus no hidden line-field puncture class occurs. If a more general braid has additional interior singularities, the continuous line map on the entire exterior need not exist and this formula is not asserted without tracking their true additional classes.
