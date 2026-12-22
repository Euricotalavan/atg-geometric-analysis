# Two concentric hyperbolic squares: only a counter-ordered cross slate remains

**Theorem.** Let two concentric positive-radius regular squares in curvature-\(-1\) H² have radii \(r,s>0\), arbitrary relative angular phase, and eight distinct marks in general position. If their complete distance table occurs in a Euclidean book with at most four literal pages, then in some common orientation, numbering the two square cycles \(A_0,\dots,A_3\) and \(B_0,\dots,B_3\), the page pairs must be
\[
        (A_0,A_1),\qquad (B_0,B_1),\qquad
        (A_2,B_3),\qquad (A_3,B_2).
\]
Thus neither four cross pages, any internal diameter, nor aligned cross mates are possible, over **all** positive radii and allowed phases. This is a necessary matching restriction for a continuous target family; the surviving counter-ordered case is not ruled out here. No symmetry of a possible book placement is assumed.

By the two-page planar and spine count used for the [regular octagon](R191-regular-hyperbolic-octagon-not-four-double-book.md), §3, any such exact table in at most four pages must be four open doubles without spine marks. Both squares use the same cyclic orientation. Let \(\phi\) denote the angle from \(A_0\) to \(B_0\), so general position implies each of \(\cos\phi,\sin\phi\) is nonzero, since otherwise the squares share diameters.

## 1. Planar reconstruction against a true anchor diameter

Write \(F(z)=(\operatorname{arcosh}z)^2\), \(C=\cosh r\cosh s\), \(S=\sinh r\sinh s>0\), and
\[
          H(c)=F(C+Sc)+F(C-Sc)\qquad(-1\le c\le1).
\]
In any actual planar fit for two A diameter anchors and a B point of signed angular cosine \(c\) against the oriented A diameter, use the Euclidean chart with the anchors at \(\pm r\). The prescribed squared distances to them are \(F(C\mp Sc)\). The B point's raw abscissa \(x(c)\) and radius squared \(N(c)\) from this Euclidean anchor midpoint are thus
\[
        x(c)=\frac{F(C+Sc)-F(C-Sc)}{4r},
            \qquad N(c)=\tfrac12 H(c)-r^2 .
 \tag{1}
\]
Its raw ordinate is either sign of \(\sqrt{N(c)-x(c)^2}\), nonzero by strict target triangles. In particular \(x\) is odd and \(N\) even. For \(0<|c|<1\),
\[
                      |x(c)|<s|c|,\qquad N(c)>s^2. \tag{2}
\]
The norm bound is strict hyperbolic hinge comparison to both prescribed angular cosines in (1). For the first bound, \(F'(z)=2\int_0^\infty (z+\cosh v)^{-1}dv\) on \(z\ge1\), so \(F''\) is strictly increasing there. For \(c>0\), the derivative of the numerator of \(x(c)\) is \(S[F'(C+Sc)+F'(C-Sc)]\), strictly increasing in c. Thus \(x(c)/c<x(1)=s\). The last equality uses \(F(C+S)-F(C-S)=(r+s)^2-(r-s)^2=4rs\).

Any true quartet consisting of **two distinct target diameters** cannot be planar. The true half-turn swaps the two pairs and would induce a Euclidean half-turn or reflection in any planar realization of this noncollinear quartet. A Euclidean half-turn has center radii r,s, giving inter-pair squared sum \(2(r^2+s^2)\), strictly smaller than the true squared sum by hyperbolic hinge comparison. A Euclidean reflection would have normal offsets r,s and give absolute opposite-minus-same squared difference \(4rs\). The two true corresponding distances are both strictly between \(|r-s|\) and \(r+s\), so their absolute squared difference is strictly smaller. This proves the obstruction.

## 2. The diameter/complementary-adjacent contradiction

Suppose two required planar quartets consist of, respectively, two perpendicular A diameters and the two complementary adjacent B pairs. Write the first B pair's two signed cosines relative to its A axis as \(c_1,c_2\); their squares sum to one. The other B pair is the first plus the antipodal rotation, and its A axis has turned by \(\pi/2\). Its two cosines therefore have the same absolute values, but their product has the opposite sign. From (1), the raw B coordinates in the two required quartets consequently have the same unordered squared norms \(N_1,N_2\), the same absolute ordinate product \(Q>0\), but opposite abscissa products \(P,-P\) where \(P\ne0\).

The actual B adjacent squared chord is identical in these two quartets. Its planar values in the two charts are
\[
      N_1+N_2-2(P+\sigma Q),\qquad
      N_1+N_2-2(-P+\tau Q),\qquad \sigma,\tau\in\{-1,1\}.
\]
Equality with \(P\ne0\) forces \(\sigma=-\tau\) and \(|P|=Q\). But the latter is equivalent to
\(x(c_1)^2/N_1+x(c_2)^2/N_2=1\). Each term is strictly smaller than its \(c_i^2\) by (2), and the latter sum is one. Contradiction.

A matching has zero, two, or four cross-ring pages. Zero means each whole square lies in two pages, impossible by the two-diameter obstruction. With four cross pages, either some A antipodal pair maps to a B antipodal pair (a required two-diameter quartet), or the two A diameters map to complementary adjacent B pairs, just excluded. With two cross pages, each ring has one internal pair. If both internal pairs are diameters, their union is forbidden. If exactly one is a diameter, the internal pages supply one diameter/adjacent quartet and the two cross pages supply the complementary one, again forbidden. Interchanging the ring names handles either orientation. Thus the internal pairs both must be adjacent.

## 3. Aligned leftover cross mates are also impossible

Choose the numbering so the internal pairs are \(A_0A_1,B_0B_1\). Suppose the other pages are \(A_2B_2,A_3B_3\). Put \(c=|\cos\phi|\), \(q=|\sin\phi|\), and \(L_r^2=F(\cosh^2r)-r^2\). The planar quartets for the A internal page against each of these two cross pages contain the two A diameters \(A_0A_2\) and \(A_1A_3\), respectively; the third A point is angularly perpendicular to that diameter, with raw coordinate \((0,\pm L_r)\). In both charts the B point has the same raw \(N(c)\) and same absolute ordinate. Its two distances to the respective perpendicular A points have exact target squares \(F(C+Sq)\) and \(F(C-Sq)\): the angular dot products are \(\sin\phi\) and \(-\sin\phi\), possibly reversed. These squares are distinct. Hence they must be the two distinct Euclidean options from the common raw ordinate, whose sum is \(2[N(c)+L_r^2]\). Equivalently
\[
             H(q)-H(c)=2\big(F(\cosh^2r)-2r^2\big).
 \tag{3}
\]
Repeating with the B internal page and the same two cross pages gives exactly (3) with \(s\) on its right; on the left the mutual \(C,S\) and the absolute phase cosine and sine are unchanged. The function \(F(\cosh^2r)-2r^2=4\,\operatorname{arsinh}(\sinh r/\sqrt2)^2-2r^2\) strictly increases for \(r>0\): the inner \(\operatorname{arsinh}(\sinh r/\sqrt2)\) is strictly convex with initial slope \(1/\sqrt2\), so both it and its derivative strictly exceed their corresponding linear comparison. Thus (3) gives \(r=s\).

At equal radii, the right side of (3) is \(H(0)-H(1)\), because \(H(0)=2F(\cosh^2r)\), \(H(1)=4r^2\). But H is strictly decreasing on \([0,1]\): \(F'\) is strictly decreasing, so \(H'(c)=S(F'(C+Sc)-F'(C-Sc))<0\) at \(c>0\). Our \(c,q\) are both strictly inside this interval. Their H difference is strictly smaller than the full endpoint difference in (3). This contradiction excludes the aligned cross assignment. The other assignment is exactly the stated counter-ordered one.
