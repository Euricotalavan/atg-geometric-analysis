# The actual two-color splitting-surface model has an exact cyclic regular tower and integral sign-homology register

R773 unbounded structural result for the real Hilden–Lozano–Montesinos disjoint two-color surface model of an IHS Q. This is NOT the one-component branch-knot determinant-three normalization (whose regular completion can be an IHS). Here F₁,F₂ are the two actual disjoint connected oriented surfaces with nonempty boundary, labels (12),(23), after the exact sheet-tree/gauge reduction [two-edge sheet tree and symmetric linking block](poincare-r03-seat3-R772-an-actual-two-splitting-surface-homology-sphere-has-a-two-edge-tree-and-an-exact-symmetric-linking-block.md). Let N_i=F_i×I genuine disjoint regular neighborhoods in known S³, C=cl(S³−(N₁∪N₂)), T_i=∂N_i, and actual gluing on a colored seam τ_i=reflection (x,t)↦(x,−t) of N_i restricted to T_i. Put V_i=H₁(F_i;Z), rank h_i, B_i=S_i+S_iᵀ for its actual oriented Seifert matrix, cross-linking L:V₂→V₁*. The exact irregular source matrix is

       K = [ B₁   L ; Lᵀ   B₂ ],    det K=±1.

Let W be the actual regular degree-six simple-branch completion of this representation, Y=W/A₃ the actual intermediate ordinary double branched cover of S³ over ∂F₁∪∂F₂. Then Y admits a genuine primitive integral graph character χ_Y, and W→Y is exactly its ordinary cyclic degree-three cover. Define

       M = [ B₁   2L ; 2Lᵀ   B₂ ].

The determinant of M is nonzero, prime to three. There are exact homology groups

       H₁(Y;Z) ≅ Z ⊕ coker M,
       H₁(W;Z) ≅ Z ⊕ coker M.

The map W→Y is multiplication by 3 on the indicated free graph quotient, and is an isomorphism on actual torsion, with no ambiguity about a marked torsion/free decomposition. The full S₃ deck action on H₁(W) is the integral sign action: A₃ acts as identity, each involution as negative identity. In particular b₁(W)=b₁(Y)=1 in this supplied two-color IHS model, and neither is an IHS. These are genuine global necessary registers for this alternate arbitrary-source presentation, not SC recognition.

## 1. Genuine copy graphs, covering map and cyclic repetition

The actual regular W can be assembled by six literal copies of C (one for each regular label g∈S₃), pasting each matching T_i by the inherited τ_i between the two copies interchanged by label (12) or (23). This follows either by cutting the actual ordinary cover over the lower surfaces, where the loop labels are products of the crossed transpositions, and completing the ordinary local double branch seam, or explicitly by restoring its same local z↦z² charts in each exchanged pair. There are no fixed sheets in the regular representation. Collapsing each copy to a vertex and its true interface product collar to a graph edge gives the actual Cayley hexagon Γ_W with alternating colors. Every vertex bank is connected because C is the complement of two disjoint product neighborhoods with connected boundary in the known lower sphere.

The intermediate double Y is similarly the actual two C copies, with one edge of each color joining them; its graph Γ_Y has two vertices and two edges, a circle. The ordinary covering W→Y corresponds graphwise to the connected threefold covering of circles Γ_W→Γ_Y (each C copy maps identically to its image copy, each interface collar copies the same physical τ_i product). Fix either orientation of Γ_Y, and define χ_Y by the actual collapse map to H₁(Γ_Y)=Z. This is primitive on actual π₁ or H₁: a loop going around the graph can be realized by actual joining paths in its connected vertex spaces, crossing the prescribed actual seams one at a time. The genuine W→Y is exactly the pullback of the graph's ordinary cyclic threefold cover via this collapse. To see this without any assumption that the collapse is locally an embedding: on each vertex piece and each interface product the ordinary graph-cover pullback consists of three copies with identity local projection; their matching along each incident edge is exactly the physical matching of the six C labels. Hence the actual induced covering subgroup is ker(χ_Y mod3). Denote by χ_W the primitive character of Γ_W; the actual p satisfies χ_Y p_*=3χ_W.

More generally, any integer n≥1 gives the real ordinary cyclic n-cover Y_n corresponding to χ_Y mod n. It is the true cycle of 2n C copies with alternating color interfaces, each carrying the same actual τ_i. This is an actual connected ordinary unbranched cover, not just a formal matrix realization.

## 2. Peripheral coordinates and the actual regular relation matrix

Use the earlier two-edge theorem's actual integral boundary identification

       (j_i,k_i):H₁(T_i;Z) ≅ V_i ⊕ V_i*,

as inclusion into N_i and classical linking in its known exterior. In each actual C bank, H₁(C;Z)=V₁*⊕V₂* by Alexander linking duality. The true map on T_i has own coordinate k_i and other coordinate L_{ji} j_i, where L₁₂=L, L₂₁=Lᵀ, because cross linking depends on the actual class inside N_i. The actual reflection satisfies j_i τ_i=j_i and k_i τ_i+k_i=B_i j_i. In particular on the true meridian lattice ker j_i it negates k_i. These are literal inherited maps on the same lower spaces throughout the tower.

Index the alternating vertex banks in Y_n by C_r^+,C_r^- for r mod n, where color1 joins C_r^+ to C_r^− and color2 joins C_r^+ to C_{r+1}^−. This is exactly the 2n-cycle geometry with a choice of direction. Denote the color-i linking generator coordinates at these vertices by v_i(C_r^±). First use all actual edge meridian classes j_i=0. On color1 they impose v₁(C_r^−)=−v₁(C_r^+); on color2 they impose v₂(C_{r+1}^−)=−v₂(C_r^+). Each is an independent genuine elimination for its corresponding edge (a color-i generator at one vertex meets precisely that one edge). Thus after these eliminations only the positive bank variables v_i(C_r^+) need remain.

For actual T₁ classes with k₁=0 and j₁ arbitrary a, the relation from its rth edge is
       B₁ a in v₁(C_r^+) plus Lᵀa in each of v₂(C_r^+),v₂(C_{r−1}^+).
For actual T₂ classes with k₂=0 and j₂ arbitrary b, similarly
       B₂ b in v₂(C_r^+) plus Lb in each of v₁(C_r^+),v₁(C_{r+1}^+).
Indeed the own kτ term uses reflected B_i on the negative vertex, with the preceding sign elimination, and the cross-coordinate term is subtracted but its negative-bank generator was negated and shifted by the other color. This accounts for the exact signs without replacing a graph loop by a linking number.

Let R_n=Z[t]/(t^n−1), with t shifting the actual r index by +1. In the integral direct sum of these positive bank groups, the remaining edge relation matrix is exactly the R_n-linear matrix

       D_n(t) = [ B₁         (1+t)L ;
                  (1+t⁻¹)Lᵀ  B₂     ].

For n=1 this is M; for n=3 it is the regular W. All integral edge classes have been accounted for because the two boundary lattices j=0 and k=0 form the true integral direct sum from the known sphere MV isomorphism. Actual Mayer–Vietoris for the graph of spaces gives

       0 → coker D_n → H₁(Y_n;Z) → H₁(Γ_{Y_n};Z) → 0.

Here the first part is the cokernel of the vertex homology map after the complete edge eliminations, and the right part is the kernel of the H₀ edge incidence map, the actual circle graph Z. The free quotient splits as abelian groups (one may choose an actual loop winding once around the graph). No claim that it is always canonically split without marking. This provides an exact presentation for every finite cyclic repetition, including those that may have higher rank when D_n has additional kernels.

## 3. Exact integral augmentation, nontrivial cube-root modes and torsion

Set n=3. Let I=(t−1)R₃ be the actual augmentation ideal, i.e. kernel of R₃→Z by t↦1. It is isomorphic as integral R₃-module to Z[ω] with ω primitive cube root, by sending 1 to t−1: the products of t−1 with 1,t freely generate the rank-two ideal, and its annihilator is (1+t+t²). Thus this is an integral identification, not merely the two rational character spaces.

The actual D₃ preserves I^{h₁+h₂}. On this ideal its offdiagonal scalar multipliers are 1+ω and 1+ω⁻¹. They are inverse units because (1+ω)(1+ω⁻¹)=2+ω+ω⁻¹=1. Hence conjugating K by a diagonal R-module unit on the V₁ summand (and identity on V₂) gives exactly this restriction of D₃. Since integral K is unimodular by the original IHS Q, its inverse is integral and the conjugate is an automorphism of I^{h₁+h₂}. In the actual short exact sequence of free abelian modules
       0→I^{h₁+h₂}→R₃^{h₁+h₂}→Z^{h₁+h₂}→0,
horizontal maps given by D₃ on the center, its automorphism on the left, and M on the right commute with augmentation. The ordinary snake lemma therefore gives an exact integral isomorphism coker D₃→coker M, induced by the actual augmentation, regardless of any determinant or finite group extension assumptions.

Modulo three, M is conjugate to K by negating the V₁ block (2≡−1 mod3). Thus det M≡det K=±1 mod3, nonzero, and coker M is a finite abelian group of order prime to 3. This proves that both Y and W have first Betti number exactly 1 and their torsion groups are identified by actual augmentation. The actual covering projection W→Y restricts as the given identification of C copies at vertices; on the true edge relations its map is exactly augmentation, and on the true graph quotient it is multiplication 3. Since the kernel of the graph map above is finite, it is precisely actual torsion, and the augmentation is precisely the induced torsion map, not a coincidental abstract group isomorphism.

## 4. Actual integral deck action on the free and torsion parts

The order-three generator acts as t on the actual color-edge generator modules and corresponds to the orientation-preserving graph rotation. The proven augmentation isomorphism makes its action on torsion identity. On the whole H₁(W), for any element h lifting a graph generator, t(h)=h+r with r in actual torsion because the graph character is invariant under rotation. Since t³=1 and t fixes this torsion, 3r=0. The actual torsion has order prime to 3, so r=0. Thus the entire order-three action is identity on H₁(W), without assuming integral representation semisimplicity.

An actual deck involution exchanges positive and negative vertex banks (with possible index shift) and acts as the identity lower identification on the C-bank cycles before the edge eliminations. At augmentation t=1, each color coordinate at a negative vertex is exactly the negative of its corresponding positive coordinate by the true meridian eliminations. Therefore the involution acts as −1 on actual torsion. It reverses orientation of the actual Cayley hexagon, so its action on the graph free quotient is also −1. To rule out a potential 2-torsion off-diagonal correction on a free generator, use a genuine graph-loop marking. A reflection of a hexagon interchanging its two vertex classes fixes midpoints of two opposite edges. These are actual colored interfaces stabilized by the involution. On each such T_i the actual action is the inherited τ_i with fixed branch seam ∂F_i≠∅. Choose one genuine fixed point on each of those two physical seams, and an actual path between them whose graph path runs along one half-circle of the hexagon from one edge midpoint to the other, using actual connected C banks and interface collars. Its actual involution translate runs along the opposite half-circle. The path followed by the inverse of its actual involution translate is a genuine loop whose graph class is a generator and which is sent to its inverse as a based loop (its starting point is physically fixed). Thus there is a free generator h already mapped exactly to −h, not −h plus torsion. Since the torsion and free generator span H₁(W), this involution acts by −I on the whole group. All deck involutions are conjugate by the order-three action, so the same holds for every one. This proves the exact integral sign action.

No conclusion that χ_Y or χ_W fibers over a circle, no unproved compression of its actual interfaces, and no identification of W with a sphere bundle is implied by the homology register. The actual closed W can be far from having cyclic π₁. The strongest content is a genuinely different normalized arbitrary IHS branch presentation with precise rank-one and finite integral deck module, and the exact actual cyclic repetition matrices from the known real C-bank gluing.