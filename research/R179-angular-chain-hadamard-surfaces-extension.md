# Finite angular chains for any smooth Hadamard surface

**Subsequent extension, submitted for independent audit.** In the same fixed-field and admitted pure planar price regime as the hyperbolic polar-chain theorem, every smooth complete simply connected Riemannian surface with Gaussian curvature \(K\le0\) admits a compatible spectral price system inducing its given metric. This uses only finite overlapping angular chains with rowwise genuine relay certificates and fixed-field metric completion. It asserts neither general CAT(0) priceability nor a canonical tensor character.

## 1. Convex polar caps from the Jacobi equation

Fix an auxiliary polar origin O. By Cartan–Hadamard, global geodesic polar coordinates have metric
\(dr^2+G(r,\theta)^2d\theta^2\) away from O, with radial scalar Jacobi equation
\[
 G_{rr}(r,\theta)=-K(r,\theta)G(r,\theta),\qquad
 G(0,\theta)=0,\quad G_r(0,\theta)=1.
\]
The Jacobi field is positive for \(r>0\) (no conjugate points, or directly the equation and initial conditions up to any proposed first zero), hence \(G_{rr}\ge0\), \(G_r\ge1\), \(G\ge r\). On any fixed compact radius/angle window, \(g(r,\theta)=G(r,\theta)/r\) is smooth and bounded with bounded spatial/angle derivatives, extending at \(r=0\) by \(g(0,\theta)=1\). For example \(g(r,\theta)=\int_0^1 G_r(sr,\theta)\,ds\); the curvature pulled back along the radial geodesics and the linear Jacobi solution are smooth in both parameters, including \(r=0\). Convexity of \(G(\cdot,\theta)\) and zero at 0 give \(g_r\ge0\).

Use the same rail mesh \(\beta_i\), seam angles \(\theta_i\), and half-gaps \(h_i\) as in the hyperbolic full-plane extension, over a sector of width strictly less than \(\pi\). Use each reference seam's polar lower graph \(\phi_i(r)=h_i(g(r,\theta_i)-1)\); keep its upper \(\phi_*\) and radius \(R\) cuts. For sufficiently fine mesh the planar abscissa of \(p(r)=r(\cos\phi_i(r),\sin\phi_i(r))\) is increasing and its ordinate nondecreasing. The signed curvature calculation now reads
\[
 \det(p',p'')=2\phi_i'+r\phi_i''+r^2(\phi_i')^3
            =h_i G_{rr}(r,\theta_i)+r^2(\phi_i')^3\ge0.
\]
This works even though \(g_{rr}\) need not be nonnegative. Thus the lower graph is a convex monotone epigraph curve, and the same Euclidean halfspaces and disk cut give exactly its polar fibers \(\phi_i(r)\le\phi\le\phi_*\) in a real positive-diameter compact convex seam. Register these actual seams by the successive reflection-coordinate conventions from the hyperbolic chain, always with the same admitted full Euclidean price on each old/new pure plane in the physical registration. All named rails are true straight pure rays from the one O. Adjacent pricing is the R145b relative whole-plane extension, not the disjoint-chain intrinsic metric theorem.

## 2. Cell comparison without constant-curvature formulas

Consider two endpoints of an angular cell \((r,\theta),(s,\theta+\alpha)\), with \(0\le r,s\le R\), \(0<\alpha<\pi\), and adjacent seam half-weights summing to \(\alpha\) (one weight zero at a rail endpoint). With minimal controller angles the actual folded Euclidean chord has norm coordinates
\[
 (\Delta,\,2\sqrt{rs}\sin(\alpha\bar g/2)),\qquad \Delta=s-r,
\]
where \(\bar g\) is the half-gap weighted mean of the two sampled \(g\)'s. Define the comparison
\(J_c=\sqrt{\Delta^2+\alpha^2G(r,\theta)^2}\).
Because \(\sqrt{rs}\) lies between \(r,s\), the derivatives of \(g\) are bounded, and \(\sin v=v+O(v^3)\), this device cell satisfies
\[
 |D_{\rm E}-J_c|\le C\alpha(|\Delta|+\alpha) \tag{1}
\]
on the fixed radius/angle window for small mesh. The proof bounds the difference of the second norm coordinates using
\(|\sqrt{rs}\bar g-rg(r,\theta)|\le C(|\Delta|+\alpha)\).

The genuine target cell satisfies the same bound for positive radii. Upper bound: use the path linearly interpolating radius and angle; replacing its polar angular coefficient by the constant \(G(r,\theta)\) changes length by at most \(C\alpha(|\Delta|+\alpha)\), by the Lipschitz comparison of the second Euclidean norm coordinate in the polar speed integrand.

For the lower bound and later sampling, the genuine target geodesic remains in the closed angular sector between its endpoints. On a Hadamard surface each complete line through O separates the surface into geodesically convex halfplanes: under the global polar diffeomorphism they are the two usual polar halfplanes, and leaving one and returning would give two distinct crossings of the separating geodesic, contrary to uniqueness of the intervening geodesic subsegment. The sector of opening less than \(\pi\) is the intersection of two such halfplanes. The geodesic between positive endpoints at different directions in that sector cannot hit O (its smooth extension through O would require opposite directions); its angle is strictly monotone. Indeed repeated angle would force its intervening geodesic arc to lie on the same radial ray by uniqueness, then the whole geodesic would be radial by uniqueness of the geodesic initial-value problem. Its radius stays at most \(R\) by CAT(0) distance convexity. Also its length is at most \(|\Delta|+C\alpha\) by a radial-plus-circular comparison, so every radius on it differs from \(r\) by at most that bound. Hence replacing its angular coefficient by \(G(r,\theta)\) changes its length by at most \(C\alpha(|\Delta|+\alpha)\): the pointwise coefficient error is \(O(|\Delta|+\alpha)\), and the total angle variation is exactly \(\alpha\). Minkowski's integral triangle inequality in these constant-coefficient coordinates gives lower length at least \(J_c\) for the replaced integrand. This proves the lower bound. If either radius is zero, the true target and folded Euclidean cells coincide exactly with \(|\Delta|\), so no polar directional argument at O is needed. Combining,
\[
 |D_{\rm E}-D_{\rm target}|\le C\alpha(|\Delta|+\alpha) \tag{2}
\]
uniformly on the compact radial/angular window.

## 3. One price for each finite target table, then fixed-field completion

For any two distinct named rails in that sector, minimize their actual folded Euclidean path over the product of the intervening convex seams. As in the constant-curvature proof, angular excesses can all be chosen minimal for any fixed radii (the angle differences lie in \((0,\pi)\) and chord length is monotone). A minimizer exists by compactness, and its radial variation is \(\le a+b\le2R\) since the competitor through O costs \(a+b\). For the lower value bound, sum (2) against the target triangle inequality along its nominal angular cells, using
\(\sum \alpha|\Delta|\le2R\mu\), \(\sum\alpha^2\le\mu\Theta\), where \(\mu\) is the biggest rail gap and \(\Theta<\pi\) the sector width. For the upper bound, sample the actual target geodesic at every intervening nominal angular side, using angular monotonicity just proved; its total radial variation is no more than its length \(\le2R\). Sum (2) against these actual subsegments. This shows the optical product cost approximates the target with error \(O(\mu)\).

For any fixed positive-radii target pair between distinct directions of angle \(<\pi\), its genuine target distance is strictly less than \(a+b\): otherwise the two radial arms would be a genuine minimizing geodesic through O and the directions would be opposite. For a fixed finite menu one mesh fine enough works simultaneously for every such pair. Therefore each required product minimum is \(<a+b\), all its internal radii are positive, and its pure folded arms are nonzero. Actual adjacent two-arm minimization is inherited by every optimal contact when neighbors are held fixed; the recursively retained adjacent R145b pricing makes those triples actual geodesics in one price. Their true nonzero common pure segments yield local-to-global CAT(0) equality for each requested whole path there. Same-rail pairs and O wires are pure and exact. No arbitrary remote intrinsic metric or infinite glue is used.

Finally any finite target set in the given Hadamard surface is contained strictly in some geodesic halfplane. For a direct separation construction, take a point \(p\) and a geodesic ray to \(O\) beyond a ball about \(p\) containing the whole set. The line through O perpendicular to \(pO\) has O as nearest point to \(p\) by the first variation and convexity of squared distance along the line. It is disjoint from the target-containing ball, which is connected, so all target points lie in one of its strict halfplanes. Using this O, the finite radial directions lie in a sector of opening strictly less than \(\pi\), and their radii are bounded. Use meshes containing their exact angles and refine at that finite window. This gives one jointly priced finite approximant per desired precision, with the same field and common physical scale. R143b gives the complete target surface's exact compatible metric price system. No uniform curvature bound on the entire surface was needed: the construction and comparison constants concerned only compact finite windows.
