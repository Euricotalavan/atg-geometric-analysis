# The actual top knot-instanton rank controls the next bent grade and the full denominator defect over rank one

Let \(Y\) be an actual oriented integral homology sphere with \(\dim_{\mathbb C}I^\#(Y)=1\). Supply a genuine positive-genus knot \(K\subset Y\) with irreducible compact exterior, and put \(g=g(K)>0\). Write \(k=\dim_{\mathbb C} KHI(-Y,K,g)\). In the actual Li–Ye signed bent complex convention let
\[
                          b_{g-1}=\dim H(A_{g-1}).
\]
Then, without a prior L-space filling or rank-defect assumption,
\[
                          b_{g-1}\in\{2k-1,\,2k+1\}.
\]
The same actual bent dimension occurs at grade \(1-g\). In particular every primitive preferred nonzero finite slope \(p/q\), \(q>0\), has
\[
  \dim_{\mathbb C} I^\#(Y_{p/q}(K))\ \ge\
 \begin{cases}
 |p|+2q(k-1), &g=1,\\
 |p|+4q(k-1), &g\ge2.
 \end{cases}
\]
These lower bounds apply in either actual surgery sign. In genus one, for each fixed orientation the rank at every primitive slope of the corresponding sign with \(|p|\ge q\) is exactly \(|p|+q(b_0-1)\), with its genuine single middle term \(b_0=2k\pm1\). Smaller magnitudes retain the nonnegative gap contribution.

## 1. A local equality on the genuine three bypass triangles

Use the actual normalized half-lattice sutures \(D_{N,i}\), stable top \(T_{N,i}\), and stable bottom \(B_{N,i}\) defined in [the portable top-bypass predecessor, §§1–2](poincare-r03-a-nonfibred-knot-of-genus-at-least-two-over-an-integral-instanton-l-space-has-at-least-four-rank-defect-per-denominator.md). Its use of the genuine large-\(N\) grading range of Li–Ye II Lemma 2.20(3), endpoint bent support \(H(A_g)\cong\mathbb C\), stability, support vanishing and the meridional bypass triangle did not depend on the value of the middle sum. Thus, in the stated genuine fixed orientation and for all sufficiently large \(N\),
\[
             D_{N,g}\cong D_{N-2,g}\cong\mathbb C,\quad
             T_{N,g}\cong T_{N-2,g}\cong KHI(-Y,K,g).
\]
The latter dimension \(k>0\) follows from taut nonvanishing as there.

The same three actual graded bypass triangles of Li–Ye II Lemma 2.8 have compositions \(yx=0\), \(zy=0\) by the universal Li–Ye I Proposition 5.5:
\[
 D_{N,g}\longrightarrow T_{N,g}\xrightarrow{x}B_{N-1,g-1}\longrightarrow D_{N,g},
\]
\[
 D_{N-1,g-1}\longrightarrow B_{N-1,g-1}\xrightarrow{y}T_{N-2,g}\longrightarrow D_{N-1,g-1},
\]
\[
 D_{N-2,g}\longrightarrow T_{N-2,g}\xrightarrow{z}B_{N-3,g-1}\longrightarrow D_{N-2,g}.
\]
Here the exact same slots, genuine maps and opposite compositions are justified by the primary source and grading checks in the predecessor. There is no use of the special middle dimensions that were deduced in its previous rank-defect-two case. Write \(b=\dim B_{N-1,g-1}=\dim B_{N-3,g-1}\) by actual stability. The first triangle gives \(b=k-1\) or \(b=k+1\) since its third vertex has dimension one.

If \(b=k-1\) the first triangle makes \(x\) onto, and \(yx=0\) makes \(y=0\). If \(b=k+1\) the third triangle makes \(z\) injective, and \(zy=0\) again makes \(y=0\). The middle triangle consequently identifies \(D_{N-1,g-1}\) as an extension of these two actual spaces, so its dimension is \(b+k=2k\pm1\). Its genuine central bent identification gives the claimed \(b_{g-1}\). The genuine suture reversal symmetry for the odd number of intersections per suture on this half-integral slope, checked by actual collar exchange and closure eigenspaces in the predecessor, identifies its dimension with \(b_{1-g}\).

## 2. Exact rank lower bounds and orientation

Let \(a=2g-1\), \(S=\sum_{-g<i<g}\dim H(A_i)\). All these actual bent dimensions are positive odd integers. If \(g\ge2\), the two just-identified slots \(g-1,1-g\) are distinct middle slots, each with excess over one at least \(2k-2\). Thus \(S-a\ge4(k-1)\). For \(g=1\), the sole middle slot is \(0\), so \(S-a=b_0-1\ge2(k-1)\). The [actual rank-one rational cone theorem](poincare-r03-the-small-rational-instanton-cone-is-an-actual-finite-graph-in-rank-one-and-detects-the-critical-ray.md) has exact rank \(u+v(S-a)+2c_{u,v}\) at the corresponding sign of magnitude \(u/v\), \(c_{u,v}\ge0\), and \(c_{u,v}=0\) for \(u\ge va\). This proves the claimed lower bounds and the signed exact genus-one large-magnitude formula.

Orientation reversal preserves the rank of actual \(KHI\) by the usual sutured-instanton duality and interchanges the actual opposite top and bottom grades, whose dimensions agree by the meridional two-suture reversal (the same Li–Ye I equation (3.6) on the actual meridional boundary). Hence the same integer \(k\) gives the lower bound after reversing the ambient and preferred surgery sign. The two actual signed bent middle sums are not assumed equal, and their individual sign alternatives \(2k-1\) and \(2k+1\) are retained.

This refines the actual denominator defect by the genuine top knot-instanton dimension; \(k=1\) precisely detects fibering by the actual taut sutured cut and zero-second-homology product test already verified in the predecessor. It does not recover the whole knot homology, replace the actual cone by a formal graph with arbitrary labels, or recognize any ambient manifold.