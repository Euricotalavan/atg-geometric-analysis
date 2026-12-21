# R102 — An exact fifth radius on one axis

**Claim.** The curvature -1 hyperbolic cross with X radii 1,2,3,4,5 and Y radii 1,2,3,4 has all 19 signed sites and all 171 distances in one scaled spectral point with the same geometric price inputs and admitted finite prime fields as R100. We reselect the old 17-site host; no preservation of the particular published R100 full character, no Y5, and no Lean claim.

## Geometry and exact certificates

Use the [standalone Q54 interval certificate](../experiments/check-r102-one-axis-fifth.mjs), replayed with `node experiments/check-r102-one-axis-fifth.mjs`. Its integer lower and upper bounds are in units of \(10^{-54}\). The certificate checks strict geometric gates; the exact distance equalities follow from the constructions below. The first two controllers and two fourth-radius caps follow R100 with retuned gates and phases. The P3 tangent of K2 runs from -.410 to +.02; its extra P1/P2 exits are still present. Let T_X,T_Y be the fourth tips, r1,r2,r3 the old X-cap contacts, s the final Y-cap contact, and W=Y3. Write R for reflection across the P3 tangent. The four virtual sources before the X cap are
\[
 (F_1,F_2,F_3,F_4)=(E_3,Y_2,\mathcal R(W),\mathcal R(s)).
\]
Offsets are respectively \(d(Y_1,E_3),0,0,\ell_Y=|T_Y-s|\). R100 has r1,r2,r3,r3 as its actual last crossings from the corresponding Y sites. Write \(r_4=r_3\) for indexing.

For \(i=1,2,4\), let \(\sigma_i\) be reflection at the old \(X_4,Y_i\) distance-sum tangent through \(r_i\), with inward normal parallel to \((r_i-F_i)/|r_i-F_i|+(r_i-T_X)/|r_i-T_X|\). For the X5 cap use virtual terminals
\[
 A_1=\sigma_1(F_1),\quad A_2=\sigma_2(F_2),\quad A_3=r_3,\quad A_4=\sigma_4(F_4)
\]
with offsets \(d(Y_1,E_3),0,h(4,3)-|T_X-r_3|,\ell_Y\). Let \(D_i=h(5,i)\) minus the assigned offset, \(T\) be the folded X5 tip, and \(d_i\) the unit direction of its corresponding ray from \(A_i\). The checker constructs
\[
 p_i=A_i+\lambda_i d_i,\qquad \lambda_i={D_i^2-|T-A_i|^2\over2(D_i-(T-A_i)\cdot d_i)}.
\]
It certifies \(\lambda_i>0,\ D_i-\lambda_i>0\), so \(|p_i-A_i|+|p_i-T|=D_i\) exactly. The old X4,Y4 equality comes from the exact signed hyperbola/circles tuple in R100's format, not a rounded output, and there is no final IVT. The axial unit length is exact by construction.

For \(i=1,2,4\), intersect the segment \(\sigma_i(F_i)\to p_i\) with its tangent, obtaining a real new contact \(q_i\). Widen K3 to \(\operatorname{conv}(X_3,r_1,r_2,r_3,q_1,q_2,q_4)\). The old supporting row at its own added tangent vertex is exactly zero; other changed old dots are strictly positive. The new fixed r3 path from Y3 has its old-germ row checked independently. Reflection gives exact optimality through each q_i when combined with this supporting half-space, since each segment meets the shared region at the nominated contact. For the fourth route, \(s\to q_4\) crosses the actual old K2 tangent at signed coordinate about -.3911006424, inside the widened segment. The extra actual old-to-new support at s is checked, not inferred from just the old Y-cap gap.

## Joint finite selection order

Predeclare all finite physical and folded labels, earlier crossing points and short two-sided probes for all stages. Take length \(10^{-8}\) for the newly used probes, less than each entering reflected arm (normal heights certify this) and each outgoing arm. At each stage use the R81/R90/R98/R100 joint planar wire-product bound and finite relative selection in its retained flat chart, retaining the required full old prices; do not select independently for individual distances.

1. In K1, besides the original R100 routes, price Y1 to q1 via E3. The additional E3 supporting row across K1 is explicitly checked, so the actual final germ at q1 points toward E3.
2. In K2, preserve the old R100 reflected and extra-portal paths; add the priced \(s\to q_4\) route through the real P3 crossing. Neither operation requires Y4 already to be present. The direction at \(q_4\) toward that crossing is precisely the direction to \(\mathcal R(s)\), and the direction at s toward the crossing is the direction to \(\mathcal R(q_4)\).
3. In K3, keep the original X4 axial/mixed prescriptions and the extra route to s. Add Y1 to p1 by a short guard at q1 using the actual germ toward E3; Y2 to p2 by the exact reflected planar detour via q2; Y3 to p3 by a short guard at r3 using the retained actual P3-reflected germ; s to p4 by a short guard at q4 using the real K2 crossing germ. The last guard still involves only s, not Y4. The reflection normals and convex supports certify the local guards, which concatenate the previously selected geodesics.
4. In K4, together with the old prescriptions at Y4, price the additional short guard at s between the actual \(s\to p_4\) germ and the Y4 leg (checked by moreY4). Concatenation gives \(d(Y_4,p_4)=\ell_Y+|\sigma_4(F_4)-p_4|\).
5. Attach the X5 cap along the convex hull of \(T_X,p_1,p_2,p_3,p_4\) within the retained X4 flat chart. The true preceding contacts for the four mixed guards are \(q_1,q_2,r_3,q_4\); the entering unit directions agree with the computed virtual rays toward the \(A_i\), because each real preceding contact lies on that ray. Use the true X3-to-X4 germ for the axial guard. All five supporting rows are checked strictly, with minimum above \(7.87645\cdot10^{-7}\). Concatenate the guards to obtain the four exact new mixed distances and new axial distance without any cyclic dependency.

The virtual reflected sources compute lengths and directions, not fictitious physical points. The checks support the same finite old relative-selection scope as R100; the paper should retain the finite-prime-field qualification.

## Copies and count

In the positive quadrant there are 25 axial and 20 mixed distances among ten sites. The true initial angular germs at O are unchanged, since U,V are unchanged. The staged axial guards put all marks of each positive ray on the same geodesic. The R90 comparison/convexity argument gives projection O of X5 to the positive Y segment [O,Y4]. Copy X5 by relative selection over that marked segment: its two endpoints are distance 10 and the canonical priced hull transports the radial marks. Retained evenness of distances to the X axis and convexity now give projection O of Y4 to the entire X diameter [-X5,X5]. Copy Y4 over that full diameter, with endpoint separation 8, preserving the prior common prices. This does not require equal lengths for the two diameters. The final count is 55+36 axial pairs and 80 mixed pairs, totaling 171.

This preserves the 136 old *distances* after reselection; it does not preserve the particular R100 price character. Three independent replays and multiple reviews of the relative-selection order have passed. The checker is not a Lean formalization, and no fifth radius on the other axis or continuum realization is claimed.
