# The actual rational instanton L-space slope set over an integral instanton L-space is one genus ray

Let \(Y\) be any actual oriented integral homology sphere with \(\dim_{\mathbb C}I^\#(Y)=1\), and \(K\subset Y\) an actual positive-genus knot with irreducible compact exterior. If at least one nonzero finite rational surgery is an instanton L-space, then for exactly one sign the entire set of finite rational instanton L-space slopes is
\[
                       [2g(K)-1,\infty)\cap\mathbb Q
 \quad\text{or}\quad
                       (-\infty,-(2g(K)-1)\,]\cap\mathbb Q .
\]
In the orientation making the L-space ray negative, all actual positive integer surgeries have exact dimension
\[
                       \dim I^\#(Y_{+m}(K))=m+4g(K)-2,
                         \qquad m\in\mathbb Z_{>0}.
\]
The slope zero is not a rational homology sphere; the meridian filling is the given source and is not a finite slope in this statement. No recognition of the actual source sphere or comparison with Heegaard Floer L-space intervals enters the proof.

## 1. The exact same-sign interval

Use [Baldwin–Sivek, *Stein fillings and SU(2) representations*, Proposition 4.15, physical p.38](https://arxiv.org/pdf/1611.05629#page=38), which takes a positive rational instanton-L-space surgery to the integral instanton-L-space surgery of coefficient \(\max(\lfloor r\rfloor,1)\), and their [Proposition 4.12, physical p.37](https://arxiv.org/pdf/1611.05629#page=37), which takes a positive integral instanton-L-space surgery of coefficient \(n\ge1\) to all rational surgeries of coefficients at least \(n\). Crucially their [proof of Lemma 4.18, physical p.41](https://arxiv.org/pdf/1611.05629#page=41) explicitly observes that the proofs of both propositions work with \(S^3\) replaced by any integral homology sphere instanton L-space, using those generalized propositions on an IHS surgery source there. Thus both results apply in this actual arbitrary ambient setting, not just to sphere knots. For negative slopes apply them to the actual orientation reversal of the ambient; the instanton dimensions are unchanged.

Fix the orientation making the sign of the stipulated nonzero rational L-space surgery negative. The [general rational genus theorem](poincare-r03-a-rational-instanton-l-space-surgery-over-an-arbitrary-integral-instanton-l-space-forces-the-genus-threshold-and-fibering.md) gives its magnitude at least \(a=2g-1\). The magnitude floor is therefore at least one, and the generalized Proposition 4.15 gives an actual negative integer L-space surgery. The [general integral Li–Ye chain and tail calculation](poincare-r03-a-nonzero-integral-instanton-l-space-surgery-over-any-integral-instanton-l-space-forces-the-genus-threshold-and-fibering.md) now applies to this true knot and orientation. In particular the actual negative integer of magnitude \(a\) is an instanton L-space. The generalized Proposition 4.12 applied after reversal gives every negative rational slope of magnitude at least \(a\) as an instanton L-space. Conversely any smaller nonzero negative rational magnitude is excluded by the general rational genus theorem. This identifies the entire finite negative ray.

## 2. Exact opposite integer ranks from the same actual chain

Keep this same orientation and its actual positive chain of \(C=KHI(-Y,K)\) as in the general integral theorem. The two homology spaces \(H(B^\pm)\) and every \(H(A_s)\) are one-dimensional. In this *fixed* grading the map \(\pi_s^-\) on homology is an isomorphism exactly when \(s\ge g\) and zero otherwise; \(\pi_s^+\) is an isomorphism exactly when \(s\le-g\) and zero otherwise. These are the actual endpoint projection facts already proved from the coherent chain in the integral theorem. No reversed coherent chain is assumed.

[Li–Ye's integral surgery formula, Theorem 1.1, physical p.3](https://arxiv.org/pdf/2206.10077#page=3) uses a nonzero integer parameter \(b\) for slope \(-b\), with the plus-map's target index \(s+b\) and the minus-map's target index \(s\). To compute the **positive** integer slope \(+m\), put \(b=-m\). The actual left tail \(s\le-g\) therefore maps isomorphically to target indices \(j=s-m\le-g-m\), and the right tail \(s\ge g\) maps isomorphically to target indices \(j=s\ge g\). Both maps on every middle source \(-g<s<g\) vanish, and the other endpoint projections vanish as just recalled. There is no overlap between the two target ranges. The map on direct sums has kernel of dimension \(2g-1\) (the middle sources only), and cokernel of dimension \(m+2g-1\) (the uncovered consecutive indices \(-g-m+1,\ldots,g-1\)). Thus its exact surgery cone homology has dimension
\[
                          (2g-1)+(m+2g-1)=m+4g-2 .
\]
Since \(g>0\), this is strictly larger than the order \(m\) of first homology of the positive integer filling. There is no positive integer instanton-L-space surgery in this orientation. If there were any positive rational instanton-L-space surgery, the explicitly generalized Proposition 4.15 in §1 would give a positive integer one, a contradiction. This proves the single signed rational ray and the opposite integer register, using the actual preferred surgery sign throughout.