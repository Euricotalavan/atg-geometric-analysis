# Four fixed collinear anchors cannot feed an open H³ roster through one full-factor fibre

Consider one actual metric product-of-point-wedge attachment, obtained for example by the [relative full-factor fibre theorem](R185-relative-product-fibre-star-and-all-mixed-metric-rows.md). Its given old chart is \(P=B\times_2 E\); the literal common fibre is \(\{b_0\}\times E\); the new chart is \(B'\times_2 E\) with transverse attachment point \(b_0'\), and both are in the exact intrinsic \((B\vee B')\times_2 E\). Allow any real Hilbert dimension, any actual fixed positions of the old anchors in P including tilted ones, and any unrelated already retained old prices. Fix four distinct actual old anchors representing four prescribed collinear curvature-\(-1\) H³ labels. Then no nonempty open subset of the **ambient target tip space** can be matched, even only its four anchor-to-tip rows, by fresh points in this one attachment. This is a metric limitation of this model. It does not obstruct particular finite rosters, exact lower-dimensional tip loci, other relative attachment architectures, or compatible prices in general. The [two- and three-anchor relative open theorem](R191-relative-open-h3-rosters-with-fixed-tilted-old-anchors.md) is consequently sharp in anchor count for this declared model.

## 1. Four rows in the product-fibre model are affinely constrained

Write the four signed target axial coordinates as distinct real numbers \(s_i\). As their old metric is exact, the anchors lie on one actual old product geodesic (use equality of distances along the segment joining the outermost anchors and CAT(0) uniqueness). Their E-coordinates consequently have the common affine form \(u_i=u_0+s_i v\). Put \(b_i=d_B(x_i,b_0)\), where \(x_i\) is the fixed B-coordinate of anchor i; no assumption that the old line passes through the seam point is needed. For a fresh point with axial coordinate u and transverse distance \(h\ge0\) to \(b_0'\), the true squared wire is
\[
 (b_i+h)^2+\|u-u_i\|^2
  =b_i^2+s_i^2\|v\|^2
       +[h^2+\|u-u_0\|^2]+2b_i h-2s_i\langle v,u-u_0\rangle .
\]
As the new point varies, the entire four-vector lies in a fixed affine subspace of dimension at most three, with directions the vectors \(1,(b_i),(s_i)\). This does not require that the source positions depend continuously on the desired target tip. It remains necessary even if each tip gets an independent placement in that same declared fibre geometry.

## 2. Four true axial hyperbolic rows have no affine relation on any open tip set

Use true Fermi coordinates around the actual target line, writing \(x\) for the signed foot arclength and \(\tau\) for normal distance. For any such tip its four squared distances to the target anchors are
\[
             D_i^2(x,\tau)
        =\operatorname{arcosh}\bigl(\cosh\tau\cosh(x-s_i)\bigr)^2 .
\]
A nonempty open ambient set contains points off the line, and its projection onto \((x,\tau)\) contains a nonempty open set: the angular directions are true polar coordinates there, and the rows do not depend on this angle. Each displayed squared function is real analytic on all \(\mathbb R^2\) also at \((s_i,0)\), since squared inverse cosh is analytic near its argument 1 (invert \(u\mapsto\cosh\sqrt u\) at zero). Thus an affine relation \(\sum_i c_iD_i^2=\mathrm{const}\) on any such open set holds everywhere by the real analytic identity theorem.

At \(\tau=0\), \(D_i^2=(x-s_i)^2\), so \(\sum_i c_i=\sum_i c_i s_i=0\). The \(\tau^2\) coefficient at zero is \((x-s_i)\coth(x-s_i)\), with its continuous value one at \(x=s_i\). Hence
\[
 \sum_i c_i(x-s_i)\coth(x-s_i)=0
 \qquad (x\in\mathbb R).
\]
For sufficiently large \(x\) all \(x-s_i>0\). Use
\(\coth(x-s_i)=1+2e^{-2x}e^{2s_i}+O(e^{-4x})\), with constants depending only on the fixed stations. The polynomial part vanishes by the first two equations. Multiplying the remainder by \(e^{2x}/2\) gives
\[
       x\sum_i c_i e^{2s_i}-\sum_i c_i s_i e^{2s_i}=O(xe^{-2x}).
\]
Thus both coefficients on the left vanish. The \(4\times4\) matrix evaluating \(1,s,e^{2s},s e^{2s}\) at four distinct real sites is invertible: any nonzero linear combination \(A+Bs+(C+Ds)e^{2s}\) cannot have four distinct zeros. If the exponential part is nonzero its second derivative is \(4e^{2s}(C+D+Ds)\), with at most one zero, contradicting Rolle twice; otherwise the function is linear. Consequently all \(c_i=0\), contrary to any nontrivial affine relation. This contradicts the product-fibre constraint in §1, and proves the scoped obstruction.


**Review status.** Independent analytic review passed on the explicit proof and its restricted scope; not Lean-formalized.
