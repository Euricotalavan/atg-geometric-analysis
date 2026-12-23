# Two actual four-cusp charts for genus-two twelve-hit separating filling pairs

Let \(a,b\) be genuine opposite separating meridian rims of an actual genus-two Heegaard splitting. Suppose they form a filling pair in minimal position with exactly twelve intersections. Cut both original handlebodies on their named disks and omit the four genuine solid-torus cores as in the eight-hit chart. The actual retained four-cusp exterior, with its two opposing small compressionbodies and true geometric cusp bases, has at most the two ribbon types below. The distinction names intrinsic arc-profile types of the supplied rims, not an assertion that the unmarked exteriors of the two types are nonhomeomorphic. Both retained charts can be built by the specified actual ribbons and solid-torus-product attachments; no original homology-sphere or simply-connected filling is implied.

## 1. Exhausting the genuine half charts and phases

Cut the actual \(a\) into its two once-holed tori \(U,V\). In each there are six genuine essential proper \(b\)-arcs; a boundary-parallel innermost return would be a real bigon. Any two nonparallel essential arcs in a once-holed torus cut it into a disk: cut the first to an annulus; the second must span that annulus, since a return arc bounds a disk there and would have been parallel to the first or boundary-parallel. In particular each half must have at least two distinct parallel classes, or it would not have disk complementary regions. A third nonparallel arc, if present, has its endpoints alternating with each of the first two, so the three ends occur in cyclic order \(A,B,C,A,B,C\) after naming the types. The actual two disks when one takes one arc of each then have three arc intervals each. No fourth type is possible: after cutting to the two triangular disks, an additional proper arc is parallel to an existing side or a boundary return. These statements can also be seen directly in the actual four-sided disk after the first two cuts: an essential new third crossing joins opposite rim intervals, and cutting it gives the two triangles.

For two types, the dual disk graph on one representative of each is one vertex with two loops; adding parallel copies subdivides the corresponding loop by each intervening actual parallelism disk. A half of the original diagram has bipartite dual graph because \(b\) separates, so each loop has even length. Six actual edges therefore give the two multiplicities \(2,4\), type \(L\). For three types the initial dual graph is a theta: the two complementary triangles have degree three, and no edge can be a bridge, because cutting on any single essential proper arc leaves the actual once-holed torus connected. Parallel copies subdivide the three theta branches by their intervening genuine disk faces. The three path lengths have the same parity by bipartiteness and sum to six, so all are even and all equal two, type \(T\). For both types every face is a disk, exactly as also required by the filling hypothesis.

Number actual endpoints \(0,\ldots,11\) around either boundary in its own orientation. The above two orders, with opposite order at the two ends of each parallel strip, give the actual pairings
\[
 L=(7,6,11,10,9,8,1,0,5,4,3,2),\qquad
 T=(7,6,9,8,11,10,1,0,3,2,5,4).
\]
For \(L\) the first consecutive bank blocks are \(A^2,B^4\) followed by the opposite banks \(A^2,B^4\). For \(T\) the first blocks are \(A^2,B^2,C^2\) followed by the corresponding opposite banks. The true gluing across \(a\) must be \(j\mapsto\rho-j\) for one of twelve boundary phases \(\rho\); this enumerates all order-preserving or order-reversing choices after using the two actual positive boundary orientations, since the orientable gluing reverses those orientations.

With \(P_U,P_V\) the named pairings, the two genuine arc transitions in the common \(U\) labels are \(P_U(j)\) and \(\rho-P_V(\rho-j)\), all modulo twelve. The components of \(b\) are exactly the alternating cycles of their union, counting distinct physical arcs even if two edges have equal endpoints. The following table gives the component counts in phase order \(0,\ldots,11\):
\[
\begin{array}{c|rrrrrrrrrrrr}
L,L&1&6&1&2&5&2&1&6&1&2&5&2\\
L,T&3&4&3&4&3&4&3&4&3&4&3&4\\
T,L&3&4&3&4&3&4&3&4&3&4&3&4\\
T,T&1&6&1&6&1&6&1&6&1&6&1&6 .
\end{array}
\]
For independent replay: start at the least unused index, mark it, mark its \(P_U\)-partner, advance from that partner by \(\rho-P_V(\rho-j)\), and repeat until the visited set closes; then start the next component at the least unused index. This visits every actual component once. Each allowed single cycle truly separates: both same-side disk colorings alternate along the actual old boundary intervals and can be matched under the given gluing by switching both colors on one half. The resulting \(b\) has two distinct adjacent colors along all its arcs. Both classes occur, and a single embedded circle has at most two complementary components on a connected surface. Thus this is the true separator, not a graph proxy for a nonseparating curve.

For \(L,L\), the rotation by six in either half preserves its actual strips, so it suffices to compare phases zero and two. Reflection \(j\mapsto1-j\) of **both** halves preserves their pairings, reverses their boundary orientations, and sends phase \(\rho\) to \(2-\rho\). For \(T,T\) the rotation by two in one half preserves its actual strips and changes phase by two. These actual maps of the arc and boundary diagrams extend across the actual faces, which are disks with precisely the registered edges, and then across the real small compressionbodies by their product collars and named meridian 2-handles. This proves the two phase-zero normalizations up to unoriented homeomorphism with retained pieces carried to retained pieces. No restoration meridian is changed independently.

## 2. Actual attaching words and simultaneous torus markings

Write \(I_j\) for the true \(a\)-interval from \(j\) to \(j+1\) in the common physical phase-zero labeling. In each \(U,V\) use its actual first and last basic arc types as capped geometric basis \((x,y)\), \((u,v)\), orienting their closures from first bank to opposite bank in its own labels. For \(L\) these are respectively its double type and its quadruple type. For \(T\) the middle type is \(xy\), respectively \(uv\): for example the disk with rim intervals \((1,9,5)\) has positively directed arc labels \(B,C^{-1},A^{-1}\), giving \(B=AC\) after the real cap. This also shows the first and last types are a true basis, as their uncapped proper arcs have nonparallel alternating ends.

In \(L,L\) the true oriented \(b\)-visits are
\[
 0,7,4,9,2,11,6,1,10,3,8,5,0;
\]
in \(T,T\) they are
\[
 0,7,2,9,4,11,6,1,8,3,10,5,0.
\]
The attaching words are read on the actual first compressionbody, whose two marked torus groups form their free product. The relations of the true exteriors are as follows, in each case in addition to \([x,y]=[u,v]=1\):
\[
\begin{array}{c|l}
 L,L&x(vy)^2u=u(yv)^2x\\
 T,T&xv(xy)(uv)yu=uy(uv)(xy)vx .
\end{array}
\]
For example the first positive halves of the real visit words are respectively \(x,v,y,v,y,u\) and \(x,v,xy,uv,y,u\); the following intervals are the inverses of those same ordered types. Van Kampen attaches the actual \(b\)-handle, with the remaining two torus products adding no group relation.

For clarity, the registered complementary disks in a half of type \(L\) are the cyclic interval lists
\[
 (0,6),\quad(1,11,7,5),\quad(2,10),\quad(3,9),\quad(4,8),
\]
and for type \(T\) they are
\[
 (0,6),\quad(1,9,5),\quad(2,8),\quad(3,11,7),\quad(4,10).
\]
They follow the actual boundary walk \(j\mapsto P(j+1)\). Across the old collar, \(I_j\) joins the indicated \(U\)-face to the \(V\)-face having its own index \(-j-1\). The even intervals form one \(b\)-side \(W\) and the odd intervals form its opposite \(W'\). For \(L\), the dual cycles in \(W\) have interval edge sets \(\{0,6\},\{2,4,8,10\}\); in \(W'\) they are \(\{5,11\},\{1,3,7,9\}\). For \(T\), the theta paths in \(W\) have sets \(\{0,6\},\{2,8\},\{4,10\}\); in \(W'\) they are \(\{1,7\},\{3,9\},\{5,11\}\). These connected physical gluings recover the two actual once-holed tori from the chosen real disk faces and give an independent check that, with \(a,b\) exchanged, their true half types are again \(L,L\) or \(T,T\) respectively.

Choose actual \(W\)-basis \((q,p)\) from the negative of the \(I_0\) cap closure and the positive \(I_2\) closure. Choose actual \(W'\)-basis \((r,s)\) as follows: \(I_1\) and the negative of \(I_5\) for \(L\), and \(I_1,I_3\) for \(T\). Here the increasing-\(j\) intervals use the same actual \(b\)-cap and common basepoint \(0\), as in the [eight-hit basing lemma](poincare-r03-genus-two-eight-hit-exterior-has-one-marked-four-cusp-presentation.md), §2. They use two distinct parallel types, so each pair is the full integral basis of its genuine capped torus. The true group words are
\[
\begin{array}{c|cc|cc}
 &q&p&r&s\\\hline
 L,L&u(yv)^2&xvu^{-1}&ux^{-1}y&x(vy)^2\\
 T,T&uy(uv)(xy)v&xu^{-1}y^{-1}u^{-1}&uy(uv)y&ux^{-1}v^{-1}x^{-1}.
\end{array}
\]
To check the table, for \(p_j\) take the indicated true prefix of \(b\) to \(j\), closed via the actual \(a\)-cap stems. The \(I_j\) closure with the common \(b\)-cap stem is \(p_jp_{j+1}^{-1}\). One may use the inverse suffix instead of the prefix by the actual full \(b\)-relation. For \(L\) use \(p_0=1,p_1=u(yv)^2,p_2=xvyv,p_3=uyv,p_5=u,p_6=x(vy)^2u\). For \(T\) use \(p_0=1,p_1=uy(uv)(xy)v,p_2=xv,p_3=uy(uv),p_4=xv(xy)(uv)\). These give the displayed four words directly using just the two respective torus commutations. In particular the true cusp group table does not take independent conjugations for the two slopes of a port.

The actual retained exteriors are finite-volume hyperbolic, by the same compact-distance hyperbolization as for the [actual eight-hit chart](poincare-r03-actual-sphere-eight-hit-hyperbolic-link-exterior-has-strong-retained-and-stabilized-original-levels.md), §2: each actual opposing toral compressionbody has only its own separating disk up to isotopy, and the two real rims fill. These are exact descriptions of the two possible retained charts, not recognition of their arbitrary closed restorations or a guarantee of a twelve-hit pair in a general splitting.
