# R34 — A uniform first-step obstruction in the signed-slope family

**Theorem (restricted model).** For every integer m≥2 in the marked genus-two family below, no single B slide whose band avoids the fixed A boundaries produces a primitive B boundary. There are exactly 14 unordered pairs of oriented banks, 12 subtractive and 2 additive. This is an analytic first-layer classification, not a claim that the minimum always equals m.

## Input and what remains marked
Put P=2m+1, Q=3m+1, N=P+Q. Use slopes (2,1),(P,m) on the left capped torus and (−3,1),(−Q,m) on the right. The slope determinants −1,+1 make the curves two bases of their torus lattices. Remove a small cap at their sole common point on each torus; radius can be chosen below 1/(100N) so no other lifted copy meets the cap. An integer point-near-line determinant has absolute value either zero or at least one, which gives this separation bound in square caps. Glue oriented ends to the same-colour starts, reversing the cap boundary order. The A curves are x=1/2 on each torus. The B words are a²B³ and a^P B^Q, with B=b⁻¹. Their exponent determinant is 1, so the disjoint curves form a cut system. Also a²=b³ and a^P=b^Q give a=a^P(a²)^−m=b^Q(b³)^−m=b, then 1. This presents a trivial group without using recognition.

## Geometry of every cofacial pair
On a capped torus cut along its two β slopes. The resulting lattice parallelogram has longitudinal corner coordinates 0,p,q,p+q, where (p,q)=(2,P) on the left and (3,Q) after reflecting the longitudinal coordinate on the right. Its β₁ banks have longitudinal ranges [0,p] and [q,p+q]; its β₂ banks have [0,q] and [p,p+q]. The A cuts are at half-integers, dividing the parallelogram into disk slabs. The two same-offset bank pairs are each visible in p+1 slabs, including the two endpoint slabs; the two staggered pairs occur just in the slabs around p and q. Orientation of the parallelogram puts the former on opposite oriented banks (subtract) and the latter on like banks (add). The four corner slabs are distinct for m≥2. At the neck, left corner (i,j) joins right corner (1−i,1−j); each join identifies one pair already counted on each side, preserving the bank signs. Exactly two of these duplicate pairs are subtractive and two are additive. This gives 2(2+1)+2(3+1)−2=12 subtractive pairs, and 2+2−2=2 additive pairs. Extra β₂ banks in the middle corner slabs stay distinct.

Here is the labelled detail of the gluing. In a face row, kL or kR means the left or right bank of the oriented arc encountered after k A crossings from the start of that curve's left-torus segment; k is taken modulo the number of cuts. L/R in a **bank label** is not a torus label. A slab name Lh or Rh instead refers to the interval h+1/2<x<h+3/2 in the oriented longitudinal coordinate x before reflection. There is only one β₁ bank in every listed face; all other faces have none.

| Face | β₁ bank | β₂ banks |
| --- | --- | --- |
| L−1 / R−Q−4 | 0R | 0L |
| L0 | 1R | 1L |
| L1 / R−Q−1 | 2R | 2L, 0R, (N−3)L |
| L(P−1) / R−4 | 0L | PL, (P−2)R, (P+3)R |
| LP | 1L | (P−1)R |
| L(P+1) / R−1 | 2L | PR |
| R−2 | 3L | (P+1)R |
| R−3 | 4L | (P+2)R |
| R−Q−2 | 3R | (N−2)L |
| R−Q−3 | 4R | (N−1)L |

The table follows by ordering the half-integer cuts on the four edges in their traversal directions and then pairing the complementary corner slabs. Equivalently, in the torus with short longitudinal size k=2 or 3, let j=kq+r be a long-curve crossing index (0≤r<k). Its meridional height modulo 1 is (r+1/2)/k−(j+1/2)/(k(km+1)). In each short pin gap the long pins therefore occur in descending j by k; the first is km when r=0 and k(m−1)+r otherwise. Following the opposite rotations on each A mate pair and the four corner gluings gives the same eight digons and two quadrilaterals incident to β₁. In the table only the third and fourth rows have three β₂ banks.

## The phase calculation
For a bank k use the cyclic rotation of its actual word obtained by passing its first k letters. The marked cut-ball path gives no extra conjugating word; the bank signs determine addition or subtraction as in R29. For an explicit algebra check, substitute the two block words in each of the twelve opposite-side pairs in the table, rotate as specified, and take the product of the rotated long word with the inverse of the rotated short word. At the pairs with short k=0 or 2 and long k in {0,2,P−2,P,P+3,N−3}, cancellations may join the residual same-generator blocks across the cyclic endpoint. In every case the cyclically reduced result is a^(P−2)B^(Q−3) or its inverse. The two same-side pairs are (2R,0R) and (0L,PL): their rotated factors read B³a² and a^PB^Q, or a²B³ and B^Qa^P, so their cyclic product is a^(P+2)B^(Q+3), up to inversion. This computes the marked words, not just their exponent columns. Both magnitudes in either outcome are ≥2. Killing that word has a noncyclic free-product quotient C_p*C_q, which excludes a primitive word.

## Uniform upper bound and replay
The repeated subtractive neck tape gives an upper bound of m. In the neck collar, normalize the initial cyclic pin locations to β₁+ at 0, β₂− at 1/4, β₁− at 1/2, β₂+ at 3/4. Each narrow band joins the current β₂+ to β₁+ across the same-sign gap. A source copy has pins 1−ε and 1/2+ε; use decreasing positive ε starting below 1/4. The band consumes the first pin and current β₂+, and the reversed copy's remaining pin is the new β₂+ after 1/2. The collar misses A and may be narrowed at each step to avoid prior connectors. Thus after j steps the word is cyclically a^(P−2j)B^(Q−3j) while the target raw crossing count is N+5j. At j=m the word is aB, primitive. Consequently 2≤d(m)≤m in this model; R31–R33 determined equality only for m=2,3,4.

Run `node experiments/check_r34_uniform_first_layer.mjs` for an independent rational reconstruction at 249 values m=2,…,250 (3,486 unordered bank pairs). The finite replay is a check, not the basis of the all-m theorem. Nothing here supplies a general sphere-recognition or reduction theorem.

## Formal arithmetic check

[Lean 4.19.0 job and axiom audit](https://github.com/Euricotalavan/atg-geometric-analysis/actions/runs/50638088887/job/156251792746), source commit `8fd37186c783bee3df1f8386a86676b0dc11f20c`: `half_slab_index`, `four_overlap_profile`, `corner_order` and `family_counts` depend only on `propext` and `Quot.sound`; `neck_sign_census` is axiom-free. These are interval and counting results, not a Lean formalization of the face geometry, the marked word phases, or the topology.
