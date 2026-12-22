# Multiple exact local hyperbolic cap jets in one common priced chain

**Claim.** Fix \(A,B>0\), an integer \(d\ge0\), and any prescribed finite list of distinct caps in scaled offsets \(\xi_\nu=(s_\nu,t_\nu)\in\mathbb R^2\). For every sufficiently small \(\epsilon>0\), there is one genuinely priced separated planar-bank chain, with the fixed-field pure-plane inputs of R145b, whose actual positive O-based rails have mixed distance matching the full degree-\(d\) hyperbolic jet at **all** of the distinct caps
\[
 (A+\epsilon s_\nu,\ B+\epsilon t_\nu).
\]
All exact O feeds and intra-rail lengths are simultaneous. No genericity restriction on the prescribed distinct offsets is needed: a free original arm avoids their leading contact collisions before taking the thin exact split. These are different exact local blocks in **one** new compatible price, not simply one exact jet evaluated in several old characters. They remain near one positive noncollapsed target cap; neither widely separated arbitrary fixed centers, a uniform-width growing mesh, nor a prescribed old price is asserted.

## 1. One common baseline and one analytic reduction for all rows

Use the true split-chain fixed-order theorem for \(q\ge\max(d,3)\), over the chosen fixed supported field, so the original regular cap matches the full degree-\(q\) jet. It has enough actual reflecting seams; choose \(d+1\) of them with distinct contact derivative ratios. This uses its genuine disjoint-consecutive-seam construction, not merely the transfer matrix. Every chosen local seam has a positive actual inward incidence, strictly convex local arc, and fixed actual axial guards. In tangent coordinates its leading contact form in a scaled endpoint offset \(\xi=(s,t)\) is \(L_i(\xi)\). For these \(d+1\) gates, the ratios of the two coefficients are distinct: signed transverse adjustment at each internal gate is a linear form with two strictly positive coefficients before conversion to a tangent abscissa, and the ratios strictly increase by the positive Wronskian. The two endpoint angular magnitudes are nonzero and do not change this ratio distinctness. To ensure every prescribed offset list has distinct scalar nodes, choose the legal two-lens free arm **before** splitting. At zero split, the left cluster's transverse form is
\[
 z_L=(1-l\coth J)z_0+l\operatorname{csch}J\,z_{\rm out},
\]
and the right cluster's is
\[
 z_R=r\operatorname{csch}J\,z_0+(1-r\coth J)z_{\rm out}.
\]
The first coefficient ratio varies strictly through \(l=l(r)\); the second varies strictly directly through \(r\). Both have positive coefficients, and scaling by endpoint transverse components alters their ratios by a fixed positive factor. Each unequal pair of prescribed offsets therefore excludes at most one legal \(r\) at each limiting cluster (and none if only one coordinate differs). Choose \(r\) avoiding this finite union. Then for a sufficiently thin genuine split every selected gate retains those strict within-cluster scalar separations for the menu. Higher graph derivatives do not alter the first contact forms. If finite extra exact rows are desired, include their required first-seam noncollision tests in the finite choice as well. For every \(k=0,\ldots,d\), any \(k+1\) selected forms \(L_i^k\) constitute a basis of homogeneous binary degree \(k\), by dividing nonzero first coefficients and using the ordinary Vandermonde.

Modify each selected actual lower boundary by
\[
 f_{i,\epsilon}(x)=f_i(x)+\epsilon^{q+1}\chi_i(x/\epsilon)P_i(x/\epsilon),
 \tag{1}
\]
with one common smooth cutoff per seam, identically one on a bounded interval containing all its selected leading phase values and neighborhoods. This is not one support per center. For fixed bounded coefficients each physical second derivative perturbation is \(O(\epsilon^{q-1})\), and the function and first derivative changes are smaller. The resulting same individual convex seams retain the original positive-curvature local domains, sufficient fiber thickness, positive guard positions (including when a fixed guard has the same abscissa but distinct positive inward ordinate), and their disjointness in each actual intermediate plane. All retained straight folded axial shortcuts still attain Euclidean arclength in the actual chain. In every attained mixed row near these cap offsets the contacts are on the cutoff plateaus. The same argument as in the polynomial finite-grid reduction applies simultaneously on neighborhoods of all chosen offsets.

For clarity, after writing the physical contact coordinates as \(\epsilon\,\mathbf S\), divide the tangential stationarity equations by \(\epsilon^2\). At \(\epsilon=0\) this is the original positive internal Hessian equation and has solution \(\mathbf S=(L_i(\xi))_i\) for every \(\xi\) in those fixed bounded neighborhoods; the graph change starts above that order. The true regular root at nearby parameters comes from analytic IFT there. Both normal signs remain strictly inward, and convexity of the three or more leg lengths over the product of the actual convex seams makes it the global minimizing route. The physical root moves relative to the old one by \(O(\epsilon^q)\), with old stationary cost change \(O(\epsilon^{2q})=O(\epsilon^{q+2})\). This follows by comparing the two stationary equations in scaled variables (perturbation \(O(\epsilon^{q-1})\)) and applying the exact old stationarity for the cost comparison. In particular the normalized actual residual
\[
 G(\epsilon,\xi,\mathbf P)
   =\epsilon^{-(q+1)}
    \bigl[d_{\mathbf P,\epsilon}(X_{A+\epsilon s},Y_{B+\epsilon t})
                  - h(A+\epsilon s,B+\epsilon t)\bigr]
\]
is analytic through \(\epsilon=0\) locally in \(\xi\), with
\[
 G(0,\xi,\mathbf P)=B_{q+1}(\xi)+
              \sum_{i=1}^{d+1}2c_iP_i(L_i(\xi)).
 \tag{2}
\]
Here \(B_{q+1}\) is the original degree-\((q+1)\) homogeneous residual and \(2c_i>0\) is the cap length derivative in that fixed inward normal. Equation (2) only appeals to analyticity inside the plateau, where (1) is polynomial in scaled coordinates; it does not require an analytic compactly supported cutoff.

## 2. One Hermite system moves the jets at all centers

At each selected gate the scalar nodes \(z_{i\nu}=L_i(\xi_\nu)\) are distinct by hypothesis. Take \(P_i\) to be the unique polynomial of degree at most \(M(d+1)-1\) with specified derivatives of orders \(0,\ldots,d\) at the \(M\) scalar nodes. The Hermite interpolation is invertible: a homogeneous solution would be divisible by the product of all \((x-z_{i\nu})^{d+1}\), whose degree is too large. In particular these derivative values are independent finite shape coordinates even though they belong to one curve per seam.

The four or more mixed derivative sensitivities do not have to be independently supplied by overlapping cap prices. By (2), for each center \(\nu\) and each order \(0\le k\le d\), the homogeneous directional order-\(k\) derivative of the limiting normalized residual changes by
\[
 \sum_i 2c_i\,P_i^{(k)}(z_{i\nu})\,L_i^k .
 \tag{3}
\]
No other node, and no lower or higher derivative order of \(P_i\), enters this block. Choose \(k+1\) seam coordinates for this block providing a basis as in §1; set the unused Hermite entries to zero. The Jacobian of all normalized jet rows with these free coordinates is then block diagonal in \((\nu,k)\) with ordinary invertible Vandermonde blocks after binomial normalization. Solve the affine limiting system at \(\epsilon=0\), and apply the parametric IFT there. The finite chosen polynomials have bounded coefficients near the solution for the fixed menu. For every small positive \(\epsilon\), the resulting one set of graph shapes forces every \(D_\xi^k G(\epsilon,\xi_\nu)\), \(0\le k\le d\), to vanish. Chain rule multiplies the corresponding physical derivative residual by the nonzero \(\epsilon^{\,k-q-1}\), so these are actual matching physical jets. All cap widths, separation of nodes, and correction bounds are finite-list choices; no order- or cardinality-uniform claim is made.

For a compact family of fixed-cardinality lists of internally distinct offsets, first choose a legal arm and actual thin split at each menu with strict noncollision on both limiting clusters and all selected gates. This holds on an open offset neighborhood with a positive margin. A finite palette of those physical charts covers the compact menu family. The neighborhood, Hermite inverse and IFT bounds can be chosen uniformly on that palette after shrinking the neighborhoods with a margin. This is a common existence window for menus, not an unchanged price across different menus.

Optionally include any finite list of exact additional mixed rows outside the chosen centers whose first leading contact phases are distinct from each other and from the first-seam Hermite nodes. Augment the first polynomial with independent value conditions at these nodes (mixed Hermite/Lagrange interpolation is proved by the same multiplicity argument). The limiting derivative matrix is now block lower triangular: the extra values do not affect the center Hermite rows and each extra mixed row receives its own nonzero \(2c_1\) diagonal contribution. The same IFT simultaneously fits those exact rows. Thus fixed finite additional mesh samples and separate full-jet cap centers need not come from separate prices within this local shared chart.

## 3. One actual price and its precise limitation

All terminal/feed labels are in actual registered pure pages, the modified seams remain positive-diameter compact convex sets disjoint from their neighbors, and every computed route is the true minimum through exactly those convex sets. Invoke [R145b](https://raw.githubusercontent.com/Euricotalavan/atg-geometric-analysis/main/research/R145b-recursive-priced-planar-banks-and-separated-seams.md) on this **one** newly built geometry with the same admissible full Euclidean price J on each bank and the same physical units. Its strict positive middle arms supply real relay tags, not copied virtual foci. This gives one compatible price for all matched caps, their true local metric jets, and any additional selected total rows. The graph construction applies before this common pricing step; no separately selected full character from another cap is retained.

An independently given collection of physical caps at far-apart positions is not brought into this small common neighborhood by the argument. The construction also does not increase a price after all its arbitrary tensor evaluations have been prescribed, or build a noncollapsing cofinal family: as the menu or jet order grows, the chart window and interpolation norms may deteriorate. These restrictions are separate from the exact simultaneous claim for each finite local set.