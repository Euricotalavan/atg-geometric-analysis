# A critical integer instanton L-space filling of a fibred knot bounds the source rank by three

Let \(Y\) be an arbitrary actual oriented integral homology sphere and \(K\subset Y\) an actual fibred knot of positive fibre genus \(g\). Suppose the genuine preferred integer surgery of coefficient \(2g-1\), or its negative, is an instanton L-space. Then
\[
 r=\dim_{\mathbb C}I^\#(Y)\in\{1,3\}.
\]
At every larger integer slope of that same sign the exact dimension is
\[
 \dim_{\mathbb C}I^\#(Y_{\pm m}(K))=2g-1+r(m-2g+1),\qquad m\ge2g-1 .
\]
The sign is the one fixed by the stipulated critical filling. In particular if the source dimension is three, that critical filling is the only instanton L-space among integer slopes of that sign and magnitude at least the critical coefficient.

All three actual positive product reference originals of this project have precisely
\[
 \dim_{\mathbb C}I^\#(Y)=3,\qquad
 (\dim I^\#_{\overline0},\dim I^\#_{\overline1})=(2,1).
\]
This is an independent instanton computation, not a comparison with their Heegaard Floer rank.

## 1. The genuine critical integral cone and its tails

Reverse the actual ambient orientation if necessary so the given critical integer slope is negative. Dimensions are unchanged under reversal, as recalled in [Li–Ye, *Knot surgery formulae for instanton Floer homology I*, physical p.2](https://arxiv.org/pdf/2206.10077#page=2). Use their actual integral surgery formula, [Theorem 1.1 and its projection formulas, physical p.3](https://arxiv.org/pdf/2206.10077#page=3), on the null-homologous knot. Put \(C=KHI(-Y,K)\), with its symmetric grading, and let \(d_-,d_+\) be its two filtered differentials (strictly decreasing and increasing Alexander degree). The chain support is contained in \([-g,g]\), and \(C_g\) is one-dimensional for the fibred knot. These are the general top Seifert grading facts and the identification of the top graded group with the sutured cut-open exterior, which here is an actual product of the fibre with an interval. See [Kronheimer–Mrowka, *Knots, sutures and excision*, §7.6 and Theorem 7.18, physical pp.60,64](https://arxiv.org/pdf/0807.4891#page=64), also the [general genus-threshold proof](poincare-r03-a-nonzero-integral-instanton-l-space-surgery-over-any-integral-instanton-l-space-forces-the-genus-threshold-and-fibering.md#1-the-exact-general-integral-instanton-chain-and-its-genuine-genus). Only these basic top-grading facts are used, not the latter proof's assumption that the source itself is an instanton L-space.

Write \(B^\pm=(C,d_\pm)\), both with homology dimension \(r\). The bent complex \(A_s\) uses the same underlying \(C\), with differential \(d_-\) on degrees less than \(s\), \(d_+\) on degrees greater than \(s\), and their sum on degree \(s\). Its projection \(\pi_s^-\) retains degrees at most \(s\), and \(\pi_s^+\) retains degrees at least \(s\). For \(m>0\), the dimension at slope \(-m\) is the dimension of cone homology of the map on homologies
\[
 D_m:\bigoplus_{s\in\mathbb Z}H(A_s)\longrightarrow
       \bigoplus_{j\in\mathbb Z}H(B_j^-),\qquad
 D_m=\pi^-+\Xi_m\pi^+,
 \quad\Xi_{m,s}:H(B_s^+)\xrightarrow{\cong}H(B_{s+m}^-).
\]
These are direct sums, not product completions. In particular \(A_s=B^+\) for \(s\le-g\) and \(A_s=B^-\) for \(s\ge g\), by the degree support of the differentials. The principal map from the first tail is an isomorphism to target \(j=s+m\), and from the second tail to \(j=s\). Beyond their endpoints the other projection is zero by degree support. At the endpoints \(s=-g,g\), we do not assume that the other projection vanishes.

First let \(m=2g-1\). The principal tail ranges are exactly \(j\le g-1\) and \(j\ge g\), one principal isomorphism to every target with no gap or overlap. The possible secondary map from source \(-g\) maps to target \(j=-g\), where the principal isomorphism comes from the strict left-tail source \(-g-m<-g\). Similarly the possible secondary map from source \(g\) maps to \(j=g+m\), where the principal isomorphism comes from the strict right-tail source \(g+m>g\). Those strict tail columns have only their principal component. Subtract the composition of each secondary map with its strict-tail principal inverse from the corresponding endpoint column. These elementary finite column changes remove both secondary components without changing any principal component. Thus the restriction of \(D_m\) to the two tails is an isomorphism onto the entire target.

Consequently the full \(D_m\) is onto; its kernel projects isomorphically to the remaining source summands \(\bigoplus_{-g<s<g}H(A_s)\) by uniquely solving the tail equation using the restriction just proved invertible. There is no cokernel. The critical instanton L-space hypothesis gives
\[
 2g-1=\dim I^\#(Y_{-(2g-1)}(K))
      =\sum_{-g<s<g}\dim H(A_s).
\]
The Euler characteristic of \(I^\#(Y)\) is one for an IHS, by Scaduto as recalled in [Baldwin–Sivek, *Stein fillings and SU(2) representations*, §4, physical pp.31,36](https://arxiv.org/pdf/1611.05629#page=31). Thus \(r\) is odd. Since \(\dim C\equiv\dim H(B^-)\pmod2\), every \(H(A_s)\) has odd dimension: a finite-dimensional differential vector space has homology dimension equal to its chain dimension minus twice its differential rank. The sum just displayed consists of exactly \(2g-1\) positive odd summands and equals their number. Each is therefore one-dimensional.

Use the uppermost middle index \(s=g-1\), still a genuine middle index when \(g=1\). Let \(D_0\) be the linear map obtained from \(d_-\) by setting its entire column on \(C_g\) to zero and retaining all other columns. Then
\[
 d_{A_{g-1}}=D_0+d_+|_{C_{g-1}},
\]
where the latter summand is extended by zero on other degrees. Its image is contained in the one-dimensional \(C_g\) by strict grading increase. In particular
\[
 \operatorname{rank}d_-
 \ge\operatorname{rank}D_0
 \ge\operatorname{rank}d_{A_{g-1}}-1
 =\frac{\dim C-1}{2}-1 .
\]
The first inequality uses only restriction of the domain, not an assertion that \(D_0\) is a differential. It follows that \(r=\dim H(B^-)\le3\), which with positivity and odd parity proves \(r\in\{1,3\}\).

For \(m>2g-1\), choose pivot sources the right tail \(s\ge g\) and the strict left tail \(s\le g-1-m<-g\). Their principal images again partition the entire target. Cancel the right endpoint's possible secondary image using the strict right-tail column \(s=g+m\) as above. The pivot restriction is an isomorphism. The omitted left-tail sources \(g-m\le s\le-g\) all have dimension \(r\), and there are exactly \(m-2g+1\) of them. The omitted middle sources each have dimension one by the critical calculation. The same projection of kernel to these omitted sources and the zero cokernel give the stated dimension formula. At the critical coefficient it is already proved. No assertion about the lower integer slopes or rational slopes is made here.

## 2. The three actual positive product comparison references

In the three [actual positive product references](poincare-r03-three-explicit-marked-product-comparisons-have-genuine-positive-integral-homology-sphere-restorations.md) of ordered moduli \((3,23),(5,17),(9,11)\), write \(M\) for the product of the two moduli. The real restoring knot is fibred at genus \(g=(M+1)/2\) by the [actual fibre construction](poincare-r03-the-critical-pages-of-the-three-actual-product-references-give-genuine-fibre-exteriors.md). The true positive preferred surgery \(+M=2g-1\) is the connected sum of the two actual lens spaces, an instanton L-space by the precise Künneth and lens facts in the [actual next-to-top instanton obstruction](poincare-r03-the-three-actual-product-reference-originals-are-not-instanton-l-spaces-by-their-next-to-top-alexander-coefficient.md#2-the-actual-alternate-fill-excludes-an-instanton-l-space-source). The same obstruction proves that each actual source has \(r>1\). Thus §1 gives precisely \(r=3\). The standard Euler characteristic one yields even and odd dimensions two and one respectively. The actual positive integer surgery coefficient \(j\ge M\) has framed instanton dimension \(3j-2M\). This calculation uses the genuine preferred frame and independently determined fibre, not a genus inference from the abstract closed group or the Heegaard Floer rank.
