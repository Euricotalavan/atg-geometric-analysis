# The two short noncoordinate theta restorations are actually hyperbolic

Use the original four-cusp \(T,T\) chart with the [ten actual marked ideal tetrahedra](poincare-r03-twelve-hit-theta-exterior-has-ten-exact-ideal-tetrahedra-with-marked-peripheral-paths.md). The [short-restoration normal forms](poincare-r03-twelve-hit-theta-exterior-has-three-true-short-restoration-normal-forms.md) are \(x,x^2y,x^3y\) at its real \(U\) port. The actual one-port fills \(x^2y,x^3y\) have complete hyperbolic interiors with three cusps. Below are positively oriented geometric triangulations with eight and nine tetrahedra, respectively, certified by exact edge and cusp equations. No conclusion about subsequent simultaneous restorations is inferred.

## 1. The actual filling tori in the marked face table

In the actual ten-tetrahedron triangulation, the whole star of \(U\) consists of vertices \(1\) in tetrahedra 0 and 5, with all three adjacent faces mutually paired. Thus the cusp link has exactly two triangles. The two opposite faces, both numbered \(1\), are attached outside this star to tetrahedra \(9\) and \(4\), respectively, by the common permutation \(3102\) from these star tetrahedra. They form the two triangles where the actual U collar is replaced. In the development at that cusp, their three ideal labels \(0,2,3\), in order, are the points \((0,-1,\omega)\) and \((0,-1,\omega^2)\). This follows by applying the given representative \(g_0\) to the two base tetrahedra, since \(g_0\) sends vertex \(1\) to \(\infty\). Translating the common horosphere coordinates does not affect these edge directions, which are exactly the three unoriented slopes \(x,y,x+y\) of the true original torus. The remaining cusp \(V\) accounts for the one ideal vertex of the outer torus triangulation. Truncating that vertex leaves the ordinary once-punctured torus where the original collar is replaced, with its small missing disk in the unchanged \(V\)-cusp collar.

We use the following actual solid-torus construction. For a true one-vertex torus made of two triangles, take independent primitive edge directions \(a,b\) with the third \(a+b\). Fold its two triangles adjacent across the edge of direction \(a\), fixing that common edge pointwise and matching the other vertices. On the Euclidean covering plane the fold is the affine reflection with linear part \(a\mapsto a,\ b\mapsto-a-b\), fixing the line of that edge. On the torus it has one fixed circle (the \(b\)-coefficient of a fixed point must be integral), and the quotient is a Möbius band: it is a compact connected surface with one boundary circle and Euler characteristic zero, by the two-to-one cover off that circle. Its mapping cylinder is the orientable interval neighborhood of this Möbius band, a genuine solid torus. Locally away from the fixed circle the two triangles are identified as the two sides of a small interval neighborhood, and at the fixed circle the two half-collars are joined as in the interval neighborhood of the band's boundary. The primitive kernel slope on the boundary is \(a+2b\): the fold takes the two sides represented by \(b,-a-b\) to the same class, and the kernel of the genuine solid-torus boundary map is a primitive rank-one group. Thus this fold is a real Dehn filling, not just a quotient of a surface group. When the common vertex is ideal at the other cusp, remove the small vertex ball in this same construction; this merely leaves the original punctured torus patch at that other cusp and does not change the filling slope at \(U\).

For the norm-three example fold the two original outer faces across their real edge from \(0\) to \(-1\), using complex conjugation. As a map of the normalized upper lattice this fixes \(x\) and takes \(y\) to \(-x-y\), so the prescribed slope is \(xy^2\). It is isometric to the claimed \(x^2y\) fill, since multiplication by the Eisenstein unit \(-\omega^2\) takes \(2+\omega\) to \(1+2\omega\) and is a genuine whole-exterior isometry. The face matching at the star uses identical labels on the outer triangles. Hence after deleting tetrahedra 0,5, the surviving tetrahedra are exactly \(1,2,3,4,6,7,8,9\); their old face gluings are unchanged except that \(9\) face \(1\) now glues to \(4\) face \(1\) by \(0123\).

For the norm-seven \(x^3y\) example, first replace the diagonal of direction \(y\) by \(2x+y\) with one tetrahedral layer. This layer is simply an actual quadrilateral collar flip: two bottom triangles meeting across the old diagonal and two top triangles meeting across the other one form the four faces of a tetrahedron. In the true cusp coordinates the two bottom face triples are \((0,-1,\omega)\) and \((\zeta,\omega,0)\), the second obtained by the lattice translation \(\zeta\) of \((0,-1,\omega^2)\); their old common edge is \(\{0,\omega\}\). Number the new tetrahedron 10 with vertices in the order \((0,\omega,-1,\zeta)\) of the quadrilateral. Its two remaining faces have vertices \((\omega,-1,\zeta)\) and \((0,-1,\zeta)\), and their new common edge has slope \(2x+y\). Fold those faces across the preserved edge of direction \(x+y=\zeta\), identifying the first triangle's vertices with \((\zeta,0,-1)\) in the second, respectively. The edge axes are compared by translating the second triangle by \(-1\). The two other slope representatives \(x,2x+y\) then have sum \(3x+y\), by the fold rule with \(a=x+y,b=x\). This is the actual desired filling, and the rest of the original tetrahedra are unchanged. Explicitly, after deleting 0,5 the tetrahedron 10's four faces \(0,1,2,3\) glue respectively to
\[
                    (10,1302),\quad(10,2031),\quad(4,2013),\quad(9,3201).
\]
The first two are inverse pairings; the other two use the inverse on the old neighboring face. Thus the original input slopes are registered in both triangulations before any geometric calculation.

## 2. Exact complete positive structures in the two triangulations

Keep the displayed old vertex labels, and compute ordered shape triples after swapping labels \(0,1\) in each surviving negative old tetrahedron \(6,7,8,9\), and also in tetrahedron 10 when present. These orderings are coherently oriented by the face pairings. For a shape \(u\) use the usual opposite edge-pair ordering \(01/23,02/13,03/12\), with parameters \(u,\ u'=1/(1-u),\ u''=(u-1)/u\). The Euclidean cusp triangle at an ideal vertex has its side opposite the angle of type \(0,1,2\) in the squared relative lengths
\[
                         |1-u|^2,\quad |u|^2,\quad 1 .
\]
Indeed the angle at that triangle vertex is the angle of the corresponding old tetrahedral edge, and the Euclidean law of sines gives these ratios. The side in the tetrahedron's face \(f\) is opposite the angle of its edge joining the cusp vertex to \(f\).

**Eight tetrahedra.** Put \(a=i,\ b=(1+i)/2,\ c=1+i\). In old tetrahedron order \(1,2,3,4,6,7,8,9\) take first shapes
\[
                            a,c,c,b,a,b,b,c.
\]
The edge cycles, computed from the explicit pairings of §1, comprise six with two entries of each shape, one with four \(a\)'s, and one with four \(b\)'s and four \(c\)'s. Independent replay: identify the six local unordered vertex pairs across every face not containing its opposite label, applying the given face permutation; then read shape type in the oriented order specified above. Since \(bc=i\), these edge products are all \(1\), and since their dihedral angles are \(\pi/2,\pi/4,\pi/4\), their angle sums are exactly \(2\pi\). Each cusp triangle is right isosceles. Assign its shortest side length \(2^{e/2}\) at each old tetrahedron vertex \(0,1,2,3\) using these rows, in the same tetrahedron order:
\[
\begin{array}{rrrr}
0&0&0&-1\\
-2&1&-2&0\\
0&0&0&-1\\
-2&0&1&-2\\
0&0&0&-1\\
-2&1&-2&0\\
0&0&0&-1\\
-2&0&1&-2
\end{array}
\]
On a face \(f\) incident to vertex \(j\), add \(1\) to \(e\) exactly when edge \(jf\) has shape \(a\), since the opposite side is then the hypotenuse. Across each of the paired faces the resulting exponents at the corresponding vertices are equal. Thus these are genuine matching compact Euclidean cusp sections, not merely solutions of angle equations.

**Nine tetrahedra.** Let \(t\) be the upper nonreal root of \(2t^3+t+1=0\), put \(B=1/(1-t)\), \(C=(t-1)/t\), and \(w=t^{-4}\). In old tetrahedron order \(1,2,3,4,6,7,8,9,10\), the first shapes are
\[
                          B,t,t,C,B,C,C,t,w.
\]
All three factors of the shape triples associated with \(t\) and \(w\) have argument strictly between \(0\) and \(\pi/2\). For verification let \(r\) be the real cubic root, which is in \((-3/5,-7/12)\) by direct substitution and monotonicity. For \(u=\operatorname{Re}t=-r/2\), \(v=\operatorname{Im}t>0\), this gives \(0.29<u<0.30,\ 0.74<v^2<0.78\) and \(5/6<|t|^2<6/7\). The formulas \(\operatorname{Re}(t^4)=u^4-6u^2v^2+v^4\) and \(\operatorname{Im}(t^4)=4uv(u^2-v^2)\) give \(0<\operatorname{Re}(t^4)<1/4\) and \(\operatorname{Im}(t^4)<0\). Consequently both \(t,w\) lie in the upper half-plane with \(0<\operatorname{Re}u_0<1\) and \(\operatorname{Re}u_0<|u_0|^2\) for \(u_0=t,w\). These are exactly the positivity conditions for the real parts of \(u_0,u_0',u_0''\).

The nine edge products from the specified face pairings consist of six \((tBC)^2\) and the three products
\[
                       t^4 w,\qquad C^4(w')^2,\qquad B^4 w(w'')^2.
\]
They all equal \(1\). For the last two use \(2t(t^2+1)=t-1\), giving
\(t^4-1=(t-1)^2(t+1)/(2t)\), whence \(C^2w'=-1\) and \(B^2w''t^{-2}=1\) (the square alone also suffices). Each edge has degree at most seven, so its strictly positive angles, all less than \(\pi/2\), sum to exactly \(2\pi\) by the edge product equation.

For cusp completeness put \(R=|t|^2\), \(Q=|1-t|^2\). The squared side triples are \((Q,R,1)\), \((R/Q,1/Q,1)\), \((1/R,Q/R,1)\), \((Q^2/R^2,R^{-4},1)\) for first shapes \(t,B,C,w\), respectively. For \(w\), use \(4R^3=2R^2+1=|t+1|^2\), which follows from the real root \(r=-1/(2R)\) and the cubic. At each vertex of each tetrahedron take the common squared scale factor \(R^i Q^j\) multiplying its three entries. The required exponents \((i,j)\), with vertices listed in the old order \(0,1,2,3\) and rows in the tet order above, are
\[
\begin{array}{rrrr}
(0,0)&(0,0)&(0,0)&(-1,0)\\
(-2,1)&(1,-2)&(-2,0)&(0,-1)\\
(0,0)&(0,-1)&(0,-2)&(-1,1)\\
(-1,-1)&(1,-1)&(2,-1)&(-1,2)\\
(0,1)&(0,-1)&(0,0)&(-1,2)\\
(-1,0)&(2,-2)&(-1,1)&(1,-1)\\
(1,-1)&(1,-1)&(1,-1)&(0,-1)\\
(-2,2)&(0,-1)&(1,-1)&(-2,-1)\\
(2,-1)&(2,-1)&(0,1)&(0,1)
\end{array}
\]
Adding a side's two exponents to its row entry gives the same pair on the other side of every glued face at the corresponding vertex. This verifies exact compatible Euclidean cusp sections. In both fillings the tetrahedra are positive, edge holonomies have no scale change, edge angles close to \(2\pi\), and the Euclidean compact cusp sections match. The usual ideal-tetrahedron gluing therefore gives a complete finite-volume hyperbolic metric on the three-cusped manifold obtained by each true topological restoration.
