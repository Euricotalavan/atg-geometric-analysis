# The actual core of a rational-homology-sphere full cyclic branched cover has the same Seifert genus

## 1. Genuine cover and marked genus

Let \(K\subset Y\) be an integrally nullhomologous knot in a closed orientable rational homology 3-sphere. Take its full cyclic degree-\(m\) branched cover \(Y_m\to Y\) determined by the primitive integral meridional character of the actual exterior \(E\). Assume that \(Y_m\) is again a rational homology sphere. Write \(K_m\) for the actual ramification core and \(E_m\) for its exterior. Then
\[
g_{Y_m}(K_m)=g_Y(K).
\]
This is the connected orientable spanning-surface genus of the indicated actual knot; it is not Heegaard genus of either filled manifold.

Indeed, the monodromy sends the actual \(\mu\) to \(1\) and the actual preferred \(\lambda\) to \(0\). Thus \(E_m\to E\) is connected with one boundary torus, and the full-branch cap, in the preferred framing, has local map \((z,s)\mapsto(z^m,s)\). In this genuine marking \(\mu_m\) maps to \(m\mu\) and \(\lambda_m\) maps to \(\lambda\). The old knot has an embedded connected oriented spanning surface. Every loop in its proper exterior part has meridional degree zero, by pushing the loop slightly off the surface and using intersection with the surface to compute this degree. Consequently each lift of that proper part is an actual degree-one copy with boundary \(\lambda_m\). Add the true radial annulus in the cap to give an integral spanning surface for \(K_m\). This proves its integral nullhomology and identifies its own preferred longitude, not just a slope mapping to a multiple of \(\lambda\).

For \(W=E,E_m\) the rational first Betti number is one: meridian filling gives a rational homology sphere and quotients \(H_1(W;\mathbf Q)\) by at most one dimension, while the actual spanning surface exhibits a primitive integral character taking the corresponding meridian to \(1\). As \(W\) is connected orientable with one torus boundary, \(\chi(W)=\frac12\chi(\partial W)=0\), so \(b_2(W)=0\); \(H_2(W;\mathbf Z)\) is torsion-free by Poincaré–Lefschetz duality and the universal coefficient formula for \(H^1(W,\partial W;\mathbf Z)\), hence it is zero. Let \(\phi,\phi_m\) be the two actual integral meridional characters; the checked peripheral marking and rank one give \(\pi^*\phi=m\phi_m\).

## 2. Norm realizes the marked connected genus and cancels the covering degree

For either \(W\), put \(\psi=\phi\) or \(\phi_m\), and let \(g\) be the corresponding actual knot genus. Poincaré–Lefschetz duality identifies \(\psi\) with the relative class of a spanning surface. In particular its relative boundary is the single oriented preferred longitude class; a spanning surface supplies \(x_W(\psi)\le\max(0,2g-1)\).

Conversely take an oriented embedded representative minimizing the Thurston complexity \(\sum_C\max(0,-\chi(C))\) of this relative class. First cap each inessential boundary circle by an innermost boundary disk, pushed into a collar and smoothed, without increasing complexity or changing relative class. Delete any closed components, which represent zero since \(H_2(W;\mathbf Z)=0\). The remaining boundary circles are pairwise disjoint essential curves on one torus, hence parallel. Their signed sum is the single primitive preferred longitude class, so they have exactly that unoriented slope and signed count \(1\). Whenever both signs occur, take two adjacent oppositely oriented circles in the cyclic order and attach their intervening boundary annulus, pushed into the collar and smoothed. Its interior can be chosen disjoint from the surface after using a product boundary collar. This operation preserves the relative class, keeps the surface orientable, and does not increase total complexity: in the same component it preserves \(\chi\), and for two different components their Euler characteristics add. Delete newly closed components as before. Iterating leaves exactly one boundary circle and its single connected component. This is a proper spanning surface after adding the radial annulus in the marked meridian cap. Thus
\[
x_W(\psi)=\max(0,2g-1).
\]

Gabai's finite-cover multiplicativity is [*Foliations and the topology of 3-manifolds* (1983), Corollary 6.13, printed p. 482, PDF physical p. 38](https://projecteuclid.org/journals/journal-of-differential-geometry/volume-18/issue-3/Foliations-and-the-topology-of-3-manifolds/10.4310/jdg/1214437784.pdf#page=38); its stated compact orientable hypothesis applies to these true unbranched exteriors. In conjunction with homogeneity it gives
\[
m x_E(\phi)=x_{E_m}(\pi^*\phi)=m x_{E_m}(\phi_m).
\]
The function \(g\mapsto\max(0,2g-1)\) is injective on nonnegative integer genera, including \(g=0\), which proves the equality. This uses no irreducibility recognition or filling geometry.

In particular the result applies in every degree for which the actual native meridian-branched cap in either earlier family is a rational homology sphere: for the trivial-Alexander family this was already integral in every degree; for the nonzero-power six-turn family the earlier Laurent norm has no vanishing root-of-unity factor, so the closed cap has finite first homology in every degree. For a fixed genuine member, the knot genus is therefore constant in the degree even in the settings where the ambient Heegaard genus has a linear lower bound. No statement here assumes that the Alexander degree detects the exact old knot genus.