# Distinct tori for weighted surface components

Let $X$ be a link exterior with incompressible boundary on $b\ge3$ tori in a closed oriented integral homology sphere. Put $n=b-2$. Let $v$ be an integral class whose actual meridian values satisfy
$$
                  v(\mu_i)=1,\qquad t\mid v(\mu_j)\quad(j\ne i),
                  \qquad t>1.                                    \tag{1}
$$
Assume the restrictions to the tori are nonzero. Put $g_j=\operatorname{div}(v|_{T_j})$, $B=\sum g_j$ and $Z=B-b$. Thus $g_i=1$. Write $x$ for the Thurston norm.

**Theorem.** One always has
$$
                             x(v)\ge n-Z.                          \tag{2}
$$
For the following stronger bounds suppose that in a coherent minimizing surface every planar component with at most three boundary circles touches a torus with $g_j=1$. In particular this holds if there are no such components.

* If $t\ge4$, then $x(v)\ge n$.
* If $t=3$, let $h_3$ count tori with $g_j=3$. Then
$$
                              n-x(v)\le h_3/2 .                    \tag{3}
$$
  If $x(v)<n$, the minimizing class can be represented with a weight-two planar component with at least four boundary circles. All but at most one of its circles lie on distinct tori of multiplicity three.

Here coherence means that on each boundary torus all boundary curves are essential and coherently oriented. Remove null components. We may choose such minimizers by capping inessential curves and pairing opposite adjacent orientations by annuli. The hypothesis for the stronger bounds is needed only for one such starting surface.

## 1. Weight the components

The minimizing class admits an expression by disjoint connected oriented components $S_\alpha$ with positive integer weights $m_\alpha$ so that their classes $v_\alpha$ are independent modulo **every** prime. Each component is taken from the starting surface. Its weight means the number of parallel copies and does not change the norm per copy.

Cut along all components and orient their incidence graph by the coorientations. This is a connected graph, with a vertex per complementary piece. The map to the graph obtained using the product collars is onto on fundamental groups. A graph loop is realized by joining the indicated points through the connected pieces. The edge cohomology classes pull back to the component classes. Edges outside a spanning tree give an integral basis and are independent over every field.

Here are details for attaining independence with positive weights. Start with all weights one. If the subgraph of zero-weight edges is disconnected, take a nontrivial vertex cut using whole components of that subgraph. The signed sum of the crossing edge classes is zero, with coefficients $1,-1$ according to orientation. Adjust the positive weights by an integer multiple of this relation until some crossing weight becomes zero and none becomes negative. The norm cost stays fixed. Indeed one can adjust by one unit in either direction initially, and neither change can reduce total cost by minimality. Thus the linear cost has zero slope. This works also if some component has zero norm. Coherence is preserved, and the total number of circles on each torus is fixed by the unchanged class. Repeat with the original graph. Once the zero-weight edges connect all vertices, a spanning tree among them proves independence of the retained classes as asserted.

There is one distinguished component $S_0$ meeting $T_i$, of weight one. All others have $v_\alpha(\mu_i)=0$. Write $c_{\alpha j}$ for the number of circles of one unweighted $S_\alpha$ on $T_j$, so that
$$
         \sum_\alpha m_\alpha c_{\alpha j}=g_j,\qquad
         v_\alpha|_{T_j}=(c_{\alpha j}/g_j)v|_{T_j}.              \tag{4}
$$
Every component has boundary since the actual meridians are a homology basis.

## 2. Assign different tori

Take $q=p^e\mid t$ with $p$ prime and $e\ge1$. If $q\nmid g_j$ and $j\ne i$, (4) gives $v_\alpha(\mu_j)=0\bmod p$. The rows
$$
                    (v_\alpha(\mu_j))_{j\ne i},\qquad\alpha\ne0
$$
are independent modulo $p$. A nonzero square minor and one nonzero determinant term therefore assign to each $\alpha\ne0$ a distinct torus $j$ with
$$
                       q\mid g_j,\qquad p\nmid v_\alpha(\mu_j).
$$
In particular $S_\alpha$ meets its assigned torus. We use this assignment only in the proof. The theorem requires no choice of minor in its input.

If $a_\alpha$ is the genus of $S_\alpha$, the norm identity is
$$
        n-x(v)=\sum_{\alpha\ne0}2m_\alpha(1-a_\alpha)-2a_0-Z.     \tag{5}
$$
There are no disks by boundary incompressibility. Thus we need only account for planar components other than $S_0$.

## 3. A first bound

We show that $Z=\sum_j(g_j-1)$ is at least the sum of the weights of the planar components other than $S_0$. Set aside one unit for each such component of weight one from its assigned torus. Any remaining planar component of weight $m\ge2$ has at least two boundary circles. Count $m/2$ at each circle of one copy. All its tori have $g_j\ge2$ by (4). At a torus without a set-aside the total counted is at most $g_j/2\le g_j-1$. At a torus with a set-aside that also meets a repeated component, there are at most $g_j-1$ remaining circles and $g_j\ge3$. Thus the count is at most $(g_j-1)/2\le g_j-2$. This accounts for at least $m$ for every repeated planar component. Equation (5) gives (2).

## 4. A prime power at least four

Now the stronger hypothesis guarantees at least four boundary circles on every repeated planar component, since a repeated component cannot touch a torus with $g_j=1$. Set aside **two** units out of $g_j-1$ at every assigned torus. We must still count $2(m-1)$ for a repeated planar component of weight $m$.

On each unassigned torus meeting such a component, and each assigned torus with $g_j\ge6$, count $m/2$ per boundary circle of one copy. The total is at most $g_j/2$, within the remaining amount $g_j-1$ or $g_j-3$ respectively.

If $q\ge5$, the only possible remaining assigned multiplicity is five. There count $(m-1)/2$ per circle. Since at least one circle occurs before weighting, this totals at most $(5-1)/2=2$, within the remaining amount. Thus each repeated planar component is counted at least $4(m-1)/2$.

For $q=4$ there is no assigned torus of multiplicity five. At an assigned torus of multiplicity four count $1/2$ per circle of a component of weight two and $1$ per circle of a component of weight three or four. By (4) the sum is at most one, as required. We still obtain at least $2(m-1)$ per component except possibly for $m=4$. But a weight-four component meeting any such torus uses all its circles. Only the component itself can be assigned that torus. Consequently at most one of its boundary circles is counted at the reduced rate, and at least three others get two each. This suffices. Now (5) gives $x(v)\ge n$.

## 5. The prime three

Take $q=3$. Again set aside two per assigned torus. Count $m/2$ per repeated planar circle as above, except that an assigned torus of multiplicity three has nothing left and gives no further count. For $m>3$ there is no such incidence. For $m=3$ at most one such incidence is possible, by the same exclusive assignment argument. The remaining count is at least $3\cdot3/2>4$.

For $m=2$ let $s$ be the number of circles on assigned tori of multiplicity three, and $r$ the total number on one copy. The shortfall is at most
$$
                               \max(0,2-r+s).
$$
If positive, then $s\ge r-1\ge3$. When $s=r-1$ the shortfall is one, and when $s=r$ it is two. In either case it is at most $s/2$. These incidences are on distinct tori even across different weight-two components, since two such incidences would require at least four circles on the torus. Summing and using (5) proves (3) and the component assertion.

## 6. The remaining composite value

The only $t\ge4$ not covered by §4 is six. Use the assignment for $q=3$ in §5. Each component other than $S_0$ also meets at least one torus with **even** $g_j$. Indeed it is nonzero modulo two and (4) makes all its meridian values away from such tori even. In particular a weight-two planar component with positive shortfall has $s=r-1\ge3$, exactly one remaining circle, and shortfall one.

At each of the $s$ assigned tori of multiplicity three this component uses two circles. The other circle belongs to a weight-one component. At most one of these tori can be assigned to the weight-two component itself. Thus at least $s-1\ge2$ of them are assigned to distinct weight-one components other than $S_0$. These latter components are distinct even across all positive shortfalls, since a component is assigned a single torus and only one weight-two component can occur at each of these tori.

Each such weight-one component has a circle at an even-multiplicity torus. Count an additional half unit there, for the shortfall to which the component belongs. This respects the totals. An even-multiplicity torus not assigned in §5 has $g_j-1\ge g_j/2$ available. If assigned, its multiplicity is at least six and it has $g_j-3\ge g_j/2$ left after the initial two. The count in §5 on these tori used at most half per physical circle of repeated components, leaving the required halves for the chosen weight-one circles. At least two halves are obtained for every shortfall of one. This proves $x(v)\ge n$ for six as well.

The [two midpoint application](charges-at-the-two-short-midpoints.md) explains why the extra hypothesis on small planar components can hold for a class which is neither a fibration nor a difference along a common cone.
