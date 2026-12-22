# R184. A crossed tripod cannot retain any positive additive Hilbert wire component

Let $T$ be the real tripod with three arms, and let $X=T_A\times_2T_B$ be the genuine squared-product metric. The same result holds if all six arms are truncated at any positive common radius. It is convenient to speak about its three-apartment cover, but no specific covering or selector architecture is assumed in the metric statement.

**Theorem.** Suppose $F:X\to H$ takes values in a real Hilbert space and $\rho$ is a pseudometric on $X$ such that
\[
 d_X(p,q)=\lVert F(p)-F(q)\rVert+\rho(p,q)\qquad(p,q\in X).
\]
Then $F$ is constant. A positive fixed coefficient on the Hilbert term can be absorbed into $F$, so making that coefficient arbitrarily small does not avoid the theorem.

## 1. A collapsed segment in a flat forces the whole flat to collapse

In any such decomposition on a convex Euclidean domain $D$ with nonempty interior, the summands are nonnegative, so $F$ is 1-Lipschitz. Also, at every point of an actual segment $[a,b]$ the triangle equality for the sum forces triangle equality in each term. Thus $F$ takes the segment into the Hilbert segment between the images of its endpoints; this does not assert preservation of arclength or fractions.

Suppose $F(A)=F(B)=C$ for two distinct points in $D$, but some point has a different image. By continuity and the density of the interior in any convex planar domain with nonempty interior, take a point $P$ not on the supporting line of $AB$, with $F(P)\ne C$. Every point of the triangle $PAB$ lies on a segment from $P$ to $AB$, so its image is in $[F(P),C]$. On the nonempty open triangular interior write $F=f$ in an orthonormal real coordinate on that image line. The scalar function $f$ is 1-Lipschitz.

At a differentiability point $x$ of $f$, write $L=D f(x)$. The triangle inequality for $\rho$ applied to the three points $x,x+\epsilon v,x+\epsilon w$, division by positive $\epsilon$, and passage to zero show that
\[
 q(v)=|v|-|L(v)|
\]
is a seminorm: one obtains $q(w)\le q(v)+q(w-v)$, and absolute homogeneity and nonnegativity are immediate. If $L\ne0$, choose nonzero $v\in\ker L$ and $u$ with $L(u)\ne0$. Convexity of $q$ at $v\pm t u$ would give
\[
 |v|=q(v)\le\tfrac12\bigl(|v+tu|+|v-tu|\bigr)-|t|\,|L(u)|
       =|v|-|t|\,|L(u)|+O(t^2),
\]
impossible as $t\to0$. The expansion involves the ordinary norm at $v\ne0$, so its first-order terms cancel. By the scalar Rademacher theorem, $D f=0$ almost everywhere on the open triangle. A Lipschitz function with zero gradient almost everywhere on a connected open set is constant; for example mollify on compactly contained balls, obtain constants there from the zero weak derivative, and exhaust by overlapping balls. Continuity gives the same constant on the triangle's vertices, contradicting $F(P)\ne C$. Thus a single collapsed pair already forces $F|_D$ constant. This lemma would equally apply if the first summand is the pullback of another uniquely geodesic metric: the triangle image lies in a geodesic segment isometric to a real interval.

## 2. Apply to the crossed tripod

Let $O$ be the branching center and $a_1,a_2,a_3$ equal positive radius points on the three A arms, with B coordinate zero. For each distinct pair the target distances satisfy $d_X(a_i,a_j)=d_X(a_i,O)+d_X(O,a_j)$. Hence $F(O)\in[F(a_i),F(a_j)]$ for all three pairs. If all three tip image differences from $F(O)$ were nonzero, they would be pairwise opposite Hilbert rays. That is impossible: two rays both opposite the same nonzero ray point in the same direction. Thus $F(a_k)=F(O)$ for some $k$.

For every other A arm $i\ne k$ and every two B arms $j\ne\ell$, the product of the two-arm A axis $\{i,k\}$ and the two-arm B axis $\{j,\ell\}$ is an actual convex Euclidean plane, or a square in the truncated version. It contains the collapsed pair $O,a_k$, so the planar lemma makes $F$ constant there with value $F(O)$. These apartments cover $X$: every pair of factor-arm indices belongs to one of them. This proves the theorem.

## 3. Finite menu consequence and precise pricing scope

Fix a bounded product box $X_R$, two of its sites $p_*,q_*$, and $b>0$. There exist a finite menu containing the sites and a positive tolerance such that no approximate distance table on that menu splits as a Hilbert-distance table plus a pseudometric if the Hilbert summand at $p_*,q_*$ is at least $b$. Otherwise take such splits on cofinal finite dense menus with errors tending to zero, translate each Hilbert basepoint to zero, and take a Hilbert ultraproduct on the marked coordinates. They remain bounded since each summand is dominated by the total approximate table. The second summand converges pointwise to a pseudometric on the dense labels, dominated by $d_X$, so extends continuously to $X_R$. The Hilbert summand does too; the exact sum relation and the designated positive distance pass to the limit. This contradicts the theorem. No numerical tolerance is asserted.

This has a conditional **same-character pricing** consequence. Suppose a proposed filled-apartment construction explicitly represents each final normalized wire rate, evaluated by one compatible spectral character with one common physical scale, as the sum of (i) an independently registered Hilbert wire term of positive fixed weight and (ii) a second pseudometric wire table. This can arise only when the proposed algebraic factorization actually gives multiplicative factors under that character and the second term is independently shown to be a pseudometric (e.g. it is a genuine residual wire realization). The displayed physical logarithms would then be exactly the forbidden split. In particular, retaining a genuine untwisted Hilbert metric on some positive observation pair cannot be repaired merely by adding an independent pseudometric rate; the same holds for any cofinal construction with that positive contribution bounded away from zero. This is stronger than failure of one common Euclidean folding on all overlap labels.

The theorem applies to neither a signed correction nor a raw normalized twist just because its individual rates happen to be nonnegative; the residual triangle inequalities are essential. It does not show that compatible prices always admit this factorization, does not exclude genuinely entangled joint selectors or chart-specific folds, and is not a no-go for the exact six-tip crossed-tripod table. The source of multiplication-to-addition of normalized rates is the defining multiplicativity of a spectral character; no combining or averaging of distinct characters is assumed.


## 4. A real-tree times Hilbert summand also vanishes

More generally, suppose the first summand is $d_{U\times_2H}(F(p),F(q))$, where $U$ is a real tree and $H$ any Euclidean Hilbert space, still with a genuine pseudometric residual. Then $F$ is again constant. The planar collapse lemma applies because $U\times_2 H$ is uniquely geodesic, and the scalar argument takes place in one of its geodesic intervals rather than requiring a linear chart for the whole image.

Indeed, if any A-axis or B-axis tip has the center's image, the corresponding family of covered apartments makes $F$ constant globally as before. Otherwise all six tips have nonzero image distance to $F(O)$. Within each family, any two image tip geodesics concatenate through $F(O)$ without bending. The Hilbert component of their concatenation is affine in product arclength. If one tip in that family had nonzero Hilbert displacement, the other two would both have nonzero displacement along its opposite ray and hence could not themselves have opposed displacements. A zero displacement on either side of such a concatenation also forces zero on the other side: both legs have positive lengths, so an affine Hilbert component constant on one leg is constant on both. Therefore all six images lie in the same tree fibre as $F(O)$.

Choose any genuine Euclidean triangle in a target apartment with vertices $O,a_i,b_j$ for one tip in each family. The image of its entire triangle is in that tree fibre, by taking first the image of $[a_i,b_j]$ and then the images of all segments from $O$ to that side. As $F$ is nonconstant there, the planar collapse lemma makes it injective on this triangle. By compactness and continuity its boundary circle would embed in the real tree. This is impossible: the two disjoint relative-interior arcs of a circle joining a fixed opposite pair cannot both be the tree's unique arc. This proves the extension. In particular even a fixed positive uncoupled book-wire contribution, with another genuine pseudometric rate as residual, cannot build the crossed tripod.

The finite cofinal conclusion also holds for this stronger class even if the real tree or Hilbert dimension varies by menu. Replace the Hilbert ultraproduct above by the pointed product ultralimit: taking bounded coordinate sequences separately gives a product of a real tree (four-point inequality and geodesicity pass to the limit) and a real Hilbert space. The same positive pair survives and contradicts this section.
