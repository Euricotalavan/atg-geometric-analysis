# Every actual compatible simple-threefold boundary regluing has an integral ramified-singleton track Euler-class register and a total braid obstruction

**R675 — marked motion rather than only endpoint permutation.** Supply a genuine connected simple threefold branched map \(p:F_g\to S^2\) of closed oriented surfaces, with \(g\ge1\), and a genuine orientation-preserving compatible pair
\[
         p h=\phi p,\qquad
    h:F_g\to F_g,\quad \phi:S^2\to S^2 .
\]
Retain the actual branch values and both actual types of inverse marks, the degree-two (ramified) and degree-one (singleton) points. Work with actual smooth compatible representatives in simple normal charts, or tame PL surface pairs replaced by compatible representatives in their same marked isotopy class as explained below. Form the two actual marked mapping tori \(E_h,E_\phi\) with quotient convention \((x,1)\sim(h(x),0)\), and the true fiberwise simple threefold branched map \(P:E_h\to E_\phi\), induced by \(p\) at every time.

Let \(\mathcal B\subset E_\phi\) be the literal lower branch braid link from the branch marks and \(\mathcal R,\mathcal J\subset E_h\) its actual ramified and singleton braid links. Orient all tracks in the positive time direction, and denote their integral Poincaré duals by \(\beta,r,j\) respectively. There are \(n=2g+4\) branch values in each fiber by the actual surface Riemann–Hurwitz identity. Let \(V_h\) be the oriented rank-two vertical tangent bundle of \(E_h\), \(e=e(V_h)\), and let \(\alpha\) be the positive generator in \(H^2(E_\phi;\mathbb Z)\) restricting to the fundamental cohomology class of its sphere fiber. Then
\[
 \boxed{\quad r=2P^*\alpha-e,\qquad
           2r+j=nP^*\alpha,\qquad
           j-g r=(g+2)e.\quad}
\tag{1}
\]
These are exact integral marked link classes in the actual glued mapping torus, not constraints on a formal permutation. The first identity is the vertical genus-Euler formula for true simple branching; the second uses the literal local degrees in the normal charts. Both classes in (1) may remember nontrivial motion even when the ordinary upstairs homeomorphism class is identity.

In particular assume \(h\) is isotopic to identity as an ordinary **unmarked** oriented surface map. Using any actual ordinary isotopy to trivialize \(E_h\cong F_g\times S^1\), denote the horizontal homology coordinates of the total oriented ramified and singleton tracks by
\[
        R_H,J_H\in H_1(F_g;\mathbb Z)
       \quad\text{in}\quad H_1(F_g\times S^1)
                 =H_1(F_g)\oplus\mathbb Z .
\]
They are the sum of the genuine mark trajectories, closing along the actual cycles of their permutations; each total time coordinate is \(n\). Then
\[
       \boxed{\quad R_H\in2H_1(F_g;\mathbb Z),\qquad
                       J_H=gR_H. \quad}
\tag{2}
\]
Thus a liftable boundary map with trivial ordinary upper mapping class cannot realize an arbitrary ramified marked braid simply because it can realize every lower endpoint permutation. It cannot have a total ramified horizontal class odd in even one primitive coordinate. If the true total singleton horizontal class is zero, the ramified total horizontal class must be zero as well. The result concerns the entire ordered mark motion modulo homology, not individual tracks, and it does not infer a converse or any ambient extension over either handlebody bank.

## 1. Actual marked mapping tori and the lower class

The commuting pair descends to an actual map on the stated mapping tori since \((p(x),1)\sim(\phi p(x),0)=(p h(x),0)\); it is genuinely simple branched in normal disks to the true time-directed links. Outside those links it is the ordinary degree-three fiberwise covering. Every \(\mathcal B\) point has its actual unique ramified inverse of local index two and its actual singleton inverse of local index one. Both types remain separated and preserved by any true compatible map because the index is a local covering invariant. Their tracks form disjoint embedded links, possibly with components running over several time periods according to the actual permutation. The projection onto the time circle is positive on each track's indicated orientation. We do not assume any of the maps fixes each individual mark.

The base \(E_\phi\) is an oriented sphere bundle over a circle. An orientation-preserving sphere homeomorphism is isotopic to identity unmarked, so this bundle is an oriented product \(S^2\times S^1\) up to fiberwise isomorphism, using a genuine such isotopy. Therefore \(H^2(E_\phi;\mathbb Z)\cong\mathbb Z\), with generator \(\alpha\) as stated. Its vertical tangent Euler class restricts to \(e(TS^2)\), hence is \(2\alpha\). Each time slice meets \(\mathcal B\) in the \(n\) positive distinct actual branch marks, where \(n\) follows from
\[
              2-2g=3\chi(S^2)-n=6-n .
\]
Thus \(\beta=n\alpha\). Positivity here uses the orientation of a mapping torus induced by the oriented surface followed by the increasing time direction: the fiber has positive transverse intersection with every positively oriented track. Exactly the same sign convention applies to upstairs \(r,j\).

For tame PL surface pairs, the same register can be obtained on compatible smooth representatives without changing the problem's marked track data. Choose adapted smooth structures on \(F_g,S^2\): away from the finite ramified points pull the smooth structure of the lower surface back through the ordinary local cover; at each actual ramified point use its genuine simple local coordinate \(z\mapsto z^2\), and at singleton points the true ordinary local chart. These charts give a smooth branched map with positive local model. Realize the marked isotopy class of the orientation-preserving lower map by a smooth homeomorphism fixing the indicated permutation of the marks (ordinary marked-sphere mapping classes have smooth braid representatives). Within tiny disjoint coordinate disks about the branch marks, choose that representative affine complex-linear between the corresponding oriented local charts near the centers, using orientation-preserving disk collar isotopies fixing the centers. This changes no marked isotopy class; the ordinary surface smoothing/isotopy statement is only for the lower surface, not a presumed smooth lift of an arbitrary PL map. Lift the lower marked isotopies by the actual ordinary covering path-lifting property from the given compatible upper map. Their endpoint lifts extend across each actual branch point by the degree-preserving local model. The final lift is genuinely smooth away from the marks (there \(p\) is a local diffeomorphism); near a ramified mark the lower complex-linear germ lifts to one of its two complex-linear square-root germs, and on the singleton mark it is the ordinary lifted germ. Thus it is smooth everywhere and the compatible isotopy preserves the actual marked isotopy class upstairs and downstairs. Mapping tori of these genuinely compatibly isotopic gluing representatives are naturally equivalent together with the braid links: apply the lifted time-dependent isotopy in an actual boundary/time collar to identify their gluings. Consequently their integral cohomology identities and the oriented marked track class calculation transport to the original tame PL setting. Alternatively the statement can be used directly with the supplied smooth representatives; no differentiability of a general PL chart is invoked without this choice.

## 2. Integral vertical Euler branching formula

Choose orientations and compatible complex structures on the two oriented rank-two real vertical tangent bundles. These give them the structure of complex line bundles \(V_h\) and \(V_\phi\), with first Chern class equal to their Euler class. We may choose the structures to be the standard complex coordinates in a sufficiently small neighborhood of each true ramified track. Indeed the compatible simple normal disks are actual \(z\mapsto z^2\) charts in the fibers, and the transitions along the track can be chosen complex-linear in their vertical normal coordinate (the above smoothing of the gluing maps gives such transitions). An oriented rank-two plane bundle permits a compatible linear complex structure by choosing a metric, and prescribed structures in these disjoint smaller collars extend by a positive metric interpolation.

The complex-linear part of the true **vertical differential**
\[
        d_vP:V_h\longrightarrow P^*V_\phi
\]
is a smooth section \(s\) of the actual complex line bundle
\(\operatorname{Hom}_{\mathbb C}(V_h,P^*V_\phi)\). At an ordinary point \(d_vP\) is an orientation-preserving invertible real linear map of planes. Writing such a map in complex coordinates as \(a z+b\bar z\), its positive determinant says \(|a|^2-|b|^2>0\), hence \(a\ne0\). Thus its complex-linear part is nonzero at every ordinary point, including the literal singleton points. At each genuine ramified point the true normal model is the fiber map \(z\mapsto z^2\) in the compatible coordinates, so the complex-linear differential has local expression \(2z\) times a nonvanishing frame factor. In particular it vanishes transversely to the actual ramified track, with normal index \(+1\). There are no other zeros. The zero orientation agrees with the positive time orientation of that track since its oriented fiber normal is the usual complex coordinate.

For a smooth section transverse to zero of this complex line bundle over the oriented three-manifold \(E_h\), the oriented zero link represents its integral first Chern class by the Euler/Thom class identity. Applying it to \(s\) yields
\[
      r=c_1(\operatorname{Hom}_{\mathbb C}(V_h,P^*V_\phi))
        =P^*e(V_\phi)-e(V_h)=2P^*\alpha-e .
\tag{3}
\]
This proof is genuinely pointwise in the vertical surface covering charts; it does not replace the mapping torus ramification link by a hypothetical divisor, nor use a total three-dimensional complex structure.

## 3. Weighted pullback of the true branch braid class

Take the ordinary oriented normal disk Thom class to the actual lower branch link \(\mathcal B\). The actual map \(P\) on each inverse normal disk along \(\mathcal R\) has local oriented degree two, and along \(\mathcal J\) local oriented degree one. By excision for the disjoint actual inverse tubular neighborhoods, the pullback of this normal Thom class is twice the ramified class plus once the singleton class: a relative generator on a lower oriented normal disk evaluates on the upstairs corresponding normal disk by exactly that local map degree. This determines all the relative degree-two Thom coefficients, with the positive orientations from §1. Passing to ordinary cohomology of the full mapping tori gives
\[
                      P^*\beta=2r+j .
\tag{4}
\]
In particular this is the weighted cycle identity for the actual entire braid links, not only the equality of their fiberwise mark counts. Use \(\beta=n\alpha\) and (3):
\[
       j=(n-4)P^*\alpha+2e
        =2gP^*\alpha+2e,
\]
whence \(j-gr=(g+2)e\), proving all of (1).

## 4. Exact total horizontal-braid constraint when the unmarked upper class is identity

Suppose \(h\) is isotopic to identity unmarked. Its mapping torus is fiberwise the actual product \(F_g\times S^1\) under a trivialization built from any chosen such ordinary isotopy. Under that trivialization the oriented vertical tangent bundle identifies with the pullback of \(TF_g\) because the trivialization is fiberwise. Let \(u\) be the pullback of the positive fundamental cohomology class of \(F_g\). Thus
\[
                e=(2-2g)u.
\]
Write \(v\) for the pullback of the positive generator of \(H^1(S^1;\mathbb Z)\). By the integral Künneth decomposition, and degree three of the actual fiber covering,
\[
             P^*\alpha=3u+ \eta\smile v
           \quad\text{for a single }\eta\in H^1(F_g;\mathbb Z).
\tag{5}
\]
There is no assertion that \(\eta\) is zero or that each possible \(\eta\) is realized. Under (3),(4), the actual Poincaré duals become
\[
              r=n u+2\eta\smile v,\qquad
              j=n u+2g\eta\smile v.
\tag{6}
\]
The Poincaré duality identification of the mixed summand \(H^1(F_g)\smile H^1(S^1)\) with the horizontal \(H_1(F_g)\) summand has the same sign for both link classes; explicitly evaluate the indicated forms against actual oriented product cycles, using the same product orientation from §1. The \(u\) summand corresponds to the time-circle coordinate, equal in both cases to \(n\). Thus \(R_H\) is twice the same integral horizontal class and \(J_H\) is \(g\) times \(R_H\), proving (2). This holds in every genuine fiberwise product trivialization built from a chosen ordinary isotopy, not by assuming a canonical trivialization. For \(g\ge2\) there is also no ambiguity of the horizontal sum from changing the unmarked isotopy: the difference is an evaluation loop of an isotopy loop of the ordinary surface, whose class commutes with every surface path loop by the elementary homotopy square and is hence central in the genus-\(\ge2\) surface group. That center is trivial (for instance by its hyperbolic surface action). For \(g=1\) the formula still holds in every chosen trivialization; any common evaluation-loop shift changes the two total classes equally by \(n\) times that loop.

A marked braid that keeps all singleton points fixed during its proposed trajectories, and pushes one actual ramified point once around an integral primitive nonzero handle class while keeping the other ramified trajectories homologically zero, would have \(J_H=0\) and \(R_H\) that primitive class. It cannot be the marked motion of a genuinely compatible ordinary-upstairs-trivial map in the indicated product trivialization, by either constraint in (2). This is an explicit negative conclusion about the motion data, not an assertion that a particular supplied lower map necessarily preserves any singleton point during the intervening isotopy. More generally one cannot prescribe arbitrary independent total horizontal ramified and singleton braid classes by the independent endpoint correction of the previous theorem @07:54:08.846544Z.

The universal endpoint-permutation theorem and this obstruction are consistent: the genuine distinct-color cubic half twists have ordinary upstairs disk support and their total horizontal trajectory sums vanish in the supported ordinary disk isotopy. They can realize all endpoint permutations without realizing arbitrary handle trajectories. No conclusion about whether a genuine global ramified knot bounds a disk, about preserving a knot while changing a fixed branch projection, or about all-source recognition follows. QED.
