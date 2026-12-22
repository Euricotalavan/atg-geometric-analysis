# One entire hyperbolic axis and transverse rosters via products of hyperbolic books

This is an exact extension beyond the independent-normal roster. The basic construction uses a finite convex hull of *partition distance tables*. Each selected table comes from a genuine scaled hyperbolic book, and one actual fixed-field product price supplies all rows jointly. No separately assigned character is averaged or glued.

## 1. Exact partition criterion

Let \(L\subset\mathbb H^d\) be a complete geodesic, and let \(P_i\) be finitely many distinct off-axis marks with Fermi data \((z_i,r_i,\omega_i)\). The coordinate \(z\) is arclength on \(L\), the radii \(r_i\) are strictly positive, and normal unit vectors are compared by parallel translation along \(L\). On-axis labels are already in \(L\); coincident labels can be deduplicated. Write \(v_{ij}=(1-\langle\omega_i,\omega_j\rangle)/2\in[0,1]\), and set
\[
 A_{ij}=\cosh r_i\cosh r_j\cosh(z_i-z_j)-\sinh r_i\sinh r_j,\qquad
 B_{ij}=2\sinh r_i\sinh r_j.
\]
Here \(A_{ij}\ge\cosh(r_i-r_j)\ge1\), \(B_{ij}>0\). With \(F(u)=(\operatorname{arcosh}u)^2\), put
\[
 D^-_{ij}=F(A_{ij}),\qquad D^+_{ij}=F(A_{ij}+B_{ij}),\qquad
 W_{ij}=\frac{F(A_{ij}+B_{ij}v_{ij})-D^-_{ij}}{D^+_{ij}-D^-_{ij}}.
\tag{1}
\]
The first two are the *squared* same/opposite normal direction extremes and \(0\le W_{ij}\le1\). A partition \(\pi\) of the off-axis roster gives a 0–1 vector \(C^\pi_{ij}=\mathbf1_{\pi(i)\ne\pi(j)}\). Let \(\mathcal P_k\) be their finite convex hull in the \({k\choose2}\) unordered pair coordinates.

**Proposition.** If \(W\in\mathcal P_k\), then the whole metric \(L\cup\{P_i\}\) has one compatible price over every fixed admitted field. The condition is also necessary *within the following registered construction*: finite squared-distance products of scaled curvature-\(-1\) hyperbolic books, with each factor receiving the same Fermi feet and radii before scaling. It is not claimed necessary for another placement or another source.

Indeed choose a convex combination \(W=\sum_\nu\lambda_\nu C^{\pi_\nu}\) and omit zero coefficients. For the factor \(\nu\) take one complete hyperbolic book with one sheet for each block of \(\pi_\nu\), place \(P_i\) at \((z_i,r_i)\) in the sheet of its block, and place all \(L\) labels at their seam arclength coordinates. Then scale the whole factor metric by \(\sqrt{\lambda_\nu}\). A same-sheet pair has squared distance \(\lambda_\nu D^-_{ij}\); a cross-sheet pair has squared distance \(\lambda_\nu D^+_{ij}\), because its two sheets unfold to a full hyperbolic plane, and a third sheet gives no shortcut. The squared product distance is therefore
\[
 \sum_\nu\lambda_\nu(D^-_{ij}+(D^+_{ij}-D^-_{ij})C^{\pi_\nu}_{ij})
 =F(A_{ij}+B_{ij}v_{ij}),
\]
which is the target Lorentz cosine formula. For marks on the axis or distances to it, all unscaled factors independently have the exact same target Fermi distances, so summing with \(\sum\lambda_\nu=1\) leaves them exact. In the registered construction exact axis lengths conversely force the weights to sum to one, and (1) forces the claimed partition combination.

This product is genuinely available: the [scalar-offset hyperbolic-book theorem](R183-scalar-offset-seams-and-priced-hyperbolic-books.md) proves the finite **metric** flat-bank tree cofinal hypothesis, including for one block. Uniform scaling preserves that hypothesis and chosen origin. The [R187 actual product theorem](R187-product-with-flat-bank-cofinal-factor-and-spare-isotropy.md) applies iteratively to these factors from the admitted wide Hilbert reserve over the same field. It yields one compatible product price, then restricted to these jointly embedded labels. Although the distance identity uses convex weights, no spectral character itself is averaged and no separately selected book prices are glued.

## 2. Arbitrary feet and small transverse scales

Fix the feet \(z_i\), positive ratios \(r_i^0\), and the angular roster. Replace \(r_i\) by \(\epsilon r_i^0\). The exact \(W(\epsilon)\) converges to \(v\) pairwise. Indeed \(A_{ij}\to \cosh(z_i-z_j)\), \(B_{ij}\to0\), and \(F\) has continuous strictly positive derivative on \([1,\infty)\). At 1 its derivative is 2 by analytic inversion of \(\cosh\sqrt{s}\). Equivalently use the ratio of integrals of \(F'(A_{ij}+tB_{ij})\) over \([0,v_{ij}]\) and \([0,1]\). Thus if \(v\) is in the ordinary interior of \(\mathcal P_k\), the whole axis and these marks have one compatible price for all sufficiently small common positive \(\epsilon\). There is no uniformity over configurations approaching the polytope boundary.

For \(k=3\), \(\mathcal P_3\) consists exactly of triples in \([0,1]^3\) satisfying the three triangle inequalities. Necessity holds for each partition. Conversely with coordinates \(u_i\), write \(S=\sum u_i\) and put \(w_*=\max(0,S-2)\); assign weight \(w_*\) to the all-separate partition. Give the two-block partition whose one zero coordinate is \(i\) weight \((S-2u_i-w_*)/2\), nonnegative by the triangle inequalities and \(u_i\le1\). The remaining weight \(1-(S-w_*)/2\) is nonnegative and assigned to the all-together partition. This represents \(u\).

In particular, take any three normal unit vectors forming a strictly acute Euclidean triangle, with no antipodal pair. Their \(v\)-coordinates satisfy the triangle inequalities strictly by the three acute dot-product tests, and lie strictly between 0 and 1. Hence arbitrary fixed feet and sufficiently small positive transverse radii are covered, even when the three normal directions are linearly dependent. In \(\mathbb H^3\), this applies to any three distinct normal directions enclosing zero strictly in their Euclidean triangle (the unit circle circumcenter lies inside precisely for an acute triangle). The 120-degree triple is an example; it cannot be represented at equal positive common-foot radius in the one scalar warp of the separate independent-roster theorem.

A constant pair vector with value \(c\in(0,1)\) is interior to \(\mathcal P_k\) for any \(k\ge2\). If \(M={k\choose2}\), the vertices of the polytope include \(0,\mathbf1\), and \(\mathbf1-e_{ij}\) for every pair (combine just this pair, split all others). Give each of the latter weight \(\eta>0\), the \(\mathbf1\) vertex weight \(c-(M-1)\eta>0\), and \(0\) weight \(1-c-\eta>0\), choosing \(\eta\) small. These vertices affinely span all \(M\) coordinates, and a combination with all listed weights strictly positive is interior. In particular any regular-simplex normal roster (within the available normal dimension) admits arbitrary fixed feet and sufficiently small radii. For \(k=2\) the pair-merge vertex repeats zero, which causes no difficulty.

## 3. Equal foot and radius: arbitrary radius under the angular partition test

Assume all \(z_i\) coincide and all \(r_i=r>0\). Then \(A_{ij}=1\), \(B_{ij}=B=2\sinh^2 r\). If the angular table \(v\) belongs to \(\mathcal P_k\) (even on its boundary), then \(W\in\mathcal P_k\) for **every** \(r>0\).

To see this let \(\phi(t)=F(1+Bt)/F(1+B)\) on \([0,1]\). There are numbers \(a_n\ge0\), \(n\ge1\), summing to one, with
\[
 \phi(t)=\sum_{n\ge1}a_n\big(1-(1-t)^n\big).
\tag{2}
\]
For the coefficient sign, at \(x\ge0\) the identity \(\operatorname{arcosh}(1+x)=2\operatorname{arsinh}\sqrt{x/2}\) gives
\[
 F'(1+x)=2\int_0^1
      (1+x/2)^{-1/2}(1+x u^2/2)^{-1/2}\,du .
\]
Substitute \(x=B(1-y)\). Both factors then have power series of nonnegative coefficients in \(y\) and converge absolutely uniformly for \(|y|\le1\), since the binomial ratios are at most \(B/(2+B)<1\). Their integrated product has nonnegative coefficients; integrating \(\frac{d}{dy}[1-\phi(1-y)]=B F'(1+B(1-y))/F(1+B)\) from 0 gives the asserted nonnegative series. Its value at \(y=1\) is 1, so its coefficients sum to 1, and gives (2).

Represent \(v\) as separation probabilities under a random partition. The common refinement of \(n\) independent such partitions separates a pair with probability \(1-(1-v_{ij})^n\): it keeps the pair together only if all partitions do. Thus each vector on the right in (2) lies in \(\mathcal P_k\). The hull is finite and closed; (2) implies \(\phi(v)=W\in\mathcal P_k\). The proof of the proposition still uses only **finitely many** book factors, since the resulting table lies in the same finite hull. In particular an acute or right normal triple of equal foot and radius works at all radii, and so does a regular simplex of any allowable size.

This theorem does not realize continuously varying transverse radii with one selection, arbitrary rosters, or full hyperbolic space. In general \(v\) need not belong to the partition polytope: already three close normal directions on a circle can violate its required triangle inequality. For differently located feet/radii the exact row-wise test is (1); the common-refinement argument requires one common function \(\phi\).


## 4. Any three directions at an equal foot and radius

Combining books with the already admitted smooth scalar warp gives a stronger exact corollary: **the entire axis and any three marks with a common foot and a common radius \(r>0\) have one compatible price, with no angular or smallness assumption.** In fact either a product of hyperbolic books or one scalar warp suffices.

At equal foot and radius, \(W_{ij}=d_{\mathbb H}(P_i,P_j)^2/(4r^2)\). The unique effective angle \(\alpha_r(\theta)\in[0,\pi]\) whose Euclidean chord at radius \(r\) has the hyperbolic chord's length is
\[
 \alpha_r(\theta)=2\arcsin\!\left(\frac{\operatorname{arsinh}(\sinh r\,\sin(\theta/2))}{r}\right).
\tag{3}
\]
It is increasing and concave. Here is a proof, including the upper endpoint where differentiating the displayed expression directly is inconvenient. Set \(x=\theta/2\), \(v=\alpha_r(\theta)/2\), and \(y=r\sin v\). Then \(x=\arcsin(\sinh(r\sin v)/\sinh r)\) and its derivative squared on the interior is
\[
 (dx/dv)^2=\frac{(r^2-y^2)\cosh^2 y}{\sinh^2 r-\sinh^2 y}.
\]
Its log derivative in \(y\) is \(2\tanh y-[q(r+y)-q(r-y)]\), where \(q(s)=\coth s-1/s\); use \(\sinh^2r-\sinh^2y=\sinh(r+y)\sinh(r-y)\). For all \(s>0\), \(0<q(s)<1\) and \(q'(s)\le1/3\). The first bounds follow from \(s\cosh s>\sinh s\) and \(e^{2s}>1+2s\). For \(s\ge\sqrt3\), the derivative bound is immediate from \(q'(s)=1/s^2-1/\sinh^2s\). For \(s<\sqrt3\), the coefficient ratios in \((\sinh s/s)^2=\sum_{n\ge0}2^{2n+1}s^{2n}/(2n+2)!\) are at most \(1/3\), so this series is at most \(1/(1-s^2/3)\). This is the desired \(q'(s)\le1/3\). For \(y\le1\), \(q(r+y)-q(r-y)\le2y/3<2\tanh y\) for \(y>0\), by concavity of \(\tanh\) and \(\tanh 1>1/3\). For \(y\ge1\), the difference is \(<1<2\tanh y\). Therefore \(dx/dv\) is increasing, its inverse is concave, and continuity gives concavity on the closed interval in (3).

If the normalized \(W\)-triple satisfies the triangle inequalities, §1 already applies. Otherwise order its coordinates \(t_1\le t_2\le t_3\) so \(t_1+t_2<t_3\le1\). Set \(\alpha_i=2\arcsin\sqrt{t_i}\). The angular perimeter is \(\le2\pi\) since \(\arcsin\sqrt{t_1}+\arcsin\sqrt{t_2}\le\pi/2\), and \(\arcsin\sqrt{t_3}\le\pi/2\). The angular triangle inequalities also hold: the original normal angles have them, and (3) is increasing and concave with endpoints \(0,\pi\). For angles whose sum is \(\le\pi\), concavity from zero gives subadditivity. If their sum is \(\ge\pi\), (3) lies above the identity and the transformed sum is still at least \(\pi\). These two cases show preservation of all three triangle inequalities.

Three angles in \([0,\pi]\) are realized by unit vectors in \(\mathbb R^3\) whenever they satisfy those triangle inequalities and have perimeter \(\le2\pi\). For two angles \(a,b\) out of one unit vector, the angle of the remaining pair can range from \(|a-b|\) to \(\min(a+b,2\pi-a-b)\) by varying azimuth; this also covers collapsed endpoint angles by continuity. Use these model vectors at radius \(r\) and their common foot in the genuine [radial scalar warp](R188-entire-hyperbolic-axis-and-two-arbitrary-off-axis-marks.md)
\[
 (\mathbb R^3_y\times\mathbb R_z,\ |dy|^2+\cosh^2\|y\|\,dz^2).
\]
The common-foot slice is convex Euclidean by \(z\)-reflection, so (3) gives all three distances exactly. All actual distances to the entire axis remain exact by the convex radial Fermi planes. The price comes from that single admitted scalar warp in this case.

## 5. A scoped obstruction even to registered mixtures

The book criterion and scalar warp do not combine into an arbitrary roster theorem automatically. Consider the larger registered class of finite squared-distance products whose factors are either the hyperbolic books above or radial scalar warps \(|dy|^2+\cosh^2\|y\|dz^2\) in any finite transverse dimensions; each factor still uses the same (unscaled) Fermi feet and radii. Suppose all feet coincide. Normalize any pair's squared model distance by subtracting \((r_i-r_j)^2\) and dividing by \(4r_i r_j\), exactly the common-foot version of (1). In the scalar warp this is the usual normalized squared chord of unit vectors. In the book it is a partition distance. In the weighted product it is their convex combination.

For a triple put \(u=(t_{12}+t_{23})/2\) and \(w=t_{13}\) for its three normalized rows. Every such product obeys
\[
 w\le G(u), \qquad
 G(u)=\begin{cases}4u(1-u)&0\le u\le1/2,\\1&1/2\le u\le1.\end{cases}
\tag{4}
\]
This is a concave bound. For a scalar-warp factor, Cauchy–Schwarz applied to the sum of its two outer normal vectors and the middle vector yields \((2-4u)^2\le4(1-w)\). For a book factor use \(w\le\min(2u,1)\le G(u)\). Taking convex combinations preserves (4).

Now choose three target directions of signed angles \(-\theta,0,+\theta\), with \(0<\theta<\pi/2\), at one common foot, outer radii \(r>0\) and middle radius \(s>0\). As \(s\downarrow0\), the target has \(u\to(1-\cos\theta)/2\), since the incident distance is \(r-s\cos\theta+O(s^2)\) by the hyperbolic cosine formula and the numerator's lower extreme is \((r-s)^2\). But \(w=(\operatorname{arsinh}(\sinh r\sin\theta)/r)^2>\sin^2\theta=G((1-\cos\theta)/2)\), where strictness is strict concavity of \(\operatorname{arsinh}\) on the positive interval. Hence (4) fails for all sufficiently small positive \(s\), an open obstruction to this specific registered product scheme. It is not an obstruction for an alternative actual geometric source, a different factor placement or an arbitrary compatible price. In particular it does not contradict the independent small radial contraction of any finite table: here the entire uncontracted axis and the registered intrinsic radii are required.


## 6. Registration is forced by the exact axis in a larger Fermi-factor class

The preceding obstruction persists even if directions, feet, radii, curvatures and speeds of the factors are initially free, as long as the nonconstant factor axes are genuine Fermi axes in the following metric sense. Suppose an isometric copy of \(L\cup\{P_i\}\) is placed in a finite or countable rooted \(\ell^2\) product, and let \(a_\nu\ge0\) be the speed of the projected line in factor \(\nu\). Assume that for every nonconstant projected factor line and off-axis mark its factor distance to the line parameter \(t\) has the standard hyperbolic Fermi profile
\[
 f_\nu(t)=\kappa_\nu^{-1}\operatorname{arcosh}
       \big(\cosh(\kappa_\nu r_\nu)\cosh(\kappa_\nu a_\nu(t-z_\nu))\big)
\tag{5}
\]
with fixed factor curvature \(-\kappa_\nu^2<0\); here \(r_\nu\ge0\) and \(z_\nu\) may initially depend on the mark. Also allow Euclidean (or Hilbert) moving factors with distance \(\sqrt{a_\nu^2(t-z_\nu)^2+r_\nu^2}\), and stationary factors carrying any constant distance. These hypotheses hold in the hyperbolic books and radial scalar warps when using their distinguished Fermi axes, with arbitrary speed, orientation, translation and overall metric scaling. They need not hold for an arbitrary projected geodesic in those spaces. In the products used here the coordinate projections of a true geodesic have constant speed, by equality in the coordinate triangle and \(\ell^2\) Minkowski inequalities; exact axis arclength gives \(\sum a_\nu^2=1\).

**Claim.** If one positive-radius target mark has exact distances to the entire line, (5) forces all moving factors to be hyperbolic with \(\kappa_\nu a_\nu=1\), their mark feet \(z_\nu=z\) and radii \(r_\nu=a_\nu r\) in terms of the target foot \(z\) and radius \(r\). Stationary factors contribute no distance from that mark. The same holds for every positive-radius mark, so the opposite/same book rows and Euclidean horizontal warp rows are subject to (4) when target feet coincide. This enlarges the *obstruction*, not the existence class.

To prove the claim, for a moving hyperbolic component write \(b_\nu=\kappa_\nu^{-1}\log\cosh(\kappa_\nu r_\nu)\); use \(b_\nu=0\) for a moving Euclidean one. For each stationary component keep its constant value \(c_\nu\) separate. Write \(b=\log\cosh r>0\). The limits of \(f_\nu(\pm T)-a_\nu T\), \(T\to+\infty\), on the moving factors are \(B_\nu^+=b_\nu-a_\nu z_\nu\) and \(B_\nu^-=b_\nu+a_\nu z_\nu\). The absolute values of these deviations, and of the prelimit deviations, are bounded by the factor distance of the mark to \(L(0)\), by both triangle inequalities. Consequently the vectors of moving deviations converge in \(\ell^2\) even for a countable product. Comparing the leading linear coefficients of the exact squared profiles yields
\[
 \langle a,B^+\rangle=b-z,\qquad \langle a,B^-\rangle=b+z.
\tag{6}
\]
The target squared profile has constant term \((b\mp z)^2\) after subtracting its quadratic and linear terms: the hyperbolic remainder is exponentially small.

For the constant comparison one does not need uniform convergence of the factor remainders. For \(C=\cosh(\kappa_\nu r_\nu)\) and \(v\ge0\), \(\cosh(v+\log C)\le C\cosh v\), so \(f_\nu(t)\ge a_\nu|t-z_\nu|+b_\nu\ge |a_\nu t+B_\nu^+|\); use the analogous minus expression at \(-T\). For a moving Euclidean factor \(f_\nu(t)^2=(a_\nu t+B_\nu^+)^2+r_\nu^2\) exactly. Thus from the two polynomial comparisons and (6) one obtains
\[
 (b\mp z)^2\ \ge\ \|B^\pm\|^2+
     \sum_{\rm stationary} c_\nu^2+\sum_{\rm Euclidean\ moving}r_\nu^2
 \ \ge\ (b\mp z)^2
\]
by Cauchy–Schwarz and \(\|a\|=1\). It follows that \(B_\nu^\pm=a_\nu(b\mp z)\) in every moving factor, and all the displayed constant extras vanish. Adding and subtracting shows \(b_\nu=a_\nu b>0\), which excludes Euclidean moving factors, and \(z_\nu=z\).

Put \(k_\nu=\kappa_\nu a_\nu\). The first term after the affine asymptote of each hyperbolic factor distance is strictly positive:
\[
 f_\nu(z+T)-a_\nu(T+b)
 =\kappa_\nu^{-1}(1-\cosh^{-2}(\kappa_\nu r_\nu))e^{-2k_\nu T}
  +O_\nu(e^{-4k_\nu T}).
\]
Expand \(\operatorname{arcosh}(C\cosh v)=\log(2C\cosh v)-(4C^2\cosh^2 v)^{-1}+O(e^{-4v})\) to verify it. All factor squared remainders over the now common affine baseline are nonnegative by the same Fermi inequality; their sum is the target squared remainder, which is \(O(Te^{-2T})\). An individual factor with \(k_\nu<1\) would have a positive term of order \(Te^{-2k_\nu T}\) and violate this bound. Hence every \(k_\nu\ge1\); no uniform exponential expansion is needed.

At the common foot the normalized factor radius is
\[
 \frac{r_\nu}{a_\nu}=\frac{\operatorname{arcosh}(e^{k_\nu b})}{k_\nu}.
\]
This expression is strictly decreasing in \(k_\nu>0\): if \(x=\operatorname{arcosh}(e^{k_\nu b})\), the expression equals \(b/(\log\cosh x/x)\), and \(\log\cosh x/x\) strictly increases for positive \(x\) by \(x\tanh x-\log\cosh x>0\). Consequently \(r_\nu/a_\nu\le r\) with equality only at \(k_\nu=1\). Since the exact squared distance to \(L(z)\) is \(\sum r_\nu^2=r^2=r^2\sum a_\nu^2\), every moving factor achieves equality. This proves the claim including its countable version. For stationary coordinates, all marks lie at the same position as the fixed line point, so those coordinates contribute no inter-mark distances.

This converse relies essentially on the exact entire, two-sided axis and on genuine per-factor Fermi laws, not just on an approximately sampled rail. In particular it does not constrain constructions whose factor axis-to-mark rows are not themselves of Fermi form.
