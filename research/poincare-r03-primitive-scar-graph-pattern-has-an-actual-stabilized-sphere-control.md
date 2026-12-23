# An actual stabilized sphere realizes the primitive scar graph pattern

This marked control shows why the fixed-carrier residual overlap data do not by themselves obstruct trivial closed group. It is not a strong splitting: the actual missing disk is primitive in the opposite handlebody, and the stabilization is exhibited directly. No sphere-splitting recognition is used to infer that fact.

## 1. Literal genus-one scar and the two handlebody markings

Use the oriented labelled graph on vertices \(0,1,\ldots,6\) with the nine positive directed edges, in this order,
\[
 (0,a,1),(1,a,2),(2,a,3),(3,b,2),(2,b,3),
 (3,a,4),(4,a,5),(5,b,6),(6,b,0).
\]
There are two directed Euler tours: the displayed order \(0,1,\ldots,8\) of the edges and the order \(2,5,6,7,8,0,1,4,3\). Both read \(p=a^3b^2a^2b^2\). Orient the two boundary tours as the first tour and the inverse of the second. The chosen turns define an actual ribbon structure on this graph: vertices \(2,3\) have valence four, and the two positive tours take opposite matchings of the two incoming to the two outgoing halfedges at both vertices; the others have the unique valence-two order. Equivalently, the alternating union of the positive turn matching on one tour with the reverse turns of the other forms one cyclic link at each vertex. Thus the oriented thickening is a connected genus-one surface \(S\) with exactly two boundary circles, since the graph has rank three and the specified boundary cycles exhaust all its oriented sides once. Collapse disks and bands to the graph to obtain its actual immersed map to the \(a,b\) rose.

Join its two rims by an actual annulus, matching the identical positive word \(p\) through all nine phases. As the boundary orientation of the second tour was reversed, this produces a closed oriented genus-two surface \(\Sigma\). Extend the rose map over the annulus by the common rim tape. The permutation on edges matching crossings of each fixed named midpoint has a single orbit for each label: on the five \(a\)-positions it is one 5-cycle, and on the four \(b\)-positions one 4-cycle. Therefore the full midpoint inverse images are exactly two actual disjoint simple circles. Their classes are independent: the induced free map is onto, since the new marked connector is \(a^2\) in the specified spanning-tree stems and one checks the resulting folded subgroup core is the entire \(a,b\) rose (alternatively from the generators below). The pullbacks of the two dual integral rose edge classes are independent and Poincaré dual to the two circles. They make a complete connected disk system for a genuine handlebody \(B\) on \(\Sigma\), and the geometric B marking is exactly the displayed rose map: cutting along these circles gives the connected planar surface that maps into the midpoint-cut rose, a contractible star.

For the A system retain the joined scar rim \(p\), and choose the omitted meridian \(\delta\) as the actual simple graph cycle of the first chord with the spanning tree specified below. Its capped torus class is nonzero, so cutting \(S\) along it is connected. Thus \(p,\delta\) are a genuine complete \(A\)-system on \(\Sigma\).

## 2. Actual words, primitive A winding, and genuine destabilization

Use base vertex 0 and the tree with successive vertex path labels
\[
  t_0=1,\quad t_1=a,\quad t_6=b^{-1},\quad
  t_2=a^2,\quad t_5=b^{-2},\quad t_3=a^3,\quad
  t_4=b^{-2}a^{-1}.
\]
The positive chords are \(3\xrightarrow{b}2,\ 2\xrightarrow{b}3,\ 3\xrightarrow{a}4\). Their based graph basis \((e_1,e_2,e_3)\) is read in the B group as
\[
          a^3ba^{-2},\qquad a^2ba^{-3},\qquad a^5b^2 .
\]
Here and in the following homology formula, \(e_i\) also denotes the corresponding marked graph class. The retained \(p\)-rim class is \(e_1+e_2+e_3\); the actual two-edge \(b^2\) loop on vertices 2 and 3 is simple in the thickened graph and has class \(e_1+e_2\). The capped torus quotient by the rim is free on \(e_1,e_2\). Thus this actual circle \(\lambda\) has algebraic intersection of absolute value one with \(\delta=e_1\) there, which is exactly its primitive winding in the actual A solid torus cut along the retained \(p\) disk. Its B winding is two with primitive root \(b\).

But the omitted \(\delta\) itself is primitively represented in B: \(a^3ba^{-2}\) is conjugate to \(ab\), which is primitive. The actual primitive-disk criterion gives a genuine B disk intersecting \(\delta\) once, so this original genus-two splitting destabilizes. Also the displayed closed group \(F(a,b)/\langle\langle p,a^3ba^{-2}\rangle\rangle\) is literally trivial: the second relation gives \(b=a^{-1}\), and \(p\) then becomes \(a\). The actual resulting genus-one splitting with trivial group has meridian determinant one, hence the manifold is \(S^3\). The original \(\Phi\) is onto by the elementary Heegaard pushout/product criterion, or by observing that \(\beta(\ker\alpha)\) is the normal closure of the two A disk images just shown to be the whole \(F_B\).

## 3. Fixed-carrier graph pattern and its scope

The graph is already folded in the displayed labels. The off-diagonal product has precisely two nine-vertex rank-one components exchanged by swap (the ordered original rims) and one ten-vertex swap-invariant rank-one component (the \(b^2\) period); all others are trees. The exact [finite subgroup graph runner](poincare-r03-fixed-scar-folded-graph-finite-tests.js) checks these counts and the absence of higher-exponent returns. Thus the scar realizes the small-overlap primitive case at the level of the actual ribbon, its exact surface relation, the opposite free marking, and the simply connected closed presentation. The separate actual primitive meridian certifies failure of strong irreducibility. This control neither contradicts any strong-splitting theorem nor shows that every other abstract residual ribbon yields such a dual disk.
