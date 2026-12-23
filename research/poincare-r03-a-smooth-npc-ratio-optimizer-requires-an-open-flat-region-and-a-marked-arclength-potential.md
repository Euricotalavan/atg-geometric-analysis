# A smooth NPC ratio optimizer requires an actual open flat region

Keep the actual original strongly irreducible Heegaard marking and nontrivial common kernel \(K\), and the ratio \(L_K/\sigma\) as in [the smooth NPC limit attainment theorem](poincare-r03-marked-kernel-to-base-systolic-ratio-attains-its-smooth-npc-infimum-in-a-locally-cat-zero-limit.md). Suppose a smooth nonpositively curved metric \(g\) on that fixed surface is a local minimum among smooth nonpositively curved conformal variations of \(L_K/\sigma\). Then the open set \(U=\{K_g<0\}\) is not dense. In particular the actual marked surface has a nonempty open flat region. Every actual geodesic representing a shortest nontrivial \(K\)-class avoids \(U\). A probability combination of actual ordinary systolic arclength measures can be chosen with a Green potential for the resulting signed difference that is constant throughout \(U\). This is a necessary condition for a smooth optimizer, not a claim that a smooth optimizer exists or that any flat region is a prescribed carrier.

## 1. Actual first-variation envelope, including flat-cylinder systoles

Fix one actual shortest \(K\)-geodesic \(c\). It is primitive, since any proper root would also lie in \(K\) by torsion-freeness of both free targets. It is not a simple original curve: such a curve in this common kernel bounds both actual disks by Dehn's lemma, contrary to strong irreducibility. In particular it shares no geodesic interval with any ordinary systole, since those are simple and equal tangent lines would identify the complete geodesic traces by uniqueness for the smooth geodesic equation. Every such ordinary curve meets the actual trace of \(c\) in finitely many transverse parameter pairs (any accumulating meetings would give tangency or coincidence by compactness).

Let \(\mathcal S\) be the compact set of the actual unit-speed ordinary systoles with a chosen start and direction, regarded as parametrized loops of period \(\sigma\). Compactness follows by recording initial data in the compact unit tangent bundle; limits are still closed geodesics of length \(\sigma\) and freely homotopic to the nearby loops by uniform closeness. In particular the set includes all the different representatives of a systolic class in a flat cylinder. Write \(\mu_\gamma\) for the normalized arclength probability of a true curve \(\gamma\).

For a smooth real \(f\) with \(\Delta_g f\) compactly supported in \(U\), both signs of \(g_t=e^{-2tf}g\) stay nonpositively curved for sufficiently small \(|t|\). Indeed \(K_{g_t}=e^{2tf}(K_g+t\Delta_g f)\) in the classical Laplacian convention, and there is a uniform negative margin on the support of \(\Delta_g f\). For this variation the right derivative of the log ordinary systole is
\[
               \left.\frac{d^+}{dt}\log\sigma(g_t)\right|_{t=0}
                            =-\max_{\alpha\in\mathcal S}\mu_\alpha(f).
\]
To verify it, expansion on any rectifiable path \(\gamma\) gives
\[
 \operatorname{length}_{g_t}(\gamma)
 =\operatorname{length}_g(\gamma)-t\int_\gamma f\,ds_g
         +O(t^2)\operatorname{length}_g(\gamma),
\]
with a uniform remainder for the fixed \(f\). Testing old actual systoles gives the upper derivative bound. For the other direction use actual new \(g_t\)-systoles parametrized on a common circle at constant speed. The metrics are uniformly near-isometric, so their lengths tend to \(\sigma(g)\); by smooth dependence of the geodesic ODE and bounded initial data, a subsequence converges in \(C^1\) to an actual element of \(\mathcal S\). The limiting loop is essential by uniform closeness. Each new loop has old length at least \(\sigma(g)\), so the same expansion gives the lower derivative bound along any subsequence realizing the lower derivative.

Use the old actual path \(c\) as a test representative for the numerator of the ratio. Its path ratio is no smaller than the \(K\)-systolic ratio at all nearby metrics, and is equal at \(g\). Thus local minimality and the derivative just proved give
\[
                             \mu_c(f)\le\max_{\alpha\in\mathcal S}\mu_\alpha(f)
\]
for every such \(f\). The same applies to all real linear combinations of those test functions. For any finite list of tests, finite-dimensional separation therefore places the vector of \(\mu_c\) integrals in the convex hull of the vectors from \(\mathcal S\). The space of probability measures on the compact \(\mathcal S\) is compact in the weak topology. The integral condition for each test is closed, and the preceding finite convex-hull argument gives the finite intersection property. Hence there exists one probability measure on \(\mathcal S\) whose arclength barycenter \(\nu\), a probability measure on the surface, satisfies
\[
       \int_\Sigma f\,d(\mu_c-\nu)=0
           \quad\text{whenever }\Delta_g f\text{ is compactly supported in }U.
\]

## 2. A continuous potential and the actual flat-locus obstruction

The signed measure \(\mu=\mu_c-\nu\) has total mass zero, and neither summand is artificially assigned at a crossing. The normalized arclength of each relevant curve in a small metric ball of radius \(r\) is \(O(r)\), uniformly over \(\mathcal S\) and the fixed \(c\). Indeed split their uniformly bounded-length parametrizations into a fixed bounded number of geodesic segments shorter than the positive global injectivity radius. Each such segment is minimizing, and its intersection with a sufficiently small uniformly convex ball is one interval of length at most \(2r\); use uniqueness of its minimizing subsegments between points in the ball. Integrating over \(\mathcal S\) gives the same bound for \(|\mu|\).

On the closed smooth surface choose the mean-zero Green potential \(u\) of \(\mu\). The Green kernel and its logarithmic estimate are given, with the opposite choice of Laplacian sign if needed, in [Troyanov, Theorem 6.3 and Proposition 6.4](https://arxiv.org/pdf/2201.03354#page=10). Thus \(\Delta_g u=\mu\) as a distribution. The actual \(O(r)\) mass bound makes this potential continuous: the integral of \(1+|\log d_g(x,y)|\) on the radius-\(r\) ball against \(|\mu|\) is \(O(r(1+|\log r|))\) uniformly in \(x\), by annular decomposition. The truncated kernels off the diagonal are continuous.

For any smooth \(\phi\) compactly supported in \(U\) with integral zero relative to \(g\)-area, solve \(\Delta_g f=\phi\) on the closed surface. Then
\[
                           \int_\Sigma u\phi\,dA_g=\int_\Sigma f\,d\mu=0 .
\]
Consequently \(u\) is constant throughout \(U\), including between different components: subtract from any test in \(U\) its integral times one fixed bump of integral one supported in \(U\). The set \(U\) is nonempty by Gauss–Bonnet. It follows that \(\mu\) vanishes on \(U\). On the other hand every ordinary systolic arclength measure gives zero mass to the trace of \(c\), by the genuine transverse-contact statement in §1. Integration over \(\mathcal S\) yields \(\nu(c)=0\). Hence \(\mu_c(U)=0\); any visit of \(c\) to the open \(U\) would contribute positive arclength, so \(c\) avoids \(U\). If \(U\) were dense, continuity would force \(u\) constant everywhere, making \(\mu=0\); this is impossible because \(\mu_c(c)=1\) and \(\nu(c)=0\). Thus the complement of the closure of \(U\) is a nonempty open flat region. No correspondence between that region and a particular original disk or face is claimed.
