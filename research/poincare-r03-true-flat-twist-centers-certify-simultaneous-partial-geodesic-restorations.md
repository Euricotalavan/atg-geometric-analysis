# True flat twist centers certify simultaneous partial geodesic restorations

Start with an actual marked multicuff drill whose compact exterior \(X\) has complete finite-volume hyperbolic interior, and write each true cusp basis as its original restoring meridian \(\mu_i\) and the original level longitude \(\lambda_i\). These hypotheses hold, in particular, for the [actual far multicuff drills](poincare-r03-an-actual-far-multicuff-drill-hyperbolizes-even-with-disconnected-cut-level.md), with no connectivity condition. On the genuine Euclidean lattice of cusp \(i\), put
\[
       s_i=-\frac{\langle\mu_i,\lambda_i\rangle}{|\lambda_i|^2}.
\]
This real number is attached to the given genuine fractional-framing coordinates and does not depend on the scale of the horotorus. For any nonempty named subset \(J\) of the tori, co-restore the actual twist slopes \(\mu_i+n_i\lambda_i\), \(i\in J\), leaving all others unfilled. If \(|n_i-s_i|\ge31|J|\) for all \(i\in J\), this actual partial filling is hyperbolic, and its actual filled cores are jointly isotopic to geodesics with total length at most
\[
             \frac{2\pi}{\,2\min_{i\in J}|n_i-s_i|/|J|-28.78\,}.
\]
In particular the total length tends to zero if every selected coordinate escapes its true flat center. No comparison of these scale-invariant flat centers with the [annular-projection box centers](poincare-r03-all-nonhyperbolic-members-of-an-actual-far-multicuff-twist-grid-lie-in-one-annular-box.md) is claimed.

## Proof

Let \(l_i=|\lambda_i|>0\) and let \(w_i>0\) be the magnitude of the perpendicular component of \(\mu_i\) to \(\lambda_i\) on any chosen horotorus. The area is exactly \(l_iw_i\), since these two actual vectors form the genuine primitive peripheral basis. The squared normalized length of the actual twist slope is therefore
\[
 L_i(n_i)^2=
      \frac{l_i}{w_i}(n_i-s_i)^2+\frac{w_i}{l_i}
             \ \ge\ 2|n_i-s_i|.
\]
The inequality is the arithmetic-geometric-mean inequality, and does not assume any comparison of the lengths of the meridian or longitude. The combined normalized length on the selected genuine tori is \(L=(\sum_{i\in J}L_i(n_i)^{-2})^{-1/2}\). Thus its squared value is at least \(2\min_{i\in J}|n_i-s_i|/|J|\), hence at least \(62\) under the stated condition.

Disjoint actual collar shears give the indicated real slopes independently by [the marked two-cuff calculation, §1](poincare-r03-an-actual-far-two-cuff-heegaard-multitwist-grid-has-at-most-twenty-four-simply-connected-members.md), applied to the physical annuli one at a time. [Hodgson–Kerckhoff as in Futer–Purcell–Schleimer, Theorem 5.17 and Corollary 6.13](https://arxiv.org/pdf/1907.13502#page=30) permit toroidal remaining boundary: after the selected fillings, deleting their genuine smooth cores recovers the complete cusped exterior, with the other actual tori not filled. Since \(62>7.823^2\), their cone deformation gives the complete hyperbolic metric with the selected true cores isotopic to a geodesic link and total length less than \(2\pi/(L^2-28.78)\). Substitution gives the displayed bound. If \(J\) is all tori, this is the actual original multitwist tuple and the conclusion holds simultaneously for the whole restored marked link. If \(J\) is proper, no geometry of a subsequent filling of the remaining tori is asserted.
