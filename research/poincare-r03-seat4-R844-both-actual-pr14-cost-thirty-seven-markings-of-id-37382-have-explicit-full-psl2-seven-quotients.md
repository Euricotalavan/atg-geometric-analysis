# R844 — Both actual PR14 markings of ID 37382 have explicit surjections onto PSL₂(F₇)

This is an independent exact marked-group check of Persistent PR14 screen rows, not a claim every screened row is a realized source. The two actual rows of cost 37 and ID 37382 are excluded from any simply connected real four-centre. Other IDs are not treated here.

Exact source: Persistent PR14 head **4c78529b6bf708324847f1e3d537663fd9324f4c**, [marking conventions](https://github.com/Euricotalavan/atg-geometric-analysis/blob/4c78529b6bf708324847f1e3d537663fd9324f4c/research/four-holed-markings-through-40.md) and [literal table](https://github.com/Euricotalavan/atg-geometric-analysis/blob/4c78529b6bf708324847f1e3d537663fd9324f4c/research/four_holed_markings_through_40.csv), CSV blob20890d1fc50153a114ff6301d3599e6833f6f3ec. Read their whole exact contents. In particular apply ONLY the stated actual four-centre source-group criterion, not arbitrary realization from a linking matrix.

## 1. The precise marks and the group presentation

The screen row has six signed physical central link sums
    (z01,z02,z03,z12,z13,z23)=(-11,-7,6,6,-5,-2).
Its page matrix is the actual M_ij=-z_ij off the diagonal, with zero row sums. Independently check the axis-0 minor and its inverse:
    M̂0 = [[-10,-6,5],[-6,-3,2],[5,2,-1]],
    F = [[-1,4,3],[4,-15,-10],[3,-10,-6]].
Their product is the identity and det M̂0=1. The matrix F is in original label order 123. The two literal screen markings are:
    A: runs=(29,1,1,1,3,1), tips=(3,2,1), eta=-1, full twist=-4.
    B: runs=(29,1,3,1,1,1), tips=(2,3,1), eta=-1, full twist=-4.
The trace is 426, selected root 2, degree12, norm29, cap43, moment5; none is used to infer source triviality.

Use free generators a,b,c at PHYSICAL POSITIONS 1,2,3, and positive Artin action σ_j(x,y)=(xyx⁻¹,x). Runs alternate U=σ₁ and V=σ₂⁻¹ starting with U. Composition is function composition; append the positive full twist to exponent -4. This twist acts by conjugation by T=abc to power -4 and preserves all tip labels. In the actual closed braid group after the axis cap, the three remaining filling relators are
    r_i = w_i x_i^{η F_{tip_i,tip_i} - exp_{x_i}(w_i)}
where β(x_i)=w_i x_i w_i⁻¹, with the full twist included, as proved in PR14. The redundant braid relations β(x_i)=x_i follow from these relators. Their signs can also be checked in the actual marked axis exterior: the exponent vectors of the conjugators on the other tips are precisely ηF_{tip_i,tip_j}; and the diagonal correction adjusts the self coefficient to the actual specified slope. Changing a conjugator by a power of its own x_i does not change r_i. Thus there is no putative surgery coefficient or missing framing.

The independent full direct Artin word computation in §3 gives:
    A: exp(w)=[[11,10,-3],[10,10,-4],[-3,-4,-3]],
       target ηF reordered=[[6,10,-3],[10,15,-4],[-3,-4,1]],
       correction=(-5,5,4).
    B: exp(w)=[[10,10,-4],[10,11,-3],[-4,-3,-3]],
       target ηF reordered=[[15,10,-4],[10,6,-3],[-4,-3,1]],
       correction=(5,-5,4).
All six OFF-diagonal coefficients match the actual same-axis tip marks. Both terminal permutations are the identity. The freely reduced relator lengths in these choices are (339,105,430) and (281,165,432), respectively.

## 2. Explicit group witnesses

All entries are in F₇. For A assign the three position generators:
    a=[[0,1],[6,5]], b=[[0,2],[3,6]], c=[[0,2],[3,0]].
For B assign:
    a=[[0,1],[6,6]], b=[[0,2],[3,5]], c=[[3,2],[2,4]].
Each determinant is 1 modulo 7. The following are the exact direct word evaluations of the chosen conjugators, including twist:
    A: w_a=[[3,2],[5,6]], w_b=[[0,5],[4,1]], w_c=I.
    B: w_a=[[0,6],[1,1]], w_b=[[3,4],[6,6]], w_c=I.
Multiplying by the corresponding actual generator powers gives, on BOTH marks,
    (r_a,r_b,r_c)=(-I,-I,+I) in SL₂(F₇).
Therefore the projected matrices satisfy all marked closed group relations in PSL₂(F₇). In both cases a is not ±I, so the closed group is not trivial. Moreover a direct breadth-first multiplication from the identity using the three matrices, identifying a matrix with its negative, visits exactly 168 elements in each case. Since |PSL₂(F₇)|=7(7²-1)/2=168, these are SURJECTIONS, not just nontrivial images. Surjectivity is corroborative; a single noncentral image already suffices.

Consequently neither of these two supplied actual markings can be the simply connected four-centre source. No assertion about another marking at a larger cost or the global source reduction.

## 3. Two independently implemented exact reproducibility paths

The independently replayed [standalone five-mark checker](check_pr14_five_marked_group_quotients.js) implements the full direct free-word Artin substitutions and verifies every peripheral correction and finite matrix relator for both marks. The discovery method, summarized below, is not needed for the certificates.

Search A builds the full PSL₂(F₇) multiplication table (± canonical representatives), normalizes a to trace companion, and searches b and T=abc, computing c=P⁻¹T with P=ab. We explain its short prefilter so that no hidden word simplification is needed. Let u=P¹⁴, α=u a b a⁻¹ u⁻¹ and β₀=u a u⁻¹, the first two actual images under U²⁹. In the two suffixes VUVU³V and VU³VUV, the true middle-tip conjugator before multiplying by T⁻⁴ is respectively
    c⁻¹ β₀⁻¹ c u a,
    c⁻¹ β₀⁻¹ c α c u a.
This is obtained by the genuine sequence of conjugator updates for σ₁:(W_a,W_b)→(F(a) W_b,W_a), and σ₂⁻¹:(W_b,W_c)→(W_c,F(c)⁻¹ W_b); tip permutations swap each time. For even powers, conjugate the affected consecutive pair by its product to the indicated signed power; for odd powers compose that even action with one final letter. Thus the middle relator first requires
    T⁵ = X T Y₀ for A,    T⁵ = X T Z T Y₁ for B,
    X=P β₀⁻¹ P⁻¹, Z=α P⁻¹, Y₀=u a b⁵, Y₁=u a b⁻⁵.
For passing candidates the search evaluates ALL three relators by the full loop of these exact Artin conjugator updates (no inference from just the prefilter).
Fresh A at p7 found both witnesses in 121ms, with tests86983/58551 and prefilter hits1194/4002, stopped once both actual witnesses found. At p3,5 the scout found none, but such negatives are not needed and not part of the theorem.

Independent B does not use that prefilter, group multiplication table, trace normalization or conjugator power shortcuts. It builds all THREE actual freely reduced images by direct substitution under each individual Artin letter (including appending all 24 negative full-twist letters), then extracts the unique reduced central-letter conjugator. It reads all exponent corrections from the actual F after tip permutation, evaluates the actual relator words by explicit mod7 matrix multiplication, and separately performs the full generated-group BFS. Both results above reproduced directly.

The direct evaluation and order were independently reproduced; the group witnesses do not rely on the discovery search.
