# The actual cut pages bound marked cluster cusp widths and short windings

In the [collapsed hyperbolic exterior \(E\)](poincare-r03-collapsing-the-actual-rooted-near-bank-clusters-leaves-a-hyperbolic-exterior.md) of an actual genus-\(g\) collectively disk-busting near multicuff and a pared acylindrical opposite bank, write \(J\) for each actual collapsed block, allowing one-element unclustered blocks. Write \(f_J\), \(m_J\), and \(w_J\) for its actual primitive fibre slope, its old winding (one for unclustered blocks), and the perpendicular width of its actual systole-one horotorus to \(f_J\). Then, on the simultaneous normalized horotori,
\[
       \sum_J |J|\ell(f_J)\le 6(g-1),
       \qquad
       \sum_J {|J|\over w_J}\le 4\sqrt3(g-1).
\]
In particular every **short** true restoring slope \(\gamma_J\), meaning length at most six in this particular normalization, has
\[
                        m_J |J| \ \le\ 24\sqrt3(g-1).
\]
This bounds a selected short block in any simply connected tuple of the [actual grouped twist grid](poincare-r03-actual-clustered-twist-grids-have-a-finite-union-of-short-marked-coordinate-hyperplanes.md). It does not bound the winding of a different block whose restoring slope is long.

## 1. Simultaneous packing on the true cut pages

The actual retained cut surfaces \(W_j\) inject into \(E\), have negative Euler characteristic, and every end of their interiors goes to its actual torus with the named primitive fibre marking. This is the actual annular-sector marking of the collapsed construction: the two old sides of each cuff in \(J\) are precisely two genuine fibre rims on the one outer \(T_J\). The true cusp areas here and below come from the [simultaneous Shimizu waist-one packing](poincare-r03-an-actual-far-two-cuff-heegaard-multitwist-grid-has-at-most-twenty-four-simply-connected-members.md), not from separate maximal choices.

In a chosen actual page, two distinct lifted ideal punctures cannot have the same parabolic endpoint in \(\mathbb H^3\). Otherwise their two nontrivial rim stabilizers lie in the same abelian maximal cusp stabilizer. Since the page group injects, their two corresponding peripheral cyclics commute already in the surface group. But in a finite type orientable surface with \(\chi<0\) the lifts of distinct rim lines have cyclic stabilizers with trivial intersection and none normalize a different such lift. This contradiction uses injectivity and the actual puncture marks, not absence of other accidental parabolics.

Choose an actual ideal triangulation of the interior of that page. Its lifted vertices go to the assigned actual parabolic endpoints; geodesically straighten every lifted triangle and glue the intrinsic triangles along the equal marked edge positions. The faces give a pleated \(1\)-Lipschitz map \(\widetilde F:\mathbb H^2\to\mathbb H^3\) on universal covers with the given peripheral holonomy. In detail the face metric is smooth across each open edge intrinsically. Around any old puncture, take an ambient horosphere sufficiently deep that in the finitely many incident sector types it meets just the two sides ending there. The same horosphere cuts each common edge at the same point from either sector, and the old parabolic holonomy preserves it. Thus the intrinsic horocyclic offsets glue through one whole period to a complete cusp, with zero net shear. This establishes completeness of the intrinsic punctured surface; the later normalization need not itself be this deep. The construction is the marked ideal straightening of [Agol, Lemma 4.1, PDF p. 6](https://msp.org/gt/2000/4-1/gt-v4-n1-p15-p.pdf#page=6).

For a lifted end, choose a ray \(\rho\) on one straightened edge, starting at the point whose ambient image is on the prescribed horosphere. Normalize both Busemann functions by subtracting the distance to their respective forward arclength-parametrized rays, so both vanish at the initial point. Since \(\widetilde F\) maps that ray isometrically to the corresponding ambient geodesic and is \(1\)-Lipschitz,
\[
 b_{\mathbb H^3}(\widetilde F x)
   =\lim_{t\to\infty}\bigl(t-d_{\mathbb H^3}(\widetilde F x,\widetilde F\rho(t))\bigr)
   \ \ge\
   \lim_{t\to\infty}\bigl(t-d_{\mathbb H^2}(x,\rho(t))\bigr)
   = b_{\mathbb H^2}(x).
\]
Hence the entire associated intrinsic open horodisk maps into the corresponding ambient open horoball, including where a pleat has another triangle on the far side of the chosen edge. All these intrinsic horodisks are disjoint in their interiors, since their differently addressed ambient horoballs are disjoint. Choose them equivariantly; their horocycle at a puncture has length \(a_r\). At the initial calibrated point and its actual primitive parabolic translate, the source points lie at the same intrinsic horospheric height and the two images lie at the same ambient horospheric height. Their distances are respectively \(2\operatorname{arsinh}(a_r/2)\) and \(2\operatorname{arsinh}(\ell(f_J)/2)\), by the upper-half-space distance formula. The \(1\)-Lipschitz comparison therefore gives \(\ell(f_J)\le a_r\).

The area of each such intrinsic cusp is its horocycle perimeter. By Böröczky’s disjoint horodisk packing density bound \(3/\pi\), in the form used in [Agol, Theorem 5.1 proof, PDF pp. 7–9](https://msp.org/gt/2000/4-1/gt-v4-n1-p15-p.pdf#page=7), the sum of these lengths on a page is at most \(6|\chi(W_j)|\). The pages are separately measured; their own horodisk packs need not coincide in \(E\). The genuine rim roster has exactly \(2|J|\) occurrences on \(T_J\), counted with multiplicity over the true \(W_j\)'s. Since cutting the original level along annuli preserves its Euler characteristic, summing gives
\[
            2\sum_J |J|\ell(f_J)
            \le 6\sum_j|\chi(W_j)|
            =6(2g-2).
\]
This is a multicusp application of the standard cusp-area comparison to these specific cluster markings.

## 2. The true slope determinant and the selected short block

A Euclidean lattice with systole one has area at least \(\sqrt3/2\). Indeed complete a shortest primitive vector to a basis and reduce the parallel component of the other basis vector to at most \(1/2\) in absolute value; its length stays at least one, and its perpendicular component is at least \(\sqrt3/2\). Thus
\[
 {1\over w_J}={\ell(f_J)\over\operatorname{area}(T_J)}
       \le {2\over\sqrt3}\ell(f_J).
\]
The first budget gives the width budget. The actual restoring slope has \(\Delta(\gamma_J,f_J)=m_J\), so its perpendicular length is \(m_Jw_J\). In particular for any true simultaneous tuple,
\[
       \sum_J {m_J|J|\over\ell(\gamma_J)}
       \le \sum_J {|J|\over w_J}\le4\sqrt3(g-1).
\]
If some \(\gamma_J\) is short, its one term yields \(m_J|J|\le24\sqrt3(g-1)\) as claimed. Moreover, two distinct short values of that block’s genuine signed sum have distance \(m_J^2|t-t'|\) by the [physical restoration formula](poincare-r03-an-actual-peripheral-solid-torus-cluster-collapses-its-marked-twist-slope-grid-to-one-coordinate.md). Their Euclidean determinant is at most \(36\), hence \(m_J^2|t-t'|\le24\sqrt3\). This sharpens the earlier short-integer window count to at most two values for \(m_J=5,6\), and at most one for \(m_J\ge7\). Nothing here claims that any short value gives a simply connected or exceptional filling.
