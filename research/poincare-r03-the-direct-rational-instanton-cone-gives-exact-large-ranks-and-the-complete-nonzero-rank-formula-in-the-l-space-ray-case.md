# The direct rational instanton cone gives exact large ranks and the complete nonzero rank formula in the L-space ray case

Let \(Y\) be an arbitrary actual oriented integral homology sphere and \(K\subset Y\) an actual knot of positive Seifert genus \(g\) with irreducible compact exterior. Write \(r=\dim_{\mathbb C}I^\#(Y)\), \(a=2g-1\), and use relatively prime integers \(u,v\), \(u\ne0\), \(v>0\), for the actual slope \(-u/v\), in the indicated ambient orientation.

1. For this orientation and \(u\ge va\), the exact rank formula is
\[
 \dim I^\#(Y_{-u/v}(K))
      =v\sum_{-g<s<g}\dim H(A_s)+r(u-va).
\]
Here \(A_s\) are Li–Ye's actual integral bent complexes for the indicated orientation. For the other surgery sign, apply this same statement to the reversed orientation. In particular the earlier large rational rank lower bound follows directly.
2. If \(Y\) is an integral instanton L-space and one nonzero rational surgery is an instanton L-space, choose the orientation making that sign negative. Then in this fixed orientation the exact dimension at **every nonzero rational slope**, not just large slopes, is
\[
 \boxed{\quad\dim I^\#(Y_{-u/v}(K))=va+|u-va|.\quad}
\]
Thus the finite rational L-space slopes are precisely the one signed genus ray. No Heegaard Floer surgery formula or sphere recognition is used.

For the three actual positive product-reference original knots the large-rational formula becomes particularly simple: if \(M\) is the product of the two fixed reference moduli, then every actual positive preferred coefficient \(j/k\ge M\), in lowest terms with \(j,k>0\), has framed instanton dimension \(3j-2kM\).

## 1. Use the actual rational graded lattice, including even denominators

Use [Li–Ye, *Knot surgery formulae for instanton Floer homology II: applications*, arXiv:2209.11018, Theorem 3.9, physical p.25](https://arxiv.org/pdf/2209.11018#page=25). It is explicitly for a null-homologous knot in an arbitrary ambient, and applies to our IHS knot. For slope \(-u/v\) the theorem uses its parameter \(u/v\) (reversal of the filled manifold in its formula leaves dimensions unchanged). It presents an ordinary cone of maps on homologies, with the minus projection in target slot \(s\), and the plus projection followed by an isomorphism to target slot \(s+u\). The source in slot \(s\) is \(H(A_{s'})\), where \(s'\) is the unique original integral grading satisfying \(|s-vs'|\le(v-1)/2\). The plus target grading is defined by the same inequality with \(s+u\). These identifications of the projections and the genuine slot shift are also exactly the preceding Proposition 3.8 and the proof of Theorem 3.9.

One must distinguish the actual centred grading from the integer used to label consecutive slots. In the printed Theorem 3.9 the summation uses integer shorthand while its displayed centred inequality would literally omit a slot for each block when \(v\) is even and \(s\) is incorrectly required to be integral. The underlying grading lattice is fixed by the preceding construction, not a choice of floor rounding. Indeed [§2.2, physical p.10](https://arxiv.org/pdf/2209.11018#page=10) allows either the integral or the half-integral grading lattice according to the parity of the boundary intersection. In the original integral paper, [Li–Ye I, physical p.9, the proof immediately after Lemma 2.6](https://arxiv.org/pdf/2206.10077#page=9) explicitly explains that the floor brackets may be omitted because one is thinking of the half-integral lattice when necessary. Thus retaining the centred lattice is their stated grading convention. The auxiliary lens core in the rational construction is of order \(v\) by Lemma 3.6, physical p.23, and [Lemma 3.2, physical p.19](https://arxiv.org/pdf/2209.11018#page=19) gives one-dimensional meridional summands exactly in its true grading range \(|i|\le(v-1)/2\). Their total dimension is \(v\), by the lens-core identification with its framed instanton homology (Corollary 3.3 paragraph, physical p.20). It follows explicitly that these are the \(v\) consecutive centred slots
\[
             i=-(v-1)/2,\;-(v-1)/2+1,\ldots,(v-1)/2 .
\]
For even \(v\) these are half integers. Equation (3.9) of Corollary 3.7, physical p.23, gives the actual combined grading as \(vs'+i\) with \(s'\in\mathbb Z\), and [Proposition 3.8, physical p.24](https://arxiv.org/pdf/2209.11018#page=24) proves the full identification of the bent complexes and their projections in those slots. This determines the entire auxiliary index lattice, including slots for which the particular graded chain summand vanishes: it is the grading lattice of the actual rational connected-sum complexes, with precisely \(v\) distinct residues modulo \(v\) from the auxiliary core. In particular the cone's indexed copies of the homology of \(B^\pm\) have all these \(v\) residues, as in the proof of Theorem 3.9 via the integral rationally-null-homologous knot formula; they cannot be indexed by only \(v-1\) residues when \(v\) is even.

For both parities translate the true centred slot to the integer \(n=s+(v-1)/2\). The original grade condition now reads
\[
               k(n)=\lfloor n/v\rfloor=s',
\]
since \(n-vs'\) is one of \(0,1,\ldots,v-1\). The actual integer shift \(u\) of the slot is unchanged by this translation, so its shifted original grade is \(k(n+u)\). Thus the rational cone can be unambiguously written with integer slot labels as
\[
 D_{u,v}:\bigoplus_{n\in\mathbb Z}H(A_{k(n)})\longrightarrow
         \bigoplus_{j\in\mathbb Z}H(B^-_{k(j)}),
\]
whose two components on slot \(n\) are \(\pi^-_{k(n)}\) to slot \(n\), and \(\Xi_{u/v,n}\pi^+_{k(n)}\) to slot \(n+u\); the map \(\Xi_{u/v,n}\) is an isomorphism from \(H(B^+_{k(n)})\) to \(H(B^-_{k(n+u)})\). This is a relabeling of the rational theorem's actual graded construction, without silently applying its centred inequality to the wrong lattice. In particular it reduces to the integral formula when \(v=1\). Each target slot has dimension \(r\).

## 2. Exact large rational rank for an arbitrary source

Support of the common chain space \(C=KHI(-Y,K)\) is in \([-g,g]\), by the true genus grading facts used in the [arbitrary-source large-integer theorem](poincare-r03-a-general-large-integral-instanton-l-space-slope-forces-a-rank-one-source-or-the-critical-coefficient.md). The principal left-tail map, for \(k(n)\le-g\), is the isomorphism to target \(n+u\), and the principal right-tail map, for \(k(n)\ge g\), the isomorphism to target \(n\). Both other projections vanish in the strict tails, but need not vanish at the endpoint grade blocks \(k(n)=\pm g\). There are \(v\) slots for every grade. In integer slot labels the two tails and their principal target ranges are
\[
\begin{array}{c|c}
 n\le v(1-g)-1 &j\le v(1-g)-1+u\\
 n\ge vg & j\ge vg .
\end{array}
\]
The omitted middle interval between tails has exactly \(va\) slots, \(v\) for each of the grades \(-g+1,\ldots,g-1\).

If \(u=va\), the two target ranges just partition the entire target. Every possible secondary map out of the left endpoint block goes to slot \(n\) itself, whose principal left-tail isomorphism comes from \(n-u\). For \(n\le v(1-g)-1\) and \(u=va\) we have \(n-u\le v(2-3g)-1\), with original grade at most \(1-3g<-g\). This is a strict left-tail column, with no secondary component. Similarly each right endpoint secondary map goes to target \(n+u\), whose right-tail index is at least \(vg+va=v(3g-1)\), of grade at least \(3g-1>g\). This is a strict right-tail column. Therefore subtract from each endpoint column the composition of its secondary map with the corresponding strict-tail principal inverse. Only finitely many actual columns are changed, all strict-tail correcting columns have no secondary component, and all principal endpoint maps are unchanged. This removes the entire secondary block and makes the pivot restriction exactly invertible on the target.

If \(u>va\), instead choose pivot sources \(n\le vg-1-u\) and \(n\ge vg\), whose principal images still exactly partition the target. The retained left-endpoint columns, if any, have secondary corrections at the same strict indices \(n-u\) by the just proved inequality (which only strengthens for larger \(u\)); the right block is canceled as before. Hence this pivot restriction is also invertible. All these are operations on direct sums, with a finite number of column corrections (not formal infinite series). In both cases the full map is onto; its kernel projects isomorphically to the nonpivot source summands by uniquely solving for the pivot coordinates. The nonpivot source consists of all middle grades with multiplicity \(v\), and, if \(u>va\), additionally the \(u-va\) omitted left-tail slots of dimension \(r\). The cokernel is zero. The ordinary homology of the rational cone is exactly the displayed large-rational rank formula.

## 3. Actual coherent-chain computation at every nonzero rational slope

Assume now the rank-one source and a nonzero rational instanton L-space surgery, and choose the orientation making that sign negative. The [general rational genus threshold](poincare-r03-a-rational-instanton-l-space-surgery-over-an-arbitrary-integral-instanton-l-space-forces-the-genus-threshold-and-fibering.md) gives magnitude \(u/v\ge a\). Apply just §2 above, now with \(r=1\). Its rank equals the actual filled homology order \(u\), so the middle sum equals \(a\). The general critical integer formula (or the case \(v=1,u=a\) just proved) shows that the actual critical negative integer filling is an instanton L-space. Thus the genuine coherent chain of Li–Ye Theorem 5.14 from [the general integral proof, §§1–2](poincare-r03-a-nonzero-integral-instanton-l-space-surgery-over-any-integral-instanton-l-space-forces-the-genus-threshold-and-fibering.md) applies in this very orientation. Each \(H(A_s)\) is one-dimensional, the minus projection on homology is nonzero precisely for \(s\ge g\) and then is an isomorphism, and the plus projection precisely for \(s\le-g\), also then an isomorphism. Thus the middle sources map to zero and no secondary endpoint components remain.

Use now the rational cone of §1 for any signed numerator \(u\ne0\) (allowing either sign while keeping the original orientation). Exactly \(va\) middle slots give independent kernel directions. Every other source maps isomorphically to its single tail target. The two target ranges above have overlap of size \(\max(0,u-va)\) and uncovered gap of size \(\max(0,va-u)\), directly by their two actual consecutive endpoints. In particular the two tails still have no overlaps if \(u<0\), and the uncovered gap is then larger, not smaller. Each overlap has one kernel direction (two one-dimensional sources onto the one-dimensional target); the uncovered gap gives precisely that many cokernel directions. Hence the exact dimension, including both signs and both denominator parities, is
\[
                     va+\max(0,u-va)+\max(0,va-u)=va+|u-va|.
\]
This is the claimed full nonzero rank formula. For \(u>0\) it equals \(u\) exactly when \(u\ge va\), and for \(u<0\) it is \(|u|+2va>|u|\), proving the signed ray directly.

For the three actual positive product references, their [critical rank-three theorem and surgery calculation](poincare-r03-a-critical-integer-instanton-l-space-filling-of-a-fibred-knot-bounds-the-source-rank-by-three.md) proves in the reversed orientation that the middle sum is exactly \(M\), with \(r=3\). Thus for their actual positive preferred slope \(j/k\ge M\) use §2 after orientation reversal to obtain \(kM+3(j-kM)=3j-2kM\). This applies to the actual preferred frame of each reference independently of its group identification. No assertion about the smaller rational ranks of those rank-three sources is made.