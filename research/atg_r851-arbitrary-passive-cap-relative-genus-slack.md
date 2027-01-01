# R851 — Arbitrary passive cap: the actual proper-label disk-row and join defect is bounded by the true geometric genus slack

This extends the genuine genus-one relative isotropic proof
 [the genus-one relative defect theorem](./atg_r850-relative-genus-one-integral-row-and-mixed-join-defect.md)
to an arbitrary actual local passive bank and arbitrary slack. The new point is to bound the cohomology of the passive cut side relative to its actual page-double intersection by the FULL terminal genus-charge register. No assumption the original splitting is minimal, no passive lens or sphere restriction, no simple connectivity of the passive factor.

## 1. General prescribed-sphere bound on the relative first homology

Let Y=Q#L be an actual closed oriented manifold with a genuine splitting of genus h, actual separating sum sphere T transverse to its actual Heegaard surface Σ, with punctured L side B and punctured Q side on the other. Let d=h−g(Q), necessarily nonnegative by actual genus additivity. The source Q may be arbitrary; no simply connected assumption is needed for this relative estimate. Write H,H* for the actual original splitting banks and
             W=H∩B,   Z=H*∩B,   A=T∩H,   F=Σ∩B.
Use actual collars rounding all corners. We claim for every field K
             δ=dim_K coker[H₁(A;K)→H₁(W;K)] ≤ d.
Here W,Z,F,A may be disconnected. This is the precise actual relative defect, not the first Betti number of an abstract passive factor.

Use the exact prescribed-sphere transfer proof of partner PR22 §1
 https://github.com/Euricotalavan/atg-geometric-analysis/blob/060c255d0bf5d59677226620551eb81348ed54ca/research/ball-pieces-of-a-heegaard-surface-and-integral-disk-rows.md (fixed revision, blob f5a437de48f60613bf5570433fc050f99c5bb9c8, §1, especially lines 13–21).
It does NOT require a minimum splitting for its prescribed-sphere assertion. Transfer the genuine innermost T-disk collars to eliminate all interface intersections, retaining all sphere components. Its exact genus expression is nonincreasing. Cut and cap the actual T at the end, giving an actual terminal comparison on L, whose closed interfaces are precisely the original actual F components capped by real collar disk operations; call their disjoint union Fhat and total genus g_F. The true total genus charge on this closed L side is at most d, because the Q-side actual amalgamation charge is ≥g(Q). Let its actual connected vertex pieces be M_i and its connected incidence graph Γ (all sphere and positive-genus closed interface ports retained). If a_i is each piece's genuine relative Heegaard genus with all boundary on one side, the terminal inequality is
                    Σ_i a_i − g_F + β₁(Γ) ≤ d.
The sum of boundary genera of all actual M_i is 2g_F, each actual closed interface counted twice. Original F and terminal Fhat have the same homology image in H₁(L)=H₁(B): the true disk collar transfers merely trim their actual boundary collars and attach sphere-level cap disks, no other loop is changed by this physical transfer, and capping adds no first homology. In particular each boundary circle of F maps zero, and cycles on the capped Fhat lift from original F with the same image in the genuine closed L. This is the exact identification in PR22's sphere-cut proof.

For each actual connected M_i with boundary total genus p_i, the relative splitting gives
                  dim coker[H₁(∂M_i)→H₁(M_i)] ≤ a_i−p_i
over any field. To prove it, its genuine compression-body bank with negative boundary all ∂M_i is obtained from the actual surface collars by adding real 1-handles. Choose the connecting edges between initial boundary components forming a spanning tree; these connect components without adding any H₁ generator beyond their original surfaces. Each remaining one-handle contributes one free generator, and their number is a_i−p_i by the actual boundary-genus count. Thus the quotient by negative-boundary homology has dimension at most this number. The actual other handlebody attaches its ordinary dual 2/3-handles, so the inclusion of the compression body into the actual piece surjects H₁, giving the claimed quotient bound. Sphere boundary components have p_i contributions zero and the same connecting-tree argument applies. If ∂M_i empty, take an actual Heegaard handlebody of genus a_i, giving the obvious H₁ dimension≤a_i. This proof does not infer geometric splittings from group rank.

Apply genuine Mayer–Vietoris to the terminal sphere/positive-genus graph gluing for the actual L. Modulo the image of all H₁(Fhat) (sphere interfaces contribute zero), the direct sum of the vertex H₁ groups reduces to a quotient of their direct sum modulo the images of their own whole boundary homology. The only remaining possible extra H₁ dimensions come from the kernel of the graph's H₀ incidence map, of dimension β₁(Γ). Thus
    dim coker[H₁(Fhat)→H₁(L)]
       ≤ Σ_i (a_i−p_i)+β₁(Γ)
       = Σ_i a_i−2g_F+β₁(Γ)
       ≤ d−g_F.
By the real initial/terminal capped-interface marking this is exactly the same bound for H₁(F)→H₁(B). In particular g_F≤d, but the quotient bound is stronger than that alone. This step is why the actual terminal genus charge, not merely g_F≤d, is needed.

## 2. Relative isotropic cohomology pays for the remaining g_F

Let V=ker[H¹(W;K)→H¹(A;K)], whose dimension equals δ. A class in V can be represented by a relative class in H¹(W,A). Its restriction to F vanishes on its boundary loops, hence identifies with an actual class on the capped orientable surfaces Fhat. The images of all such classes form an isotropic subspace of the direct sum symplectic H¹(Fhat;K) of dimension 2g_F. Indeed choose relative cochain representatives vanishing on A; their relative cup-product evaluation on F capped by actual disks agrees with evaluation on the entire oriented boundary cycle of W, since its remaining A part has both cochains zero. That total boundary cycle is homologically zero in W by the relative fundamental class. Thus every pair has pairing zero (including characteristic two). The symplectic form is nondegenerate alternating over every field, so the image dimension is ≤g_F.

For a class in V whose restriction to F is zero, the pair consisting of it on W and zero on Z agrees on their common actual F. Actual Mayer–Vietoris extends it to a class on B annihilating H₁(F). Hence this kernel of restriction has dimension at most dim coker[H₁(F)→H₁(B)]≤d−g_F by §1. Consequently
                              δ≤g_F+(d−g_F)=d.
This extends the actual relative isotropic genus-one argument without needing to identify any particular terminal torus. It works for arbitrary fields, arbitrary passive topology, even arbitrary original Q, as long as the true splitting and actual separating sphere are supplied.

## 3. Actual planar proper-label defect formula

In a genuine pure planar c-rim chart of this actual Y, the arbitrary-slope two-nonempty-whole-cap allocation gives h=c−1. Use an actual regular page whose regions on B side are all disks; if there are whole retained cuffs inside those regions the following physical interval register is not assumed, so require the actual no-whole-retained-core and proper arc disk-page hypotheses of PR22. Choose any nonempty PROPER whole cap group U with actual selected physical intervals, allocated to a genuine short page product bank H, others to its opposite. Let q selected physical intervals, Λ the genuine puncture graph of selected-selected page arcs, H_U its contracted interval graph (Λ components as vertices and the oriented physical intervals as edges), Θ the actual selected disk-interval incidence graph. Let c_Λ,b_H,b_Θ their component counts, x₀ pure disks, l mixed disks, u total selected runs across mixed disks. Let N be the actual pure disk slot-row matrix on those physical intervals. As in the previous relative genus-one proof the actual map H₁(A)→H₁(W) is the genuine graph map Φ:H₁(Λ)→H₁(Θ), with kernel dimension x₀−rank N over any field and the same integral kernel correspondence over finite rings, regardless of surjectivity. The graph count therefore gives
             rank N = q − c_Λ + b_Θ + u − l − δ.
Every pure row lies in the true integral cycle lattice Z₁(H_U), rank t=q−c_Λ+b_H. The actual joins of its mixed disk runs have nonnegative circuit excess j=b_Θ+u−l−b_H. Therefore
               (t−rank_K N)+j = δ ≤ d = c−1−g(Q)
over EVERY field. This is the exact deficit of pure cycle directions plus genuine mixed joins. The integral quotient C_N=Z₁(H_U;Z)/rowspan N and C_Φ=coker Φ satisfy the same finite-ring identity as before,
                         |C_Φ/n C_Φ| = n^j |C_N/n C_N|
for every integer n≥2, because the actual graph cycle modules are free, the identical kernel correspondence extends over Z/n, and the rank difference is exactly j. In particular row-defect rank and each prime's number of cyclic mod-prime deficits plus j are bounded by the ACTUAL genus slack. For d=0 this recovers the exact full integral lattice/forest theorem. For d=1 it recovers the earlier exact one-defect row bound.

In an original local page-cap bank S of size s in b-rim pure rational chart of Q, the actual capped page has c=b−s rims, so the defect budget is b−s−1−G. This gives an actual row inequality at ANY supplied local-bank disk page, not only saturation or one-below. It is useful for true subsequent contact/bank-size descent only in combination with real unpointed-disk and actual inverse marks; it does not by itself force the disk-only configuration or a large local bank in an arbitrary source. The all-label variant still needs its distinct actual section/zero-return geometry, not asserted here. No arbitrary-source forcing is asserted.
