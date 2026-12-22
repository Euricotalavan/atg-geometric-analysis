# R181. Complete CAT(0) metric surfaces inherit compatible fixed-field prices

**Theorem (conditional on the admitted planar pricing input, as in R179).** Every complete CAT(0) metric space \((S,d)\) homeomorphic to a connected topological two-manifold **without boundary** admits a compatible spectral price over any one fixed field in the R179/R145b admitted regime. Equivalently, it has an isometric realization in a compatible priced host over that field. The result also applies to complete simply connected locally CAT(0) length surfaces without boundary, using metric Cartan–Hadamard. There is no claim for arbitrary nonmanifold CAT(0) spaces, arbitrary boundary, higher dimensions, or arbitrary prescribed earlier full prices.

## The exact geometric source

Use Chowdhury, Hu, Romney and Tsou, [*On CAT(\(\kappa\)) surfaces*, Theorem 1.4 and §7](https://arxiv.org/pdf/2309.13533#page=2), [published version](https://doi.org/10.1016/j.difgeo.2025.102307), with \(\kappa=0\). In their terminology the surface hypothesis is topological dimension two **as a manifold**, with boundary excluded (see §2 immediately after the polygon definition). The author PDF proof of the smooth approximation [§7, proof of Theorem 1.4](https://www.math.stonybrook.edu/~mromney/CAT.pdf#page=21) constructs homeomorphic uniformly small additive-distortion approximations on the same underlying surface. The needed conclusion is smooth Riemannian metrics \(g_n\) on \(S\), whose Gaussian curvature is \(\le0\) and induced coordinate-identified distances \(d_n\) satisfy
\[
 \varepsilon_n:=\sup_{p,q\in S}|d_n(p,q)-d(p,q)|\longrightarrow0.
\]
Only uniform distance convergence and the classical pointwise upper curvature bound are used; their accompanying area statements are irrelevant. A result about merely local coefficient convergence, smooth metrics with bounded integrated curvature, or unrelated GH neighborhoods would not justify the next step.

## Completeness of the approximants, then the spectral consequence

A complete CAT(0) space is geodesic and contractible. For contractibility, join each point to a fixed basepoint and use CAT(0) comparison to see that this interpolation is continuous jointly in point and parameter. Since the topology of \(S\) is that of a manifold, \(d\) is locally compact; the complete locally compact length-space Hopf–Rinow theorem gives properness. Discard finitely many \(n\) if needed so \(\varepsilon_n<\infty\). For each \(n\) and finite \(r\),
\[
 \overline B_{d_n}(o,r)\ \subseteq\ \overline B_d(o,r+\varepsilon_n).
\]
Both distances induce the **same** manifold topology. The left-hand set is closed in that topology, the right-hand set is compact by old properness, so the smooth metric is itself proper and complete. The topology also keeps the approximant simply connected. Thus each \((S,g_n)\) is an actual smooth Hadamard surface. This does not assume source metric completeness transfers under mere local or pointwise convergence; the true uniform additive bound and the topological identification prove it here.

Fix the field and one admissible pure plane once. R179 gives an isometric compatible spectral realization of \((S,d_n)\) in that same admitted field for every \(n\), via its smooth global Fermi warped metric and separated epigraph construction. Given a finite target set \(A\subset S\) and tolerance \(\eta>0\), take \(n\) with \(\varepsilon_n<\eta\). The whole label set \(A\) in this **one** priced approximant realizes every target distance to within \(\eta\). The field and the physical unit never change; only the auxiliary surface and compatible price do. Apply R143b to finite menus in the separable target to obtain one jointly compatible price on the exact metric \(d\). Equivalently restrict the price of its resulting ambient compatible spectral space to the isometric copy of \(S\). No gluing of prices at singularities, no canonical global Fermi coordinates for the nonsmooth surface, and no approximation of old tensor values is asserted.

The smoothing input is an established independent geometric theorem. The price transfer is the new consequence of the fixed-field smooth theorem. It subsumes the locally finite cone-surface approximation for this existence statement, but that simpler explicit cap proof remains a useful direct example. The broader topology is obtained **by the actual cited curvature-preserving approximation**, not by extrapolating polar, continuous warp, conical, or finite atlas arguments.

## Optional special case with boundary

A complete CAT(0) metric surface with manifold boundary also inherits this result if its entire boundary is a single nonempty **closed convex** subset of its intrinsic metric and doubling along that boundary yields the usual boundaryless topological double. Reshetnyak gluing then gives a complete CAT(0) double with each original half isometric. Apply the boundaryless theorem and restrict. Do not replace the closed-convex assumption by arbitrary piecewise geodesic boundary or glue distinct seam cycles.
