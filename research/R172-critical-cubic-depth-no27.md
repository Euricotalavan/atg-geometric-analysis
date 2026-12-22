# R172: the physical cubic-depth endpoint is impossible

This is a separate small-scale pure metric theorem. Let one site p occupy a Euclidean-book page, and let five exterior sites occupy three other open pages with occupancies 2+2+1. Suppose all exterior mutual distances and all p-to-exterior distances match a hyperbolic plane of curvature −1. Fold into the plane seen from p's page. Let \(\varepsilon\to0\) with bounded folded coordinates after division by \(\varepsilon\), all five limiting exterior spine-longitudes distinct, and p's depth bounded below by a positive constant times \(\varepsilon\). Then the five exterior depths cannot all be \(O(\varepsilon^3)\). There is no positive lower guard on any of the individual exterior depths at that scale. The theorem applies to the 27-wire triple-page slate regardless of the omitted pair's separation by ignoring the other two triple-page labels. The exterior-longitude distinctness and off-spine p guard remain essential hypotheses.

## Exterior chord and physical scaling

Use one exact exterior double A as the anchor chord; write its endpoints a,b at physical folded coordinates \((0,0),(\varepsilon L_\varepsilon,0)\), \(L_\varepsilon\to L>0\). Choose the physical y direction toward the exterior side. Write d, d_a,d_b for limits of true exterior depths divided by \(\varepsilon^3\), all nonnegative. The actual rescaled spine ordinate at the \(\varepsilon^3\) scale converges along the horizontal scaled coordinate x to
\[
 \ell(x)=-d_a+mx,\qquad m=(d_a-d_b)/L.
\]
Indeed the chord-to-spine slope is \(O(\varepsilon^2)\); the vertical component of its unit normal tends to 1, so its signed depth normalization tends to the ordinary ordinate excess. For each label i outside A, write coordinates \((\varepsilon x_i^{(\varepsilon)},\varepsilon^3 Y_i^{(\varepsilon)})\) and limits \(x_i,Y_i\). Then \(Y_i=d_i+\ell(x_i)\). The x_i are distinct from one another and from 0,L.

Use H logarithm coordinates at a, with b on the positive x-axis, dividing tangent vectors by \(\varepsilon\). Let \(V_i=(X_i,\widehat Y_i)\) be those rescaled coordinates. The A chord length exactly matches. Standard hyperbolic polar expansion after scaling gives, uniformly on bounded V,W,
\[
 \varepsilon^{-2}d_H(\exp(\varepsilon V),\exp(\varepsilon W))^2
 =|V-W|^2+\frac{\varepsilon^2}{3}\det(V,W)^2+O(\varepsilon^4).
\tag{1}
\]
We will also use the sharper bound \(O(\varepsilon^2(v_y^2+w_y^2))\) for the entire curvature correction in (1). To justify it, the rescaled squared metric is analytic in \(\varepsilon^2\) and the bounded coordinate variables at \(\varepsilon=0\): apply the analytic function \(\operatorname{arcosh}(1+z)^2\) at z=0 to the exact polar cosine law. After removing its value at \(\varepsilon=0\) and dividing by \(\varepsilon^2\), the remainder is analytic, vanishes identically on \(v_y=w_y=0\) because there the geodesic is axial, and is invariant under simultaneous sign reversal of the transverse variables. Taylor's theorem in those two variables gives the asserted quadratic factor, including coincident points.

The exterior exact feeds from i outside A to a,b are, respectively, the ordinary folded squared chord plus \(4\varepsilon^6 d_{a,\varepsilon}d_{i,\varepsilon}\), \(4\varepsilon^6 d_{b,\varepsilon}d_{i,\varepsilon}\). From those two equations and the axial refinement, 
\[
 X_i=x_i^{(\varepsilon)}+O(\varepsilon^4+\varepsilon^2\widehat Y_i^2),\qquad
 \widehat Y_i^2=O(\varepsilon^4+|X_i-x_i^{(\varepsilon)}|).
\]
The difference of the exact squared a,b feeds gives the first bound; the exact radial squared a-feed gives the second. Absorb the \(\varepsilon^2\) term to obtain
\(X_i=x_i^{(\varepsilon)}+\varepsilon^4 U_i^{(\varepsilon)}\),
\(\widehat Y_i=\varepsilon^2 Z_i^{(\varepsilon)}\), with bounded U,Z. Taking limits of the two exact feed equations at order \(\varepsilon^6\) physical squared (the curvature correction is now \(O(\varepsilon^8)\)) gives
\[
 2x_i U_i+Z_i^2=Y_i^2+4d_a d_i,\quad
 2(x_i-L)U_i+Z_i^2=Y_i^2+4d_b d_i,
\qquad U_i=2md_i,\quad Z_i^2=(d_i-\ell_i)^2 .
\tag{2}
\]
This leaves the H transverse signs unassigned.

## The off-spine direct feeds and quadratic types

Write the folded p coordinate as \(\varepsilon(u_\varepsilon,v_\varepsilon)\), with limiting \(v\ne0\) by the strict page-side depth guard. Choose its H transverse sign to agree with the folded sign. Its exact direct a,b feeds then give rescaled H coordinates \((u_\varepsilon,v_\varepsilon)+\varepsilon^2\delta_p+o(\varepsilon^2)\), with
\(\delta_{p,x}=Lv^2/6\) and \(u\delta_{p,x}+v\delta_{p,y}=0\), by (1) in the two-anchor frame. The exact p-to-i direct distance, compared at physical squared order \(\varepsilon^4\), gives
\[
 -2v(Z_i-Y_i)-2x_i\delta_{p,x}+v^2x_i^2/3=0,\qquad
 Z_i-Y_i=w_i,\quad w(x)=c x(x-L),\quad c=v/6\ne0 .
\tag{3}
\]
At this order the exterior's \(\varepsilon^4\) longitudinal correction on the rescaled chart does not enter. This is an actual H signed feed formula.

Combining (2),(3) with \(Y_i=d_i+\ell_i\), set
\[
 \eta_i=2\ell_i+w_i,\qquad \chi_i=2d_i+w_i .
\]
Each site outside the anchor double satisfies \(\eta_i\chi_i=0\). For two such sites i,j, expanding their exact squared distance at physical order \(\varepsilon^6\) has no curvature contribution at this order by the sharper bound following (1). The ordinary logarithm-coordinate square gives
\[
 2(x_i-x_j)(U_i-U_j)+(Z_i-Z_j)^2-(Y_i-Y_j)^2
  =(\eta_i-\eta_j)(\chi_i-\chi_j)
  =4d_i d_j\,\mathbf 1_{\text{different exterior pages}} .
\tag{4}
\]
For the factorization, substitute \(U_i=2m d_i\), \(Y_i=d_i+\ell_i\), \(Z_i=Y_i+w_i\), and \(\ell_i-\ell_j=m(x_i-x_j)\). The ordinary folded comparison subtracts the original physical rather than reflected coordinates; the right side is precisely the extra book correction.

## Exact type obstruction and the unfolded quartet

Let B_1,B_2 be the other double and S the outside singleton. First, all three of their limiting depths d_i must be positive. If one d_i were zero, \(w_i\ne0\) because \(x_i\ne0,L\), hence \(\chi_i=w_i\ne0,\eta_i=0\). Its (4) row with any other outsider j has zero right side; if \(\eta_j\ne0\), the site equation forces \(\chi_j=0\), making that row nonzero. Thus all three outsiders would have \(\eta=0\). But the function \(\eta(x)=2\ell(x)+w(x)\) is a genuine quadratic, impossible at three distinct longitudes.

No outsider can then have both \(\eta=\chi=0\), since it has a positive cross product to another outside page. Both B labels must have the same one of the two zero types, and S the opposite type, by (4) and the two positive B–S products. If \(d_a=d_b=0\), then \(\ell=0\) and no \(\eta\) can vanish among outside labels (each \(w\ne0\)), contradicting the opposite types. Thus relabel a,b and reorient if necessary so \(d_a>0\).

If B labels are \(\eta=0\) type, their cross rows to S say \(-\eta_S\chi_{B_i}=4d_Sd_{B_i}\); since \(\chi_{B_i}=2(d_{B_i}-\ell_i)\), both B labels have the same ratio \(\ell_i/d_{B_i}\) and nonzero reflected height \(\ell_i-d_{B_i}\). If both are \(\chi=0\) type, their same conclusions follow from \(-\chi_S\eta_{B_i}=4d_Sd_{B_i}\) and \(\eta_{B_i}=2(\ell_i-d_{B_i})\). Thus the reflected heights have the same strict sign and are proportional by a common nonzero scalar to \(\ell_i\). (The common ratio \(\ell_i/d_{B_i}\) is nonzero, since \(\ell\) is affine, nonzero at a, and cannot vanish at both distinct B longitudes.)

If \(d_b=0\), case \(\eta_{B_i}=0\) is already impossible because \(\eta(L)=0\) would add a third distinct root. In case \(\chi_{B_i}=0\), \(d_{B_i}=-w_i/2\) and \(\ell(x)=d_a(x-L)/L\), so \(\ell_i/d_{B_i}=-2d_a/(Lc x_i)\), injective at the two distinct nonzero x_i. That contradicts their equal ratio. Hence both anchor depths are positive.

Now actually unfold the A and B pages, keeping A raw. The B vertices' physical reflected ordinates divided by \(\varepsilon^3\) tend to \(\ell_i-d_{B_i}\), and their physical longitudes divided by \(\varepsilon\) still tend to \(x_i\) (reflecting through the spine changes longitudinal position only \(O(\varepsilon^5)\)). Their reflected ordinates have the same nonzero sign. The line through the two reflected B vertices in the anisotropically rescaled plane tends to a nonzero multiple of \(\ell(x)\). Since \(\ell(0)=-d_a\) and \(\ell(L)=-d_b\) are both strictly negative, the two A vertices lie strictly on one side of that B line for sufficiently small \(\varepsilon\). Meanwhile both B vertices lie strictly on one side of the A line. Thus neither pair's line meets the other's segment, no three of the four vertices are collinear, and the unfolded quartet is strictly convex: an interior vertex would force the line through its same-page mate to meet the opposite pair's segment. Anisotropic rescaling preserves this incidence. But a convex planar quartet cannot match its six distances in curvature −1: choose the intersection fraction on one Euclidean diagonal, place it on the H diagonal, and strict hyperbolic comparison from both remaining vertices makes their H path through that point strictly shorter than their exact second Euclidean diagonal. This final contradiction proves the stated local theorem.
