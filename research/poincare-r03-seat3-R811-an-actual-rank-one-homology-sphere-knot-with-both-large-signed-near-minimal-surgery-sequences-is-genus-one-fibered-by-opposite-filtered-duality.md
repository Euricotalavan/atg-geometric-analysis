# Both signed near-minimal integral surgery sequences force a true genus-one fibered knot

**Theorem.** Let Y be any actual oriented IHS with I# rank1, K an actual knot with irreducible boundary-incompressible exterior, g its Seifert genus. Suppose for all sufficiently large positive integers n BOTH actual signed integral surgeries have framed instanton rank n+2. Then g=1 and K is genuinely genus-one fibered. In particular if the actual Y is simply connected it is the known S³. There is no Alexander polynomial hypothesis, no Casson hypothesis, and no assumption of standard ambient Y. Only the genuinely supplied two signed rank sequences.

## 1. General-Y actual cutoff pair from the three-bypass triangles

Use exact R811 general near-minimal theorem
research/poincare-r03-seat3-R811-an-actual-rank-one-homology-sphere-knot-with-a-large-almost-minimal-instanton-surgery-sequence-and-monic-degree-one-alexander-polynomial-is-genus-one-fibered.md @03:48:20.208441Z8991B §§1–2 (these sections do NOT use its Alexander polynomial hypothesis), and the every-level version in
research/poincare-r03-seat3-R811-an-actual-instanton-rank-one-homology-sphere-knot-with-one-integral-minimal-or-next-minimal-surgery-has-a-sharp-casson-moment-genus-gate.md @03:48:25.466847Z9137B §§1–2.

For the actual negative large surgery sequence, write H_{n,i} for the genuine centered half-suture group, T_i,B_{i-1} for the stable actual graded top/bottom cutoff dimensions. The actual large-surgery summands have odd rank, are symmetrically paired, and total excess2, so H_{n,i} rank1 for 0<|i|≤g, rank3 at i0. The three genuine alternating bypass triangles and zero consecutive opposite compositions yield
 (T_i,B_{i−1})=(1,0) or (0,1) for 2≤i≤g;
 (T_1,B_0)=(1,2) or (2,1).
These use general LY21 Prop5.5 and LYII Lem2.8, actual orientation and centered levels as checked in those two notes. Genuine KHI top rank equals T_g and is positive by the actual minimal-genus sutured cut and taut nonvanishing. For g≥2 this forces T_g=1, B_{g−1}=0. For g=1 it gives top rank k=T_1=1 or2; if k=2 then B_0=1. The actual centered integral suture symmetry (3.6) sends B_{g−1} to T_{1−g}, or B_0 to T_0, with equality of rank.

Let C be the actual upward complex (KHI(-Y,K),d_+) of LY21 Th3.20 and Construction3.21 (https://arxiv.org/pdf/2107.11005). Its homology has dimension1. Let C_{≥i} be the graded upper subcomplex (d_+ strictly raises Alexander degree). By general exact-couple truncation LY21 Lem5.13 proof p48, relying on universal equations (3.9),(3.10) and Th2.4 p11, we have dim H(C_{≥i})=T_i. As in the prior moment theorem, choose large ODD integer n to compare the old admissible Seifert grading with centered T_{n,i}=Γ_n,i+(n−1)/2. No rank-minimal assumption enters that exact-couple truncation identity. We need no absolute parity for these arguments, only dimensions and exactness.

## 2. Actual mirror dual of the upper filtration is the opposite lower quotient

This identification is important, and is NOT merely an assertion that the ungraded mirror KHI groups have equal dimension. Use Li–Ye primary arXiv:2107.11005 §3.6, Construction3.30 and Proposition3.33 printed pp30–33. Their Proposition3.33 explicitly identifies the dual *complexes* A_s^∨(-Y,K) with the dual of A_{−s}(Y,K) for the actual mirror, using their actual graded sutured identification in the proof:
 SHI(Y(K),−Γ_{−n},−S,i) ≅ Hom_C(SHI(−Y(K),−Γ_{−n},S,−i),C).
This includes the actual Alexander grading reversal and the opposite-signed suture systems (proof p33). In the original dual bent complex A_s^∨ with s>g, every k=j−s is <0; its differential by Construction3.30 is exactly d_+ throughout (center absent). In the mirror ordinary bent complex A_{−s}, every k'=j+s>0; its differential by Construction3.21 is exactly the mirror d_+ throughout. Thus the very chain-level graded duality asserted in Prop3.33 specializes to the mirror upward complex C' being the linear dual of C with the opposite Alexander indices. More formally, choose compatible filtered lifts of the two spectral sequences by choosing dual bases in the actual graded groups (the constructions fix a basis to lift their spectral sequences). The exact Proposition3.33 identifies these chain systems; this ensures the actual ranks of upper truncations are identified, regardless of the arbitrary basis choices used to represent spectral differentials. In particular the mirror upper truncation C'_{≥i} is dual to the original lower quotient C/C_{≥1−i}: dualizing the quotient includes precisely the original degrees ≤−i, which are the mirror degrees ≥i. Therefore
 dim H(C'_{≥i}) = dim H(C/C_{≥1−i}).
Here the true Seifert grading of the mirror uses −S; the shift i→−i is explicit in the primary proof, not an inferred Alexander polynomial symmetry. No tau invariant or S3-specific knot theorem is needed.

The original positive large surgery sequence is precisely the mirror negative sequence, since orientation reversal preserves rank of framed instanton. Thus the same actual cutoff conclusions of §1 apply to C', using the same real genus g. The top dimensions of original and mirror agree by actual meridional suture symmetry and graded duality, not by an assumed classical knot classification.

## 3. Exclude higher genus by two incompatible actual top maps

Suppose g≥2. By §1 the original H(C_{≥g}) is the one-dimensional genuine top KHI group, while B_{g−1}=0 forces T_{1−g}=0, i.e. H(C_{≥1−g})=0. Hence the actual inclusion C_{≥g}→C induces zero on homology, since it factors through the acyclic subcomplex C_{≥1−g}. The inequality g≥1−g holds because g≥1.

The mirror has the identical rank conclusion H(C'_{≥1−g})=0. By the exact dual quotient in §2 this is exactly dim H(C/C_{≥g})=0. The short exact sequence of actual filtered complexes
 0 → C_{≥g} → C → C/C_{≥g} → 0
therefore makes the VERY SAME top inclusion induce an isomorphism on homology. Its target H(C) has dimension1; contradiction. Thus g is not ≥2. Boundary incompressibility excludes g=0.

## 4. Exclude the genus-one top rank two case

Now g=1. If the original k=dim KHI(-Y,K,1)=2, §1 gives B_0=1 and T_0=1. Thus H(C_{≥0}) has dimension1. The quotient C/C_{≥0} is just the bottom actual KHI group, with no differential and dimension2 by symmetry. The exact homology triangle for this genuine quotient, of total dimensions (1,1,2) for H(C_{≥0}), H(C), H(C/C_{≥0}), forces the inclusion H(C_{≥0})→H(C) to be zero: for an exact cyclic sequence the third dimension is first+second−2rank of their arrow. Hence the actual top inclusion H(C_{≥1})→H(C) is zero too, as it factors through H(C_{≥0}).

The mirror top has the same rank2, so the mirror cutoff H(C'_{≥0}) likewise has dimension1. By §2 this means dim H(C/C_{≥1})=1. The actual exact triangle now has dimensions (2,1,1), forcing rank of the VERY SAME top inclusion H(C_{≥1})→H(C) to be1. Contradiction. Thus k cannot be2.

The true top rank is therefore1. The actual cut-open knot exterior is taut balanced and has H₂=0 (actual MV when gluing the two Seifert faces, since H₂(F)=H₂(E)=0), as in the earlier exact R811 §3. Its SHI equals actual top KHI by general Li–Ye Euler Remark 2.31 p21 grading decomposition; Ghosh–Li Th1.2 (https://arxiv.org/pdf/1910.10842) gives true depth zero/product, so the actual knot fibers with once-punctured torus page. If Y actual SC, the genuine actual genus-one open book has the physical double disk braid quotient and known S³ binding cap as earlier R811 @03:28:22.316044Z8215B §3; classical pre-PC ordinary double recognition gives Y=S³. No identification of arbitrary rank-one IHS from rank alone.

Independent hostile WHOLE requested, particularly the actual graded filtered-duality specialization in §2, which is the substantive new ingredient, and its exact orientation and index convention. All other cutoff and actual taut/product inputs independently reviewed in preceding notes. No public or paid actions.

The independently audited topological genus-one open book argument is reproduced as a standalone lemma in `research/poincare-r03-seat3-R811-an-actual-genus-one-open-book-is-a-classical-double-of-the-sphere-and-recognizes-a-simply-connected-source.md`.
