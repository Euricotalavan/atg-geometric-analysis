# The actual unit-side return has a signed Casson divisibility gate

Keep a genuine genus-two distance-three path \(a,c_1,c_2,b\) in an original simply connected closed oriented manifold \(M\), with actual nonseparating opposite meridian endpoints. Its actual toral probe slopes are \(u=r_A\delta_A+w_A\lambda_A,\ v=r_B\delta_B+w_B\lambda_B\) in the two old preferred bases, as in [the signed probe register](poincare-r03-the-actual-two-toral-probes-have-a-signed-bordered-intersection-and-smith-register.md). Assume the two genuine cross absolute charges \(|a\cdot c_2|,|b\cdot c_1|\) are both one. Then \(W(u,v)\) is a **literal** \(S^3\) from [the two true genus-one summands](poincare-r03-the-two-actual-distance-three-probe-fillings-give-a-marked-genus-one-connected-sum.md), each with meridians meeting once; let \(K_A^*,K_B^*\) be its two actual new filling cores. Suppose also that the actual \(B\)-restoring distance is one, \(|w_B|=1\), and \(|r_A|=1\). The last hypothesis is automatic if the old residual linking is zero, but the result allows nonzero linking.

In this chart the true \(n_A=|w_A|\) divides the integer \(a_2(K_B^*)=\tfrac12\Delta_{K_B^*}''(1)\) of the actual auxiliary knot in the literal \(S^3\). In particular if \(|a_2(K_B^*)|=1\), the other original restoring distance is also one. If \(a_2(K_B^*)=0\), the actual corresponding remaining knot after the first old restoration has \(a_2=0\) too. This is a marked necessary condition, not a uniform upper bound on \(n_A\) or an original recognition result.

## 1. Transfer the actual preferred bases through the literal alternate

The original simply connected \(M\) is an integral homology sphere by Poincaré duality and the first homology theorem, not by its recognition. Let \(\ell\) be the signed linking of its old residual cores. The actual old meridians \(\mu_i=[\delta_i]\) form a basis of \(H_1(W)\); the old preferred slopes have respective classes \(\ell\mu_B,\ell\mu_A\). The actual columns of \(u,v\) in this basis are those of
\[
 R=\begin{pmatrix}r_A&w_B\ell\\ w_A\ell&r_B\end{pmatrix},
                  \qquad \eta=\det R=\pm1.
\]
Indeed \(u,v\) are the actual new meridians \(\mu_A^*,\mu_B^*\) on the same exterior in the literal \(W(u,v)=S^3\), so their columns give an integral basis. Orient the two new cores to match those written meridians. In the old boundary coordinates their actual **new** preferred longitudes are
\[
 \lambda_A^*=\eta\bigl(w_B\ell^2\delta_A+r_B\lambda_A\bigr),\qquad
 \lambda_B^*=\eta\bigl(w_A\ell^2\delta_B+r_A\lambda_B\bigr).
\]
For instance the displayed first slope intersects \(u\) with determinant
\(\eta(r_A r_B-w_Aw_B\ell^2)=1\) in the actual oriented \(A\)-torus basis, so is primitive. In \(H_1(W)\) its image is exactly \(\eta\ell\,\mu_B^*\): multiply the vector of \(v\) by \(\eta\ell\). After the new \(B\)-meridian is filled in, this slope is zero in the knot exterior first homology, so it is precisely the actual preferred longitude of \(K_A^*\), with the named orientation. Uniqueness uses the real integral kernel slope with positive meridional intersection one. Exchange tori for the second formula. This also proves \(\operatorname{lk}(K_A^*,K_B^*)=\eta\ell\) with the actual two new orientations. Inverting each determinant-one change of torus basis gives the actual old restoring marks
\[
        \delta_A=\eta r_B\mu_A^*-w_A\lambda_A^*,\qquad
        \delta_B=\eta r_A\mu_B^*-w_B\lambda_B^* .
\]
Here the symbols \(\mu_i^*\) in a torus formula mean the oriented new meridian curves \(u,v\), not just their images in the exterior. These are peripheral integral equalities on the true boundary, not merely homology comparisons in \(W\).

## 2. Two single-knot Casson surgeries with the new intermediate longitude

Since \(|r_A|=|w_B|=1\), the actual old \(B\)-restoration first is surgery \(1/q_B\) on \(K_B^*\) in the literal \(S^3\), with \(q_B=-\eta r_Aw_B=\pm1\). Call the result \(Y\), an integral homology sphere since the numerator is one. The remaining actual core \(K_A^*\) persists as a knot there. On its unchanged tube, the actual preferred longitude in \(Y\) is
\[
                 \lambda_{A,Y}=\lambda_A^*+q_B\ell^2\mu_A^* .
\]
To see this rather than assume the old preferred framing survives, the new relation in \(H_1(W)\) is \(\mu_B^*+q_B(\eta\ell)\mu_A^*=0\). In the resulting knot exterior the old \(\lambda_A^*\) therefore has image \(-q_B\ell^2\mu_A^*\). The displayed primitive slope has positive unit meridional intersection and vanishes, giving the unique actual preferred longitude. In particular at \(\ell=0\) the literal old preferred slope is unchanged, while for linked cores the correction is necessary. The old \(\delta_A\) now has its exact expression
\[
       \delta_A=(\eta r_B+w_Aq_B\ell^2)\mu_A^*-w_A\lambda_{A,Y}
               =r_A\mu_A^*-w_A\lambda_{A,Y}.
\]
The second equality is \(\eta r_A(r_A r_B-w_A w_B\ell^2)=r_A\) using \(r_A^2=1\). Thus the remaining genuine restoration to the original \(M\) is \(1/q_A\)-surgery on the actual knot in \(Y\), where \(q_A=-r_Aw_A\) has absolute value \(n_A\). When \(\ell=0\), the determinant identity and the old matrix make \(|r_A|=1\) automatically.

Normalize \(\Delta\) symmetrically with \(\Delta(1)=1\), and put \(a_2=\Delta''(1)/2\), an integer for a knot in an integral homology sphere. [Lescop's single-knot Casson formula, §7.1, physical pp. 47–48 with Lemma 7.18](https://www-fourier.univ-grenoble-alpes.fr/~lescop/preprints/HCcombi.pdf#page=47) gives the change \(q a_2\) for the genuine surgery slope \(\mu+q\lambda\). Both the literal \(S^3\) and the original simply connected \(M\) have Casson invariant zero independently of any recognition: the irreducible \(SU(2)\) representation set is empty, so the Casson intersection count is empty (the reducible trivial representation is excluded; see [Taubes, §5, physical p. 22](https://projecteuclid.org/journals/journal-of-differential-geometry/volume-31/issue-2/Cassons-invariant-and-gauge-theory/10.4310/jdg/1214444327.pdf#page=22)). In particular the empty irreducible intersection needs no transverse perturbation. Applying the ordinary one-knot formula to the two actual surgeries in their genuine preferred bases yields
\[
                  0=q_B\,a_2(K_B^*\subset S^3)
                    +q_A\,a_2(K_A^*\subset Y).
\]
This proves all the claims since \(q_B=\pm1\) and \(|q_A|=n_A\). No multicomponent Casson formula, universal bound, or assumption that \(Y\) is simply connected is used.
