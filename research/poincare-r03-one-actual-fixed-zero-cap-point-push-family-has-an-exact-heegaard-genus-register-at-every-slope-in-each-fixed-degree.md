# One actual fixed-zero-cap point-push family has an exact Heegaard genus register at every slope in each fixed degree

**R571 — fixed-degree threshold and actual moving exteriors.** Supply the genuine far two-face separating level and its actual point-pushed family \(X_n\) with constant preferred-zero cap \(Y\) as in the [actual point-push hyperbolization theorem](poincare-r03-one-actual-fixed-zero-cap-admits-point-pushed-knot-exteriors-with-no-exceptional-fillings.md). The two actual face genera \(h_1,h_2\ge2\) sum to \(g\). Fix one integer \(m\ge1\) and suppose the two original, hence unchanged, individual bank disk distances satisfy \(D>2mg+2\). Write \(X_{n,m}\) for the actual ordinary degree-\(m\) exterior with true preferred marks \(\mu_{n,m},\lambda_{n,m}\). There exists a threshold \(N_m\), independent of the filling slope, such that for every \(|n|\ge N_m\) in this actual point-push family and every primitive unoriented pair \((p,q)\),
\[
 g_H\bigl(X_{n,m}(p\mu_{n,m}+q\lambda_{n,m})\bigr)
  =
  \begin{cases}
       mg,& |p|=1,\\
       mg+1,&p=0\text{ or } |p|\ge2.
  \end{cases}
\]
This is an exact genus register for all genuine actual caps, not a claim that their minimum levels are all unique. In particular for \(m=1\) the true restored old cap and every genuine reciprocal surgery have genus exactly \(g\), whereas all other primitive slopes give genus \(g+1\). The new old ambient may vary; no recognition of the supplied old ambient is made.

## 1. All actual nonzero-numerator slopes become long at once

Both genuine bank distances remain fixed under the actual point-push construction, and the original actual cut face genera do not change. Thus the [fixed-degree exterior and preferred-zero genus theorem](poincare-r03-a-genuine-sufficiently-far-two-face-level-has-exact-heegaard-genus-in-every-fixed-ordinary-cyclic-degree.md) applies to each true \(X_n\):
\[
                 g_H(X_{n,m})=g_H(X_{n,m}(\lambda_{n,m}))=mg+1.
\]
The actual [marked point-push cusp metric theorem, §1](poincare-r03-the-actual-point-pushed-fixed-zero-family-has-a-uniform-all-degree-long-slope-lattice-and-small-filling-volume-defect.md) supplies on the same standard embedded horotorus \(T_n\) of the actual \(X_n\) both \(\operatorname{Area}(T_n)\ge c_0|n|\) and \(\ell_{T_n}(\lambda_n)\le C\), using the genuine incident-subsurface area and rim-annulus estimate in FSV Proposition 4.10. Its genuine lift \(T_{n,m}\) has lattice spanned by the marked \(m\mu_n,\lambda_n\), area \(m\operatorname{Area}(T_n)\), and unchanged longitude length. In its actual Euclidean metric the perpendicular component of the slope vector \(p\mu_{n,m}+q\lambda_{n,m}\) to the longitude has magnitude
\[
          \frac{|p|m\operatorname{Area}(T_n)}{\ell_{T_n}(\lambda_n)}.
\]
Hence for the actual lifted ordinary, not normalized, horotorus lengths there is a fixed \(c>0\) with
\[
         \ell_{T_{n,m}}(p\mu_{n,m}+q\lambda_{n,m})
                   \ \ge\ c|p|m|n| \qquad(p\ne0)
\]
for every sufficiently late power, simultaneously over all \(m,p,q\) in this metric comparison. In particular every genuine nonzero-numerator slope becomes arbitrarily long at the fixed degree \(m\), regardless of the longitude coordinate. This is the simultaneous bound needed for both the filling meridian and its possible actual transverse longitudes.

## 2. Applying the exact genus-degeneration bounds

Set \(G=mg+1\). Increase \(N_m\), if necessary, so that on every such actual lifted horotorus the preceding lower bound for all nonzero \(p\) exceeds both constants \(2\pi(2mg-1)\) and \(6(2mg-3)\). Every nonzero-numerator filling is then outside the explicit finite bad-slope set of the [effective degeneration theorem, §1](poincare-r03-the-actual-fixed-degree-far-exterior-has-an-effective-genus-degeneration-register-and-a-forced-longitude-line.md). In particular its actual Heegaard genus is at least \(G-1=mg\), by the repaired closed-recipient first part of Futer--Purcell Theorem 1.1 (physical pp.1--2) and actual core-on-level drilling argument proved there. In this closed actual application the [compact negative-curvature sweepout-width replacement](poincare-r03-the-actual-compact-negative-curvature-sweepout-width-bound-needs-no-strong-ambient-pitts-rubinstein-assumption.md) supplies the precise formerly announced Lemma 3.8 on genuine compact thin pieces, measured in their original negative-curvature metric. No ambient Pitts--Rubinstein premise is used, and no noncompact thin-piece conclusion is needed. Genus zero or one is excluded by the genuine negatively curved long filling metric in that proof. The actual construction of the [lifted level core and framing](poincare-r03-every-actual-full-branch-of-a-separating-level-knot-has-a-marked-level-core-and-all-reciprocal-genus-bounds.md) gives the reverse bound \(mg\) for every actual \(|p|=1\) filling (for \(m=1\), use the genuine original level twist). This yields equality in the unit row.

If \(|p|\ge2\), a genuine primitive longitude intersecting that filling meridian once cannot have zero numerator: the only primitive zero-numerator slope is \(\pm\lambda_{n,m}\), which intersects the given slope \(|p|\) times. Therefore **every** primitive slope intersecting the filling meridian once has nonzero numerator, and is longer than \(6(2mg-3)\) by §1. If the filled manifold had a Heegaard level of genus \(k<G\), then \(2\le k\le mg\) and both exact Futer--Purcell length thresholds would hold for that level: its true meridian is longer than \(2\pi(2k-1)\), and its genuine shortest transverse longitude longer than \(6(2k-3)\). Their repaired closed-recipient second part isotopes that level into the true drilled exterior as a Heegaard level of \(X_{n,m}\), contradicting its exact genus \(G\). Filling cannot increase the actual exterior genus, so the cap has genus \(G\). The only zero-numerator primitive slope has genus \(G\) by the genuine fixed-degree preferred-zero theorem already invoked. This proves the uniform full register.

The condition \(D>2mg+2\) is still only the fixed-degree assumption, even though the cusp-height comparison itself is valid simultaneously in every ordinary degree. No new uniform genus statement is made for degrees outside that range, and no assertion is made that these newly restored old caps equal one another or the originally supplied old homology sphere. \(\square\)
