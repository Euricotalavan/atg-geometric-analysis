# An actual punctured-source immersion into three-space has a boundary-height and concave Gauss-curvature Heegaard-genus certificate

R765, Seat4. Genuine new geometric target for the Hilden–Montesinos–Thickstun (HMT) punctured-source immersion program. It uses actual smooth boundary tangencies to construct real ordinary handles, not only immersed-surface degree, homological cells, or a count of abstract critical points. It does not assert a universal bound on the curvature quantity.

## Theorem

Supply a genuine closed connected orientable smooth 3-manifold Q, an actual embedded 3-ball B, and an actual smooth codimension-zero immersion
\[
 f:P=Q\setminus\operatorname{int}B\longrightarrow\mathbf R^3
\]
which is an immersion of the manifold-with-boundary (local extension to a neighborhood of its boundary is allowed and will be used). In particular the interior derivative is nonsingular. Endow the actual boundary S=\(\partial P\) with the metric induced by \(f|_S\), which is an ordinary immersed sphere. Write \(n(x)\) for its outward unit normal as defined by the actual outward side of P.

For a generic unit direction \(v\in S^2\), let \(h_v=\langle v,f\rangle\). Count the actual local maxima of \(h_v|_S\) at which the derivative of \(h_v\) in the inward direction of P is positive; denote their number \(M_{\rm in}(v)\). Count the actual local minima of \(h_v|_S\) at which the derivative in the outward direction is positive; denote \(m_{\rm out}(v)\). Then
\[
 \mathrm{Hg}(Q)\le \min\{M_{\rm in}(v),m_{\rm out}(v)\}.
\]
In particular this is a real same-Q handlebody splitting, not just a bound on the rank of its fundamental group.

Define the second fundamental quadratic form by
\[
 \mathrm{II}_{n,x}(w,w)=\langle n(x),\,D^2(f|_S)_x(w,w)\rangle
\]
using local coordinates (the normal component is coordinate-independent). This sign convention makes this form negative definite on a round embedded sphere with its outward normal. Let E be the actual open set where \(\mathrm{II}_n\) is positive definite, i.e. the **concave elliptic points relative to the actual interior side**. Let
\[
 A_{\rm conc}(f)=\int_E K\,dA,
\]
where K is Gaussian curvature of the immersed boundary. Then the stronger coordinate-independent quantitative certificate is
\[
 \boxed{\displaystyle \mathrm{Hg}(Q)\le
     \left\lfloor A_{\rm conc}(f)/(4\pi)\right\rfloor.}
\]
Consequently for a simply connected source, an actual generic direction with one of the indicated counts at most two, or an actual immersed boundary with \(A_{\rm conc}<12\pi\), reaches the independently established classical genus-at-most-two recognition theorem under its actual hypotheses. The genus-zero condition \(A_{\rm conc}<4\pi\) directly gives a genuine two-ball splitting; for genus one, actual simple connectedness and the elementary solid-torus gluing calculation already suffice. No arbitrary upper bound on \(A_{\rm conc}\) is claimed.

## 1. HMT supplies the genuine immersed punctured source, not its geometric bound

For the research setting, the primary classical paper H. M. Hilden, J. M. Montesinos, T. Thickstun, *Closed oriented 3-manifolds as 3-fold branched coverings of S³ of special type*, Pacific J. Math. 65 (1976), 65–76, [official publisher PDF](https://msp.org/pjm/1976/65-1/pjm-v65-n1-p08-s.pdf), Theorem 4, printed pp.73–74, supplies a genuine simple-threefold branched map of every closed oriented PL 3-manifold with the actual upper nonordinary locus the boundary of a disk. Their §1 and §2 (pp.65–66) explicitly distinguish the upper ramification locus B(p) from the lower branch set, and for a simple threefold map each lower branch point has precisely one ramified and one ordinary upper point. Therefore the disk boundary is a single actual ramification circle and its homeomorphic image is a single actual lower branch knot. In the joint hyperbolic IHS normalization context there is additionally the genuine specified signed axis linking and hyperbolic regular completion, but none of those additional properties is needed just to obtain the punctured-source immersion.

Choose a point of the lower branch knot, its two actual upper inverse points (one on R, one on the singleton J), and an actual embedded arc joining them whose interior misses the genuine ramification spanning disk D. Such an arc can be chosen since the complement of a proper small ball neighborhood of the embedded disk is connected, and an embedded path can be terminated through the collar of that neighborhood at the chosen boundary point of D; if the chosen J point is already nearby, the same local construction or a slight generic choice of point works. This is exactly the actual ball construction used in HMT Theorem 5, printed p.75 (a regular neighborhood of the disk together with that one-ended arc is a 3-ball). Take a genuine embedded ball B containing that disk, arc, and both inverse points strictly in its interior. The entire ramification locus lies inside B. Thus the branched projection restricted to \(P=Q\setminus\operatorname{int}B\) has no ramification, remains a local homeomorphism/immersion near every P point including its boundary in Q, and misses the chosen actual lower point: its whole inverse fiber is already in \(\operatorname{int}B\). Since P is compact, it also misses a neighborhood of that point. Identify its complement in \(S^3\) with \(\mathbf R^3\).

The PL/smooth version in the primary is explicit: at the start of Theorem 5 the authors smooth their map to a regular immersion away from the branch cover; choose a smooth genuine ball boundary away from that locus in the above regular neighborhood. Equivalently the local smooth regular-sheet charts on the region off ramification give the same orientation-compatible immersed punctured manifold. All counts and curvatures below are for the resulting supplied **actual** smooth immersion, not a fabricated smooth model of an abstract tensor. HMT §5 p.75 expressly suggests simplification of this at-most-three-sheeted immersion as an approach to Poincaré; no such simplification is assumed here. The present theorem supplies a different measurable conditional certificate. It does not assert that the chosen immersion has any uniformly small curvature or height count, nor that the hyperbolic joint normalization already controls those quantities.

## 2. Boundary critical points: signs and genuine ordinary Morse handles

Take a unit direction v. Since \(df\) is nonsingular on the dimension-three P, the ordinary height \(h=\langle v,f\rangle\) has no critical points in P (the full derivative never vanishes). At a critical point of its restriction \(g=h|_S\), the normal derivative is nonzero. A generic v makes all these boundary critical points Morse: a height critical has \(n(x)=v\) or \(-v\), and its Hessian is nonsingular precisely when \(\mathrm dn_x\) is nonsingular; by Sard choose v and −v both regular values of the actual smooth Gauss map. Their inverse sets are then finite. Equal critical values can subsequently be separated by the ordinary small perturbation of Morse critical values without changing indices.

For rigor we now turn the boundary critical count into an ACTUAL ordinary smooth Morse handle decomposition, avoiding any ambiguity about left/right half-handles. Extend the smooth height across the boundary into a small genuine collar in the removed B, with outward coordinate \(u\ge0\), leaving the immersion-defined h on P. The extension is available in the HMT case because the map is an immersion in a neighborhood of the boundary; for a general smooth supplied immersion a smooth extension of h to a collar is sufficient. Write the extension \(h_{\rm ext}(x,u)\), for collar points \(x\in S,0\le u\le\delta\). Its tangential restriction at \(u=0\) is g, and at every g-critical point \(x_i\), \(\partial_u h_{\rm ext}(x_i,0)\ne0\) since the full h differential is nonzero. Choose \(\delta>0\) small.

By the implicit function theorem applied to the tangential differential \(d_x h_{\rm ext}\), each of the finitely many nondegenerate g-critical points has one smooth continuation \(x_i(u)\) for \(0\le u\le\delta\), with its original tangential Morse index \(\lambda_i\in\{0,1,2\}\). There are no other tangential criticals for small \(\delta\): the tangential gradient of g is bounded away from zero outside small disjoint neighborhoods of its criticals, and within each neighborhood uniqueness is furnished by the IFT after shrinking. Let
\[
 a_i(u)=\partial_u h_{\rm ext}(x_i(u),u).
\]
Taking \(\delta\) smaller ensures each \(a_i\) is bounded away from zero and has its original sign.

On this actual collar define a smooth ordinary function
\[
 H_C(x,u)=h_{\rm ext}(x,u)+C\phi(u),\qquad
 \phi(u)=\begin{cases}0,&u\le0,\\
 e^{-1/u^2},&u>0.\end{cases}
\]
It agrees smoothly with the old h inside P and has no critical points there. Here C is a sufficiently large positive real number. For small positive u,
\[
 \phi'(u)>0,\qquad
 \phi''(u)/\phi'(u)=2/u^3-3/u\longrightarrow+\infty,\qquad
 \phi'(u)/\phi(u)=2/u^3.
\]
Tangential critical equations on the outer collar are exactly \(x=x_i(u)\), since the added term is independent of x. A full critical then requires
\[
 a_i(u)+C\phi'(u)=0.
\]
If \(a_i(0)>0\), there are no such roots. If \(a_i(0)<0\), set \(\sigma_i(u)=-a_i(u)>0\). Its logarithmic derivative is bounded (smooth and positive on the compact interval). Choose \(\delta\) sufficiently small that
\[
 \phi''/\phi'>\sigma_i'/\sigma_i
\]
on \(0<u\le\delta\) for every negative branch. Thus \(C\phi'/\sigma_i\) is strictly increasing from zero and, for large C, ends above one. There is exactly one full critical \(u_i\in(0,\delta)\) for each such negative branch, with \(u_i\to0\) as \(C\to\infty\). The full Hessian there has tangential block of index \(\lambda_i\), and scalar normal Schur complement
\[
 \frac{d}{du}\bigl[a_i(u)+C\phi'(u)\bigr]_{u_i}>0,
\]
because at the root this derivative equals \(\sigma_i(u_i)(\phi''/\phi'-\sigma_i'/\sigma_i)\). The derivative along \(x_i(u)\) is precisely the normal Schur complement, by differentiating the tangential critical equations and using the inverse tangential Hessian. Hence the actual ordinary Morse index is exactly \(\lambda_i\). This verifies the sign convention: negative **outward** derivative \(a_i(0)<0\) is positive inward derivative, and occurs exactly once as an ordinary index-\(\lambda_i\) handle in this expanded punctured source.

It remains to make the actual collar outer boundary a regular upper level without adding topology or criticals. Let M bound \(h_{\rm ext}\) above on the compact collar and h on P, and choose T>M+1. Let M₁ bound \(|\partial_u h_{\rm ext}|\) on the collar. For small \(\delta\) assume \(2/\delta^3>M₁\). Whenever \(H_C(x,u)=T\) on the collar, \(C\phi(u)=T-h_{\rm ext}(x,u)>1\), and
\[
 \partial_uH_C\ge-M_1+C\phi(u)\frac2{u^3}>0.
\]
For large C, at \(u=\delta\) every H_C value is above T, whereas at \(u=0\) every value is below. Thus each outward collar fiber crosses level T exactly once, since every crossing is strictly upward; the resulting graph \(u_C(x)\) is smooth by the IFT. All above-listed criticals lie below T for large C, because at their roots \(C\phi(u_i)=\sigma_i(u_i)u_i^3/2\to0\). Therefore \(P_C=P\cup\{0\le u\le u_C(x)\}\) is a genuine compact collar enlargement diffeomorphic to P, with boundary the regular upper level T, and H_C is an ordinary Morse function on it with exactly the criticals just counted. If necessary perturb their critical values apart within small disjoint collar neighborhoods, keeping nondegenerate indices and the regular boundary. This construction does not require the collar enlargement's auxiliary Morse function H_C still to be a height of the branched map. It exists on the actual punctured source and supplies its true handle decomposition.

## 3. Actual same-Q Heegaard splitting and height bound

Let \(a_j\) count the criticals of index j of this ordinary Morse function, equivalently actual boundary criticals of g of index j with positive inward derivative of h. There are no index-three criticals. The standard ordinary Morse handle construction gives a genuine 0/1/2-handle decomposition of the actual punctured P with precisely these counts. Cap its spherical regular boundary by the old ball, or an abstract ball with the specified actual boundary identity, giving the same closed Q (the collar diffeomorphism and ball extension are ordinary PL/smooth gluing, not recognition of unknown manifolds). Add the single terminal 3-handle. Rearrange this actual handle decomposition in order of index by the standard handle ordering theorem; no assumption that a particular height ordering itself is self-indexing. For the ordinary ordered Morse-to-Heegaard construction see, e.g., D. Calegari, *3-Manifolds*, Ch.1 §1.5, [author text](https://math.uchicago.edu/~dannyc/books/3manifolds/3_manifolds_chapter_1.pdf), printed p.23; the elementary handle rearrangement and decomposition are classical independent of 3-manifold recognition.

The 0/1-handle portion is a genuine connected handlebody: higher handles cannot connect components since their attaching regions are connected, and Q is connected. Its genus is \(a_1-a_0+1\), from the actual incidence graph of its balls and 1-handles. The dual 0/1-handle portion from the 3/2-handles is a genuine handlebody (one 3-handle gives one dual 0-handle) of genus \(a_2\), with the same splitting surface. Equivalently \(\chi(P)=1\), since any closed connected orientable 3-manifold has \(\chi(Q)=0\), and removing the interior of a ball changes this by one, so \(a_0-a_1+a_2=1\). Therefore the construction proves
\[
 \mathrm{Hg}(Q)\le a_2=M_{\rm in}(v).
\]
Replacing v by −v reverses inward/outward derivative signs and replaces every boundary Morse index λ by \(2-\lambda\). Thus \(M_{\rm in}(-v)=m_{\rm out}(v)\), giving the two-sided height bound asserted. No group presentation rank was used as an upper bound on geometric genus.

## 4. Exact concave Gauss-map integration

At a boundary critical, v equals n or −n, and the Hessian of g on S is respectively \(\mathrm{II}_n\) or \(-\mathrm{II}_n\). Indeed the first derivative vanishes and the Hessian of the height is the ambient second derivative component in direction v, with no tangent ambiguity at a critical point. Since v is normal there, the sign of the inward derivative of full h is positive precisely if \(v=-n\) (outward direction of the actual immersed domain has positive inner product with n). It follows that
\[
 M_{\rm in}(v)=\#\{x\in E:n(x)=-v\},\qquad
 m_{\rm out}(v)=\#\{x\in E:n(x)=v\}
\]
for regular generic directions. This is the exact *concave* elliptic set E, not all points of positive Gaussian curvature. For a round sphere, E is empty; the convex maximum of height is an outward-normal maximum and is not counted.

For the actual immersed S² the absolute Jacobian of its unit normal Gauss map \(n:S\to S^2\) equals \(|K|\) with respect to the induced metric. On E, K>0. The area/coarea formula for this smooth map gives, counting actual inverse points with multiplicity one at regular values,
\[
 \int_{S^2}M_{\rm in}(v)\,d\omega(v)=\int_E K\,dA
 =\int_{S^2}m_{\rm out}(v)\,d\omega(v).
\]
The antipodal map preserves sphere measure, and the critical values of the Gauss map have measure zero; self-overlap of the actual immersion does not identify different physical points of S in this integral. This is the ordinary Gauss-map Jacobian plus area formula, not a statement of total signed Gauss-map degree. Since for almost every v the actual nonnegative integer \(\mathrm{Hg}(Q)\) is at most \(M_{\rm in}(v)\), integrate:
\[
 4\pi\,\mathrm{Hg}(Q)\le A_{\rm conc}(f).
\]
This proves the claimed bound.

Crucial limitation: Gauss–Bonnet on the actual immersed boundary only gives \(\int_S K\,dA=4\pi\). It does NOT bound the integral over the concave positive-definite region E from above, nor the total absolute curvature, and cannot by itself force genus two. The additional branch/disk/hyperbolic geometry would have to supply an actual upper estimate for this subset or exhibit a particular height with few inward maxima/outward minima. That is a concrete new geometric-forcing target, not a completed Poincaré argument. Independent hostile WHOLE requested.
