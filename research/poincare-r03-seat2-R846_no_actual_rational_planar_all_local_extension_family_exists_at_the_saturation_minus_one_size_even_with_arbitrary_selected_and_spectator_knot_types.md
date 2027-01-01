# R846 — No actual rational all-local extension family exists at saturation minus one, with arbitrary knot types and arbitrary nonzero page weights

This is a general extension of the [arbitrary-rational co-local exclusion](atg_r846_no_actual_pure_rational_planar_genus_edge_chart_admits_a_universal_co_local_binding_even_with_arbitrary_old_knot_types_or_zero_meridian_weights.md) and the normalized split-star exclusion, and the earlier all-local-family Euler affine analyses. No split-unlink, diagonal block, universal twist, ordinary weights, individual disk-bound knots, or retained unit hypothesis is needed.

Let Q be an actual irreducible simply connected oriented closed nonstandard source of geometric Heegaard genus G>0. Supply a genuine PURE rational PLANAR bundle/cap chart with b physical labelled rims, one per old cusp, every actual meridional time weight nonzero. Orient peripheral pairs consistently so m_i=φ(μ_i)>0; let ℓ_i be the preferred longitude in the actual integral homology sphere (defined using its real zero linking), c_i=φ(ℓ_i), and β_i=c_i μ_i−m_i ℓ_i its true primitive page rim up to coherent sign. Write the actual label set as T disjoint union R with t=|T|=b−G−2≥0 and hence |R|=G+2.

**Theorem.** It is IMPOSSIBLE that for EVERY j∈R, the entire actual physical sublink T∪{j} is jointly contained in one genuine embedded ball in Q. These actual balls may differ for different j. No knots in T or R need bound individual disks. In particular for every actual T at saturation minus one, at least one genuine extension T+j is nonlocal. The conclusion does not force existence of T of that size, of a saturated local bank, or of any particular local-extension witness.

We use actual marked local branch-cap comparison and genuine topological one-port ST theorem:
 [saturated one-port theorem](atg_r833_every_saturated_actual_local_bank_in_the_primitive_planar_source_has_a_sphere_or_order_two_all_page_cap_and_all_one_port_complements_are_genuine_solid_tori.md)
(the statement explicitly requires NO individual knot disks);
actual equality Euler identity
 [relative Euler equality](atg_r832_equality_in_the_actual_local_branch_page_cap_budget_forces_a_precise_relative_euler_covector_identity_on_its_supported_character.md);
and [ordinary excess-one singleton geometry](R841-marked-inverse-meridian-assignment-and-excess-two-locality.md), or the [strengthened R843 theorem](R843-rational-excess-one-singleton-geometry-without-unit-caps.md). All source and cap marks persist in the actual original chart.

## 1. Actual matrices, each genuine local star, and the invertible case

Assume all of the stated genuine extensions exist. Each S_j=T∪{j} is a real proper local bank at saturation size t+1=b−G−1. In its actual containing ball closed by a genuine exterior model ball, every actual internal pairwise linking and old preferred zero longitude agrees with that in Q (use real Seifert surfaces within the ball of these selected classical knots). The local classical cap matrix A_{S_j} consists of the actual rows β_i on selected meridians: diagonal c_i, offdiagonal −m_i l_{ik}, where l_{ik}=lk(K_i,K_k)=l_{ki}. Its determinant D_j satisfies 1≤|D_j|≤2 by the original saturated theorem (in fact the later [R842](R842-all-slope-page-double-genus-and-prescribed-boundary-splittings.md) gives |D_j|=1 without a unit guard), and its genuine one-port bank after capping all S_j−{j}=T is a genuine solid torus.

Put D=diag(m_i : i∈T), denote q_j=(l_{ij}:i∈T), and define the actual rational symmetric block
      F = diag(c_i/m_i : i∈T) − (l_{ik})_{i≠k∈T}, 
with zero diagonal in the linking matrix. The old actual integer T-cap matrix is A_T=D F. The genuine signed row identities c_i=Σ_{k≠i} m_k l_{ik} give
      F m_T = Σ_{j∈R} m_j q_j.                         (1)
The actual common relative Euler linear covector of the original genuine fibre is denoted ℒ, with L_i=ℒ(e_i) for the true meridian-coordinate characters. Thus
      ℒ(φ)=b−2=t+G,    φ=Σ_i m_i e_i.                  (2)

Suppose first F is invertible (including the empty t=0 block). For each true local S_j choose the integral character χ supported inside its actual ball which takes a nonzero integer value x at μ_j and vector χ_T=x F^{-1}q_j on T (choose x clearing all denominators). This is a genuine character of the actual old link exterior, since meridians form the integral H1 basis of an IHS link exterior. It annihilates every actual β_i with i∈T by the actual cap formula. It does NOT annihilate β_j because the full actual A_{S_j} is nonsingular. Its support is proper with all original weights nonzero, so it is not proportional to φ. Divide by its positive coordinate gcd to apply the genuine saturated local branch cap inequality with exactly t killed selected page rims. It yields dG≤b−2−t=G for positive integer d, hence d=1 and equality. The genuine nearby-fibre Euler equality then gives
       ℒ(χ)= Σ_{i∈T} χ_i/m_i
after restoring the original gcd by linearity, since on a killed cusp the character multiplier is exactly χ_i/m_i. Let a_T have entries 1/m_i. Substitute χ_T and divide by x:
       L_j = (a_T−L_T)^T F^{-1} q_j.                    (3)
This equation for every j uses the SAME original actual Euler covector and the same original T marks. Multiply by m_j, sum all j∈R, and use (1). We get
       Σ_R m_j L_j = (a_T−L_T)^T m_T = t−Σ_T m_i L_i.
Hence ℒ(φ)=t, contradicting (2). Thus F (equivalently A_T) is singular. In particular t=0 is already impossible without any other case.

## 2. Singular actual local T factor, primitive null vectors, and weights 1 or 2

Since adding the one row and one column of ANY genuine nonsingular full local cap A_{S_j} raises rank to t+1, the singular A_T has rank exactly t−1. The original physical T itself is jointly local because it lies in any actual S_j ball.

Perform exactly the actual T page caps and no others on the original source. Denote the resulting actual Y. Its local classical cap factor inside a chosen S_j ball is obtained by taking the genuine one-port ST of the saturated theorem and filling its surviving old j cusp by the actual old restoration meridian μ_j. Thus the local closed T-only factor P is literally a union of two solid tori, of Heegaard genus at most one, irrespective of old weight on j or existence of any unit. Its H1, the cokernel of the actual rows of A_T, has rank one by the singularity. Consequently the genuine genus-one gluing is the actual S²×S¹, with no finite torsion. In the genuine global source this gives
       Y = Q # (S²×S¹),       H1(Y;Z)=Z.              (4)
There is no arbitrary rank-one-to-sphere-product recognition: it is the literal genus-one gluing of the already proved ST bank. The chosen ball closure includes no other operating components besides T. The connected-sum description of Y follows from doing those marked surgeries inside that actual ball.

The maximal minors of A_T have gcd one, because its cokernel has no torsion and rank one (Smith normal form; transpose has same invariant factors). Choose actual primitive integral column null vector z with A_T z=0, and primitive integral left null vector v with A_T^T v=0. Rank t−1 implies the true adjugate has rank one, so
       adj(A_T)=ε z v^T,   ε∈{+1,−1}.
Indeed every column and row of its integer adjugate lies on the corresponding primitive null line; the coefficient of z v^T is an integer and is ±1 because the gcd of the maximal minors is one (the entries of z v^T themselves have gcd one). This also holds in the t=1 zero-matrix case, with adjugate [1].

Since F is symmetric, F D v=0. Hence Dv lies on the same rational null line as z; the vector Dv is integral, so Dv=a z for a nonzero INTEGER a, by primitivity of z. The full actual local cap matrix for each j is
       A_{S_j} = [[ A_T, −D q_j ], [ −m_j q_j^T, c_j ]].
The exact block determinant identity, valid for singular A_T by the cofactor formula, gives
       D_j = −m_j q_j^T adj(A_T) D q_j
           = −ε a m_j (q_j^T z)^2.                    (5)
Since 1≤|D_j|≤2, every |q_j^T z|=1, every m_j is either 1 or 2, and |a|≤2. This uses genuine local determinants, no matrix sufficiency for local topology.

If any outside weight m_r=1, then for every j≠r the actual saturated full S_j page cap leaves the actual retained unit r. Its genuine passive factor must be known S³ by the one-unit genus theorem (the quotient is Q#local factor, remaining G+1 rims gives genus≤G). Hence |D_j|=1. Formula (5) forces |a|=1 and every such m_j=1; since m_r=1 already, all R weights are one. In particular |R|≥3 allows another retained unit when capping r too, so all full S_j local factors are known S³. Otherwise no outside unit exists and all R weights are exactly two. These two rows are exhaustive.

## 3. The all-two row contradicts the literal time-index double cover

After all T page caps, Y in (4) carries the genuine pure rational planar capped chart with |R|=G+2 actual remaining rims, time character φ_T descending from primitive old φ (the true T page caps extend the bundle across actual fibre disks). Its restriction to any remaining old restoration meridian is two in this row. Therefore φ_T mod 2 factors through the map to H1(Y;Z)→Z/2 (fill every remaining actual μ_j, all killed by φ_T mod2). It is nonzero because φ_T is still primitive: the old drilled group surjects the T-page-capped exterior group and the descended character has the same image Z. Since H1(Y)=Z, this is exactly the unique nonzero mod-two character χ of Y, restricted to the actual drilled exterior.

Take the genuine unbranched connected degree-two cover Y_2→Y associated to χ. The punctured Q summand is simply connected and has two disjoint literal copies in this cover. The actual S²×S¹ product doubles along its circle, with two lifted sphere ports from the connected-sum neck, so
       Y_2 = (#² Q) # (S²×S¹),
       g(Y_2)=2G+1
by actual connected-sum Heegaard genus additivity. No cover is recognized from its group alone.

Drill the actual lifted retained cores. The resulting genuine connected cover of the capped bundle has time image exactly 2Z: containment comes from φ_T mod2=χ on the exterior, and the image contains 2 since any actual retained old μ_j is killed in Y, thus lies in the degree-two subgroup, with φ_T(μ_j)=2. Its primitive lifted time character is φ_T/2. The connected true first-return page has degree 2/2=1 over the actual G+2-rim page, hence Euler characteristic −G. The actual old meridians lift homeomorphically (cover extends unbranched over genuine meridional disks), so the lifted cap weights are one. The one-unit geometric genus theorem gives g(Y_2)≤G+1. Contradicts 2G+1 since G>0. Thus the all-two row is impossible.

## 4. All units: every actual reciprocal local core has a forbidden true linking star

In the all-unit row, each old actual retained K_j in Y represents a generator up to sign of H1(Y): the meridian-coordinate map on old T sending μ_i→z_i annihilates the actual T filling rows and is primitive. By (4) it is exactly the generator map of the full H1(Y). Every retained old μ_j is killed in Y; its actual old longitude, which follows the actual retained core, has class Σ_{i∈T} l_{ji} μ_i there. Therefore its free value is q_j^T z, of absolute value one by (5). This is a physical marked core calculation, not only an abstract linking matrix roster.

Fix any actual j∈R and its supplied local S_j ball, with all T caps and other old restoration caps performed but j drilled. The genuine global common exterior E_j in Y is the connected sum of the actual punctured-Q factor and the classical ST one-port (a real local comparison inside this ball). The ST has actual meridian r_j meeting the genuine page rim β_j in distance one because β_j fills the classical local bank to known S³, as proved above. The actual fibre character on this cusp is primitive with kernel β_j. Orient r_j to have φ_T(r_j)=1 and fill the actual slope δ_j=r_j+β_j instead of its page cap. Its distance from r_j is one, so this genuine local cap gives known S³. In the actual source it produces SAME Q, with a genuinely local new core C′ in the resulting ball and its genuine meridian time weight one (all R−{j} remain unit). This is therefore a genuine ordinary planar chart of SAME Q with G+2 rims; its actual C′ page cap gives the real minimal ordinary chart with G+1 rims (the original T+j page caps). No original or changed other core is assumed disk-bound in this construction.

Every remaining actual retained K_i, for i∈R−{j}, maps from its class in the same genuine common single-core exterior E_j to the nonzero generator of H1(Y) just computed. Thus it has nonzero class in H1(E_j). Under the δ_j cap, E_j is literally the exterior of C′ in the IHS Q′≅Q, so H1(E_j)=Z with its actual meridian generator, and that nonzero class is precisely its nonzero linking with C′. Hence every genuine ball containing C′ either PHYSICALLY meets each of these K_i in its sphere or contains K_i entirely. The latter is impossible: C′ page cap in that local ball gives a genuine replacement ball in SAME Q (known local sphere), and that whole K_i would be local in the actual minimal ordinary G+1-rim chart, forbidden by the genuine minimal-page nonlocality (PR17 actual one-disk, or page-capping this retained local K_i preserving Q and giving genus≤G−1). Thus the actual containing sphere crosses every one of the G+1 other retained labels, each positive even contact. In particular its actual weighted minimum cannot have only two contacts on ONE physical strand.

But the [ordinary excess-one minimum-sphere connectivity theorem](R841-marked-inverse-meridian-assignment-and-excess-two-locality.md), also covered by [R843](R843-rational-excess-one-singleton-geometry-without-unit-caps.md) says that this real local C′ in a G+2 ordinary chart, whose local page cap preserves Q with minimal G+1 rims, has an actual minimum containing sphere with EXACTLY two contacts with ONE physical retained strand and all other labels absent. No spectator disk or hyperbolicity condition is needed. This contradiction excludes the all-unit row.

Thus no singular or invertible T block remains. This exclusion uses neither the special split normalization, nor any old individual disk type, nor the existence of a retained unit weight. It is an actual joint-local-extension obstruction, not pairwise linking alone: the same fixed T must genuinely adjoin EVERY outside label in its own actual ball. It strengthens the prior universal star and common Euler affine register in precisely that geometric scope. Global arbitrary-source existence of a saturated-minus-one T is not asserted.
