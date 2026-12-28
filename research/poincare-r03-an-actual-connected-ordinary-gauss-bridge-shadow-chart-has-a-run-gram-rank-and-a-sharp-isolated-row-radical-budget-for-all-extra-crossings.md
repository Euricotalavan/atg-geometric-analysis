# An actual connected ordinary Gauss bridge-shadow chart has a run Gram rank and a sharp isolated-row radical budget for all extra crossings

**R670 — portable actual characteristic-two obstruction in any supplied marked bridge chart.** Supply a genuine \(b\)-bridge shadow chart of one literal connected lower knot in the known sphere, \(b\ge3\), with its actual two jointly disjoint same-bank shadow systems, their true paired endpoint marks, and \(c\) actual ordinary transverse opposite-bank interior crossings. Let \(n=2b\). Suppose each consecutive pair of shadows in the literal knot endpoint cycle has at least one ordinary crossing, and the ordinary full Gauss interlacement graph of its \(c\) crossing labels is connected. In an actual simple-threefold upper chart without a directly stabilizing opposing meridian pair, the first condition was independently proved in @02:49:26.003582Z; here it is simply a hypothesis about the actual lower chart. Write \(k=c-n\).

Choose one actual designated crossing per adjacent pair, using the actual shortest parameter interval about their shared true endpoint, exactly as in @05:01:11.481234Z §2. Let \(D\) be their actual designated interlacement graph. It is a spanning subgraph of the ordinary \(n\)-cycle, with one edge at each true reversed-shadow ordering, as specified below. If \(D\) is not the full \(n\)-cycle, let \(R\) be its number of edges, \(r_2\) its number of nontrivial path components with at least two edges, and \(i\) its number of isolated vertices. The actual extra-crossing masks form a ten-or-\(n\)-row incidence array \(A\) over \(\mathbb F_2\) as below. Write \(q\) for the actual rank of its subarray on the isolated designated vertices. Then
\[
 \boxed{\quad k\ \ge\ \operatorname{rank}(AA^{\mathsf T})+2q
         \ \ge\ R-r_2+2q
         \ \ge\ R-r_2+2\left\lceil\frac i2\right\rceil.\quad}        \tag{1}
\]
In addition for every actual designated graph component \(C\), the number of designated-to-extra interlacement edges at \(C\) is an even integer of at least two. If \(D\) is the full \(n\)-cycle then \(k\ge n-4\). These inequalities are exact necessary conditions for the genuinely supplied connected marked diagram. They do not assert realizability or a sufficient upper disk stabilization or source recognition theorem.

In particular for every such genuinely connected chart,
\[
                              k\ge \lceil n/3\rceil.
\tag{2}
\]
The actual run-dependent bound (1) is generally much stronger than this coarse universal consequence. It applies at every crossing budget without a signed-meridian matrix, an actual lower coloring, either slit-graph bridgelessness condition, or any computational enumeration.

## 1. Actual marked short intervals, three slot masks and isolated-row column support

Index the true alternating shadow cycle \(a_0,\ldots,a_{n-1}\), with literal endpoints \(e_j\) between \(a_{j-1}\) and \(a_j\) and oriented parameter running from \(e_j\) to \(e_{j+1}\) along \(a_j\). All indices are cyclic. For each \(j\) select a genuine ordinary crossing \(x_j\) of \(a_{j-1},a_j\) minimizing the actual number of ordinary crossing visits strictly within its short parameter interval \(I_j\) about \(e_j\). This actual interval is a terminal subinterval of \(a_{j-1}\), the true endpoint \(e_j\), and an initial subinterval of \(a_j\). The endpoints of \(I_j\) are precisely the two actual visits of \(x_j\). The \(n\) designated crossings are distinct: their genuine shadow pairs are distinct because \(n\ge6\).

On \(a_j\) the two actual designated visits are \(x_j,x_{j+1}\), which may come in either order. Set \(g_j=0\) when the true order along this oriented shadow is \(x_j,x_{j+1}\), and \(g_j=1\) when it is the reverse. Only consecutive designated short intervals can intersect on the real parameter circle, since their actual shadows otherwise differ disjointly. If they share an actual shadow, their actual chords interlace precisely when these two designated visits are reversed: \(x_{j+1}\) lies inside \(I_j\) and \(x_j\) lies inside \(I_{j+1}\). Thus \(D\), the ordinary interlacement graph induced by the designated labels, is the ordinary cycle with edge \((j,j+1)\) exactly when \(g_j=1\), and with none of the other edges. This is a genuine cyclic mark register, not a graph chosen abstractly by an algorithm.

For each true extra crossing \(y\), its two actual visits occur in the two indicated opposite-bank actual shadows. A visit along \(a_j\) is either before both designated visits, between them, or after both. Its membership set in the actual short \(I\)'s is respectively
\[
       \{j\},\qquad
       \begin{cases}
          \varnothing&g_j=0,\\
          \{j,j+1\}&g_j=1,
       \end{cases}
       \qquad \{j+1\}.
\tag{3}
\]
Indeed \(I_j\) includes exactly the actual initial shadow interval before \(x_j\), and \(I_{j+1}\) exactly the terminal interval after \(x_{j+1}\). There are no other containing designated intervals for this actual visit. If the two genuine visits of \(y\) lay in one common \(I_j\), they would lie on \(a_{j-1},a_j\) by the opposite-bank condition, and determine a strictly contained shorter crossing interval about their true shared mark. That would have strictly fewer visits than the chosen \(I_j\) (the visits of \(y\) are interior to \(I_j\) and endpoints of that shorter interval). This contradicts the genuine minimizing choice. In particular their membership sets are disjoint. A designated chord interlaces an extra chord exactly when one of those extra visits lies inside its actual short distinguished parameter interval. Thus the corresponding actual extra-neighbor mask \(m_y\in\mathbb F_2^n\) is the XOR, here also the disjoint union, of their two literal visit memberships.

There is an important additional restriction on the isolated vertices of \(D\). In (3) a membership set of size two consists of an adjacent joined pair of vertices of \(D\), so neither is isolated in \(D\). A singleton membership can contain at most one isolated vertex. The empty membership contains none. Consequently **every actual column \(m_y\) contains at most two isolated designated vertices**: there are just two actual visits of that crossing. If it contains two, they are distinct actual isolated vertices contributed in its two disjoint membership sets. This is an actual geometric column-support bound, independent of all other ordinary interlacements or of any sheet marking.

The matrix \(A\in M_{n,k}(\mathbb F_2)\) has precisely those \(m_y\) as its \(k\) columns, one for every distinct actual extra crossing. In particular identical binary columns coming from different actual crossings are still different columns and must not be deleted.

## 2. True spherical parity and the path-block Gram rank

For an actual immersed parameter circle in the sphere with only genuine transverse ordinary double points, its ordinary Gauss interlacement graph has even degree at every crossing. One way to see this is to cut the real parameter into its two complementary arcs at the two occurrences of one actual crossing. Near that crossing their two pairs of endpoint rays are adjacent, so each of those arcs can be closed by a genuine small smoothing, disjoint at that crossing. The two resulting genuine closed curves (allowing self-intersections) have actual mod-two algebraic intersection number zero in the known sphere since \(H_1(S^2;\mathbb F_2)=0\). Their other mutual crossings are exactly the ordinary crossings that interlace the selected chord, each counted once. This proves the even-degree assertion.

Likewise a pair of distinct noninterlacing chords has an even common-neighbor count: choose a disjoint pair of their genuine parameter subintervals at their respective visits, close each locally in a small actual crossing chart as above, and count transverse intersections modulo two. A third label contributes precisely when it has one visit in each of the two disjoint intervals, which is precisely a common interlacer. In the nested case choose the complementary interval for the outer of the two nonalternating chords, so the intervals are disjoint; membership parity for interlacement is unchanged by that choice. Their actual two small smoothing charts are disjoint and do not meet the other chosen parameter arc because the two chords do not interlace and the actual endpoints of both chords belong to their own chosen subintervals. Thus the same genuine spherical mod-two intersection pairing gives the parity. These are the actual Gauss necessities underlying @04:10:27.878372Z and @05:01:11.481234Z; they do not require their particular small crossing budgets.

Let \(M\) denote the full symmetric zero-diagonal ordinary interlacement adjacency matrix of the actual chart, with designated labels first. Then
\[
       M=\begin{pmatrix}D&A\\A^{\mathsf T}&E\end{pmatrix}.
\]
Here we use \(D\) also for its binary adjacency matrix. Put \(G=AA^{\mathsf T}\). By the two actual sphere parities, the diagonal entries and the entries at nonedges of \(M\) in the square \(M^2\) are zero. Its top-left block is \(D^2+G\). Hence
\[
      G_{jj}=(D^2)_{jj},\qquad
      G_{j\ell}=(D^2)_{j\ell}\quad
         (j\ne\ell,\ D_{j\ell}=0).
\tag{4}
\]
Entries at edges of \(D\) need not be specified by this statement. All matrix operations in (4) are over \(\mathbb F_2\). In particular any two rows indexed in distinct true components of \(D\) have zero pairing in \(G\), so \(G\) is block diagonal with these components.

For a nontrivial **path** component of \(D\) with \(v=\ell+1\) vertices (thus \(\ell\) edges), order its vertices linearly along the actual path. The corresponding \(G\) block has diagonal one at its two endpoints and zero at every internal vertex, because the degrees in \(D\) there are one and two respectively. For \(\ell\ge2\), it has fixed entry one at every pair of vertices of path-distance exactly two, since they have one common \(D\)-neighbor and are nonadjacent. It has fixed zero at every off-diagonal entry of path-distance greater than two. The entries at consecutive vertices may be either zero or one; the proof accommodates all their possibilities. Given a vector in its linear kernel, the equation of row \(j\) for \(j=0,\ldots,v-3\) determines \(x_{j+2}\) from its earlier coordinates \(x_0,\ldots,x_{j+1}\), since its coefficient at \(x_{j+2}\) is exactly one and all later coefficients are zero. Thus the kernel is determined by the first two coordinates and has dimension at most two. Consequently the block has rank at least \(v-2=\ell-1\) for every \(\ell\ge2\), without determining any unknown adjacent entries. For a path of a single edge (\(\ell=1\)), its two diagonal entries are one, so its rank is at least one. For an isolated vertex, (4) gives its entire \(G\)-row zero.

If \(D\) is not the full cycle, its components are precisely paths or isolated vertices. Summing these independent block rank bounds yields
\[
                  \operatorname{rank}G\ge R-r_2 .
\tag{5}
\]
For the full cyclic case, \(n\ge6\) ensures that the vertex-distance-two entries on the ordinary \(n\)-cycle are each one (the two intervening directions do not coincide, which would fail for an ordinary four-cycle), and all entries farther than two cyclic steps are zero. The diagonal vanishes; immediate-edge entries remain arbitrary. Label the cycle consecutively \(0,\ldots,n-1\). The equations of rows \(j=2,\ldots,n-3\) have coefficient one at \(x_{j+2}\), no later coordinate, since none of those row indices wraps at distance two, and otherwise involve only earlier indices. Thus the kernel is determined by its first four coordinates and has dimension at most four. Therefore \(\operatorname{rank}G\ge n-4\), and since \(G=AA^{\mathsf T}\), \(k\ge n-4\) in this case. This proves the full-cycle assertion.

## 3. The actual isolated rows live in the radical and have large rank

Let \(W\subset\mathbb F_2^k\) be the actual row span of \(A\), using the ordinary nondegenerate bilinear dot product of the \(k\) actual distinct extra-crossing coordinates. Write \(\mathcal R=W\cap W^\perp\) for its bilinear radical, \(s=\dim W\) and \(d=\dim\mathcal R\). The row map from \(\mathbb F_2^n\) onto \(W\) is surjective. Its pullback of the restricted dot form is precisely the matrix \(G\), so
\[
             \operatorname{rank}G=s-d.
\tag{6}
\]
For clarity, the kernel of the pullback form consists exactly of the inverse image of the radical under that surjective row map, since pairing zero with all source vectors is equivalent to pairing zero with all of \(W\). Thus its rank is \(n-((n-s)+d)=s-d\). The standard dot form on the whole coordinate space remains nondegenerate in characteristic two (its matrix is the identity); hence \(\dim W^\perp=k-s\). Since \(\mathcal R\subset W^\perp\), \(d\le k-s\). These exact dimension identities give
\[
               k\ge s+d=\operatorname{rank}G+2d .
\tag{7}
\]

Every row of \(A\) indexed by an actual isolated vertex in \(D\) has its full \(G\)-row zero by (4). Its actual vector thus lies in \(\mathcal R\). Moreover it is nonzero: the actual full Gauss graph is connected, has at least \(n\ge6\) vertices, and that designated vertex has no designated neighbor. It must have some actual extra neighbor, and indeed even degree requires at least two. Hence every such actual row is nonzero and its span of rank \(q\) is a subspace of \(\mathcal R\). In particular \(d\ge q\).

The actual column-support claim in §1 supplies a precise lower bound for this rank. Take just the \(i\) rows corresponding to the actual isolated designated vertices. Each column has weight zero, one or two on these vertices. Form a finite auxiliary multigraph with these \(i\) distinct vertices and one added root vertex \(*\). A column of weight two is an edge joining its two distinct true isolated vertices. A column of weight one is an edge joining that isolated vertex to the root. A column of weight zero is discarded for this rank calculation. If two distinct actual extra crossings have identical column memberships, keep their edges as distinct parallel edges; no cancellation or simplification of the actual matrix is permitted. There are no loops, and every one of the \(i\) actual isolated vertices is incident to some edge because its actual row is nonzero. The root might be isolated.

The subarray in question is precisely the mod-two vertex-edge incidence matrix of this multigraph with only the root row deleted (and harmless zero columns omitted). To compute its rank, let a linear relation among its \(i\) row vectors assign coefficient \(z_v\) to each of these \(i\) vertices, and assign \(z_*=0\). Each nonzero column imposes precisely equality of its two endpoint coefficients. Thus the coefficients are constant on every connected auxiliary component, with the constant of the root component fixed at zero; every other component gives exactly one independent free binary constant. If \(p\) denotes the number of components not containing the root, the row relation dimension is exactly \(p\) and
\[
                              q=i-p.
\tag{8}
\]
Each root-free auxiliary component has at least two actual isolated vertices, since all its vertices have nonzero degree and each edge has distinct endpoints; parallel edges do not affect this argument. Therefore \(p\le\lfloor i/2\rfloor\), yielding
\[
                          q\ge\left\lceil i/2\right\rceil .
\tag{9}
\]
This also covers \(i=0\), root alone, and the case \(i=1\) in which the one actual nonzero row necessarily meets the root. The exact rank estimate is sharp for this column-support argument: disjoint root-free pairs joined by parallel two edges give one independent common row for each pair, and for odd \(i\) a remaining vertex can be joined to the root. This example is only an auxiliary incidence pattern, not an asserted realizable Gauss chart.

Combining (5)--(9) proves all three inequalities in (1). It is the actual nonzero isolated rows and the geometric weight-at-most-two column bound that strengthen the usual Gram rank inequality \(k\ge\operatorname{rank}G\). No positivity of the form in characteristic two is presumed.

## 4. Component incidence and a coarse all-run consequence

Let \(C\) be any nonempty component of the actual designated graph \(D\). The full graph is connected by hypothesis and has extra vertices unless \(k=0\). In fact \(k=0\) is excluded already here: if \(D\) is a proper subgraph of the cycle, connectivity of the full graph would make \(D\) a path on all \(n\) vertices with odd-degree endpoints, contradictory to actual spherical degree parity; if \(D\) is the full cycle, the just proved bound \(k\ge n-4>0\) contradicts \(k=0\). Hence \(k>0\). The full graph has at least one edge leaving \(C\), which must join it to an extra vertex, since \(C\) is a component of \(D\). Sum the true ordinary even vertex degrees over \(C\), counting degrees as integers. The internal \(D\) edges are counted twice. Thus the number of edges leaving \(C\) is even and nonzero, hence at least two. In terms of the actual columns this is exactly
\[
                        \sum_{y}\bigl|\operatorname{supp}(m_y)\cap C\bigr|
                             \ \ge\ 2,\qquad
                        \sum_y\bigl|\operatorname{supp}(m_y)\cap C\bigr|
                             \equiv0\pmod2 .
\tag{10}
\]
This is a whole-component necessary filter for any connected actual chart. It does not replace connectedness of the full ordinary graph, or assert that satisfying it forces connectedness.

For (2), in the non-full-cycle case let \(r_1\) count the one-edge paths, and let the other \(r_2\) paths have lengths \(\ell\ge2\). The lower bound (1) is at least
\[
              R-r_2+i
                =r_1+\sum_{\ell\ge2}(\ell-1)+i .
\]
A one-edge component has two vertices and contributes one, at least one third of its size. A path with \(\ell\ge2\) has \(\ell+1\) vertices and contributes \(\ell-1\ge(\ell+1)/3\). Each isolate contributes one, also at least one third of its size. Summing over the actual \(n\) designated vertices gives \(k\ge n/3\), hence (2) by integrality. In the full-cycle case \(n-4\ge n/3\) for \(n\ge6\), so the same consequence holds.

All of these are actual marked-chart necessary obstructions on a connected Gauss branch. In particular one may apply the separate actual interlacement-component decomposition theorem @03:59:30.949558Z to charts whose connectedness hypothesis fails, but that is not a consequence of the rank estimate alone. We do not assert that an arbitrary projection admits a small crossing count, that its complete ordinary graph is connected, or that an arbitrary integral-homology-sphere source is recognized by (1). \(\square\)
