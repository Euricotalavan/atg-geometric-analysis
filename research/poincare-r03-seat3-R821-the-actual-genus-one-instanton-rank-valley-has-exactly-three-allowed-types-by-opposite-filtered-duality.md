# Actual genus-one instanton rank valley: both lower top-defect excesses are impossible

Supply the same actual genus-one knot in an oriented rank-one integral homology sphere as in
research/poincare-r03-seat3-R821-an-actual-genus-one-knot-in-a-rank-one-integral-homology-sphere-has-two-possible-signed-instanton-rank-excesses-per-top-knot-homology-rank.md.
Write k for the true top KHI rank. Then the *only possible* actual rank invariant pairs are
\[
(\nu,r_0)=(0,2k),\qquad(1,2k-1),\qquad(-1,2k-1).
\]
In particular for 0<|p|≤q the actual rational surgery rank is at least \(2kq-|p|\). For |p|≥q it is at least \(|p|+(2k-2)q\). These are necessary lower floors and no existence of all three types is asserted.

**Proof.** In the actual earlier genus-one bypass computation, the large negative integral excess is \(2k-2\) precisely when the stable bottom cutoff \(\ell=B_0=T_0=k-1\) (the equality of B and T at zero follows from actual centered sutured symmetry). Likewise the mirror has lower excess precisely when its genuine \(T'_0=k-1\).

Use the actual chain-level identification proved from Li–Ye primary graded complexes in
research/poincare-r03-seat3-R811-an-actual-rank-one-homology-sphere-knot-with-both-large-signed-near-minimal-surgery-sequences-is-genus-one-fibered-by-opposite-filtered-duality.md, §§1–2.
Those preliminary chain identifications are general-ambient and **do not require that the two signed excesses equal two**. Let C be the actual upward complex, \(C_{\ge i}\) its true upper subcomplexes, H(C) rank one, \(T_i=\dim H(C_{\ge i})\). The mirror complex is graded dual with opposite Alexander indices, so \(T'_0=\dim H(C/C_{\ge1})\). At genus one the actual top \(C_{\ge1}\) and bottom quotient \(C/C_{\ge0}\) have zero differential and homology dimension k.

Suppose both actual large signed excesses are \(2k-2\). Then \(T_0=k-1\). The exact cyclic homology sequence of \(0\to C_{\ge0}\to C\to C/C_{\ge0}\to0\) gives arrow rank
\[
\operatorname{rank}(H(C_{\ge0})\to H(C))=((k-1)+1-k)/2=0.
\]
The actual top inclusion \(H(C_{\ge1})\to H(C)\) factors through this zero arrow and hence has rank zero. But the simultaneous mirror lower excess makes \(\dim H(C/C_{\ge1})=k-1\), so the other exact cyclic sequence computes the rank of the VERY SAME top arrow as
\[
(k+1-(k-1))/2=1.
\]
Contradiction. This generalizes the previous special numerical k=2 obstruction to every genuine genus-one k, including k=1.

By the two-valued excess theorem, the remaining ordered pairs of actual large signed excesses are \((2k,2k)\), \((2k-2,2k)\), \((2k,2k-2)\). Since they are \(r_0-\nu,r_0+\nu\), these give exactly the three invariant options claimed. Apply the actual general rank-one-IHS rational surgery formula \(q r_0+|p-q\nu|\): when |p|≤q the nonzero-valley options have rank \(2kq\pm p\), while the zero option gives \(2kq+|p|\). When |p|≥q the triangle inequality yields the stated other floor. No unproved rank equality or additional slope is imposed.
