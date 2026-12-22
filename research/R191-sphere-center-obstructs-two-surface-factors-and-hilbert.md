# A hyperbolic sphere and center need more than two surface factors and Hilbert

**Metric result.** Let \(R>0\). The entire ambient-distance sphere of radius \(R\) in curvature \(-1\) \(\mathbb H^3\), together with its actual center, cannot embed isometrically in \(B_1\times_2 B_2\times_2 H\), for any two complete smooth Hadamard surfaces \(B_1,B_2\) and any real Hilbert space \(H\). The embedding's factor coordinates are wholly unconstrained. The proof is at exact shell scale and uses no known distances between noncentral interior points. No uniform finite error floor over varying smooth surface geometries or obstruction to three surface factors or general compatible prices is asserted.

More generally take any finite list of complete smooth Hadamard bases \(B_i\) of positive dimensions \(m_i\), and H Hilbert. For a radius-\(R\) sphere in \(\mathbb H^d\) the same obstruction holds if some subset \(I\) of the factors satisfies
\[
              \sum_{i\in I}m_i\le d-1,\qquad
              \sum_{i\notin I}(m_i-1)\le d-2 .
\tag{1}
\]
Use \(I=\{1\}\) for the two surfaces in \(d=3\). One-dimensional complete bases can also be absorbed into H.

## 1. Exact midpoint, simultaneous collapse, and small angular antipodes

Identify the sphere marks by their directions \(u\in S^{d-1}\) about the target center. The center is the exact midpoint of every original antipodal pair: the two endpoint radii are \(R,R\) and the antipodal length is \(2R\). In any alleged isometric product image the coordinatewise midpoint is therefore the projected center in every factor. Write \(p_i\) for the base projections of the center, \(z_i(u)\) for the factor placements. The maps \(U_i(u)=\log_{p_i}z_i(u)\in T_{p_i}B_i\) are continuous and satisfy
\[
                     U_i(-u)=-U_i(u)
\tag{2}
\]
for all \(u\), by the actual smooth unique antipodal geodesic through \(p_i\). Hilbert coordinates are likewise exact negatives relative to the center. Apply [Borsuk–Ulam](https://doi.org/10.4064/fm-20-1-177-190) to the direct sum of \(U_i\) for \(i\in I\), using the first bound of (1) (dimension zero is trivial). There is a direction \(u_0\) at which every one of these base coordinates is collapsed: \(z_i(u_0)=p_i\). Let \(J\) be **all** base factors with \(z_i(u_0)=p_i\), including any further factors that collapse. Every \(i\notin J\) has \(U_i(u)\ne0\) in a neighborhood of \(u_0\); its unit-vector direction there lives in a single coordinate neighborhood of its actual Euclidean unit tangent sphere of dimension \(m_i-1\). For \(m_i=1\) that direction is constant on a sufficiently small neighborhood. Radii may vary; the direction maps are continuous and their local coordinate maps are injective.

For small \(h>0\) and \(\omega\in S^{d-2}\subset u_0^\perp\), set
\[
       u_h(\omega)=\cos h\,u_0+\sin h\,\omega.
\]
Apply Borsuk–Ulam to the direct sum of the local direction maps for \(i\notin J\), evaluated at \(u_h(\omega)\), using the second bound of (1) and \(I\subset J\). There is a pair \(\omega,-\omega\) giving **identical** ray directions in every noncollapsed factor. For \(d=2\) under (1) the residual direction map has zero-dimensional Euclidean target and the pair may simply be the two points of \(S^0\). Put \(v=u_h(\omega)\), \(w=u_h(-\omega)\). Their actual shell angular separation is \(2h\), because \(v\cdot w=\cos(2h)\) with \(0<2h<\pi\). The four marks \(v,-v,w,-w\) lie, in every noncollapsed factor, on one genuine line through \(p_i\), with \(v,w\) on the same positive ray and their antipodes on its opposite by (2). In particular the argument did not confuse equality of unoriented lines with equality of the oriented local ray.

## 2. The even deficit is too small in the entire product

For each factor let \(r_i(u)=d_i(p_i,z_i(u))\), using the Hilbert convention as well. Define its even deficit for the four marks by
\[
 \mathcal E_i(v,w)=
 \frac14\sum_{\epsilon,\eta=\pm1}d_i\bigl(z_i(\epsilon v),z_i(\eta w)\bigr)^2
                    -r_i(v)^2-r_i(w)^2 .
\tag{3}
\]
For the Hilbert factor this is exactly zero by the parallelogram identity and opposite coordinates. In each \(i\notin J\) it vanishes by the same identity on the actual single metric line from §1.

For \(i\in J\), the alleged product embedding and the real shell path bound give both projected radii \(\le\sinh R\,h\): the original shell points \(v,w\) can be joined to \(u_0\) on the shell by paths of arclength \(\sinh R\,h\), and the projection is 1-Lipschitz. Their antipodes have the same bound by (2). In true smooth Riemannian normal coordinates at the fixed \(p_i\), \(g_{ab}(X)=\delta_{ab}+O(|X|^2)\) on a fixed small coordinate ball; the implicit constant may depend on that actual one host and point. For these \(O(h)\) coordinates, squared distances satisfy
\[
 d_i(\exp_{p_i} U,\exp_{p_i} V)^2
                      =\|U-V\|^2+O(h^4)
\]
uniformly over the four input pairs as \(h\to0\). Indeed the Euclidean straight-coordinate segment gives the upper bound, and the actual minimizing geodesic lies in the same \(O(h)\) normal ball by CAT(0) convexity of the radius ball; there the quadratic norm matrices are \(I+O(h^2)\), giving the lower via Euclidean chord length. In (3) the Euclidean approximations cancel exactly by (2), with the radial squares already literal log norms. Hence \(\mathcal E_i(v,w)=O(h^4)\) for each collapsed factor. The list is finite, so the true whole-product deficit is \(O(h^4)\), regardless which \(\omega\) the topological step selected at each h.

But the original hyperbolic deficit at shell angle \(\theta\), with \(F(x)=(\operatorname{arcosh}x)^2\) and \(a=\sinh^2R\), is
\[
 \frac{F(1+a(1-\cos\theta))+F(1+a(1+\cos\theta))}{2}-2R^2
     =\frac a4\big[F'(1)-F'(1+2a)\big]\theta^2+O(\theta^4).
\]
The first coefficient is strictly positive, since
\(F'(x)=2\int_0^\infty(x+\cosh s)^{-1}ds\)
is strictly decreasing for \(x\ge1\). Here \(\theta=2h\), giving a strictly positive coefficient of \(h^2\), in contradiction with the \(O(h^4)\) product bound. This proves the exact theorem. The normal-coordinate constants were only controlled in the one fixed smooth candidate host. This argument alone does not turn the obstruction into a uniform finite-table floor when the surface geometries vary.


**Review status.** Independent analytic review passed on the proof and stated scope; not Lean-formalized.
