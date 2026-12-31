# Actual one-sided integral rank excess at most two gives a Casson-moment genus gate

**Stronger portable theorem.** Let Y be an actual oriented integral homology sphere with framed instanton rank1, K an actual knot with irreducible boundary-incompressible exterior. Suppose a genuine nonzero integral surgery with coefficient p has framed rank at most |p|+2. Write A(t)=Δ_K^Y(t)=Σ a_i t^i, normalized symmetrically with A(1)=1. For Seifert genus g≥2 one necessarily has
                  A''(1)/2 ≥ 2g−2 ≥2.
If the actual large-slope rank on the supplied side is exactly minimal, the stronger bound is A''(1)/2≥2g−1. Consequently |A''(1)/2|=1 forces the actual knot to be genus-one fibered. In actual simply connected Y this recognizes Y as the known S³ by the real genus-one open book double cover. No need for an ordinary rank-two zero filling, zero Thurston norm of its generator, or even an initially monic Alexander polynomial. The actual one small rank excess filling remains a supplied hypothesis; no arbitrary rank forcing.

## 1. Genuine large integer rank and actual half-suture groups

Use actual orientation reversal to arrange p<0 (the normalized polynomial of a mirror is unchanged). The general framed surgery exact triangles between successive actual negative integral fillings and the fixed rank-one Y imply dim I#(Y_{−n−1})≤dim I#(Y_{−n})+1. The actual H1 order n and framed Euler characteristic n imply dimension is n mod2 and ≥n. Starting at the supplied |p|, every subsequent rank is n or n+2; once any n rank is minimal all subsequent remain minimal by the same inequalities. Thus for ALL sufficiently large negative integer n the ranks have either constant excess zero or constant excess two. This is only the literal consecutive-slope argument, no appeal to a rank formula specific to S3.

Use the exact prior R811 general-Y derivation
research/poincare-r03-seat3-R811-an-actual-rank-one-homology-sphere-knot-with-a-large-almost-minimal-instanton-surgery-sequence-and-monic-degree-one-alexander-polynomial-is-genus-one-fibered.md @03:48:20.208441Z8991B, §§1–2, except its Alexander hypothesis is unnecessary for those steps. For clarity the actual large-surgery formula, parity, symmetry and graded triangles involved concern the null-homologous K in arbitrary IHS, as shown there. Thus in centered notation H_{n,i}=(Γ_{(2n−1)/2},i) has rank 1 for every |i|≤g in the rank-minimal large sequence; and for the excess-two sequence it has rank 1 for 0<|i|≤g, rank3 at i=0. Here n is sufficiently large, and each actual grading block is an actual summand of I#(-Y_{−n}), rather than rank deduced from total Euler alone.

## 2. EVERY positive grading has complementary rank cutoffs

Use T_{n,i}=(Γ_n,i+(n−1)/2) and B_{n,i}=(Γ_n,i−(n−1)/2) as before, stable for large n; denote stable ranks T_i,B_i. For ANY i=1,...,g, the same actual alternating sequence of three graded bypass arrows
T_{n,i} --f--> B_{n−1,i−1} --h--> T_{n−2,i} --f'--> B_{n−3,i−1}
has hf=f'h=0 (Li–Ye arXiv:2107.11005 Prop5.5 p43, expressly general null-homologous knot). The exact triangles of the first and third arrows have remaining group H_{n,i} or H_{n−2,i} of rank1. Thus either T_i−B_{i−1}=1, f and f' surject, or B_{i−1}−T_i=1, f and f' inject. In either case h=0 by the first or second composition vanishing. (This argument works even if T_i=0.) Exactness of the middle triangle then gives
T_i+B_{i−1}=dim H_{n−1,i−1},    |T_i−B_{i−1}|=1.
This is a simultaneous statement for EVERY i, not just the top i=g used in the earlier R811 note. Consequently in both excess cases, for i≥2 the pair (T_i,B_{i−1}) is exactly (1,0) or (0,1). For i=1 it is also one of those two in the minimal case; in the excess-two case it is (1,2) or (2,1). The actual integral bypass support at i=g+1 is zero and T_g is the genuine top KHI group as before. By actual taut nonvanishing T_g>0. In particular for g≥2 T_g=1. Symmetry of the meridional suture gives the same bottom KHI rank1.

## 3. From the true filtration to signed cumulative Alexander coefficients

The primary LY21 exact-couple proof of Lem5.13 pp48 and 11–12 is important here, not merely a rank pattern. It asserts the stable T_{n,i} is H(B^+_{≥i}), the homology of the actual upper truncation ⊕_{j≥i} KHI(-Y,K,j) with the upward differential d_+. Its proof uses Remark5.3, general equations (3.9),(3.10) of the bounded unrolled exact couple and the general linear algebra Th2.4. No L-space-surgery condition enters this identification; its general construction at (3.8), Th3.20, and Construction3.21 concerns arbitrary rationally null-homologous knots. The differential has odd homological Z2 grading, and increases the Alexander grading (Construction2.5, §3.4, Prop3.37). For unambiguous comparison with the old stabilized grading of Def5.2, choose a sufficiently large ODD n. Then S is admissible without stabilization, centered upper grading i+(n−1)/2 is exactly the old T_{n,i} appearing in Lem5.13. We do not use that paper's stabilized B-index convention.

Hence if U_i is the normalized cumulative signed Euler coefficient sum Σ_{j≥i}a_j, then |U_i|≤T_i. To obtain the complementary estimate with the exact correct index, use the actual general (3.6) symmetry of the centered integral sutures, giving B_{n,i−1}≅T_{n,1−i} as vector spaces for the SAME sufficiently large odd n. This is the dimension symmetry in the preceding R811 general-Y half-suture proof; upper and lower correspondence sends centered grading to its negative. By the already verified large-n stability it gives B_{i−1}=T_{1−i}. For any index in this range (−g≤1−i≤g), the same upper truncation identity therefore gives
|Σ_{j≥1−i} a_j|≤B_{i−1}.
Since the actual polynomial is symmetric and sums to 1, the left sum is Σ_{j≤i−1}a_j=1−U_i. This avoids any assumption of equality of homological parity signs under the symmetry; only dimensions are used.

Here the actual Alexander grading and normalized Laurent polynomial agree up to global sign and monomial by Li–Ye Euler Th1.6 p4, verified general exterior b1=1 and true meridian primitive in the prior note. If g≥2, the top/bottom KHI ranks1 from §2 make BOTH end coefficients at ±g nonzero; symmetry of the normalized polynomial therefore fixes the monomial shift to zero. Adjusting global sign to A(1)=1 does not affect any magnitude inequality or zero Euler implication. For g=1 with the claimed nonzero moment, breadth must be two, so the same argument by support [−1,1] fixes its shift as well. No centered polynomial assumption is imposed on arbitrary shifted Euler data.

For g≥2 and i≥2 the complementary rank pair in §2 is (1,0) or (0,1). Thus either |U_i|≤1 and |1−U_i|≤0, forcing U_i=1, or |U_i|≤0, forcing U_i=0. In particular U_g=a_g=1 by top rank1 AND complementary rank0. For i=1, if the large ranks are minimal the same reasoning gives U_1∈{0,1}; otherwise the possible pairs (1,2),(2,1) give U_1≥−1 in the first case and ≥0 in the second. No assumptions on the intervening individual coefficients or their alternating pattern are needed.

By direct summation by parts, the actual symmetric moment is
 A''(1)/2=Σ_{i=1}^g i²a_i =Σ_{i=1}^g (2i−1)U_i.
For g≥2 the last term is 2g−1, all intermediate terms i≥2 nonnegative, first ≥−1. This proves the claimed bound 2g−2, or 2g−1 if rank-minimal. The argument is a true signed Casson-moment gate, not a statement inferred from a formal dimension vector.

## 4. Unit moment implies actual genus-one fibration and simply connected source recognition

If the actual moment has absolute value1, §3 excludes g≥2 and boundary incompressibility excludes g=0. So g=1, and actual a_1=±1 gives breadth two and odd top KHI dimension. In the next-minimal sequence §2 gives top rank1 or2, hence exactly1 by parity; in the minimal sequence top rank1 directly. The general actual top SHI identification, tautness, and H2(D)=0 argument of prior R811 §3 gives a genuine product after cutting along the minimal Seifert surface (Ghosh–Li Th1.2, arXiv:1910.10842 p2). Thus actual K is genus-one fibered.

When Y is ACTUAL simply connected, this actual genus-one open book is a literal classical double branched cover of the known disk open-book sphere by the explicit two-twist generating argument and marked binding cap in the other R811 theorem @03:28:22.316044Z8215B §3. Pre-PC Wang–Zhou 1992 recognizes it. No weaker framed-rank recognition assertion is used. This theorem also gives a shorter proof of the supplied ordinary rank-two Casson-unit target theorem: for the actual signed unit IHS, Scaduto reduced-group formula and mod4 periodicity give framed rank ≤3, and real Casson comparison gives unit moment. Then apply the theorem here, without using the R810 zero-norm result or rank-sequence formula.

Independent hostile WHOLE sought, specifically general LY21 graded truncation and centered odd-n convention, no hidden L-space rank hypothesis, true cutoff complement index 1−i, signed moment and actual GL product.

The independently audited topological genus-one open book argument is reproduced as a standalone lemma in `research/poincare-r03-seat3-R811-an-actual-genus-one-open-book-is-a-classical-double-of-the-sphere-and-recognizes-a-simply-connected-source.md`.
