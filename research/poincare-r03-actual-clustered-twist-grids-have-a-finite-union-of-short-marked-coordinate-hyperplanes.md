# Actual clustered twist grids have a finite union of short marked coordinate hyperplanes

Use the [actual collapsed hyperbolic exterior \(E\)](poincare-r03-collapsing-the-actual-rooted-near-bank-clusters-leaves-a-hyperbolic-exterior.md) for the supplied collectively disk-busting \(A\)-multicurve and pared acylindrical \(B\). Keep all original integer level twist coordinates \(n_i\). Group the excised original clusters into blocks \(J\), and also list each old unclustered cusp as a one-element block. For every block there is a finite set \(S_J\subset\mathbb Z\), computed on a simultaneous cusp packing of the one fixed actual \(E\), with
\[
 |S_J|\le \left\lceil {12\over m_J}\right\rceil.
\]
Here \(m_J\) is the absolute old fibre winding in the corresponding characteristic solid torus, or \(1\) for an unclustered cusp. If an original restored member has finite fundamental group (in particular if simply connected), then its original marked integer tuple belongs to the finite union of affine coordinate hyperplanes
\[
 \bigcup_J\ \bigcup_{s\in S_J}
     \left\{(n_i):\ \sum_{i\in J}\epsilon_i n_i=s\right\}.
\]
Each \(\epsilon_i=\pm1\) is the genuine fixed twist calibration. The same necessary condition holds for failure of any of Lackenby's long-filling conclusions below. No claim of a finite total parameter list, or of a persistence of collective disk-busting after deleting a block, is made.

## 1. Exact actual filling progression and a sharp short-integer count

Write \(T_J\) for the actual \(E\)-torus of a block and \(f_J\) for its primitive fibre slope (the old level longitude in an unclustered block). For each block the [physical signed restoring family](poincare-r03-an-actual-peripheral-solid-torus-cluster-collapses-its-marked-twist-slope-grid-to-one-coordinate.md), §2, identifies the original output with the actual \(E\)-filling, simultaneously on all blocks. With its oriented vectors one can write
\[
 \gamma_J(t)=\gamma_J(0)-m_Jt f_J,\qquad
 t=\sum_{i\in J}\epsilon_i n_i,\qquad
 |\Delta(\gamma_J(0),f_J)|=m_J.
\]
The fixed initial local framings are part of \(\gamma_J(0)\). Every vector in the progression is primitive: in a genuine basis \((f_J,s_J)\) the initial slope has coordinates \((q,m_J)\), up to reversing the sign of the second coordinate, and \(\gcd(q,m_J)=1\) is unchanged by altering \(q\) by \(m_Jt\).

Use the simultaneous systole-one horotori from the [marked waist-one argument](poincare-r03-an-actual-far-two-cuff-heegaard-multitwist-grid-has-at-most-twenty-four-simply-connected-members.md). This is a simultaneous packing, not separate cusp maxima: in coordinates at any pair of normalized horoball ends the corresponding unit translations give the Shimizu lower bound on the nonzero lower-left coefficient of the change of cusp coordinate; the two normalized horoballs therefore have disjoint interiors, including distinct lifts of one cusp. Define \(S_J=\{t\in\mathbb Z:\ell_{T_J}(\gamma_J(t))\le6\}\). If \(w_J\) is the perpendicular width to \(f_J\), put
\[
 z_J={\langle\gamma_J(0),f_J\rangle\over m_J\|f_J\|^2}.
\]
Direct Euclidean decomposition gives
\[
 \ell_{T_J}(\gamma_J(t))^2
 =m_J^2\big(w_J^2+\|f_J\|^2(t-z_J)^2\big).
\]
In particular the set is empty when \(m_Jw_J>6\). Otherwise its real window has diameter strictly less than \(12/(m_J\|f_J\|)\le12/m_J\), since the perpendicular component is genuinely nonzero. The number of integers in an interval of length strictly less than \(12/m_J\) is at most \(\lceil12/m_J\rceil\), giving the claimed size with no rounding ambiguity.

## 2. Only a necessary condition from simultaneous long filling

If no block coordinate is in its list \(S_J\), every actual filling slope has length strictly greater than six on these same tori. There are finitely many slopes, so shrinking the horoballs by a sufficiently small common factor preserves all the strict inequalities and removes any tangencies. [Lackenby, *Word hyperbolic Dehn surgery*, Theorem 3.1](https://people.maths.ox.ac.uk/lackenby/word8-12.pdf) gives an irreducible, atoroidal, non-Seifert closed output with infinite word-hyperbolic fundamental group. This disproves simple connectivity without any closed recognition theorem. If one also invokes the hyperbolization part of closed geometrization for this already infinite-group case, the same necessary condition holds for every nonhyperbolic output; that additional conclusion is not needed for the simply connected gate. Conversely, a parameter vector in one of the marked hyperplanes need not have any exceptional property. The argument fixes the actual collapsed exterior and does not induct after a block has been filled.
