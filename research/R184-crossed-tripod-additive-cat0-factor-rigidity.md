# R184. Rigidity of additive CAT(0) wire components of a whole crossed tripod

Let $X=T_A\times_2 T_B$, where both real tripods have three **unbounded** arms. Suppose $Y$ is a complete CAT(0) space, $F:X\to Y$, and $\rho$ is a pseudometric with
\[
 d_X(p,q)=d_Y(F(p),F(q))+\rho(p,q)\qquad(p,q\in X). \tag{1}
\]
Then $F$ is constant or it identifies $X$ with a convex copy of $(aT_A)\times_2(bT_B)$ in $Y$ for constants $a,b>0$ satisfying
\[
 \max(a,b)^2\le \min(a,b)\le \max(a,b)\le1. \tag{2}
\]
The notation on the right simply multiplies lengths in each tree factor by its indicated scalar. Conversely, every pair in (2) permits the metric decomposition (1) for the corresponding anisotropic copy. This is a theorem about genuinely additive **metric** components, not an assertion about arbitrary compatible prices.

## 1. Segment and noncollapse facts

Both terms in (1) are nonnegative, so $F$ is 1-Lipschitz. At any point on a target geodesic segment in $X$, equality in its triangle inequality forces equality in both summands. Consequently $F$ maps each actual segment into the unique corresponding segment in $Y$, and onto that segment by continuity; fractions need not yet agree.

We use the planar collapse lemma established in [the bounded Hilbert component companion](atg-r184-crossed-tripod-no-additive-hilbert-wire-component.md), §1. Briefly, if one pair in a Euclidean apartment has common image $c$ and another point $P$ has different image, choose $P$ off the collapsed pair's line. Their triangle maps into the interval $[c,F(P)]$ by segment preservation. In the open triangular interior, write the interval coordinate as a scalar Lipschitz $f$. At a differentiability point the residual triangle inequality makes $|v|-|D f(v)|$ a seminorm; averaging at $v\pm tu$ with nonzero $v$ in the kernel and $u$ outside contradicts convexity at first order unless $D f=0$. The scalar Lipschitz function is therefore constant, contradicting the vertices. This proof applies to any uniquely geodesic $Y$.

Any two points of $X$ are in one full product apartment, since at most two arms from each factor are used. If $F$ collapses a pair, it collapses that whole apartment and hence collapses $O$ with an A tip $a_k$. The apartments that use A arm $k$ and one other, with arbitrary pairs of B arms, cover $X$, so all collapse to $F(O)$. Henceforth assume $F$ is nonconstant, so $F$ is globally injective.

## 2. Every Euclidean line maps onto a complete line

Fix a Euclidean apartment and a line $\ell$ in it. For any fixed $p$ of the apartment choose source endpoints $A_t,B_t$ at signed coordinates $-t,t$ on $\ell$. Their Euclidean triangle defect through $p$ tends to zero as $t\to\infty$ (expand the two Euclidean norms at infinity, or rationalize each difference from the corresponding signed axial distance). By the residual triangle inequality, the nonnegative defect through $F(p)$ for $F(A_t),F(B_t)$ is bounded by that same vanishing defect.

Continuity, injectivity, and segment preservation parametrize $F(\ell)$ in order inside one geodesic, with monotone arclength. If both ends remain at finite arclength, they converge in the complete $Y$ to two endpoints. The zero defect then forces every $F(p)$ in that closed interval, contradicting injectivity on the apartment (for example its triangle boundary cannot embed in an interval).

Suppose exactly one end stays finite, reversing orientation to call its limit $A_\infty$. The other runs out along an actual geodesic ray from $A_\infty$: the finite endpoint can be added by completeness, and all preceding arclength subintervals agree by uniqueness and continuity. Put $p'=F(p)$, $L=d_Y(A_\infty,p')$, $M_t=d_Y(A_\infty,F(B_t))\to\infty$, and
\[
 g_t=L+d_Y(p',F(B_t))-M_t\ge0.
\]
The difference between $g_t$ and the original image defect is at most $2d_Y(A_\infty,F(A_t))$, so $g_t\to0$. For $M_t\ge L$, the CAT(0) squared convexity inequality at the fixed ray point $C_L$ at distance $L$ from $A_\infty$, with weight $L/M_t$, gives
\[
 d_Y(p',C_L)^2
 \le (1-L/M_t)L^2+(L/M_t)(M_t-L+g_t)^2-(L/M_t)(1-L/M_t)M_t^2
 =2(L/M_t)(M_t-L)g_t+(L/M_t)g_t^2\to0 .
\]
The $L=0$ case already gives the same conclusion. This would place the whole apartment in that one ray, also contradicting injectivity. Thus both ends are infinite. The continuous arclength coordinate on $F(\ell)$ takes every real value, so it is an entire geodesic line.

## 3. The image apartment is a genuine Euclidean flat and the map there is affine

Choose one direction of source parallel lines in the apartment. Since $F$ is 1-Lipschitz, points on two such lines with matching source coordinate stay within their fixed source transverse separation $D$. Therefore the two image lines are parallel. To verify the criterion in arclength parameters, center both arclength coordinates at matching source zeros and orient them by increasing source coordinate. The matched signed arclengths have the same sign and their absolute values differ by at most $2D$, by applying the triangle inequality to the two matched point pairs (the zeros and the current pair). Thus synchronized arclength comparison gives distance at most $3D$. This does not assume a priori that $F$ is affine.

By the [parallel-set product decomposition, Bridson–Haefliger II.2.14, p. 183](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/bridsonhaefligerx.pdf#page=206), the image lines are fibres in a convex set $C\times_2\mathbb R$. Take a real transverse source line. Its image is a full geodesic line in this set, and its $C$ projection is a constant-speed geodesic; this standard product fact follows by equality in the component triangle inequalities and in the Euclidean norm triangle inequality. The projection cannot be constant, since otherwise all the source parallel lines, each meeting this transverse line, would have the same image fibre, contradicting injectivity. The projection is consequently a full geodesic line in $C$. Each of its points indexes exactly one of the image parallel fibres by the transverse intersection. Their union is the image apartment and is an actual flat plane.

Thus the restriction of $F$ is a continuous bijection of Euclidean planes mapping each complete line onto a complete line. Two disjoint parallel lines stay parallel because the image map is injective and each image is a full line. Nondegenerate parallelograms and their diagonals are preserved, giving preservation of midpoints of every pair by selecting a nondegenerate parallelogram with that pair as opposite corners. Midpoint preservation and continuity make the restriction affine. No global Euclidean registration across the different apartment charts was used.

## 4. The two genuine factor scales and the allowed residual

Let $a_i,b_j$ denote unit tips, with the other factor coordinate at its root $O$. In an apartment containing two arbitrary A arms their corresponding unit displacements from $F(O)$ are opposite equal-length affine vectors. Hence all A arm speeds are the same positive $a$; all B speeds are the same positive $b$. These are at most 1 by the 1-Lipschitz bound.

For fixed $i$, and each $j$, let
\[
 c_{ij}=\tfrac12\bigl(a^2+b^2-d_Y(F(a_i),F(b_j))^2\bigr)
\]
be the inner-product coefficient of the two positive arm displacements in an apartment containing them. It is independent of which such apartment is used because it is a distance expression. The apartment using A arm $i$ and B arms $j,k$ has opposite B vectors, so $c_{ij}+c_{ik}=0$. This holds for every distinct pair among three B arms, forcing all three $c_{ij}=0$. The analogous A relations are consistent and not needed. Thus each affine apartment map has perpendicular factor directions with the same speeds $a,b$. Every pair of points lies in a common apartment, so globally its image distance is exactly
\[
 \sqrt{a^2 d_{T_A}(p_A,q_A)^2+b^2 d_{T_B}(p_B,q_B)^2}.
\]
The image is convex from the segment property in §1. Because the arms are full rays and $a,b>0$, this image as an unlabelled metric space is isometric to the original unbounded crossed tripod.

On any apartment the residual is translation-invariant with gauge
\[
 Q(v)=|v|-\sqrt{a^2 v_1^2+b^2 v_2^2}.
\]
Triangle inequality and homogeneity make it a seminorm. If $a\le b$, its second derivative at $(1,0)$ in the second coordinate is $1-b^2/a$, so nonnegativity is necessary; similarly when $b\le a$. Conversely, at a unit vector $e$ the transverse second derivative is
\[
 1-\frac{a^2b^2}{(a^2 e_1^2+b^2 e_2^2)^{3/2}}\ge0
\]
under (2), and the radial Hessian and mixed radial derivative are zero by degree-one homogeneity. Thus $Q$ is convex off the origin and across it by continuity (or use $Q\ge0$ and homogeneity on every line through the origin). It is invariant under independent coordinate sign changes, so is monotone in each nonnegative coordinate: shrinking one coordinate is a convex combination of its two sign choices. It then gives a genuine pseudometric on $X$ by taking $Q(d_{T_A},d_{T_B})$, using the factor triangle inequalities first and the $Q$ triangle inequality second. This proves the sharp converse, including the zero residual case $a=b=1$.

## 5. Conditional pricing consequence and exact limitations

In a common-scale single compatible spectral character, multiplicative wire factors give additive log prices. If a proposed mechanism explicitly produces (1) with a **genuinely CAT(0)-priced wire component** and independently verifies the residual pseudometric, either that component vanishes or it already contains the exact crossed-tripod metric by this theorem. A finite collection of nonnegative genuinely CAT(0) components exhausting the target is even more constrained: each active one is homothetic. Indeed apply the theorem to each with the others as residual, and write its scales $a_i,b_i$. The pure and diagonal distances give
\[
 \sum_i a_i=\sum_i b_i=1,\qquad
 \sum_i\sqrt{a_i^2+b_i^2}=\sqrt2.
\]
Equality in the Euclidean triangle inequality for the vectors $(a_i,b_i)$ forces them all to be nonnegative multiples of $(1,1)$.

The unbounded assumption is used essentially in §2 to take arbitrarily distant opposite ends of each source line. This does **not** assert that an additive component on a bounded menu or truncated box is already affine, or that a raw relative-twist correction is a pseudometric. One can pass to this theorem only after establishing a cofinal compatible exact additive relation on the entire product and a surviving positive component on some fixed pair, for example by a suitable pointed CAT(0) ultralimit. The theorem neither rules out an entangled selector nor constructs a crossed-tripod spectral realization.
