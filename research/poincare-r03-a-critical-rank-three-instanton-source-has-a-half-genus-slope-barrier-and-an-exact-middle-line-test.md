# A critical rank-three instanton source has a half-genus slope barrier and an exact middle-line test

Let \(Y\) be any actual oriented integral homology sphere with \(\dim I^\#(Y)=3\), and \(K\subset Y\) an actual knot of positive genus \(g\) and irreducible exterior. Suppose its actual integer filling at coefficient \(-a\), \(a=2g-1\), is an instanton L-space. In the same fixed orientation, for relatively prime positive integers \(u,v\),
\[
 \dim I^\#(Y_{-u/v}(K))\ \ge\
 \begin{cases}
  \max\{u,\,2va-3u\},&0<u\le va,\\
  3u-2va,&u\ge va.
 \end{cases}
\]
The second case is actually equality. In particular every finite instanton L-space filling of this same sign satisfies
\[
                         \frac a2\le\frac uv\le a.
\]
For the remaining range \(va/2\le u\le va\) there is an exact independent-line test in the actual signed surgery cone, given below. No equality of these two lines is assumed.

All three actual rank-three positive product-reference restoring cores have \(a=M=69,85,99\) respectively. Thus in the actual preferred positive orientation no rational coefficient outside \([M/2,M]\) on that sign is an instanton L-space. In particular this supplies new same-sign exclusions below \(M/2\), in addition to the already established exclusions above \(M\). No assertion that every slope inside the interval is an L-space, or about an arbitrary knot not satisfying the critical hypothesis, is made.

## Proof

Choose the orientation as in the hypothesis. Use the actual critical formula in [the arbitrary-source integral calculation](poincare-r03-a-critical-integer-instanton-l-space-filling-of-a-fibred-knot-bounds-the-source-rank-by-three.md), specifically just its §1 computation before the fibering rank estimate. The genuine critical filling has dimension \(a\), so the actual sum of the \(a\) middle bent homology dimensions is \(S=a\). All these dimensions are positive odd integers because the common chain space has the same parity as the ambient rank three. Thus each actual middle bent homology is one-dimensional; this argument does not require a new fibering premise.

For \(u\ge va\) the [actual large rational cone](poincare-r03-the-direct-rational-instanton-cone-gives-exact-large-ranks-and-the-complete-nonzero-rank-formula-in-the-l-space-ray-case.md#2-exact-large-rational-rank-for-an-arbitrary-source) gives exactly \(va+3(u-va)=3u-2va\). Hence \(u>va\) makes the dimension strictly greater than the filled homology order \(u\).

For \(0<u<va\), use the [exact actual small rational cone, §1](poincare-r03-the-small-rational-instanton-cone-is-an-actual-finite-graph-in-rank-one-and-detects-the-critical-ray.md). This is its arbitrary-rank block formula, not the rank-one graph conclusion. The finite middle source has dimension \(va\); every actual target slot has dimension three and the remaining gap \(J=[L+u+1,R-1]\) has \(va-u\) slots, where \(L=v(1-g)-1,\ R=vg\). Write \(D^{\rm gap}\) for its actual projected map. Then
\[
 \dim I^\#(Y_{-u/v}(K))=va+3(va-u)-2\,\operatorname{rank}D^{\rm gap}.
\]
The bound \(\operatorname{rank}D^{\rm gap}\le va\) gives \(2va-3u\). Independently the rank of framed instanton homology of any rational homology sphere is at least the order of its first integral homology group by its Euler characteristic; here that order is \(u\) (the genuine knot is null-homologous in an IHS and the filling slope is primitive). This gives the stated maximum. In particular an L-space value \(u\) requires \(2va-3u\le u\), i.e. \(u\ge va/2\).

For the sharper criterion in \(va/2\le u<va\), the gap interval has at most \(u\) consecutive slots. Consequently a middle column \(n\) cannot have *both* of its distinct targets \(n\) and \(n+u\) in the gap. After the genuine tail cancellation of the small-rational formula, the only possible incoming sources at \(j\in J\) are \(n=j\) and \(n=j-u\), both actual one-dimensional middle sources. Indeed \(j\le R-1,\ j>L+u\) gives \(L<j\le R-1\) and \(L<j-u<R\). Their retained projections have images
\[
 \mathcal L^-_j=\operatorname{im}\pi^-_{k(j)},\qquad
 \mathcal L^+_j=\operatorname{im}\bigl(\Xi_{u/v,j-u}\pi^+_{k(j-u)}\bigr)
   \ \subset H(B^-_{k(j)}),
\]
where \(k(n)=\lfloor n/v\rfloor\) is the actual translated grading index. Each image is zero or a line. Put \(b_j=\dim(\mathcal L^-_j+\mathcal L^+_j)\in\{0,1,2\}\). No source has two remaining target components in this range, so the full gap image is the direct sum of these actual images. It follows exactly that
\[
 \boxed{\quad\dim I^\#(Y_{-u/v}(K))
        =u+2\sum_{j\in J}(2-b_j).\quad}
\]
This also holds at \(u=va\) with the gap empty. Thus the actual filling is an instanton L-space in this half-critical interval if and only if every true pair of incoming projections is nonzero and linearly independent in its common rank-three target. Unlike the rank-one path computation, the actual rational isomorphism \(\Xi\) can matter here; we do not replace it by a choice of identical lines, nor infer independence merely from nonvanishing. The argument includes \(u=va/2\) when this is a primitive rational coefficient.

Apply to the [actual three rank-three reference cores](poincare-r03-a-critical-integer-instanton-l-space-filling-of-a-fibred-knot-bounds-the-source-rank-by-three.md#2-the-three-actual-positive-product-comparison-references) by orienting the original oppositely to make its true positive marked coefficient negative in the cone. Their physical genus and genuine critical filling are independently established there. It gives the claimed new smaller-slope exclusions without assuming their actual intermediate projection lines have been evaluated.
