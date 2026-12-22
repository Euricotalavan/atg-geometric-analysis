# An open six-site family beyond both the quadric and pair-axis book compilers

**Corollary.** There exists a nonempty open set of original-scale six-site configurations in curvature \(-1\) \(\mathbb H^3\) whose entire squared metric tables have one compatible price over each fixed admitted field, even though no tuple in the open set lies on one nonzero PSD quadratic level, and for none of them does any axis through two of its labels pass the registered book-product partition criterion. This separates specific sufficient constructions; it says nothing against other axis choices or general compatible prices.

Use the [strict finite ambient-perturbation theorem](R191-open-ambient-rosters-near-hyperbolic-quadric-levels.md). The starting tuple lies on a symmetric pair of complete equidistant leaves at nonzero height, but the final open set does not stay on those leaves.

## 1. Exact reference and strict pair-axis failure

In actual Lorentz coordinates take four equatorial sites
\[
 X_j=(5/4,\ (3/4)u_j,\ 0),\quad
 u_j=\frac{(1-p_j^2,\,2p_j)}{1+p_j^2},\qquad
 (p_0,p_1,p_2,p_3)=(2/5,-3/5,-2,42/5),
\]
a north tip \(X_4=(5/4,0,0,3/4)\), and a south tip
\[
 X_5(t_*)=(\cosh t_*,0,0,-\sinh t_*),\qquad
 t_*=\log(14/13).
\]
Thus the last nonzero coordinates are exactly \(365/364\) and \(-27/364\). For the spacelike-covector linear form \(\ell(X)=\frac45X_0-\frac83X_3\), the four equatorial sites and the south tip have \(\ell=1\), while the north tip has \(\ell=-1\). Hence the six sites are on a single positive level of \(Q=\ell^2\), the nonzero symmetric leaves around the actual plane \(\ell=0\). The strict ambient-perturbation theorem applies to the **whole** six-site tuple.

A [standalone Q35 replay](../code/atg-r191-six-open-beyond-quadric-and-pair-axis-book-q35.mjs), using the same Lorentz projections, exact layout types and interval logarithm by outward rational interval arithmetic, proves a strict normalized three-row partition transitivity failure for each of the 15 axes through two of these sites. Its minimum certified positive violation is
\[
            \frac{4162555520332747743182283856910134}{10^{35}}>0.04.
\]
All other four marks are strictly off each tested axis. This failure persists in an entire neighborhood of the reference tuple by continuity, using the actual new pair axes for perturbed marked sites.

## 2. One inward movement produces a strict non-quadric certificate

The equatorial directions \(u_0,u_1,u_3\) strictly enclose zero: the three signed opposite cross products \(u_1\wedge u_3,\ u_3\wedge u_0,\ u_0\wedge u_1\) are strictly negative (direct rational calculation, also checked by the tape). Thus there are positive weights \(w_j\) for \(j\in\{0,1,3\}\) with sum 1 and \(\sum w_j u_j=0\). The corresponding equatorial hyperboloid vectors satisfy \(\sum w_j X_j=(5/4)O\) with \(O=(1,0,0,0)\). They span the three-dimensional equatorial Lorentz subspace; together with \(X_4\) they form a linearly independent list of four.

For \(t>0\) let \(X_5(t)\) be the same south ray point at radius \(t\). In this four-vector basis it has the exact expression
\[
 X_5(t)=\left(\tfrac45\cosh t+\tfrac43\sinh t\right)
                  \sum_{j\in\{0,1,3\}}w_j X_j
         -\tfrac43\sinh t\,X_4.
\]
Its coefficient absolute values sum to \(f(t)=\frac45\cosh t+\frac83\sinh t\), with \(f(t_*)=1\) and \(f\) strictly increasing for \(t>0\). Choose \(t<t_*\) sufficiently close to \(t_*\), keeping the other five points unchanged. If a nonzero PSD matrix \(A\) had the same form value on these six marks, the common value \(b\) would be positive because the displayed four vectors span. The Euclidean images \(A^{1/2}X_i\) would all have norm \(\sqrt b\), but the displayed linear relation and \(f(t)<1\) would give
\(\|A^{1/2}X_5(t)\|\le f(t)\sqrt b<\sqrt b\), a contradiction. This is exactly the five-site strictly dominant coefficient condition, here proved directly for the chosen tuple.

The four-vector basis remains invertible and the strict absolute-coefficient sum \(<1\) is stable under small independent perturbations of all six marks. Pick \(t<t_*\) close enough to retain both the open positive price from §1 and all 15 strict pair-axis failures. A small enough actual open ambient neighborhood of this new tuple then enjoys all three properties simultaneously. No explicit width or largest neighborhood is claimed; the proof needs only finite strict margins and one genuine open perturbation theorem.

**Review and reproduction.** Independent exact replay and root replay passed on all fifteen layouts. Run `node code/atg-r191-six-open-beyond-quadric-and-pair-axis-book-q35.mjs` from the repository root. The analytic open-set proof uses strict inequalities, not a floating optimizer. Not Lean-formalized.
