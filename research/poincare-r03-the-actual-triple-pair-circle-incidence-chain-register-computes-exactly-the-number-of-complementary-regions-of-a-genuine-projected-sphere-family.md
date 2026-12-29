# The actual triple/pair-circle incidence chain register computes exactly the number of complementary regions of a genuine projected sphere family

**R728 exact finite refinement of @10:25:56.699695Z15224B.** Supply just its true finite generic immersed sphere image hypotheses: \(S=\bigsqcup_{j=1}^s S_j^2\) is the actual physical sphere boundary family disjoint from real ramification in a genuine simple-threefold projection onto the known lower S³; \(P=p(S)\) is its actual compact image, with genuine transverse pair and triple strata of the supplied finite tame compatible cell chart. As in that note \({\cal D}\) is the genuine compact unordered pair locus, a disjoint family of d actual circles; \({\cal T}\) is the genuine unordered triple locus of t points. These are distinct preimages in each actual fiber, not a pair/triple count on abstract projected vertices. Each genuine triple has three distinct unordered pairs in \({\cal D}\), though some of those pair *points* may lie on the same pair circle. Work over the field F₂.

Define an incidence linear map
\[
 L:\mathbf F_2^d\longrightarrow\mathbf F_2^s
\]
whose column for an actual pair circle is the sum of the two physical sphere indices of its actual preimages (zero for a pair circle whose two preimages are on the same physical sphere). The two indices as an unordered pair are constant along the connected circle. Define
\[
 C:\mathbf F_2^t\longrightarrow\mathbf F_2^d
\]
whose column at a genuine triple point is the sum of its three pair-circle basis elements, using the actual three pair occurrences with multiplicity, so repeated pair-circle indices are counted modulo two, not discarded before adding. Then \(LC=0\). Write \(c=|\pi_0(P)|\) and \(r=|\pi_0(S^3\setminus P)|\). There are natural mod-two identifications and equalities
\[
 H_1(P;\mathbf F_2)\cong \ker L/\operatorname{im} C,\qquad
 \beta_1(P)=d-s+c-\operatorname{rank}C,
\]
\[
 r=1+s+t+d-\operatorname{rank}C .
\]
In particular the actual count improvement \(\operatorname{rank}C\) may replace the earlier upper bound by an exact region count. For the separate genuine R728 common-moving wall-graph knotification theorem, **when its additional hypotheses hold**, one obtains
\[
 b_{\rm new}\le b_{\rm old}+2(n-1)\bigl(6(1+s+t+d-\operatorname{rank}C)-1\bigr)
\]
with the same scopes there. No claim that these incidence data determine actual chamber monodromy, frame-cover connectivity, or shortest path weights, and no arbitrary source or uniform b-only bound.

## 1. The actual finite cell chain resolution

Take a simultaneous finite cell subdivision of the real embedded subset P subordinate to its actual ordinary lower sheet coordinate charts, true double/triple loci and singleton contact charts. Every cell and its closure can be chosen sufficiently small for its indicated preimage sheet patches, refining the compatible finite chart of @10:25:56. This is available because S is compact and p is locally a homeomorphism at every point of S. In particular, near any actual value of \(P\cap K\), the only possible preimage on S is its genuine singleton point, and a small whole lower branch chart has every other moving preimage disjoint from S: compactness and the genuine ramified endpoint neighborhoods disjoint from S give this separation. Outside those singleton charts use the genuine finite ordinary covering charts. Thus along all actual cell closures the indicated sheet cells extend by their true actual local charts; there is no coalescence of distinct physical surface preimages. Equivalently one may triangulate simultaneously the actual real image, the distinct actual surface preimages, and their ordinary pair and triple loci. In particular the genuine unordered pair and triple cells projecting to one open cell are canonically indexed by the corresponding unordered subsets of its physical sheet preimages; around a global double circle there may be nontrivial transport of the ordering, which causes no problem for an unordered mod-two chain.

In cellular chains over F₂ write \(C_*(S),C_*(P),C_*({\cal D}),C_*({\cal T})\) for these actual complexes. There are cellular chain maps:
- \(C_*({\cal T})\to C_*({\cal D})\), sending a triple cell to the sum of its three pair cells;
- \(C_*({\cal D})\to C_*(S)\), sending a pair cell to the sum of its two preimage cells;
- \(C_*(S)\to C_*(P)\), sending a preimage cell to its actual image cell.

They commute with cellular boundary because along each cell incidence we use precisely the corresponding genuine sheet continuation: applying a sheet, pair or triple identification and then taking its indicated face gives the same actual face occurrence as taking that face first. At a triple value the three pair continuations are separate physical pair points, not a single collapsed line; the ordinary actual pair locus cell boundary uses the relevant pair. Coefficients are mod two so neither coordinate-order reversals nor cell orientation choices alter these chain maps. The same statement follows directly by taking a small simplicial subdivision and these sheetwise cellular maps. 

For each actual open cell \(\sigma\) of P with m distinct physical preimages, \(1\le m\le3\), the direct summand in its dimension of the chain maps is the augmented simplicial chain sequence of the simplex on those m actual distinct preimages:
\[
 0\ \longrightarrow\mathbf F_2^{\binom m3}
 \ \longrightarrow\mathbf F_2^{\binom m2}
 \ \longrightarrow\mathbf F_2^{m}
 \ \longrightarrow\mathbf F_2\longrightarrow0.
\]
Here a triangle maps to its three edges, an edge to its two endpoints, an endpoint to the augmentation 1. The sequence is exact for m=1 (last map is isomorphism), m=2 (one pair gives the kernel of sum), and m=3 (the three pair columns span the sum-zero vertex subspace, with their sole kernel the sum of all three pairs; the triangle map injects). Taking the direct sum over actual cells proves the exact sequence of chain complexes
\[
 0\to C_*({\cal T})\to C_*({\cal D})\to C_*(S)\to C_*(P)\to0.
\]
This is a degreewise statement about the actual finite physical quotient, not an assumption that an abstract incidence diagram is a faithful immersion. Orientability of any ordered-pair loop is unnecessary here, because the maps use unordered subset sums.

## 2. The homology calculation and exact chamber count

Let \(I_*=\operatorname{im}(C_*({\cal D})\to C_*(S))\), a genuine subchain complex by the chain calculation. The displayed resolution yields two short exact sequences of chain complexes
\[
 0\to C_*({\cal T})\to C_*({\cal D})\to I_*\to0,\qquad
 0\to I_*\to C_*(S)\to C_*(P)\to0 .
\]
In the first sequence's long exact homology chain, \(H_{-1}({\cal T})=0\) (ordinary, not augmented homology). Therefore
\[
 H_0(I_*)\cong H_0({\cal D})/\operatorname{im}(H_0({\cal T})\to H_0({\cal D})).
\]
The true pair components and triple points give the indicated canonical basis of these two H₀ groups, so \(H_0(I_*)\cong\mathbf F_2^d/\operatorname{im}C\) exactly. Even when two of the three pair points at a triple are in the same pair circle this map correctly counts the repeated occurrence and reduces it modulo two. In the second sequence \(H_1(S)=0\) since every physical component is a sphere. Thus its long exact homology chain identifies
\[
 H_1(P)\ \cong\ \ker(H_0(I_*)\to H_0(S)).
\]
The map here sends a genuine pair component to its two physical sphere indices, as in the definition of L, and is well-defined on the quotient because every triple has each of its three preimage points occurring twice in that sum, giving \(LC=0\). This proves \(H_1(P)\cong\ker L/\operatorname{im}C\), including repeated source sphere indices and genuine pair-circle monodromy. No extra first-homology generator is being counted from a possible ordering exchange of a pair circle.

The rank of L is precisely \(s-c\): the graph with the genuine physical sphere components as vertices and the d actual pair-circle edges has exactly c connected components. Indeed the real sphere images are connected, and any intersection of two of them has a genuine unordered pair of their two physical preimages, including at triple points; no additional connectivity relation is needed. Over F₂ its incidence matrix is L, including zero columns for loops. Each connected component's columns span the sum-zero subspace on its vertices by a spanning tree; thus rank \(s-c\) follows. Consequently
\[
 \beta_1(P)=d-s+c-\operatorname{rank}C .
\]

By the actual degreewise Euler identity already established in @10:25:56 (or by the same exact chain resolution), \(\chi(P)=\chi(S)-\chi({\cal D})+\chi({\cal T})=2s+t\), since the genuine pair locus is a union of circles. The finite actual image has dimension two, so
\[
 \beta_2(P)=2s+t-c+\beta_1(P)=s+t+d-\operatorname{rank}C .
\]
The actual P is compact locally contractible in the known S³, so ordinary Alexander duality over F₂ gives \(r-1=\beta_2(P)\). This yields the stated exact complementary-region count. It refines the previously proved finite bound without having to classify how each real pair circle meets the triple values; those incidence occurrences themselves determine C.

Finally, only if the separate genuine marked whole-source wall-graph hypotheses of @10:19:39.594398Z16694B and @10:19:44.562217Z19873B hold, the earlier actual frame-cover comparison in @10:25:56 gives at most \(6r\) actual chamber vertices and the resulting indicated spanning-tree cost bound. Substituting this exact r proves the displayed refinement, with the same actual endpoint-chart restrictions and same possible positive contact growth. The finite pair/triple incidence maps by themselves contain no lower branch transport, so they do not give the exact minimum number of actual frame-wall crossings or force a zero-charge path. QED, independent hostile review requested.