# The actual reflected native cyclic caps have strict fixed-numerator volume ordering for all denominators

Fix a supplied genuine complete orientable hyperbolic one-cusp exterior \(E\), with its actual primitive degree and genuine \((\mu,\lambda)\) marking, and with an actual orientation reversal preserving these peripheral lines with opposite signs; in particular one may use either fixed late native parent with that supplied reflection. For the actual ordinary cyclic degree-\(m\) exterior cover, write \(X_m(p,q)\) for the genuine cap along \(p\mu_m+q\lambda_m\), where \(\gcd(p,q)=1\) and \(p\ne0\).

There is a cutoff \(P_0(E)\) such that if \(m|p|>P_0(E)\), then all the named caps are hyperbolic and their volumes for fixed \(m,|p|\) strictly increase with \(|q|\) over all allowed denominators. Thus two different absolute denominators at that fixed degree and absolute numerator cannot give even unoriented homeomorphic fillings. This does not compare different absolute numerators or assert chirality, a uniform cutoff over varying parents, or any recognition of an arbitrary manifold.

## 1. The real marked orbifold downstairs and its actual cover

Normalize the signs so \(p>0\), and write \(P=mp\), \(Q=q\) in the real base torus basis. The reflection on \(E\) preserves the cyclic-cover subgroup, lifts to an orientation-reversing map of \(E_m\), and maps the true \(q\) slope to the true \(-q\) slope up to the common sign of a slope. Thus the corresponding genuine filled manifolds are orientation-reversingly homeomorphic. We need only compare \(Q\ge0\).

Let \(d=\gcd(P,|Q|)=\gcd(m,|Q|)\) since \(p,q\) are coprime (with \(\gcd(P,0)=P\), where primitivity says \(p=1\)). The base primitive cap meridian is \(s_0=(P/d)\mu+(Q/d)\lambda\). Its image in the genuine degree-\(m\) cyclic deck group is \(P/d\bmod m\), of exact order \(d\), since \(\gcd(m,P/d)=(m/d)\gcd(d,p)=m/d\). In particular the actual primitive filled meridian upstairs projects to \(d\,s_0\), not to a different lift of a degree-one slope.

Use the local, marked generalized Dehn deformation of this **fixed** cusped parent, as in [Thurston, ch. 5, Lemma 5.8.1 and Theorem 5.8.2, physical pp.21–22](https://library.slmath.org/books/gt3m/PDF/5.pdf#page=21) and [Neumann–Zagier, §4, equations (28)–(29) and Lemma 4.1, printed p.321, physical p.15](https://people.mpim-bonn.mpg.de/zagier/files/doi/10.1016/0040-9383%2885%2990004-7/fulltext.pdf#page=15). Take actual logarithms \(u,v\) of the affine peripheral multipliers (equivalently the complex translations, not a half-angle), vanishing at the complete cusp, with a consistently chosen common peripheral eigenline. Then \(v=v(u)\) is odd holomorphic, \(v'(0)=ib\), \(b>0\). The actual cusp shape is imaginary since the opposite marked signs of the actual reflected cusp are its perpendicular eigendirections. Choose the sign convention for the longitude to give \(b>0\); the asserted comparison by absolute denominator is unchanged.

The reflection gives \(v(\bar u)=-\overline{v(u)}\). Indeed pull the marked deformed structure back by the actual orientation reversal and complex-conjugate its holonomy to retain the oriented geometric germ. On the two peripheral multipliers this acts by conjugation and the two opposite exponent signs, using the transported common eigenline. The transformed structure starts in the same complete marked germ by Mostow, and the local holomorphic graph is unique. If the meridian exponent sign is negative, simultaneously invert the choice of both logarithms and use the oddness of \(v\). This gives the displayed relation with no choice of an unrelated representation component.

For large \(P\), uniformly over \(Q\), solve
\[
                   P u+Qv(u)=it,\qquad 0\le t\le2\pi
\]
in the small geometric germ. The compact inverse charts from §2 show this uniformly and keep the entire interval inside that germ. For each actual integer pair and \(t>0\) the real slope \(s_0\) has pure rotation angle \(t/d\) in the genuine cone completion. This is the local solid-torus completion of the cited generalized Dehn model, with the real marked disk of slope \(s_0\). Lift from the genuine exterior cover: the transverse meridian has degree \(d\) on that cone tube, and the longitude has the residual covering degree \(m/d\), with the possible shear fixed by the actual boundary sublattice. Equivalently in angular and axial universal tube coordinates, use that exact sublattice of translations and add the axis; the angular meridian now winds through \(d(t/d)=t\). At \(t=2\pi\) the downstairs cone locus has orbifold order \(d\), with actual local subgroup injecting in the cyclic degree-\(m\) group just computed, and its true upstairs local tube is smooth. The upstairs completion is precisely \(X_m(p,q)\), since its actual disk meridian is the specified primitive lifted slope. In particular its hyperbolic volume is \(m\) times the finite volume of that actual capped base orbifold. No claim about an equivariant isotopy of another geometric action is needed.

## 2. A genuine volume-defect function and strict monotonicity

At an integer pair with \(Q\ne0\), choose an actual primitive companion \((r,s)\) with \(P s-Q r=d\). Its real complex translation is
\[
       \Re(ru+sv)=-\frac dQ\Re u .
\]
Indeed \(v=(it-Pu)/Q\). The absolute value is the actual core length, since this companion intersects \(s_0\) once. At small \(t>0\), \(u=it/(P+ibQ)+O(t^3)\) for the fixed pair, and \(\Re u/Q>0\). This real expression cannot vanish while \(t>0\): the marked geometric cone tube has a positive core length. Thus its real core length is \(d\,\Re u/Q\) throughout. Apply the [ordinary one-core Schläfli formula, Hodgson–Kerckhoff, *The Shape of Hyperbolic Dehn Surgery Space*, Lemma 5.9 remark, printed p.1082, physical p.50](https://msp.org/gt/2008/12-2/gt-v12-n2-p09-s.pdf#page=50) to angle \(t/d\). The actual base volume defect is exactly
\[
         D(P,Q)=\frac1{2Q}\int_0^{2\pi}\Re u(t;P,Q)\,dt .
\]
This formula also represents the true defect at \(Q=0\) by its analytic extension. There \(u=it/P\) and \(\partial_Q u|_{Q=0}=-v(it/P)/P\); the actual primitive companion can be taken to be the base longitude, with core length \(-\Re v(it/P)>0\) first for small positive \(t\) and then throughout by the same non-vanishing of an actual core. The actual cone angle is \(t/P\), since \(Q=0\) means \(p=1\). Thus Schläfli produces the displayed limiting integral at the true \(Q=0\) marked cap, not merely a formal interpolation.

For clarity, the two following analytic charts extend the defect as a real function of real parameters; only its integer values are asserted to be actual filled volumes. In the first chart let \(h=1/P\), \(x=Q/P\), and \(|x|\le1\). The equation becomes \(u+xv(u)=ith\). Its linear coefficient \(1+ibx\) is uniformly nonzero, so the holomorphic inverse function theorem on a compact parameter neighborhood gives one small solution for small \(|h|\), uniformly in \(|x|\le1\) and \(t\in[0,2\pi]\). Inverses patch by their local uniqueness and can be taken on a slightly larger compact parameter range. This solution is odd in \(h\). For real \(x,t,h\), reflection gives \(u(t;h,-x)=-\overline{u(t;h,x)}\), by the defining equation and the relation on \(v\). In particular \(\Re u\) is odd in \(x\), vanishes at \(x=0\), and its analytic division by \(x\) is even. Integrating the expansion of this analytic quotient, one obtains
\[
          D(P,Q)=h^2\,\frac{\pi^2 b}{1+b^2x^2}+h^4 G(h,x)
\]
with \(G\) real analytic and even in \(x\), with bounded derivatives on the smaller compact rectangle. The leading term follows by integrating \(\Re(it h/(1+ibx))/(2Q)\) with \(Q=x/h\). The error derivative \(|\partial_xG|\le C|x|\) follows by the mean-value theorem from evenness and a uniform bound on \(\partial_x^2G\). The leading derivative is
\[
       -\frac{2\pi^2 b^3 h^2 x}{(1+b^2x^2)^2}.
\]
Its negative coefficient of \(h^2x\) is bounded away from zero on the fixed real interval. For small positive \(h\) this dominates the \(O(h^4|x|)\) derivative error, so \(D\) strictly decreases for \(0<x\le1\), including comparison with its actual value at \(x=0\).

In the second chart \(Q\ge P>0\), put \(k=1/Q,\ y=P/Q\in[0,1]\). Now \(yu+v(u)=itk\) has uniformly nonzero linear coefficient \(y+ib\), and the same holomorphic inverse argument gives the unique small solution, odd in \(k\). The resulting defect is
\[
           D(P,Q)=k^2 F(y)+k^4 G_\infty(k,y),\qquad
           F(y)=\frac{\pi^2 b}{y^2+b^2},
\]
with bounded first derivatives of the analytic error on a fixed slightly larger compact rectangle. Holding \(P\) fixed gives \(k'=-k^2,\ y'=-yk\) as derivatives with respect to real \(Q\), so the leading derivative is
\[
              -k^3\bigl(2F(y)+yF'(y)\bigr)
                  =-\frac{2\pi^2 b^3 k^3}{(y^2+b^2)^2},
\]
whereas the full error derivative is \(O(k^5)\) uniformly. This is strictly negative for small positive \(k\), uniformly including the limit \(y=0\). The two charts agree near \(Q=P\) by the uniqueness of the small solution, and cover every \(Q\ge0\). Thus for large \(P\) the true defect strictly decreases with nonnegative denominator; actual negative denominators have the mirror volumes. Multiplication by the fixed degree \(m\) gives the asserted strict ordering of the actual closed volumes. Mostow–Prasad then gives nonhomeomorphism for different absolute denominators at that fixed degree and numerator. ∎
