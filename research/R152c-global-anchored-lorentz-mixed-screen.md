# R152c: global anchored Lorentz compatibility and small mixed-wire screens

This is a recognition/rejection result for a finite real distance table, with no separate chart-realizability assumption. It applies to the full four-double target as well as nonbook data. It is independent of the fixed-longitude classification.

## Exact one-anchor criterion

Let d_ij be a symmetric nonnegative finite table, zero on its diagonal, and fix anchor o. Write C=(cosh d_ij), u_i=cosh d_oi for all i≠o, and define

    A = u uᵀ − C_{I,I},     I = labels other than o.

Then the whole table is realizable in H² of curvature −1 if and only if A is positive semidefinite and has rank at most two. Equivalently the anchor Schur residual C_{I,I}−u uᵀ is negative semidefinite and has rank at most two. Necessity follows by putting the anchor at (1,0,0) in the hyperboloid with Lorentz signature (+,−,−): A is the Gram of all spatial vectors. Conversely factor A as the real Gram of vectors v_i in R². The diagonal forces ||v_i||²=u_i²−1. Then (u_i,v_i) are positive-time unit vectors, and their Lorentz products are precisely C, giving all distances after acosh. Labels at distance zero may coincide; isometric embedding of distinct labels requires positive off-diagonal distances. This includes rank zero and rank one, and does not assume that any chart already exists.

For the generic case choose two nonanchor indices J={p,q} such that B=A_{J,J} is positive definite. Then congruence by the block Schur elimination gives an equivalent test:

    A_{i j} = A_{i,J} B⁻¹ A_{J,j}   for all remaining i,j.

For eight sites there are five remaining diagonal equations (unit spatial norms) and ten remaining mixed equations. The 2×2 pivot being positive is the exact noncollinear anchor condition. If all feasible spatial rays are collinear, any positive diagonal gives the analogous one-pivot rank-one condition; rank zero requires A=0. A negative 2×2 principal determinant is already an obstruction.

An equivalent geometric implementation records the wires touching three anchors whose triangle is noncollinear. First put the first two anchors at (1,0,0) and (cosh L,sinh L,0). Every other mark's time coordinate and first spatial coordinate are fixed by its two anchor distances. Fix the third anchor to have positive second spatial coordinate (this is one global reflection choice); its wire to each remaining mark then fixes that mark's second coordinate linearly. The five norm constraints check that all projected points lie on the unit hyperboloid, and the ten mixed equations check their unique completed wires. Thus the 18 wires incident to the three anchors determine at most one full H² distance completion. No assumption of independently compatible anchor charts is used.

In the class of arbitrary metric tables, one cannot certify exactness from those 18 wires while simply omitting any one of the ten remaining distances. Start with a generic H² realization with no collinear triple. Perturb the omitted distance slightly and keep everything else fixed. Strict triangle inequalities ensure the new table is still metric, but the noncollinear anchor coordinates still force the old distance. This is a limitation of tests that do not read an individual wire, not a complexity lower bound or a statement about extra structure in literal books.

## Disjoint nine-wire rank rejection

Choose disjoint triples U,V among the nonanchor labels. The 3×3 mixed block

    M_ij = cosh d(o,U_i) cosh d(o,V_j) − cosh d(U_i,V_j)

must have zero determinant. This needs only nine mixed wires and six anchor radii; it needs no wires inside either triple. If H=(cosh d(U_i,V_j)) is invertible and vectors u,v collect the two radial cosh profiles, the determinant lemma rewrites the condition as the single scalar vᵀ H⁻¹ u=1. None of these individual mixed determinants is asserted sufficient for the whole table.

Concrete robust test: in the four-page near-vertical [R151c control](R151c-four-active-strict-local-quartet-false-positive.md) take o to be the lower site of page 1, U the upper sites and V the lower sites of pages 2,3,4. With a=log 2 the baseline radial distances are 3a and 2a. The baseline mixed distances are a on the matched page diagonal and 3a off it. Therefore M_0=B·11ᵀ+ΔI, with B=585/128>0 and Δ=45/16. Suppose all fifteen relevant distances are within η=1/25 of these baseline values, with no assumptions on any other distances. The error in a product of two radial coshes is at most 2η cosh(3a)cosh(2a)e^{2η}, by the mean value theorem along the two input coordinates and cosh(t+η)≤cosh(t)e^η. The mixed cosh error is at most η cosh(3a)e^η. Using e^η≤(1−η)^−1 and e^{2η}≤(1−2η)^−1 gives a uniform per-entry bound

    δ ≤ 2210/(128·23) + 65/(16·24) = 8125/8832 < 15/16 = Δ/3.

Hence the operator norm of M−M_0 is at most its Frobenius norm 3δ<Δ. Since the least singular value of M_0 is Δ, M remains invertible. The full table cannot be H². This is a genuine mixed rejection independent of six two-page local tests, and the R151c exact local-quartet family eventually lies in the window by continuity.

## Even smaller four-page test when the low tier is present

If four marks have all six pair distances within 1/7 of 2log 2, their cosh block is a perturbation of C_0=(1−c)I+c·11ᵀ, c=17/8. Its minimum absolute eigenvalue is c−1=9/8. The diagonal is unchanged, and each off-diagonal changes by at most (1/7)c e^{1/7}≤c/6=17/48. Hence the operator norm error is at most the maximum absolute row sum 17/16<9/8. The cosh matrix stays rank four, so those four marks alone are not H². This is a four-point test across four pages, not one of the two-page quartet tests.
