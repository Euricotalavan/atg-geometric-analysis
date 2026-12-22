# Laminar Crofton prefix allocation and an exponential two-cluster example

This strengthens the optional topology in the fixed-actual-foot Crofton-cap/Schur criterion. Its joint-price conclusion still needs the actual conditional and matrix checks of that criterion; it is not a blanket existence theorem. The example below passes those checks and provably fails the one-cap-per-tree feasibility test.

## 1. Exact physical laminar topology and moments

For the given actual feet \(x_i\) choose a root o, set \(R_i=d(o,x_i)\), and use the actual Crofton pattern masses \(m_S\) of the far caps as in the fixed-foot criterion. The active sets have \(|S|\ge2\). Allocate each mass \(m_S\) among finitely many types c, \(m_S=\sum_c m_{c,S}\) with all \(m_{c,S}\ge0\), requiring for each c that the positive-mass support be **laminar**: any two such sets are disjoint or one contains the other. Choose probabilities \(p_c>0\) for the active types with \(\sum p_c\le1\), and require
\[
 \sum_{S\ni i} m_{c,S}/p_c\le R_i-Z_K-1
      \quad\text{for every }i,c.
 \tag{1}
\]
If some probability is left over give it a no-prefix type. The law is independent of the hinge tuple.

To construct the true tree of type c, put each maximal set's node on its own edge from the common root, labeled by that set; join a nonmaximal set's node to its least strictly containing positive-mass set node by the edge labeled by the smaller set. The laminar property ensures these containments form a rooted forest. Give edge S length \(m_{c,S}/p_c\). From the smallest labeled node containing i (or the common root if none) attach a separate private edge to the i-th line origin so the entire root cost is \(R_i+z_i\). This private edge is positive, indeed at least 1, by (1) and the certified \(|z_i|\le Z_K\). Each group has its own genuine real line attached at its origin. The two actual group stems have common-edge length exactly
\[
 Z_{ij}^{\rm cap}(c)=\sum_{S\supset\{i,j\}}m_{c,S}/p_c ;
\]
nested common edges are the literal shared initial path, not independent pair distances. Actual mixed distance therefore uses the subtraction \(2 Z_{ij}^{\rm cap}(c)\) as before. Its expected prefix is \(\lambda_{ij}=\sum_{S\supset\{i,j\}}m_S\) exactly, and the substituted finite variance matrix is
\[
 V_{ij}=4\left[\sum_c\frac{(\sum_{S\supset\{i,j\}}m_{c,S})^2}{p_c}
                        -\lambda_{ij}^2\right],\qquad V_{ii}=0.
\]
The same exact conditional equations, variance separation and projected Schur in the fixed-foot criterion apply because the cap-topology mean is unchanged and the topology remains independent of the hinge tuple. When the whole positive active family is laminar and (1) holds for \(p_c=1\), the cap variance is identically zero.

## 2. Genuine exponential two-cluster fixed-foot example

Fix \(a\in(1/2,1)\) and one uniform bound T on the four desired normal intervals. For a large R set \(\varepsilon=e^{-aR}\). Give four **actual fixed feet for this R** their common base radius R and bearings \(0,\varepsilon,\pi,\pi+\varepsilon\) about a fixed root. The two within-cluster pairs are \(12,34\), the other pairs are cross-cluster. The true base law is
\[
 d(\theta)=2\operatorname{arsinh}(\sinh R\,\sin(\theta/2)).
\]
Within each cluster \(d(\varepsilon)=2(1-a)R-2\log 2+o(1)\), by \(\sinh R\sin(\varepsilon/2)\sim e^{(1-a)R}/4\). Thus \(\lambda_{12}=\lambda_{34}=aR+O(1)\). Across clusters \(\theta\) is \(\pi\) or \(\pi-\varepsilon\); writing \(k=\sin(\theta/2)\ge\cos(\varepsilon/2)\), the derivative \(2\sinh R/\sqrt{1+(\sinh R\,k)^2}\le2/k\) yields \(0\le2R-d(\theta)\le-2\log k=O(\varepsilon^2)\). Hence every cross-cluster \(\lambda_{ij}=O(\varepsilon^2)\).

Any active Crofton pattern other than exactly \(\{1,2\}\) or exactly \(\{3,4\}\) contains a cross-cluster pair. Consequently the total mass \(M_{\rm small}\) of all these other active patterns is at most the sum of the four cross-cluster \(\lambda\)'s; \(M_{\rm small}=O(\varepsilon^2)\). Conversely
\[
 m_{\{1,2\}}=\lambda_{12}+O(\varepsilon^2)=aR+O(1),\qquad
 m_{\{3,4\}}=aR+O(1).
\]
The one-cap-per-tree topology of the previous criterion is impossible here for large R under even its largest natural prefix allowance \(\eta\le R-Z_K-1\): its probabilities for these two active patterns must each be at least \(a-o(1)\), giving sum above 1.

Place the two large patterns **together** into one type, since they are disjoint, with probability \(1-M_{\rm small}\); each other positive pattern gets a separate singleton type with probability exactly its mass, hence prefix length exactly 1. Equations (1) hold for all sufficiently large R, since the large type each foot sees one prefix \(aR+O(1)<R-Z_K-1\), and all smaller types cost at most 1. For a cross pair the cap prefix is either zero or 1, so its variance is \(O(\varepsilon^2)\). For a within-cluster pair the cap prefix has its large value \(m_{\{1,2\}}/(1-M_{\rm small})\) on the dominant type, and values 0 or 1 otherwise. Its variance is at most its mean-square deviation about that large value, hence \(O(R^2\varepsilon^2)\). In particular every \(V_{ij}=o(1)\).

Finally the private mass of each foot is at least \(R-\sum_{j\ne i}\lambda_{ij}=(1-a)R+O(1)\), by the union bound on its cap overlap with other feet. All target \(d_{ij}\) grow without bound. Thus the private-mass sufficient Schur inequality of the fixed-foot criterion holds for any fixed \(K>0\) once R is large, since \(E,B_\ell,v\) depend only on the fixed interval bound and K, and \(V=o(1)\). The actual entire compact union of the four normal segments has one joint fixed-field compatible price. This family has exponentially shrinking within-cluster angular separation and cannot be certified by one-cap-only prefix probabilities; it is a positive family of fixed actual clustered feet, not a claim about arbitrary prescribed feet or full H³.

## 3. Arbitrary finite exponential angular hierarchies

**Hierarchical family.** Let a fixed rooted dendrogram have n≥2 leaf labels and no unary branching (collapse unary vertices). Associate an exponent \(a_S\) to each internal cluster S, increasing strictly down the internal nodes of each branch, with \(0\le a_S\le a_{\max}<1\). For large R, take actual bearing directions in one arc of length strictly less than π such that the angular gap between any two leaf bearings satisfies
\[
 \theta_{ij}(R)\asymp \exp(-a_{S(i,j)}R)
\]
with constants uniform in R, where \(S(i,j)\) is their least common cluster. Such actual bearing families exist: in a fixed coordinate subarc put a fiducial direction plus a sum of child offsets \(c_{S,\mathrm{child}(i)}e^{-a_S R}\) along the path to leaf i, with distinct bounded coefficients on the children of every S and all coefficients sufficiently small to fit the prescribed arc. For a pair, the first different child is its least common cluster, and all lower scales are negligible. The proof applies to *any* actual family obeying the displayed estimates, not only this model choice. At common actual radius R choose any fixed bounded normal intervals. For sufficiently large finite R the entire resulting compact union has one compatible price. No cap geometry is changed on a finite-menu limit.

**Exact pattern estimates.** The base cosine law gives for every pair
\[
 d_{ij}=2(1-a_{S(i,j)})R+O(1),\qquad
 \lambda_{ij}=a_{S(i,j)}R+O(1).
\]
This is the same \(2\operatorname{arsinh}(\sinh R\sin(\theta/2))\) expansion; all \(a_S<1\) ensure the arguments grow. In the Klein disk, a far cap intersects the actual radius-R circle in either nothing or one angular interval of length <π (a positive-distance supporting chord cuts an arc shorter than a semicircle). Since all selected directions lie in a fixed arc shorter than π, containing the two extreme bearings of any subset \(U\) is equivalent to containing all of U, modulo null boundaries. Denote the exact wall intersection by \(I(U)=\bigcap_{i\in U}A_i\). For \(|U|\ge2\), its Crofton mass is that of the extreme pair. The diameter of U has exponent of its least common cluster: some cross-child pair has this exponent, and no pair spans a larger scale. Hence
\[
 \mu(I(U))=a_{\operatorname{lca}(U)}R+O(1).
 \tag{2}
\]

For an internal nonroot S with parent P, the exact mass of the pattern **precisely S** is
\[
 m_S=\mu\!\left(I(S)\setminus\bigcup_{j\notin S} I(S\cup\{j\})\right)
      =(a_S-a_P)R+O(1).
 \tag{3}
\]
To check the potentially overlapping union: \(I(P)\) is contained in it by any \(j\in P\setminus S\). For each outside \(j\), its cap set minus \(I(P)\) is exactly \(I(S\cup\{j\})\setminus I(P\cup\{j\})\). These two nested intersections have the same least common cluster whether \(j\) is inside P or outside P; by (2) their measure difference is \(O(1)\). The union outside \(I(P)\) is thus \(O(1)\) by the finite union bound, proving (3) without assuming the terms are disjoint. The root exact pattern mass is \(a_{\rm root}R+O(1)\) directly.

For any pair, its total Crofton overlap is \(a_{S(i,j)}R+O(1)\). Summing exact hierarchy pattern masses among their shared ancestors telescopes to the same leading \(a_{S(i,j)}R\). By nonnegativity, the sum of all remaining pattern masses containing that pair is \(O(1)\). Every remaining active pattern contains some pair, so the **whole** nonhierarchy active mass \(M_{\rm rem}\) is \(O(1)\). The private mass of leaf i is then
\[
 m_{\{i\}}=R-\sum_{S\ni i,\ |S|\ge2}m_S
          =(1-a_{\operatorname{parent}(i)})R+O(1).
 \tag{4}
\]
All these constants depend on the fixed finite hierarchy and its angular comparison constants, not on a normal sampling mesh.

**Actual feasible types and Schur.** Put all hierarchy masses into one main laminar type. For any fixed \(0<\zeta<1\), each remaining active pattern receives its own type with probability \(m_S/(\zeta R)\), making its decisive physical prefix \(\zeta R\); the main probability is \(1-M_{\rm rem}/(\zeta R)=1-O(1/R)>0\). Each main root-to-line shared path uses at most \(a_{\max} R+O(1)\) total prefix, by (3) and division by the main probability; each other type uses at most \(\zeta R\). For fixed K, T all these leave actual positive stems with the fixed \(Z_K\) of the criterion once R is large. Per pair the cap prefix in the main type is at most \(a_{\max}R+O(1)\), and on other types it is 0 or \(\zeta R\). Its variance is at most the mean-square deviation about its main value, hence \(O(R)\), with coefficient independent of K. Thus \(\|V\|_{\rm op}\le C_0 R+O(1)\) for a fixed \(C_0\). First fix \(K\) large enough that \(4K(1-a_{\max})>C_0\); the constants \(E,B_\ell,v,Z_K\) of the fixed-foot criterion then remain fixed. By (4) the private-mass sufficient Schur holds for all sufficiently large R, and \(d_{\min}\to\infty\) so the exact hinge inversion thresholds also hold. The actual positive laminar tree mixture, Hilbert correction, and fixed-field joint finite-menu limit give the claim.

This hierarchy cannot be turned by these **tree-product** approximants into a cofinal approximation of any fixed nonflat strongly convex Riemannian neighborhood: the existing local tree-product curvature theorem R187 forbids that architecture, also with Hilbert correction (finite Euclidean supports are products of lines). Independently, in the displayed fixed-exponent hierarchy every distinct base-foot distance diverges linearly in R whereas the normal intervals stay bounded. The scale \(1/R\) that keeps those foot separations finite collapses the intervals and gives the additive dendrogram tree metric from the leading \(2(1-a_{\operatorname{lca}})\), not a 3D curvature −1 local region. Taking variable exponents to make some foot distances microscopic is outside this fixed-hierarchy asymptotic and does not remove the local architecture obstruction.