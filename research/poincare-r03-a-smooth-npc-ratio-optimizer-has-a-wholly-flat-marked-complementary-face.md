# A smooth NPC ratio optimizer has a wholly flat marked complementary face

Keep the actual original strongly irreducible Heegaard marking and smooth, nonpositively curved conformal local minimum \(g\) of \(L_K/\sigma\) from the [two-sided stationarity theorem](poincare-r03-a-smooth-npc-ratio-optimizer-requires-an-open-flat-region-and-a-marked-arclength-potential.md). Fix any actual shortest common-kernel geodesic \(c\), and put \(U=\{K_g<0\}\). There is a connected component of \(\Sigma\setminus c\) **every point of which has curvature zero**. Moreover no ordinary edge of the actual trace of \(c\) has components meeting \(U\) on both of its local sides, even if those two sides belong to the same component. There is a probability combination of actual ordinary systoles such that almost every systole in the combination avoids every open complementary component that meets \(U\). These are necessary conditions on a hypothetical smooth optimizer, not an existence theorem for one.

## 1. The one-sided feasible directions have a common arclength barycenter

Let \(\mathcal S\) and \(\mu_\gamma\) be the actual compact ordinary systole space and normalized arclength measures of the two-sided theorem. Use the Laplacian sign in that theorem. Call a smooth real \(f\) feasible if \(\Delta_g f\le 0\) outside some compact subset of \(U\). Such functions form a convex cone: for any finite sum with nonnegative coefficients, use the union of the actual compact exceptional sets. The metric \(g_t=e^{-2tf}g\) is nonpositively curved for sufficiently small \(t\ge 0\), by the uniform negative curvature margin on that compact set and the curvature formula \(K_{g_t}=e^{2tf}(K_g+t\Delta_g f)\). The actual first-variation envelope and fixed \(c\) path test therefore give
\[
                         \mu_c(f)\le \max_{\alpha\in\mathcal S}\mu_\alpha(f)
\]
for every feasible \(f\).

For a finite list \(f_1,\ldots,f_m\) of feasible tests, let \(x=(\mu_c(f_i))_i\), and \(C\) be the compact convex hull of the ordinary systole test vectors. Then \(C\) meets \(x+\mathbb R_{\ge 0}^m\). Otherwise a strict separator between the compact set and the closed shifted orthant has nonnegative coordinates (orient it to be bounded below on the orthant). Its dot product gives a feasible nonnegative linear combination with its \(\mu_c\) value strictly larger than every ordinary systole value, a contradiction. The same weak compactness and closed test constraints as in the two-sided theorem give a single probability measure on \(\mathcal S\) with barycenter \(\nu\) satisfying
\[
          \int_\Sigma f\,d(\mu_c-\nu)\le 0
                      \qquad\text{for every feasible }f.
\]
When \(\Delta_g f\) has compact support in \(U\), both \(f\) and \(-f\) are feasible, so this same \(\nu\) satisfies every previous two-sided equality. Its continuous Green potential \(u\) solves \(\Delta_g u=\mu_c-\nu\), and is constant throughout \(U\), by the actual arclength estimates and the compactly supported Laplacian tests already proved. Also \(\nu(c)=0\) by transverse intersection of each ordinary systole with the true \(c\)-trace.

## 2. The supporting potential controls whole actual faces

Let \(\beta\) be a smooth nonnegative bump of unit \(g\)-area integral compactly supported in the nonempty \(U\), and let \(C_0=\int u\beta\,dA_g\), the constant value on \(U\). For any smooth \(\phi\ge 0\) on the closed surface, solve
\[
                 \Delta_g f=-\phi+\left(\int_\Sigma\phi\,dA_g\right)\beta.
\]
The right-hand side has integral zero and \(f\) is feasible. The one-sided inequality gives
\[
                 \int_\Sigma(C_0-u)\phi\,dA_g\le 0 .
\]
Thus the continuous potential satisfies \(u\ge C_0\) everywhere. It is not constant, because \(\Delta_g u=\mu_c-\nu\) gives mass one to the trace of \(c\).

On each actual connected complementary open component \(F\) of \(c\), one has \(\Delta_g u=-\nu\le0\) in distributions. If \(F\) meets \(U\), the function attains its global minimum \(C_0\) at an interior point of \(F\). The superharmonic strong minimum principle gives \(u=C_0\) on \(F\), hence \(\nu(F)=0\). For the stated distributional use, take smooth isothermal disks: the Laplacian measure inequality is the Euclidean inequality there, since the conformal multiplier cancels against the area element. Mollification on smaller disks gives the smooth superharmonic mean inequality; it passes to the original continuous \(u\). At a point of minimum this forces equality everywhere on each sufficiently small circle around it, making the minimum locus both open and closed in \(F\).

The open set where \(u>C_0\) is nonempty, and cannot lie in the trace of the smooth loop \(c\). Pick one of its points off the trace and use its actual complementary component; that whole component misses \(U\), so is flat. The collection of complementary open components meeting \(U\) is countable by second countability, and their union has \(\nu\)-mass zero. By barycentric integration almost every ordinary systole in the chosen measure has zero arclength in that union, and therefore never enters this open union. In addition, if the two sides of a regular point of the true trace both faced components meeting \(U\), continuity would give \(u=C_0\) throughout a small whole disk at the point. Its Laplacian would vanish there, contrary to its positive mass on the true \(c\) arc and to \(\nu(c)=0\). This includes a single component incident twice. No combinatorial or metric claim is made about how the flat faces fit together beyond these incidence conditions.
