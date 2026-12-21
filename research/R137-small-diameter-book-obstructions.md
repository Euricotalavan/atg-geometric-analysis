# Small-diameter obstructions for hyperbolic configurations in Euclidean books

Pure metric geometry. None of these results excludes a finite-radius seven-site configuration or supplies a spectral extension. The three-ray consequence below additionally uses the two-page fourth-order lemma stated and proved here.

## Model and four-page obstruction

A Euclidean \(m\)-page book is the metric space obtained by gluing \(m\) closed Euclidean half-planes along their whole boundary line, with the induced path metric. A point in page \(j\) has coordinates \((x,h)\), with spine coordinate \(x\in\mathbb R\), page height \(h\ge0\), and no page ambiguity when \(h>0\). Opposite page distances are computed by reflecting one half-plane across the spine. Map a marked point to \(p=(x,h e_j)\in \mathbb R\times\mathbb R^m\), unambiguously for \(h=0\). Let

\[
 Q(x,y)=x^2+2\sum_{j=1}^m y_j^2-\left(\sum_{j=1}^m y_j\right)^2.
\]

Then \(d(p,q)^2=Q(p-q)\) for all book points, whether in the same page, distinct pages, or on the spine. For \(m\ge3\), the form has signature \((m,1)\): the height part has eigenvalue \(2\) on the orthogonal complement of the all-ones vector and eigenvalue \(2-m<0\) on that vector.

**Lemma 1.** A four-page book set with a positive-height point on each page and any fifth distinct point is not isometric to a subset of a Euclidean plane.

Choose four representatives with heights \(h_j>0\). Their projections to height coordinates are the four affinely independent axis points \(h_j e_j\), spanning the affine hyperplane \(\sum y_j/h_j=1\). A fifth point on the spine or at a different height from its representative projects outside that hyperplane. If it is at the same height as its representative, distinctness forces nonzero difference purely in \(x\), independent of the height-affine span. In either case the affine hull has dimension at least four. For its translation space \(W\), an isometric planar realization would make \(Q|_W\) positive semidefinite of rank at most two. Indeed the Gram matrix of all basepoint differences is recovered by polarization from squared distances. Such a spanning Gram matrix has the same rank and inertia (ignoring redundant zero directions) as the restricted form, since restriction to a basis and expansion of the remaining spanning vectors produce that equivalence. In a form with one negative direction, a totally isotropic subspace has dimension at most one: projection to the negative line is injective on it, since a zero projection leaves a positive-definite norm. The radical of \(Q|_W\) is totally isotropic. Thus \(\operatorname{rank}(Q|_W)\ge\dim W-1\ge3\), a contradiction.

**Shrinking corollary.** For a sequence of exactly distance-matched finite labeled configurations in a fixed four-page book and curvature \(-1\) hyperbolic plane, let the common diameters \(\delta_n>0\) tend to zero. Assume each book configuration has at least two active pages, and keep labels assigned to pages along a subsequence. Translate the book spine coordinate by that of an arbitrarily chosen mark, and divide all book coordinates by \(\delta_n\). Signed spine coordinates lie in \([-1,1]\) because \(|x-x'|\le d\); any positive height is at most 1 after normalization by considering a mark in another active page. Hence after a subsequence all normalized book coordinates converge, allowing zero heights and coincidence. For the corresponding hyperbolic configurations, take normal coordinates at one corresponding mark and divide by \(\delta_n\), and pass to a convergent subsequence of their bounded vectors. The normalized hyperbolic pair distances converge to Euclidean distances, uniformly on this bounded normal-coordinate ball (also follows from the expansion below). The limiting book set is therefore planar as a metric space. If all four pages retain positive-height sites, it has at most four DISTINCT normalized sites. This allows labels to coalesce and does not require a positive limit for every original mark. Families with fewer than two active pages are already planar book configurations and are irrelevant to the four-page conclusion.

## Exact three-page fan classification

**Lemma 2.** Suppose exactly three pages of a book are active and at least four distinct points are marked. The finite book metric is isometric to a Euclidean planar subset if and only if there exist real \(s,k_1,k_2,k_3\) with

\[
 x=s+k_j h\quad\text{on positive-height page }j,\qquad
 x=s\quad\text{for every spine point},\qquad
 k_1k_2+k_1k_3+k_2k_3=1.
\]

The affine-dimension-two exception is precisely three distinct marks, one per active page and none on the spine. Such a book triangle is always Euclidean as a three-point distance table, and need not satisfy the fan equations.

Proof: with three positive page representatives, any fourth distinct point gives affine dimension at least three by the same height-projection argument. Work in \(\mathbb R\times\mathbb R^3\) of signature \((3,1)\). If the metric is planar, rank at most two and radical dimension at most one force the affine dimension to be exactly three and its linear translation hyperplane to have null radical. Consequently its annihilating affine equation \(\alpha x+\beta\cdot y=c\) has null normal in the dual form. Direct inversion of the height form \(2I-J\) in three dimensions gives \((I-J)/2\), hence the null condition is \(\alpha^2-\sum_{i<j}\beta_i\beta_j=0\). If \(\alpha=0\), the representatives force \(\beta_j h_j=c\). For \(c=0\) all coefficients vanish, while for \(c\ne0\) the three \(\beta_j\) have the same nonzero sign and the sum of pair products is positive. Both are impossible. Now take \(s=c/\alpha\), \(k_j=-\beta_j/\alpha\), giving the stated equations.

Conversely, in the fan coordinates, the Euclidean candidate ray Gram matrix is \(M=k k^\top+2I-J\). The form \(2I-J\) has a positive-definite two-dimensional subspace, preserved upon adding \(k k^\top\). The determinant lemma yields \(\det M=-4(1-\sum_{i<j} k_i k_j)=0\). It follows that \(M\) is positive semidefinite of rank two. Choose planar vectors with that Gram matrix and send \((s+k_j h,h)\) to \(h v_j\), with all spine marks sent to the origin. Its squared distances are exactly the book \(Q\)-differences. In particular, no two fan rays are parallel: their vector Gram minor is \((k_i+k_j)^2\), which cannot vanish under the condition that the sum of pair products is 1.

## Two-page fourth-order curvature constraint

**Lemma 3.** In the shrinking regime above, take four labels that occupy a fixed union of at most two pages. If their normalized unfolded planar positions have a noncollinear limit, three limiting labels are collinear (coincidences are allowed). If all four locations are distinct, three distinct points are collinear. This does not impose convex position at any time.

To prove it, put the evolving unfolded normalized planar coordinates in the frame \(v_0=0,v_1=(l,0),v_2=(b,c)\), where \(l,c\) remain bounded below by a positive constant after choosing three labels with noncollinear limit, and \(v_3\) is the remaining mark. Normalized hyperbolic \(\exp\)-coordinates \(u_i\) are based at label 0, oriented so \(u_1=(l,0)\) and \((u_2)_y\ge0\). All coordinate norms are at most 1. The hyperboloid cosine law, expanded at the origin, yields uniformly for that bounded set

\[
 d_{ij}^2=\delta^2\lVert u_i-u_j\rVert^2+
 \frac{\delta^4}{3}\det(u_i,u_j)^2+O(\delta^6).
\]

For uniformity at vanishing distances, apply the analytic local inverse of \(t\mapsto\cosh\sqrt{t}\), whose derivative at 0 is \(1/2\), to the power series for the hyperboloid cosine law. The factors involving individual zero-radius vectors are analytic via \(\sinh z/z\), so no division by either a pair distance or a norm is needed. The expansion of the cosine law uses the time coordinates \(\cosh(\delta |u|)\) and spatial coordinates \(\delta u\, \sinh(\delta |u|)/(\delta |u|)\); substituting the inverse series gives the displayed \(\delta^4/3\) determinant coefficient.

Because \(d_{ij}=\delta\lVert v_i-v_j\rVert\) exactly in the two-page unfolding, squared Euclidean distances between the \(u_i\) and those between the \(v_i\) differ by \(O(\delta^2)\). Radial norms relative to 0 coincide exactly. Polarizing distances to anchor 1 gives all \(x\)-coordinate errors \(O(\delta^2)\), since \(l\) is bounded below. The norm of anchor 2 then gives its positive \(y\)-coordinate \(c+O(\delta^2)\); polarizing distances to anchor 2 gives all \(y\)-coordinate errors \(O(\delta^2)\), since its \(y\)-coordinate stays positive. No condition on the sign or size of the fourth mark's transverse coordinate is used.

For each evolving planar configuration choose its affine dependence \(\lambda\) with \(\lambda_3=1\) and \(\sum_i\lambda_i=0,\sum_i\lambda_i v_i=0\). The coefficients are bounded and converge since the reference three stay noncollinear. The exact equality of six book and hyperbolic distances gives \(\sum_{ij}\lambda_i\lambda_j d_{ij}^2=0\). The contribution from the \(\delta^2\) term is \(-2\delta^2\lVert\sum_i\lambda_i u_i\rVert^2=O(\delta^6)\). Divide by \(\delta^4\) and take the limit: \(\sum_{ij}\lambda_i\lambda_j\det(v_i,v_j)^2=0\), now with limiting data. This sum is \(2\det(\sum_i\lambda_i v_i v_i^\top)\) by expansion of the determinant. For testing its vanishing only, translate and make a linear change of basis taking the reference triangle to \(0,e_1,e_2\); this changes the determinant by an invertible squared factor, because the affine dependence makes the moment matrix translation-invariant. If the fourth point is \((a,b)\), the coefficients are \((a+b-1,-a,-b,1)\) and the determinant is \(ab(1-a-b)\). This is zero precisely when three of the four labeled locations lie on one line, allowing coincidence, proving the claim.

## Consequence for the four-page \(2+2+2+1\) continuation

If the singleton fourth page collapses to the spine while exactly the other three pages retain positive heights and the normalized set retains at least four distinct marks, Lemma 2 forces the same-intercept three-ray fan. The collapsed singleton sits at its common intercept. At most one remaining page can retain two distinct positive-height sites: if two do, their four unfolded sites are two points each on nonparallel rays, with the common intercept not among the four. There is no collinear triple, contradicting Lemma 3. Hence at least two original double pages must lose one distinct positive-height mark (coalescence or movement to the spine on that limit). If the normalized set has only three distinct marks, the pair collapses are already automatic but the common-intercept equations need not hold. If two pages or fewer survive, this specific fan classification does not apply. These are necessary boundary conditions for a small-diameter continuation, not a sufficient construction.

