# One shared interpolation profile for finite grids, and a contact-coordinate rank screen

The constructions here stay within the registered two-convex-seam R145b chain. They do not require gluing separately selected cap prices. The first result removes the disjoint-bump support requirement of R177 for finite local meshes; it does not remove the shrinking-window limitation. The second is a local rank/regularity screen, not a global impossibility theorem.

## 1. Exact finite rows by a single polynomial shape on a single support

Start with the genuine R176 two-seam second-jet cap at \((A,B)\), \(A,B>0\), with its actual guards. Prescribe any finite set of **distinct mixed pairs** \((s_i,t_i)\), \(i=1,\dots,M\), as signed offsets from the cap. These need not form a Cartesian array. Choose the genuine free positive arm \(r\) as in R177 to avoid the finitely many linear first-contact collisions. Thus at unperturbed endpoints \(a_i=A+\epsilon s_i,\ t_i^{\rm phys}=B+\epsilon t_i\), the baseline first abscissae are \(\epsilon u_i+O(\epsilon^2)\) with all \(u_i\) distinct. The fixed-chart gap and curvature reserves were strict. Use the two tangent-coordinate graphs at the cap, first \((x,f(x))\) with height toward its actual inward normal, and the corresponding second graph. Both are analytic near zero (preselected rounded seams).

Choose one smooth cutoff \(\chi\) equal to one on a fixed interval containing all \(u_i\) in its interior, with compact support in a larger bounded interval. Modify the **one actual first lower graph** by the single formula
\[
 f_{\epsilon,P}(x)=f(x)+\epsilon^3\chi(x/\epsilon)P(x/\epsilon),
 \qquad \deg P\le M-1.
 \tag{1}
\]
No disjoint support per row is used. For bounded polynomial coefficients, this correction, its first derivative, and its spatial second derivative are bounded respectively by \(C\epsilon^3,C\epsilon^2,C\epsilon\), with constants depending on the finite lists and coefficient neighborhood. It preserves the strict positive curvature on the modified subarc for small enough \(\epsilon>0\), and equals the old lower graph near both ends of the modified interval. The convex-body, fiber-thickness, separated-seam and fixed actual axial-guard arguments of R177 therefore apply without change. In particular the only B-page change is a true first seam boundary; the old O-to-terminal guards remain physical and pure.

Here is the finite solve without assuming the separate shift calibration. In row \(i\) put the two contact parameters equal to \(\epsilon S_1,\epsilon S_2\). By choosing a neighborhood of the unperturbed scaled contact pair with \(S_1\) in the flat portion of \(\chi\), the actual cost there is the analytic three-arm norm sum
\(\mathcal F_i(\epsilon,\mathbf S,P)\), where the first height is \(f(\epsilon S_1)+\epsilon^3 P(S_1)\). All arm lengths are bounded away from zero locally at the cap. Let \(\mathcal F_i^0\) omit \(P\). Smoothness of the norm along this compact local nonzero-arm domain, or direct integration in the first height, gives
\[
 \mathcal F_i=\mathcal F_i^0+\epsilon^3 G_i,\qquad
 G_i(0,\mathbf S,P)=2c_1 P(S_1),
 \tag{2}
\]
where \(2c_1>0\) is the cap gradient along the fixed first inward normal. The divided stationarity equations \(\epsilon^{-2}\partial_{\mathbf S}\mathcal F_i=0\) are analytic at zero. For the undeformed cost, \(\partial_{\mathbf S}\mathcal F_i^0=\epsilon\) times the physical stationarity gradient, whose constant term vanishes at this cap. The limit of the divided system is \(H[\mathbf S-\mathbf S_i^*]=0\), with \(H\) the actual positive definite internal contact Hessian and \((\mathbf S_i^*)_1=u_i\). The correction (2) changes this divided system only by \(O(\epsilon)\).

For each finite row the IFT therefore gives a smooth analytic scaled pair \(\mathbf S_i(\epsilon,P)\) with \(\mathbf S_i(0,P)=\mathbf S_i^*\), uniformly on a neighborhood of any fixed polynomial \(P\). The raw physical shift compared to the baseline branch is \(O(\epsilon^2)\), not \(O(\epsilon^3)\) as for flat plateaus; the true cost shift from that **motion of the stationary minimizer** is only \(O(\epsilon^4)\). Indeed the original cost is stationary at its baseline contact, its Hessian in scaled coordinates is \(O(\epsilon^2)\), and the scaled contact difference is \(O(\epsilon)\). At sufficiently small \(\epsilon\) all true scaled contacts are still in the \(\chi=1\) part. The new inward gradients remain strictly positive there. Joint convexity of the sum of Euclidean norms and both actual tangent supports prove global optimality over the **full common seam product**, not just the local stationary calculation.

Let \(B_i\) be the leading cubic residual of the original R176 minimized length from \(h(A+\epsilon s_i,B+\epsilon t_i)\). The actual residual divided by \(\epsilon^3\) has removable analytic value
\[
 B_i+2c_1 P(u_i)\quad\text{at }\epsilon=0.
 \tag{3}
\]
The fixed second jet of the baseline is exactly what makes this removal valid; (2) and the \(O(\epsilon^4)\) motion cost distinguish moving contact parameters from independent frozen costs. Interpolate a polynomial \(P_0\) with \(P_0(u_i)=-B_i/(2c_1)\). In monomial coefficients the Jacobian of (3) is \(2c_1\) times the Vandermonde at the distinct \(u_i\), hence invertible. One more IFT solves all actual rows exactly using one \(P_\epsilon\) near \(P_0\). There is thus one final convex first seam, unchanged second seam, actual common axial guards, and **one** R145b price with the same admitted physical pure-plane price over a fixed field. In a Cartesian array this gives the entire finite mixed grid and all O and same-axis rows. More generally any finite union of local sample blocks is covered if its requested offsets belong to this one common scaled cap; the centers of those subblocks may be different within that rescaled menu. This does not reproduce separately specified full prices from their previous witnesses.

The loss in the polynomial interpolation norm is allowed to depend on contact spacing and degree. Nothing proves that \(\epsilon\) can be fixed as the sample list grows, a uniform analytic order, or that far separated prescribed caps fit one original chart. The construction is an alternative to one flat support per corrected row; its controls are still high-dimensional.

**Fixed higher order.** If the baseline instead matches a degree-\(q\) jet for fixed \(q\ge2\), replace \(\epsilon^3 P\) by \(\epsilon^{q+1}P\) in (1). The divided stationarity perturbation is \(O(\epsilon^{q-1})\) and the physical contact shift is \(O(\epsilon^{q})\); its original stationary motion cost is \(O(\epsilon^{2q})=O(\epsilon^{q+2})\). The residual divided by \(\epsilon^{q+1}\) has the same invertible Vandermonde limit with the first unmatched coefficient instead of the cubic one. Curvature cost is \(O(\epsilon^{q-1})\) for fixed polynomial data. This applies to the genuine R177 split higher-jet chains (scaling every true contact coordinate), even with arbitrary finite distinct prescribed offset pairs: choose the original two-lens parameter avoiding their finitely many resonance ratios and then a sufficiently small positive split. The first-arm ratio remains nonresonant by continuity and the exact retained transfer, independent of later high-normal derivatives. No uniform-in-\(q\) interval is supplied.

**Compact finite-menu uniformity near one cap.** Let \(\mathcal C\) be a compact set of ordered \(M\)-tuples of pairwise distinct offset pairs in a bounded scaled coordinate box. For each menu in \(\mathcal C\) choose a legal cap parameter avoiding its finite list of resonant first-contact ratios. A positive minimum separation of the corresponding leading phases then persists in an open neighborhood of that menu. Choose these neighborhoods with closures still enjoying half that separation, then take a finite subcover of \(\mathcal C\). There is therefore a finite palette of genuine charts and a common positive phase-separation floor for each menu on at least one palette chart. The Vandermonde inverse and the leading interpolating polynomial are continuous there, bounded on the compact subcover pieces. Parametric IFT, compactness and the positive physical curvature/guard margins give a common admissible \(\epsilon_0>0\) for the finite menu family (with fixed \(M\) and fixed jet order). Thus a bounded finite collection of **different scaled subblocks** can genuinely be reproduced together whenever their union is one such menu in the small common cap; preexisting separate prices are not reused. This is uniform over the compact menu family, but one reselects a joint price per whole menu and not a single price for every menu at all scales. No conclusion applies to several macroscopically separated centers unless the independent common-baseline conditions below are proved.

## 2. Finite common-chart continuation gate away from a single normal form

It is possible to check a finite family of macroscopically different blocks **conditional on a joint geometric baseline**, without comparing their original prices. Register every intended row and all axial feeds in the same pure planar banks, with same J and two disjoint convex seams. Require that each baseline row has a true nondegenerate stationary supporting contact pair, bounded away from axial guards/vertices and grazing. Use one bounded contact interval and a finite family of common smooth graph controls \(\phi_k(x)\) supported away from seams' endpoints. For small coefficients \(z\) the curvature, contact branches, disjointness and O feeds must remain uniformly strict. The true selected mixed distances \(\ell_i(z)\) then have first derivatives
\[
 (D\ell(0))_{ik}=\nu_i\,\phi_k(x_i),
\]
where \(\nu_i>0\) is the length derivative along the fixed local inward direction at its actual first gate. The stationary contact derivatives cancel here. Controls on the second seam can be added with its own analogous matrix. If the square Jacobian \(D\) of a selected set of controls is invertible, a fully quantitative sufficient test for simultaneous exact fitting is
\[
 \|D^{-1}(\ell(0)-h_{\rm grid})\|\le\rho/2,\qquad
 \sup_{\|z\|\le\rho}\|D^{-1}(D\ell(z)-D)\|\le1/2 .
 \tag{4}
\]
The map \(z\mapsto z-D^{-1}(\ell(z)-h_{\rm grid})\) is a contraction from the coefficient ball into itself. If all stated geometric strict tests really hold on that ball, its solution gives one support-minimized geometry and one actual R145b price. A full-rank rectangular Jacobian works by freezing enough controls to a square nondegenerate submatrix. This checks quantitative continuation of a finite set of different phase packets on an already shared chart, not an implication from each packet's existence somewhere. In particular neither (4) nor local cap jet calibration implies \(\ell(0)\) is accurately fitting widely separated caps in a single chart.

## 3. Intrinsic contact-coordinate rank and high-jet separability screen

The two-contact map at the R176 cap is locally invertible. In the common unfolded transverse convention,
\(z_1=z_0+\ell z'_0\), \(z_2=(1+m\kappa_1)z_1+m z'_0\), and \(z'_0=-\coth J\,z_0+\operatorname{csch}J\,z_3\). The determinant of \((z_1,z_2)\) relative to \((z_0,z_3)\) is \(m\,\operatorname{csch}J\ne0\). Multiplication by the nongrazing tangent conversions and nonzero terminal transverse speeds gives the same nonvanishing statement in the two actual seam abscissae as functions of the actual axial coordinates. Thus nearby mixed rows can be parametrized by their actual contact abscissae \((u,v)\). This concerns a pair of true contacts, not a putative identification of the two charts.

For arbitrary small smooth first-shape/second-shape displacements \(g(u),k(v)\), differentiating the stationary minimizing length produces only
\[
 \delta\ell(u,v)=w_1(u,v)g(u)+w_2(u,v)k(v),\qquad w_1,w_2>0
\]
at that baseline. On a contact-aligned array of actual pairs \((u_i,v_j)\), this linearized variation has rank at most \(n+m\) whether the shapes have finite or infinite degree: it depends only on the \(n+m\) scalar values \(g(u_i),k(v_j)\). In particular a \(3\)-by-\(3\) contact-aligned array has at least three independent linear tests annihilating all such first-order moves; take any coefficient matrix whose \(w_1\)-weighted row sums and \(w_2\)-weighted column sums are all zero. This is not an obstruction to generic **axial-coordinate** arrays (their first contacts are separated by reselecting the cap, as above) or to a nonlinear correction beyond the stated first variation.

Similarly, in a fixed regular cap geometry let two shape variations start at homogeneous order \(d\ge3\) in their respective tangent-coordinate phase, so that positions, tangent planes and quadratic jets are retained. The correction at degree \(d\) to the reduced distance is a linear combination of the two \(d\)-th powers of the **leading contact linear forms**. To check this, scale the endpoint phases and contacts by \(\epsilon\), as in (2). The first shape values are \(\epsilon^d\) times the corresponding pure power; the contact shift is \(O(\epsilon^{d-1})\) physically, and its stationary original cost is \(O(\epsilon^{2d-2})=o(\epsilon^d)\). The same calculation with both seams gives the statement. In the linear leading contact coordinates, the homogeneous order-\(d\) residual can therefore lose its two pure monomials by those corrections, but its \(d-1\) mixed coefficients cannot be changed this way. A compatible high-jet improvement without irregular scaled profiles must pass those mixed tests (or adjust more geometry or lower-order variables jointly). This is a structural small-perturbation screen, not a claim that a given cap's higher jet fails a particular test, nor that the polynomial finite-grid method violates it: the latter uses an \(\epsilon\)-dependent scaled shape of growing finite degree and only requires finitely many evaluations.

### A conditioning cost when the exact jet modes cluster

Normalize degree-\(n\) monomial coefficients by their binomial factors and absorb the scalars from contact incidence, the endpoint conversions, and the left solution coefficient into weights \(\omega_i\). The normalized sensitivity columns are then \((1,r_i,\ldots,r_i^n)\) with \(r_i=B_i/A_i\), as in the split-lens jet proof. Suppose they all lie in two ratio clusters of radius \(0<\delta\le1\) about \(r_L,r_R\). Let \(k=\lfloor n/2\rfloor\), \(\ell=\lceil n/2\rceil\), \(B_*=\max(1,|r_L-r_R|+\delta)\), and form the monic degree-\(n\) polynomial
\[
 P_*(z)=(z-r_L)^k(z-r_R)^\ell=\sum_{j=0}^n y_jz^j.
\]
For every legal ratio, \(|P_*(r_i)|\le \delta^k B_*^\ell\). Consequently any solution of the normalized jet equation
\(e=\sum_i\omega_i(1,r_i,\ldots,r_i^n)\) obeys
\[
 \sum_i|\omega_i|\ \ge\ \frac{|\langle y,e\rangle|}{\delta^kB_*^\ell}.
 \tag{5}
\]
Choosing the unit target \(e=y/\|y\|_2\) and using monicity gives a worst-case Euclidean-to-\(\ell^1\) right-inverse norm \(\ge\delta^{-k}B_*^{-\ell}\). This is an exact elementary conditioning bound, complementary to the true seam aperture bound: abstract distinctness/full rank does not supply uniformly controlled coefficients when the ratios form two tight clusters. It only refers to these normalized weights. The contact incidence scalings, actual graph derivatives, and actual target residual projection in (5) need their own estimates; no claim is made that the hyperbolic target excites the worst normalized direction.

The same rank distinction explains the price boundary. Source-preserving glue is not obtained by giving separate local polynomials to unrelated chart caps. Either one actual common geometry and protected supports solve the finite joint rows, as in (4), or a proved common-anchor full-price comparison is needed. Equal anchor distances alone do not supply that comparison.