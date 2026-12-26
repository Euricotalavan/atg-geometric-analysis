# Every actual nonempty ordinary filling of a complete hyperbolic cusp manifold strictly lowers relative simplicial volume

**R597 — genuine arbitrary-slope strict norm inequality via small-angle orbifold caps, no hyperbolicity hypothesis on the ordinary recipient.** Let \(X\) be a compact connected oriented three-manifold whose interior is genuinely complete hyperbolic of finite volume, with all boundary components actual torus cusp sections. Specify a nonempty subset of these boundary tori and a genuine primitive ordinary Dehn filling meridian slope on each of the specified tori. Write \(Y\) for the actual compact ordinary filled manifold, leaving any other original cusp boundary tori unfilled. Then
\[
                              \|Y,\partial Y\|<\|X,\partial X\| .
\]
The inequality concerns ordinary singular relative simplicial volume, including a closed or nonhyperbolic ordinary recipient, and requires no sphere recognition or general geometric decomposition of \(Y\).

## 1. Actual small-angle cone caps with strict hyperbolic volume decrease

At each cusp to be filled use its actual specified primitive meridian as the first vector of an oriented integral peripheral basis, choosing a true primitive complementary vector by the torus lattice. At the unfilled cusps choose any oriented primitive basis. The ordinary complete hyperbolic cusp deformation theorem, in the primary [Boileau–Porti, *Geometrization of 3-orbifolds of cyclic type*, Appendix B, Theorem B.1.1, Definition B.1.8, Propositions B.1.9–B.1.10, printed pp.180,183 / the separate appendix physical pp.3,6](https://www.numdam.org/item/AST_2001__272__179_0.pdf#page=6), uses actual peripheral logarithmic coordinates \(u_j,v_j\), with \(u_j=0\) precisely a remaining complete cusp and generalized Dehn coefficients determined by
\[
              p_j u_j+q_j v_j=2\pi i\quad (u_j\ne0).
\]
For each sufficiently large integer \(n\), choose the actual deformation with \(u_j=2\pi i/n\) at every specified cusp in the chosen genuine basis and \(u_j=0\) at every unfilled cusp. The local meridional logarithmic coordinates form a full local parameter system, so these small vectors give actual structures. Their generalized filling coefficients are \((n,0)\) at the specified cusps and \(\infty\) at all other cusps, by the cited uniqueness and actual completion theorem. As described by its genuine local completion model (Appendix B, physical pp.9–10), each nonprimitive \((n,0)\) completion is topologically the very same ordinary solid-torus filling along the specified primitive meridian, with its core now a singular geodesic of cone angle \(2\pi/n\). All other cusps remain ordinary complete rank-two ends. Thus the actual metric completion is a complete finite-volume hyperbolic orbifold \(\mathcal O_n\), whose underlying filled manifold with cusp ends is the interior of the specified actual \(Y\). Its only singular point stabilizers are cyclic of order \(n\) along the finitely many specified cap cores (and their subgroups).

For strict volume decrease, use the original primary [Neumann–Zagier, *Volumes of hyperbolic three-manifolds* (1985), equations (3) and (6), printed pp.308–309 / physical pp.2–3](https://people.mpim-bonn.mpg.de/zagier/files/doi/10.1016/0040-9383%2885%2990004-7/fulltext.pdf#page=2). They use the actual same local logarithmic coordinates with \(v_j/u_j=\tau_j(u)\) extending holomorphically and \(\operatorname{Im}\tau_j(0)>0\) in an oriented meridian-longitude basis. Their equation (3) gives the volume of the actual incomplete local hyperbolic deformation \(X_u\) (completion adds only the singular or ordinary core geodesics of zero three-volume):
\[
 \operatorname{Vol}(X_u)=\operatorname{Vol}(\mathring X)
                   -\frac{\pi}{2}\sum_j L_j(u)+O(\|u\|^4),
 \qquad L_j(u)=-\frac1{2\pi}\operatorname{Im}(u_j\overline{v_j})
              =\frac{|u_j|^2}{2\pi}\operatorname{Im}\tau_j(u).
\]
All unfilled cusps have \(u_j=0\) and contribute zero. For the small actual parameters above, each specified \(L_j(u)>0\), and uniformly for sufficiently small nonzero \(u\) their sum is bounded below by a positive constant times \(\|u\|^2\), since the finitely many \(\operatorname{Im}\tau_j(0)\) are positive. The actual fourth-order remainder cannot cancel this positive quadratic drop for large \(n\). Therefore
\[
                            \operatorname{Vol}(\mathcal O_n)
                                 <\operatorname{Vol}(\mathring X).
\]
This uses the true small generalized fillings and the actual incomplete structure volume, not the strict-smooth-filling theorem on a possibly exceptional ordinary recipient. It also directly handles a nonempty proper subset of filled cusps with the others unfilled.

## 2. Actual finite smooth orbifold cover and a relative integer degree map

A complete hyperbolic orbifold is the actual quotient of hyperbolic space by its discrete isometry group, by the ordinary complete hyperbolic orbifold developing-cover theorem. Here the group \(\Gamma_n\) is orientation-preserving and finitely generated: its actual presentation is obtained from the compact cusp model's ordinary finitely generated group by the finitely many cap meridian-power relations of these real orbifold tubes. It is linear over \(\mathbb C\) via the faithful adjoint realization \(PSL_2(\mathbb C)\subset GL_3(\mathbb C)\). By the primary [Malcev, *On isomorphic representations of infinite groups* (1940), Theorem VII, printed p.416 and proof continuing to p.417](https://www.mathnet.ru/links/769d97da5e8f5d885fd0a2159bed56a0/sm6037.pdf#page=12), it is residually finite; that theorem supplies finite quotients separating every nonidentity element of this finitely generated characteristic-zero linear group.

For every one of these finitely many real singular cores, take a representative of its genuine cyclic point stabilizer and exclude all its nonidentity powers from a finite-index normal kernel by finitely many such quotient separations. Intersect these finitely many normal kernels to obtain a normal finite-index subgroup \(\Lambda\) meeting each representative point stabilizer trivially. All actual point stabilizers of \(\Gamma_n\) are conjugate into these representative subgroups, because the only real singularities of the explicit orbifold caps are those finitely many disjoint singular cores; elsewhere the action's local isotropy is trivial. Thus by normality \(\Lambda\) acts freely on hyperbolic space. The actual quotient \(\widehat{\mathcal O}=\mathbb H^3/\Lambda\) is an ordinary complete finite-volume oriented hyperbolic **manifold**, with genuine degree \(d=[\Gamma_n:\Lambda]\) orbifold covering to \(\mathcal O_n\). Its volume is precisely \(d\operatorname{Vol}(\mathcal O_n)\). This finite-cover construction uses actual local stabilizers and linear residual finiteness, not any geometrization of arbitrary orbifolds.

Truncate the genuine remaining ordinary cusps of \(\mathcal O_n\) by a disjoint system of horospherical sections and take their entire inverse sections in this genuine finite cover. The resulting ordinary compact \(\widehat Y\) has possibly empty torus boundary and a complete hyperbolic interior; the covering descends to a continuous map of actual compact oriented manifold pairs
\[
                           f:(\widehat Y,\partial\widehat Y)
                                      \longrightarrow(Y,\partial Y)
\]
after forgetting the upstairs and downstairs orbifold data. (The target truncation is the actual specified \(Y\) by its original marked product cusp collars.) This is an honest branched map of finite degree \(d\): away from the finitely many actual singular cores it is the ordinary degree-\(d\) orientation-preserving covering, and on the cores it is continuous in their real disk-rotation cap models. It sends the relative fundamental class to \(d[Y,\partial Y]\), as is seen by computing the local degree over any interior regular point away from the cores, which has exactly \(d\) positive local preimages. No ordinary covering or injective map of the filled fundamental groups is assumed.

Singular relative simplicial seminorm is functorial for continuous maps of pairs, directly since pushing a real singular cycle forward cannot increase its \(\ell^1\) norm. Thus
\[
                         d\|Y,\partial Y\|\le\|\widehat Y,\partial\widehat Y\|.
\]
By actual relative singular proportionality [Fujiwara–Manning, *Simplicial volume and fillings of hyperbolic manifolds*, Theorem A.1, printed p.2254 / physical p.18](https://msp.org/agt/2011/11-4/agt-v11-n4-p13-s.pdf#page=18) on the genuine complete finite-volume hyperbolic interiors of \(\widehat Y\) and \(X\), with \(v_3\) the universal ideal tetrahedron volume, we obtain
\[
 \|Y,\partial Y\|
 \le \frac{\|\widehat Y,\partial\widehat Y\|}{d}
 =\frac{\operatorname{Vol}(\widehat{\mathcal O})}{dv_3}
 =\frac{\operatorname{Vol}(\mathcal O_n)}{v_3}
 <\frac{\operatorname{Vol}(\mathring X)}{v_3}
 =\|X,\partial X\|.
\]
This proves the strict ordinary simplicial norm drop for the actual arbitrary nonempty set of marked Dehn fills. No metric is imposed on the underlying ordinary \(Y\) itself. \(\square\)
