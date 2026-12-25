# The actual rank-one instanton cone has an exact affine rank law at every small rational slope

Let \(Y\) be an actual oriented integral homology sphere with \(\dim_{\mathbb C} I^\#(Y)=1\), and \(K\subset Y\) an actual positive-genus knot with irreducible compact exterior. Fix one actual Li–Ye orientation, write \(g=g(K)\), \(a=2g-1\), and let \(S=\sum_{-g<s<g}\dim H(A_s)\) for its genuine middle bent terms. Define the integer
\[
   Z=\#\{s:1-g\le s\le g-1,\ \pi_s^+=0,\ \pi_s^-=0\},
\]
the number of genuine middle homology slots whose **both** actual projection maps vanish. Let \(c_1=c_{1,1}\) be the exact unanchored-component count of the actual denominator-one, numerator-one gap graph in the [rank-one rational cone theorem](poincare-r03-the-small-rational-instanton-cone-is-an-actual-finite-graph-in-rank-one-and-detects-the-critical-ray.md). Then for every primitive \(0<u/v\le1\), in this fixed surgery sign,
\[
 \boxed{\quad
 \dim I^\#(Y_{-u/v}(K))
     =u(1+2c_1-2Z)+v(S-a+2Z).
 \quad}
\]
In particular the actual signed reciprocal rank family has exact common difference
\[
 \dim I^\#(Y_{-1/v}(K))
     =\dim I^\#(Y_{-1}(K))+(v-1)(S-a+2Z)\qquad(v\ge1).
\]
Both formulas hold in the other actual sign after applying them afresh in the reversed orientation; the two signed coefficients need not coincide.

## 1. The exact gap has the stated genuine marked paths

In the actual rank-one rational cone of the cited theorem, translate the genuine middle source interval to \(0,\ldots,va-1\). Its \(a\) actual bent grades occur in consecutive blocks of \(v\) slots, in the stated common integer indexing; this is the real centred rational grading lattice from the predecessor, including even denominators. At \(0<u<va\) its actual target gap is the interval \(u,\ldots,va-1\). A source column \(i\) has its actual minus component to \(i\), and its actual plus component to \(i+u\), provided those targets remain in the gap. The postprojection target isomorphism in the true cone is one-dimensional and therefore scalar nonzero; it does not change the column rank, whether it has both nonzero components or whether it is entirely zero.

Partition the source columns by their residue \(r\) modulo \(u\). Each of the \(u\) residues occurs at least once since \(va\ge u\), and each residue path consists of its successive source columns \(r,r+u,\ldots\) followed in this order. The target vertices in that residue are exactly the **junctions between consecutive source columns**: if a source column with index \(j\) is not the first in the residue, its target vertex \(j\) is the common marked vertex of the plus component of source \(j-u\) and the minus component of source \(j\). There are no target vertices outside the ends of a path. Thus a single source column is clipped at its minus target if first, and at its plus target if last. A path of one source column has no target vertex and no unanchored component.

For \(v\ge u\), each actual successive grade block of length \(v\) contains every residue at least once. The columns of that grade on any one residue path thus occur consecutively and nontrivially, with the same actual projection type. After reducing those repetitions to exactly one source column for each grade, each residue has the same ordered sequence of \(a\) grades. This sequence with its clipped first/last rule is precisely the actual numerator-one, denominator-one graph underlying \(c_1\), as far as anchors and connections go. Scalar nonzero values do not affect the component criterion on a path. We now show exactly how this reduction changes the unanchored count.

The case \(u=va\) within \(u\le v\), \(a\ge1\), for primitive \(u,v\), is only \(a=1,u=v=1\). The actual gap is empty in this case, as is the single-column residue graph just described, so it is covered by the same conventions.

## 2. Genuine duplicate-column move, including clipping and isolated target vertices

There are five possible actual column types before clipping:
* \(O\): both projections zero, so no relation;
* \(P\): only plus nonzero, so anchor the following junction;
* \(M\): only minus nonzero, so anchor the preceding junction;
* \(D\): pair rank two, so anchor both existing junctions;
* \(E\): pair rank one with both projections nonzero, so join the two existing junctions by an edge. If exactly one exists, the clipped actual column anchors it.

For \(P,M,D\) a clipped nonexistent junction contributes no anchor. For \(O\) (and any type clipped at both ends) it gives no relation. These cases are the actual image-rank classification of the rank-one rational graph theorem, not independently chosen column labels.

Duplicate one column of a residue path, replacing it by two consecutive columns of the same type. This inserts exactly one new intervening junction vertex, leaving all old junctions and all other actual column incidences unchanged. We check the unanchored-component count type by type. For \(O\), the new junction has no incident relation from either copy and is therefore an isolated unanchored vertex; the old graph is unchanged. For \(P\), the original anchor at the following junction, if it existed, is provided by the second copy, and the first anchors the new junction. For \(M\) the reasoning is reversed. For \(D\), both old existing anchors are preserved and the new junction is anchored. No one of \(P,M,D\) introduces an edge, and the added anchored isolated vertex does not increase the count. For \(E\) with two existing ends, the genuine former edge is replaced by its length-two subdivision. This preserves connectedness and anchor status of the old component. With only one existing end, the genuine former anchor is replaced by an edge joining that old end to the new junction, which is itself anchored by the other clipped copy. With no existing ends, the old graph was empty and the new junction has anchors, so again there is no change in the unanchored count. These descriptions also show the count is unchanged by nonzero edge scalars because no new cycle is introduced. Thus the count increases by one exactly on duplicating an \(O\)-column, and otherwise stays fixed.

On any residue path now start at the reduced \(a\)-column sequence and duplicate grades until their actual prescribed multiplicities are restored, giving precisely its true anchor/edge register. Across all \(u\) residue paths, each individual grade has \(v\) actual columns in total and \(u\) columns in the reduced baseline. Exactly \(v-u\) surplus copies of that grade must therefore be duplicated. The baseline count is \(u c_1\), since each reduced sequence is the same marked order and both end clippings as the \(1/1\) graph. Consequently the actual gap cokernel count is
\[
                      c_{u,v}=u c_1+(v-u)Z .
\]
This includes the empty-gap primitive case above and also all \(v=1,u=1\) with \(a>1\), in which no repetitions are added.

## 3. The exact dimension and the genuine one-cuff application

Substitute into the actual graph-cone formula \(\dim I^\#=u+v(S-a)+2c_{u,v}\) (or its large endpoint formula when the gap is empty). This gives the displayed affine rank law. The reciprocal formula follows immediately by setting \(u=1\). Reversal of the actual orientation gives the other preferred coefficient signs with their own genuine \(S,c_1,Z\).

In particular, over rank one, for an actual **nonfibred** positive-genus knot with irreducible exterior, one has \(S-a\ge2\) by the [denominator-defect theorem](poincare-r03-every-nonzero-rational-filling-of-a-nonfibred-knot-over-an-integral-instanton-l-space-has-a-denominator-rank-defect.md), so each true reciprocal rank progression grows in its magnitude by an even integer at least two. This applies to the actual cuff exterior of the [one-cuff index-one geometry](poincare-r03-any-actual-one-cuff-index-one-seam-in-one-bank-supplies-a-marked-nonfibred-cuff-exterior.md), in that supplied actual rank-one ambient. No assertion is made for nonprimitive slope vectors, arbitrary magnitudes above one in the small-rational formula, or the existence of a chart in an arbitrary splitting.
