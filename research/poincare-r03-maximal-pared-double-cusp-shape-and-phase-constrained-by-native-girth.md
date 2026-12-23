# Actual maximal pared cusp shapes and phases are constrained by native girth

Use a genuine maximal mixed \(B\)-meridian pants roster in the same original \(A\cup_\Sigma B\), with individual distances at least four from the full \(A\)-disk set, as in [the actual chosen high seam theorem](poincare-r03-chosen-high-native-seams-give-mixed-maximal-girth-even-at-original-distance-two.md), §§1–2. Its actual pared \(A\)-half has geodesic pants boundary. By [the marked round tangency theorem](poincare-r03-pared-handlebody-geometrizes-the-native-seam-graph-as-round-tangencies.md), §§1–2, the ideal round-disk tangency graph of its genuine lifted boundary planes is the one-factor native seam graph, of girth at least \(11g-12\). The original unrestricted Heegaard distance need not exceed two.

At any chosen actual annular cusp of this half normalize its two side planes to the vertical planes above the boundary lines \(\operatorname{Im}z=0,s\) in the sphere at infinity of the upper-half-space model. Scale the cusp's common primitive translation to \(z\mapsto z+2\). Let \(\delta\in[0,1/2]\) be the distance modulo \(1\) of the two pant phases specified below. Then
\[
                  s>\frac12,\qquad s^2+\delta^2>\frac12 .
\]
In the actual reflection double \(s\) is the ratio of the length of the genuine doubled span to the old core slope, independent of the chosen horotorus. Thus a cusp with \(s<1/\sqrt2\) forces a nonzero definite relative phase. The result does not give a uniform gap above \(1/2\) independent of phase, or identify the index of a short cusp.

## 1. Actual pant markings and a triangle guard

Write points of upper half space as \((z,h)\) with \(z=x+iy\), \(h>0\). The two true boundary planes \(P_-,P_+\) of the chosen rank-one cusp meet at the ideal point \(\infty\); their actual exterior disks are \(y<0\) and \(y>s\). The strip width on the horosphere at height \(h\) is \(s/h\), and the actual old core translation has length \(2/h\). The doubled span (two perpendicular widths) has length \(2s/h\), by [the actual doubled slope marking](poincare-r03-genuine-pared-double-core-and-span-fillings-force-short-marked-slopes.md), §1. This gives the stated shape ratio.

In each true geodesic pants plane, the full quotient boundary stabilizer has the doubled ideal triangle model \((0,1,\infty)\), with the chosen annular cusp at \(\infty\) and primitive horizontal translation \(2\), as in [the actual pants cusp theorem](poincare-r03-weighted-pared-double-short-slope-graph-and-pants-cusp-bounds.md), §2. In coordinates on the real ideal line this is the real \(\Gamma(2)\) group. In particular it contains \(g:z\mapsto z/(2z+1)\) and its inverse. Its real projective matrices have diagonal entries odd and off-diagonal entries even after determinant-one normalization: this follows also by the ideal triangle reflection generators \(z\mapsto z+2,\ z\mapsto z/(2z+1)\). Having already fixed the common scale and ideal point, the model on each of the two actual horizontal lines requires only a real horizontal translation of origin, with an optional reversal of its horizontal direction. These are the genuine pants stabilizers acting on the real boundary planes and their complex Möbius extensions in the actual deck group; no additional isometry of the actual half is assumed.

Translate the bottom model’s origin to zero. Its \(g\)-image of the **other actual exterior disk**, the upper half-plane \(y>s\) on the sphere at infinity, is a bounded round disk tangent to \(y=0\) at \(x=1/2\). Indeed
\[
                 g(z)=\frac12-\frac{1}{4(z+\frac12)} .
\]
The image of \(y=s\) is the Euclidean circle with centre \(1/2+i/(8s)\) and radius \(1/(8s)\); the image of \(y>s\) is its open disk. It is the exterior disk of a genuine third boundary plane \(gP_+\), distinct from both original vertical planes. Its interior is disjoint from \(y>s\), since these are distinct actual exteriors of the convex lifted half. Thus its diameter \(1/(4s)\) is at most \(s\). If \(s=1/2\), these closures are tangent at a new ideal point on \(P_+\). They are already tangent to \(P_-\) at \(1/2\), and \(P_-,P_+\) meet at \(\infty\). The three distinct planes would then be a genuine triangle in the native graph by the marked equivalence of actual ideal tangency and actual seam edge. Girth excludes this. Thus \(s>1/2\).

## 2. Two-sided phase and the actual quadrilateral guard

The bottom images of \(y>s\) with diameter \(1/(4s)\) have tangencies on \(y=0\) at exactly the horizontal positions \(1/2+\mathbb Z\). Both \(g\) and \(g^{-1}\), followed by primitive translates of period two, supply all those positions. Conversely for any bottom matrix with lower-left entry \(c\ne0\) the image's diameter is \(1/(c^2s)\), by writing the map as \(a/c-1/(c^2(z+d/c))\). Diameter \(1/(4s)\) requires \(c=\pm2\), in which case \(a\) is odd. This also proves the registration does not depend on which ideal-triangle origin realizes the bottom marked chart.

For the actual top pants, translate the same \(\Gamma(2)\) model vertically by \(is\) and horizontally by some \(u\). Its corresponding maximum-diameter images of the lower exterior \(y<0\) are downward disks tangent to \(y=s\) at horizontal positions \(u+1/2+\mathbb Z\), with the same radius \(1/(8s)\). Reversing the horizontal direction in this normalization changes the sign of the half-integer lattice, which is the same lattice. The relative horizontal displacement of the two actual tangent lattices is therefore \(u\bmod\mathbb Z\) in the common scaled coordinate. A simultaneous change of horizontal origin does not change it, and a reversal of that coordinate changes only its sign. Define \(\delta=\operatorname{dist}(u,\mathbb Z)\).

Choose a bottom disk and a top disk whose centres have horizontal difference \(\delta\). They are distinct genuine exterior disks: each diameter is \(1/(4s)<s\), so a single such disk could not touch both vertical boundary lines. Both planes are distinct from \(P_-,P_+\). The vertical difference of their centres in the ideal complex coordinate is \(s-1/(4s)\). Disjoint actual interiors imply
\[
          \delta^2+\bigl(s-1/(4s)\bigr)^2 \ \ge\ (1/(4s))^2 .
\]
Equality would make these two exterior disks tangent, forming a cycle of four distinct actual planes: from \(P_-\) to the bottom disk, to the top disk, to \(P_+\), and back across the originally named cusp. All four edges would be actual native seams, contradicting the same girth. Hence the inequality is strict, and expansion gives \(s^2+\delta^2>1/2\).

This is a shape constraint from the physical arrangement of two neighbouring geodesic pants. It does not attach an additional filling slope, imply a short curve on the original closed surface, or prove original genus descent.
