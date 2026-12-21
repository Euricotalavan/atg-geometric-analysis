# R152f. One shared relay architecture bridges the closed Y gap from .2 to .225

**Theorem.** In the same fixed finite-field physical-price scope as [R149](R149-three-detached-Y-windows-one-four-radius-price.md)–R151, the eight X marks \(X_{\pm1},\ldots,X_{\pm4}\) admit one compatible perpendicular hyperbolic cross price with the Y sets
\[
 [-\varepsilon,\varepsilon],\quad
 \pm[.1-.0000011,\ .1+.0000011],\quad
 \pm[.2,.225],\quad \{|t|\ge T\},
\]
for some \(\varepsilon>0\) and finite \(T\). The notation \(\pm I\) means \(I\cup(-I)\). The full **closed connected interval** \([.2,.225]\) covers the formerly unpriced gap between the R150 shell centers at \(.2\) and \(.225\). Its geometry is rebuilt jointly on the whole interval; it neither freezes the old .2/.225 shell price nor covers the gap between \(.1\) and \(.2\). The retained \(.1\) window here is the detached [R150c window](R150c-quantitative-detached-shell-widths.md), not the separate [full R151f cubic central interval](R151f-cubic-closed-central-tenth.md). This bridge does not keep the part of the R151d window above .225.

## 1. Two kinds of point on each real controller

Keep the same planar chart sequence, physical X tip coordinates \(F_j=(-\log\cosh j,0)\), actual axial tape at \(t=0\), and alternating inward sides as in R147c. At the bridge, the first controller has **one shared cubic** for all four \(F_j\) routes. Each subsequent interior controller \(K_2,K_3,K_4\) has an actual smooth relay quadratic for all routes going further, and a separate **own terminal graph** for its single designated \(F_j\). The own terminal and relay zones will be strictly separated in physical \(x\); their supporting inequalities are checked against one another, not obtained by assumption. \(K_5\) has only its own terminal graph on this bridge. The relay graphs' exact template
\[
 f(x)=b+s(x-a)+c(x-a)^2/2+u(x-a)^3/6
\]
uses the following literal rational parameters.

| Physical controller | \(a\) | \(b\) | \(s\) | \(c\) | \(u\) |
|---|---:|---:|---:|---:|---:|
| \(K_1\) | .21 | .00470886769 | −.15707663487 | .1063790326 | −.2 |
| \(K_2\) | −.0522286686 | −.39287783551 | .09275640629 | −.17934831287 | 0 |
| \(K_3\) | −.46768298492 | .13873494428 | −.36770288828 | .35823056443 | 0 |
| \(K_4\) | −1.636656781 | −.08392262862 | .02694890582 | −.03522160288 | 0 |

Thus a bridge relay does not depend on an auxiliary terminal time computed from a prior geometry. The earlier relay charts are actual declared graphs serving every appropriate later route. The terminal graphs are calculated from the ray intersections and the exact \(H_j(t)=\operatorname{arcosh}(\cosh j\cosh t)\) budget, not interpolated. This addresses the R151 shared-graph issue by reselection at all involved layers, rather than by an independent graph for each near-coincident ray.

## 2. Whole-interval optical certificate

For route \(j\) use the exact unit initial direction \((-H'_j,\sqrt{1-(H'_j)^2})\). Its first intersection abscissa \(x\) solves
\[
 G(t,x)=(t-x)\tanh j/\sinh t-f_1(x)=0 .
\]
The runner verifies \(\partial_xG<0,\partial_tG>0\) on the entire \([.2,.225]\times[.19,.2255]\) rectangle for each \(j\), and \(f_1''>0\) there. At a time-cell's two exact endpoints, it proposes cubic root boxes by ordinary numerical iterations, but accepts a box only after verifying **strict opposite directed interval signs** at its rational endpoints inside the monotone rectangle. Floating arithmetic only proposes a box; the proved unique root and interval monotonicity certify that the union of the endpoint brackets encloses every first root in the time cell. This also defines the same analytic root across cells.

Later relay intersections use R148b's exact inward quadratic branch, with positive discriminants, admissible denominators and positive entrance arms. The final unsquared two-leg equation at the real last contact \(Q\) with incoming \(e\) and remaining budget \(D\) has
\[
 L=D+(Q-F_j)\cdot e,\qquad
 \rho=(D^2-|Q-F_j|^2)/(2L),\quad
 N=Q-F_j+De .
\]
The checker verifies \(L,\rho,D-\rho>0\) and the correct normal. Reflecting and differentiating the actual prefixes uses the R148b formulas. At a physical relay \(x'=(V\cdot Je+\ell\omega)/[(1,s)\cdot Je]\); the next angular rate is \(2 f''x'/(1+s^2)-\omega\). The terminal abscissa derivative and tangent angular rate satisfy \(p_x'=-N_yW/L,\ \gamma=LC/|N|^2\), with \(W=Q'\cdot Je+\rho\omega,\ C=Q'\cdot Je+D\omega\). The whole-cell trace checks positive \(x'\) for **each** route/relay and each terminal, the correct signed terminal curvature, correct signed ordinates, and strictly rightward inward normals. Hence every terminal \(x\)-image is one analytic strictly convex or concave graph as required. The complete exact directed Q54 run visits 32,767 cells and validates all 16,384 consecutive closed depth-14 cells of the original interval, with minimum tracked optical sign greater than (0.00245113). Every point of the closed interval belongs to a verified cell.

## 3. The joint glue: endpoint inequalities imply all inter-zone supports

Each controller's bridge relay class is a restriction of one strict convex/concave graph, so all relay points support one another even when distinct route intervals overlap or have gaps. Its own terminal class is another such graph. For either orientation put \(\sigma=+1\) above-inward or \(-1\) below-inward. For two distinct graph zones ordered left/right, normalized inward support is
\[
 D(x,y)=\sigma[g(y)-f(x)-f'(x)(y-x)].
\]
If all \(x<y\) and all \(\sigma(g'(y)-f'(x))>0\), then \(D_x=-\sigma f''(x)(y-x)<0\) and \(D_y=\sigma(g'(y)-f'(x))>0\); the min is the pair of **closest abscissas**. The two opposing support tests use that same physical pair and their respective normals. A fixed singleton such as the origin contact fits the same argument by keeping its coordinate fixed. Because signed slopes increase with abscissa within every valid graph, checking their order at the closest endpoints suffices. All bridge abscissas increase with \(t\), so the relay extremes are exact first/last time contacts, taking the min or max among the genuine routes. The standalone checker verifies both true support rows, strictly ordered \(x\) and signed slopes at these endpoints, with outward intervals.

The same tests compare every retained R150 .1 contact patch with each bridge class, using the appropriately signed endpoint from its validated closed band. Its own within-window inequalities and those toward the origin are already certified in R150. Strict conservative new bounds across compared zones are \(>.00375989\) for \(x\)-separation, \(>.00046594\) for the signed slope order, and \(>.0000014519\) for the normalized supporting dot in either direction. Thus the full interval does not merely realize repeated isolated knots: each actual controller has one shared supporting menu for **all** stages and all requested bridge and retained .1 parameters. This argument would fail if its terminal and relay zones interlaced, or if their closest endpoint slopes were not ordered.

## 4. Simultaneous spectral selection

Shrink the R147c center neighborhood around its checked axial tape so the known two-way origin supports against the compact outer bands remain strict. All compact bridge/.1 contours retain their proper signed heights and rightward normals; sufficiently far late contacts and their tangents then support these contours in both directions by the R149 tangent-to-axis argument. Allow a later cutoff \(T\) so all actual prior relay parameters stay inside those earlier retained tail charts.

For each finite sample, make **one actual hull per physical controller** from every required hit. The whole support menu means every intended reflection is a true minimizer of its two-arm Euclidean broken-length function; in particular, its strict inward dot excludes earlier intersections of the incident ray with that same hull. Predeclare all future physical relays in the adequate actual old/new pure planar registers. As in R149, use the relative multi-slot planar selection for every adjacent wire at each stage, retaining the complete already selected finite prices. The positive overlap of adjacent fixed legs gives the full exact target lengths by CAT(0) local-to-global, not a fake product of local metrics. Preserve the \(t=0\) axial guards, then use the same two signed copies and fixed-field common-physical-scale compactness. This establishes the displayed continuum subset with both axial and mixed distances exact.

**Reproducibility.** Run `node code/atg-r152-joint-retuned-optical-bridge-q54.mjs` to reproduce the [whole cover](../code/atg-r152-joint-retuned-optical-bridge-q54.mjs) and compare the [certificate summary](../code/atg-r152-joint-retuned-optical-bridge-q54-ledger.md). It outputs exact outward floors and the successful cover ledger. An independent fixed-mesh replay also checked all 16,384 accepted closed cells. No preservation of an arbitrary older spectral character is asserted.
