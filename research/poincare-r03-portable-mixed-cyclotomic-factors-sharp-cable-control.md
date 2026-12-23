# Portable mixed Alexander factors, with a sharp standard cable control

## 1. The actual hypotheses of the topological argument

Let \(K\) be an actual knot in any oriented integral homology sphere \(M\), and let \(Z\) be its actual exterior with meridian \(m\) and preferred longitude \(\lambda\). Suppose a genuine integral filling along \(c\) has a genuine connected-sum splitting
\[
                     Z(c)=L(5,q)\ \#\ B ,
\]
where \(B\) is a closed orientable Seifert rational homology sphere with its actual orientable base \(S^2(2,3,p)\), \(p\ge6\). Write \(s=|H_1(B)|\). The same [regular-fibre character and actual cap-sphere calculation](poincare-r03-infinite-planar-opposite-regular-fibre-characters-and-mixed-cyclotomic-factors.md), §§1–2, applies to these portable hypotheses. Indeed \(H_1(Z)=\mathbb Z[m]\) for this actual homology-sphere exterior; integral filling makes the total homology cyclic. The nonzero finite \(C_5\) summand then forces the total group \(C_5\oplus C_s\) to be finite with \(\gcd(5,s)=1\), and \(c=\pm5s\,m+\lambda\) after orienting the longitude coefficient. The actual \(m\) projects to a generator on both factors. These are exactly the homology and slope hypotheses of the local-system proof. Its other ingredients are the true Seifert rotation, the actual base pullback covers, the true splitting sphere, and the actual meridian specialization of the old Alexander module. Nothing in them uses the particular Heegaard chart, hyperbolicity, any Floer rank, simple connectivity of \(M\), or the lens parameter \(q\).

Thus the precise nontrivial \(5s\)-root specialization dimensions and their factor conclusions in that proof hold here, in particular
\[
 \begin{cases}
 D_{5,s}^{\rm sym}\mid\Delta_K,&\text{always},\\
 D_{5,s}^{\rm sym}\,\Phi_6\,\Phi_{30}\mid\Delta_K,&6\mid p,
 \end{cases}
\]
up to the usual centering unit. A dimension records the number of invariant factors with that root, not its full multiplicity. This portable result does not assume or imply the original connected-planar chart.

## 2. Exact sharp control in the standard sphere

Take the actual positive winding-five, meridional coefficient-twelve cable \(K=(T(2,3))_{5,12}\) of the positive trefoil in the known standard \(S^3\), with the cable curve \(12m+5\lambda\) on the genuine companion boundary. The actual cabling annulus and its two real filling sectors give the reducible surgery formula, as proved in [Wu, *A cabling formula for the concordance invariant* \(\nu^+\), §3, formula (4)](https://www.math.cuhk.edu.hk/~ztwu/Cabling.pdf#page=4):
\[
                     S^3_{60}(K)=L(5,12)\ \#\ S^3_{12/5}(T(2,3)).
\]
The first factor is the actual order-five lens (unoriented type \(L(5,2)\)). In the genuine Seifert fibration of the trefoil exterior the regular fibre slope is \(6m+\lambda\). The actual attaching meridian \(12m+5\lambda\) therefore has fibre distance \(|30-12|=18\). Equivalently apply [Moser, Proposition 3.1](https://msp.org/pjm/1971/38-3/pjm-v38-n3-p17-s.pdf#page=6). The actual second summand is Seifert over \(S^2(2,3,18)\), with \(s=12\) by its actual surgery homology. This exhibits the divisibility-by-six case of the portable statement using honest standard surgery. Its cable exterior is not assumed hyperbolic.

The satellite Alexander product ([Gorsky–Hom, *Cable links and L-space surgeries*, equation (4.1) with one component](https://ems.press/content/serial-article-files/36836#page=13)) computes the actual polynomial:
\[
 \begin{aligned}
 \Delta_K(t)
    &=\Delta_{T(5,12)}(t)\,\Delta_{T(2,3)}(t^5)\\
    &=D_{5,12}^{\rm sym}(t)\,(t^5-1+t^{-5})
      =t^{-5}D_{5,12}^{\rm sym}(t)\,\Phi_6(t)\Phi_{30}(t).
 \end{aligned}
\]
Here \(t^{10}-t^5+1=\Phi_6(t^5)=\Phi_6(t)\Phi_{30}(t)\) by the orders of its roots. The factor \(D_{5,12}^{\rm sym}\) already contains \(\Phi_{30}\) once and does not contain \(\Phi_6\), as is immediate from its quotient of \(t^d-1\) factors. Therefore \(\Phi_6\) occurs exactly once and \(\Phi_{30}\) exactly twice in this genuine example. The portable lower multiplicities are sharp; this known cable is a control outside the original hyperbolic chart, not evidence of a surviving chart in the recognition program.
