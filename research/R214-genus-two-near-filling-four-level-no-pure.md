# Genus two, ordinary four-level six-pair filling projection: exact no-pure branch

**Status:** independently replayed exact finite certificate and reviewed actual chord geometry. No conclusion concerning nonfilling six-pair curves.

**Theorem.** In genus two, if a filling shortest common-kernel projection has exactly six unordered pair crossings and takes four distinct integer face-index values, the original splitting admits weak reduction or a common essential meridian. Together with [all multiple and three-level cases](R212-genus-two-near-filling-multiple-crossings.md), this rules out genus-two *filling* six-pair shortest projections under strong irreducibility. It does not cover nonfilling six-pair projections.

## 1. Face and support reduction

Euler and the integral winding index give four disk faces, each on a distinct adjacent value \(0,1,2,3\); all sites are ordinary doubles. At each site the local indices are consecutively \(k-1,k,k+1,k\), with lower range \(0,1,2\) or upper range \(1,2,3\). The outer two faces \(D_0,D_3\) are actual embedded polygons, their respective sites visited once. A one-site exterior would give the impossible joint identity label, and a two-site exterior would give two distinct positive labels which are inverse in the full group (also impossible by inverse-sign reversal), by its exact characteristic disk switch word just as in §4 of the three-level analysis. Both outer faces thus have three sites, since their disjoint site sets exhaust the six sites.

The [two identity-side](R202-twelve-support-two-identity-sides-weak-reduction.md) and [exactly one identity-side](R210-one-identity-twelve-one-band-weak-reduction.md) results were proved independently. By the [complete signed roster](R205-twelve-edge-signed-support-classification.md), the only two no-pure cases left are \(4\times6\) and \(6\times6\), up to transposition. The first fails here, since its size-four coordinate has two true basis letters and no identities, impossible for a trivial triangle word of three such letters. The second has positives
\[
  g_0=(a,b),\quad g_1=(c,d),\quad g_2=(e,f),\quad
  g_3=(c^{-1},b^{-1}),\quad g_4=(e^{-1},d^{-1}),\quad g_5=(a^{-1},f^{-1}).
\]
Each of the two outer triangles uses one entry from each of the three inverse orbits in either factor, since no repeated sign exists and a mutually inverse pair would require the third entry to be identity. Its actual equation eliminates \(e\) (respectively \(f\)); \(a,c\) (respectively \(b,d\)) then freely generate their true rank-two factor by surjectivity and Hopficity. All face-word tests below are thus literal free reduction in the actual basis, with the appropriate signed eliminated word, not a relaxation to abelianization.

## 2. Actual darts, curves, and their face words

Choose surface orientation and sign so \(g_i\tilde c(-i)=\tilde c(+i)\), the positive tangent then the negative tangent form a positive pair. At each \(i\) the four outward darts in counterclockwise order are \(+{\rm out},-{\rm out},+{\rm in},-{\rm in}\), encoded as \(4i,4i+1,4i+2,4i+3\). The local index immediately to the left of those outgoing rays, relative to the lower of the three levels at that site, is \((1,2,1,0)\): the high sector is between \(-{\rm out},+{\rm in}\) and low between \(-{\rm in},+{\rm out}\).

The two exterior successors along the native \(c\) orientation are \(t\) on the high triangle and \(h\) on the low triangle. Let \(z=t\sqcup h\); the remaining edges between \(D_1,D_2\) supply a bijective successor \(m\) from their outgoing to their incoming sites. At each visit \(c\) switches between an outer and a middle edge; thus \(m z\) is a single 6-cycle. Connect each exterior edge from its outgoing dart to the incoming dart at \(z(i)\); these are upper \(-{\rm out},+{\rm in}\) and lower \(+{\rm out},-{\rm in}\). For a middle edge use respectively the other oriented pair at source and target, with successor \(m(i)\). This gives a literal involution \(J\) of dart pairing. Traverse a face with its interior on the left by taking \(J\), then the previous dart in the counterclockwise order at the target. A circuit at a repeated original site still has two distinct *parameter* slots of its characteristic disk. There must be exactly four cycles, one on each required level. All elementary tests account for actual diagrams, without asserting any arbitrary retained combinatorial row is geometrically realizable.

At a site \(i\) the label multiplier \(d_+=g_i,d_-=1\) sends the fixed negative position in the common cover to the assigned canonical visit. When a face circuit switches from visit \(r\) to the other \(s\), its current left deck multiplier \(W\) on the canonical lift of the arriving edge becomes \(W d_r d_s^{-1}\) on its next edge. This follows by identifying the actual endpoint \(W d_r\tilde c(-i)=W d_r d_s^{-1}d_s\tilde c(-i)\). Thus the word read in traversal order uses \(+g_i\) (the element \(g_i\)) if the arriving backward ray belongs to the positive visit (even dart), and \(g_i^{-1}\) otherwise. A characteristic disk is contractible, so the entire product equals identity in the full group. The extra extreme prefilters are the forward \(t\)-word and backward \(h\)-word, exactly the respective statements for \(D_3,D_0\).

The [exact ES2023 checker](R214-genus-two-near-filling-four-level-no-pure-check.mjs) enumerates all six-site choices for the two oriented triangles and all permutations \(m\). It retains 4 paired triangle orientations after the extreme word test, 480 choices after the single-curve test, 24 after the four indexed face circuits, and 8 after all exact face words. Here are all the rows; \(m\) lists its images on sites \(0,\dots,5\).

| high triangle \(t\) | low triangle \(h\) | \(m\) | common coordinate of upper-source middle edges | common coordinate of lower-source middle edges |
|---|---|---|---|---|
| 012 | 345 | 453201 | B | A |
| 012 | 345 | 534012 | A | B |
| 021 | 354 | 345120 | B | A |
| 021 | 354 | 453201 | A | B |
| 345 | 012 | 453201 | A | B |
| 345 | 012 | 534012 | B | A |
| 354 | 021 | 345120 | A | B |
| 354 | 021 | 453201 | B | A |

## 3. Real middle-disk chords and exact essentiality

At each of the six literal \(12\) edges \(e\), use the same canonical edge germ from the reference \(c\), possibly traversed backwards. Start the lift of each middle characteristic disk \(D_1,D_2\) at any one of its incoming named edges using multiplier identity and use the exact products in §2. Let \(W_1(e),W_2(e)\) be the resulting two prefix multipliers at \(e\). They both use the same canonical lifted edge: reading it backwards traverses that same reference edge, because the reference closed curve lifts closed. Hence \(A_e=W_2(e)W_1(e)^{-1}\) sends its incidence in the reference lift of \(D_1\) to that in \(D_2\). This also holds at arbitrary interior points of \(e\), not merely a formal vertex slot. For a chord going through \(e,p\), its group transport is \(A_e^{-1}A_p\) or its inverse or conjugate (depending on the starting lift); in particular a factor is trivial exactly when the two factor tags are equal.

For each table row, all three upper-source edges have a common tag in the displayed coordinate, and all three pairwise tags are *distinct* in the other coordinate; the three lower-source edges have the opposite pattern. These are checked from the face-prefix products for all three pairs in each triple, with exact reduced words. Thus a chord loop through any two distinct edges in one triple is essential, since its full product image is nontrivial, and is null in the designated handlebody. This does not require the middle boundaries to be three components: in some table rows \(m\) is one cycle, not three transpositions.

Choose any pair in one triple, and in one middle parameter disk choose two endpoints from the other triple lying on the same side of the first pair in cyclic order (three endpoints and two intervals). Choose their chords disjoint in that disk; in the other disk they can meet transversely at most once. The endpoints are interiors of four distinct actual edges, so all local smoothings are disjoint, with no shared site or seam lane. Each chord interior maps into the open face embeddedly, even if another *boundary* point of its parameter disk has an alias. The two loops are therefore actual simple essential opposite meridians with at most one intersection. Dehn's lemma and the usual essential once-holed-torus commutator boundary construction give weak reduction or a common essential meridian.
