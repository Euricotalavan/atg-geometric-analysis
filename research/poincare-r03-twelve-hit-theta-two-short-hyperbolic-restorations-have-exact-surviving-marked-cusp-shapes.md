# Exact surviving signed cusp shapes after the two hyperbolic theta restorations

Use the real phase-zero twelve-hit theta chart and the two explicitly [certified hyperbolic restorations](poincare-r03-twelve-hit-theta-short-noncoordinate-restorations-have-exact-hyperbolic-triangulations.md). Use **the actual \(xy^2\) fold** for norm three, not its transported \(x^2y\) labeling. An equivalence to \(x^2y\) carries the other three prescribed meridians simultaneously by the indicated true Eisenstein unit. Use the actual \(x^3y\) layer and fold for norm seven. The surviving true signed bases are \((u,-v),(q,-p),(r,s)\) at \(V,W,W'\), respectively. If \(t\) is the upper complex root of \(2t^3+t+1=0\), then the ratio of second translation to first, in each of those signed bases, is
\[
\begin{array}{c|ccc}
\text{actual first slope}&V&W&W'\\\hline
xy^2&(4-3i)/5&1/2+i&1-i\\
x^3y&(-1-3t-6t^2)/7&(23+6t+22t^2)/19&(1-2t-2t^2)/4 .
\end{array}
\]
The ratios use the orientation determined by the ordered tetrahedra in the preceding certificates. An overall orientation reversal conjugates them simultaneously. No later closed restoration is inferred.

## 1. Two unchanged actual markings and the true reroutes at \(V\)

Continue to encode a cusp dual step as \((n,f)\), with cusp triangle \(n=4s+j\) at tetrahedron \(s\) vertex \(j\), moving across face \(f\ne j\). The original signed \(W,W'\) paths in the [actual regular tetrahedron description](poincare-r03-twelve-hit-theta-exterior-has-ten-exact-ideal-tetrahedra-with-marked-peripheral-paths.md), §2, use none of the removed star triangles, and cross none of the replaced faces, so they are literally still the original marked paths. In the same format, the genuine remaining \(V\) directions can be represented by paths
\[
\begin{array}{c|l}
u &(18,0),(24,2),(15,2),(36,2),(8,3),(28,2),(7,1),(39,0),(7,2),(32,2)\\
-v&(18,0),(24,2),(15,0),(30,3),(10,1),(39,0),(7,2),(32,2).
\end{array}
\]
The original paths entered the actual removed disk patch in the \(V\) cusp. Explicitly, that disk uses triangles \(0,2,3,20,22,23\), with six boundary sides
\((0,1),(2,1),(3,1),(20,1),(22,1),(23,1)\) in its triangle labels. It is the disk in the cusp link at the common ideal vertex of the true outer collar patch, as in the certified actual filling. One can also verify directly that its six boundary sides make a simple cycle and that the true six triangles triangulate a disk by the old face table.

For following the substitutions in the old paths, cyclically start the old (u) path at 36 and the old (-v) path at 18. The old \(u\)-tail from 39 to 36 passes through the disk from side \((0,1)\) to \((2,1)\), while the old \(-v\)-tail from 39 to 18 passes through it from \((0,1)\) to \((23,1)\). The sides \((0,1),(23,1),(2,1)\) occur consecutively along that patch boundary. For instance, start at the exterior triangle 39 incident to \((0,1)\), go around their common patch corner using the steps \((39,0),(7,2),(32,2)\), and reach the actual exterior triangle 18 of the \((23,1)\) side. The next outside corner fan is \((18,0),(24,2),(15,2)\), arriving at the exterior triangle 36 of \((2,1)\). The fans follow the old **face pairings**, holding the same actual corner until the next patch side; all intermediate steps use genuine exterior triangle edges. A proper arc through a disk is homotopic relative endpoints to either arc along its boundary, then to a tiny exterior push of that arc. Together with the unchanged genuine portions, this gives the two displayed reroutes, after cyclically starting both at the actual triangle 18. Neither goes through the deleted triangles or crosses their replacement faces. In particular each is a path in the old punctured cusp link common to both replacements. The replacement cap changes only that disk, so each still represents its own original signed peripheral class in both actual filled exteriors.

## 2. Exact translation calculation in the true filled geometry

Use the oriented local order of the respective hyperbolic certificates (swap labels \(0,1\) in surviving old tets \(6,7,8,9\) and in tet 10 if present). In any such oriented tetrahedron, with ordered shape triple \((z,z',z'')=\bigl(z,1/(1-z),(z-1)/z\bigr)\), take the local complex cusp chart at vertex \(j\) as follows. Choose the even permutation \((j,a,b,c)\) of the ordered vertex labels whose last three entries are initially increasing, exchanging the final two if required for even sign. Set the three cusp triangle vertex coordinates labeled \(a,b,c\) equal to \(0,1,z_{ja}\), respectively; here \(z_{ja}\) is the shape belonging to the edge \(ja\) from the indicated triple. This is just the ideal tetrahedron normalized at the selected cusp to \((\infty,0,1,z_{ja})\). Convert back to the old labels before applying the physical face tables.

For a step across old face \(f\) with vertex pairing \(P\), the two ends \(l,r\) of the crossed cusp edge are the two labels different from \(j,f\). If \(X\) is the current local cusp coordinate list and \(Y\) the next local list, the next chart develops into the current by the complex similarity \(w\mapsto Aw+B\), where
\[
 A=\frac{X_l-X_r}{Y_{P(l)}-Y_{P(r)}},\qquad B=X_l-A Y_{P(l)}.
\]
The complex similarity fits both endpoints and places the next triangle on the other side of the edge, because the coherent tetrahedron orderings give opposite orientations on the same glued boundary side. Compose these affine maps in travel order (next-to-current), for all six paths above and in §2 of the original tetrahedron note. For independent exact replay the following are the translations in the local charts at the chosen starting triangles; the multiplier is \(1\) for every path:
\[
\begin{array}{c|rr}
 &\text{actual }xy^2&\text{actual }x^3y\\\hline
u&1+2i &12-4t+16t^2\\
-v&2+i&4t-4t^2\\
q&-2&(-11+6t+14t^2)/16\\
-p&-1-2i&(-19-10t-2t^2)/16\\
r&-1-i&-4-4t^2\\
s&-2&-2
\end{array}
\]
For example replay without explicit matrices: initialize \((E,H)=(1,0)\) at the first triangle; each step updates \((E,H)\gets(EA,H+EB)\). Work in \(\mathbb Q[i]\) for the eight tetrahedra, and reduce all rational expressions by \(2t^3+t+1=0\) for the nine tetrahedra. The two paths on each port start at the identical local cusp triangle. Dividing the second row of each pair by the first gives the stated actual signed cusp ratios.