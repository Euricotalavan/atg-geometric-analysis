# The actual extreme-chamber triple network has an explicit linear exception-incidence budget and degree-eight spherical good vertices

**R640.** Supply the genuine fixed-projection irreducible integral-homology-sphere ramified-unknot marked minimum \((b,t,I)\), \(t>0\), and use the actual signed curvature/deficit notation \(P=8+D,\ D=D_1+D_3+D_M\) of the [actual mod-eight chamber register](poincare-r03-the-actual-extreme-chamber-euler-register-forces-a-mod-eight-curvature-balance-and-recognizes-both-contact-bearing-four-contact-zero-balls.md), exact @13:59:24.183721Z. Form a genuine bipartite multigraph \(\mathcal G\) with one vertex for each actual zero- or full-three-sheet chamber incident to at least one target triple, and one edge for each actual true target triple, joining its actual zero and full-three chamber. Keep parallel edges. Thus every genuine vertex has positive even degree \(T_N\).

Call an actual vertex good if its chamber has a genuinely spherical boundary, misses the lower knot \(K\), and carries exactly eight true triples. Then every good chamber is an actual known ball in the independently known target sphere. Its ordinary inverse is split into three genuine degree-one balls, its actual crease graph is connected with no isolated crease circle, and all its actual original normalized boundary facets are quadrilateral disks. These are true geometric good vertices, not simply vertices assigned a degree in a combinatorial graph.

The number \(e_{\rm bad}\) of actual triple edges with at least one endpoint not good satisfies
\[
\boxed{\quad e_{\rm bad}\le 4b-8+4D-5D_M
                  \le 16b-40.\quad}
\tag{1}
\]
In particular at least \(\max(0,t-16b+40)\) genuine target triples join two such actual branch-free spherical eight-triple chambers. More separately the sum of the degrees of bad full-three vertices is at most \(5D_3\), and that of bad zero vertices is at most \(4b-8-D+5D_1\). The number of good vertices in each part is therefore at least the corresponding nonnegative lower estimate
\[
 \#G_3\ge (t-5D_3)/8,\qquad
 \#G_0\ge (t-4b+8+D-5D_1)/8 .
\tag{2}
\]
The displayed inequalities are necessary numerical registers (negative lower estimates are vacuous); no occurrence, connectedness of the whole network, or bound on \(t\) from \(b\) is asserted.

## 1. Actual vertex and face accounting

The exact chamber theorem identifies the extreme chamber closures as genuine connected embedded compact manifolds with one connected orientable boundary. In the true local transverse triple chart exactly one octant has zero sheets and exactly one has full three sheets. Therefore each actual target triple lies on exactly one boundary of either type, and the same actual triple gives the unique marked edge of \(\mathcal G\). For any such chamber \(N\) its real boundary crease graph has three genuine incident rays at every true triple, hence \(T_N\) is even. At an ordinary high double arc (of type \(k1\)) the unique full-three quadrant continues along the whole open arc, joining at its true endpoints to the actual full-three octants. Thus its two endpoint triples give edges incident to the same full-three vertex. At an ordinary low \(k0\) double arc the same statement holds for the actual zero vertex. It follows that each connected component of the actual triple-bearing target crease graph lies within one component of this genuine bipartite triple-incidence network, interpreted via its triple edges. We do not assume the reverse, since the same chamber may have distinct crease graph components.

Each genuine old high or low normalized face has its unique incident chamber of the relevant extreme type by following its connected smooth face interior. The exact Euler register for that chamber is
\[
                8(1-g_N)=T_N+K_N,\qquad K_N=P_N-D_N,
\]
where \(P_N,D_N\) are its actual assigned positive and negative old-facet curvature sums. This formula uses the real regular neighborhood of its trivalent boundary graph, Euler characteristic \(-T_N/2\), including its actual isolated annular seam neighborhoods of Euler characteristic zero, and the actual normalized old facet pieces glued to it along circles. Every true triple contributes precisely three original facet corner occurrences on that boundary. Thus the formula applies with all genuine isolated additions and arbitrary genuine facet genera already normalized on the old sphere. The assignments of the old high facets are disjoint, their deficits summing to \(D_3\); assignments of the low ones are disjoint, their deficits summing to \(D_1\), and all positive curvature belongs to low faces, summing to \(P\).

## 2. High and zero bad incidence bounds

Every full-three chamber is branch-free: at a branch value the genuine ramified preimage belongs to the interior of \(B\), leaving at most one ordinary \(C\)-germ in its real small neighborhood. Every incident high face is therefore branch-free and nonpositive in curvature by the old disk theorem; \(P_N=0,\ K_N=-D_N\), and its negative deficit is even (the actual old corner/contact parity gives even corner count). If \(g_N\ge1\), the Euler formula implies \(T_N\le D_N\). If \(g_N=0\), it gives \(T_N=8+D_N\), making the vertex good precisely when \(D_N=0\). A bad spherical high vertex therefore has even \(D_N\ge2\), and \(T_N=8+D_N\le5D_N\). Summing both cases over the disjoint old high-facet assignments bounds the sum of bad high vertex degrees by \(5D_3\).

For the low side first collect all actual zero chambers whose boundaries have nonzero singleton contacts, including any with \(T_N=0\). Every singleton projected value is the genuine unique transverse ordinary old boundary point at a branch value, and the local low face has unique zero-side chamber. Thus each is assigned to exactly one genuine zero boundary; on each actual closed embedded oriented boundary the transverse lower knot crosses in cancelling pairs, so a contact-bearing chamber has at least two geometric contacts. Their number \(C_0\) is at most \(b/2\). Every positive old curvature contribution comes from a true branch-bearing old low disk, hence is on a contact-bearing zero boundary. Write \(D_{\mathrm{ct}}\) for the actual total low deficit on those boundaries. Summing the Euler formula on those chambers gives
\[
 \sum_{\mathrm{ct}}T_N
 \le 8C_0-P+D_{\mathrm{ct}}
 \le4b-8-D+D_{\mathrm{ct}} .
\]
All these vertices with positive degree are counted bad. This bound uses no assertion that their interior arcs trivialize or that they have spherical boundary.

Since the actual sum of old curvature is eight, \(P>0\), and hence the genuine contact count \(b>0\). A contact-free zero boundary misses \(K\); because \(K\) is connected, if its chamber interior met \(K\), the whole knot would be contained in that one chamber. This contradicts the existence of an actual singleton contact on some extreme boundary: an open complementary chamber contains no old boundary image point. Thus that compact contact-free zero chamber is genuinely branch-free. Its incident low facets have no positive curvature and have even deficits, by the actual old disk minimum and corner parity. The preceding high-side argument now applies verbatim: a positive-genus contact-free zero vertex has \(T_N\le D_N\), and a bad spherical one \(T_N\le5D_N\). Summing their true deficits gives the bound \(5(D_1-D_{\mathrm{ct}})\). Combining the two estimates bounds the sum of bad zero degrees by
\[
 4b-8-D+D_{\mathrm{ct}}+5(D_1-D_{\mathrm{ct}})
 \le4b-8-D+5D_1 .
\]
Every bad edge is counted in at least one of the two bad-degree sums; edges doubly bad are not assumed disjoint. Thus
\[
 e_{\rm bad}\le5D_3+4b-8-D+5D_1
               =4b-8+4D-5D_M .
\]
The general actual curvature-cost inequality \(D\le3b-8\) proves (1), and subtracting the two bad-degree bounds from the full degree sums \(t\) on each part gives (2).

## 3. Actual good spherical chamber structure

For a good vertex the embedded boundary sphere in the known target proves the compact actual chamber is a known ball by Schoenflies. It misses the lower branch knot, so its genuine full ordinary inverse splits into three degree-one known balls. The [actual spherical branch-free chamber contact theorem](poincare-r03-every-actual-branch-free-embedded-spherical-chamber-with-triples-has-only-disk-contacts-and-at-least-eight-triples-regardless-of-count.md), exact @13:09:56.150788Z, applies at the same genuine minimum to this actual single-sector boundary: it gives that every true connected old contact-face component in those balls is a disk, and the true target crease graph is connected, with no isolated circles. Each original extreme facet is precisely one of these actual ordinary-section contact components: different adjacent actual sheet germs are distinct, and at a true triple the three different selected germs occupy the three actual walls. Consequently all its genuine original normalized facets are disks. Its degree is eight and its assigned deficit is zero by the Euler formula, since it is branch-free and spherical. Each such actual disk is branch-free and has at least four genuine corners at the actual minimum, so zero total deficit forces exactly four on every one of them. This is the asserted genuine local degree-eight chamber shape. No assumption that a given pair of these chambers shares all eight vertices, or that their ordinary inverse contact lenses admit a physical move, is made by the global edge count. \(\square\)
