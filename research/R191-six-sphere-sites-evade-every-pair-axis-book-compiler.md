# Six priced sphere sites evade every registered book axis through a pair

There are six sites on one actual geodesic sphere in curvature \(-1\) \(\mathbb H^3\) whose full 15-row table has a compatible price (indeed is Hilbert), but for which **none of the 15 choices of an axis through a pair of the sites** realizes the other four via the registered book-product construction used in the [all-five theorem](R190-all-unscaled-five-site-h3-tables-by-a-balanced-axis.md). Each failure already violates a three-row triangle inequality of the partition polytope, with a verified margin greater than \(0.12\) in the normalized coordinates. This does not exclude a differently chosen axis, scalar-warp factors, arbitrary products, or six-site realizability.

## Exact sphere and pricing

Use the actual Poincaré ball radius \(2/5\) about its center, corresponding to hyperbolic radius \(2\operatorname{atanh}(2/5)\). The six spherical unit directions are the stereographic images of
\[
 \frac1{10}(-7,9),\ (-11,-6)/10,\ (-5,-5)/10,\ (3,-16)/10,\ (4,4)/10,\ (-5,4)/10
\]
in order. More directly, for an integer pair \((p,q)\) from this list before scaling, put \(D=100+p^2+q^2\); the genuine future unit Lorentz vector is
\[
 X=\left(\frac{29}{21},\frac{400p}{21D},\frac{400q}{21D},
                     \frac{20(100-p^2-q^2)}{21D}\right).
\]
These are six distinct rational hyperboloid points on the same geodesic sphere. The sphere ambient squared metric is a positive log mixture of squared Euclidean chords: its cosine law is \(1+c\|u-v\|^2\) for its sphere unit directions and a fixed \(c>0\); the [rank-one sphere argument](R190-null-cone-quadrics-and-exact-semidefinite-lifts.md) shows it is Hilbert. Thus the actual table has one compatible price at the original scale.

## A necessary registered book inequality and the exact check

For a genuine pair axis through \(X_a,X_b\), put \(C=-J(X_a,X_b)>1\), and for each remaining \(X_i\) put \(p_i=-J(X_a,X_i),q_i=-J(X_b,X_i)\). Its Lorentz projection to the axis span is
\[
 P_i=\xi_i X_a+\eta_i X_b,\qquad
 \xi_i=\frac{Cq_i-p_i}{C^2-1},\quad
 \eta_i=\frac{Cp_i-q_i}{C^2-1}.
\]
Thus the normal inner products \(N_{ij}=J(X_i-P_i,X_j-P_j)\) are rational, and \(s_i=\sqrt{N_{ii}}=\sinh r_i\) for the actual positive Fermi radius. The replay proves \(N_{ii}>0.2025\) for all 60 surviving sites counted with these axes. Let \(G_{ij}=-J(X_i,X_j)\), \(B_{ij}=s_i s_j\), \(A_{ij}=G_{ij}+N_{ij}-B_{ij}\). The two actual same/opposite-normal cosines are \(A_{ij}\) and \(A_{ij}+2B_{ij}\), while the original cosine is \(G_{ij}\), by the Lorentz Fermi decomposition. The introduced \(B_{ij}\) here is half of the normalization used in some earlier notes. With \(F(x)=(\operatorname{arcosh}x)^2\), the required together coordinate of the old registered partition criterion is
\[
             U_{ij}=\frac{F(A_{ij}+2B_{ij})-F(G_{ij})}
                           {F(A_{ij}+2B_{ij})-F(A_{ij})}.
\]
Every convex combination of true partitions satisfies \(U_{ij}+U_{jk}-U_{ik}\le1\) (for one partition this is transitivity of co-clustering). This is a necessary condition for the registered book class including arbitrary finite or infinite mixtures supported on the same registration, not for arbitrary geometry.

The standalone [Q35 replay](../code/atg-r191-six-sphere-sites-no-pair-axis-book-q35.mjs) checks one specific triple and orientation for every axis and verifies the strict reverse inequality. It uses integer outward rounding at scale \(10^{35}\) for rational operations and square roots, and \(\operatorname{arcosh}x=\log(x+\sqrt{x^2-1})\). For logarithms it range-reduces by integer powers of two and uses \(2\sum_{k=0}^{95}t^{2k+1}/(2k+1)\) for \(t=(x-1)/(x+1)\), \(1\le x\le3\), enclosing the positive remainder above by \(2t^{193}/(193(1-t^2))\). The geometric \(\cosh\) arguments are at least 1, so an interval lower endpoint can safely be clipped there. The tested triples are literal integers and the code checks their transitivity pattern, all axis/off-axis conditions and denominators, and every strict margin; it uses no runtime search or floating logarithm. The minimum certified gap \(U_{ij}+U_{jk}-U_{ik}-1\) over the 15 witnesses is
\[
   \frac{12234413122197618573019468060163575}{10^{35}}>0.12 .
\]
Thus every pair axis fails even the necessary triangle screening. This strict negative remains for a sufficiently small perturbation of the six marks (finite axes and positive Fermi radii), but the independent positive compatibility here is only claimed for the stated sphere table or another separately proved family.

**Review and reproduction.** Independent and root Q35 replay both passed all fifteen layouts, no search or floating log. Run `node code/atg-r191-six-sphere-sites-no-pair-axis-book-q35.mjs`. Not Lean-formalized.
