# R842: All-slope page-double genus and prescribed-boundary splittings

**Status.** Independently reviewed analytic and geometric proof records; no new Lean verification. Classical three-dimensional Poincaré has already been proved. The purpose is an independent route through actual marked handlebody geometry, not a proof of the conjecture.

## Main theorem: whole-cap allocation

Let $X$ be the compact, oriented mapping torus of a connected orientable compact surface $F$ of genus $g$, with $p$ boundary circles. Assume that $X$ has at least two distinct boundary tori, even if the return permutes the boundary circles within a cusp orbit. Fill all tori along arbitrary primitive slopes. Then the resulting closed 3-manifold has a Heegaard splitting of genus $2g+p-1=1-\chi(F)$.

The proof uses two actual product intervals and a partition of the *whole* cap solid tori into two nonempty groups. The common splitting surface is two actual pages joined by the complementary vertical annuli. Each bank has an exposed reference cuff, so the annulus-strip construction cuts off longitudinal collar pieces from the actual product handlebody. Attaching those pieces to the true caps simply enlarges collars irrespective of their winding or meridian time. Additional rims of a single permuted cusp add actual returning handles via the disjoint scars. No unit cap or radial split of a nonunit solid torus is needed.

The pure (one rim per cusp) compact version also gives a splitting of positive genus $2g+p-1$ with all unfilled tori on one prescribed side, provided at least one other cusp is actually filled on the opposite side. It does not cover an arbitrary all-unfilled relative splitting or a one-cusp filling.

## Consequences for the stipulated source

For a hypothetical actual nonstandard irreducible simply connected closed source $Q$ of Heegaard genus $G$, a supplied local subset of a pure planar $b$-cuff chart has size at most $b-G-1$. If the supplied subset saturates this bound, actual page caps return the same $Q$: the classical surgery factors have genus zero by connected-sum genus additivity and are known $S^3$, with boundary-relative ball replacements. This now works for arbitrary retained meridian weights, including zero, and arbitrary old knot types. It removes the projective passive saturation branch previously allowed by weaker genus estimates; those earlier conditionally studied cases are not live residuals under these hypotheses.

On an actual minimal $G+1$-cuff pure planar chart ($G\ge 2$), every genuine essential page circle and each retained cap core has a real one-hit proper disk in a genuine minimum handlebody by selecting the two nonempty cap groups. The separately reviewed [one-meridian-disk theorem (Persistent PR17, fixed revision)](https://github.com/Euricotalavan/atg-geometric-analysis/blob/f2a4ea0e8dec4f0766afe1466a6fbf835b0cd1fa/research/a-single-meridian-disk-in-a-minimal-heegaard-splitting.md) then excludes locality; no algebraic primitivity shortcut is used. The compact version also supplies the actual classical local knot exterior genus bound at rational excess one and the marked tunnel bound for a supplied jointly local roster of inverse sections.

The construction does **not** force saturation, a local binding, or a smaller splitting for an arbitrary original source. In particular its use of two nonempty groups must be checked if a further marked argument requires a collection of cap cores all in the same handlebody.

## Proof records

- [General closed all-slope page-double genus theorem, including permuted rims](atg_r848_every_actual_closed_surface_bundle_filling_with_at_least_two_distinct_cusps_has_the_sharp_page_double_genus_bound_without_any_unit_cap_by_a_two_nonempty_whole_cap_allocation.md) — two independent whole reviews, plus main integration review.
- [Independent pure construction and prescribed-boundary compact version](poincare-r03-seat4-R847-the-actual-pure-two-bank-cusp-partition-gives-the-sharp-one-lower-filling-and-relative-genus-bound-without-any-unit-cap.md) — two independent whole reviews, plus main integration review.

The proof builds on the earlier [one-unit annulus-strip lemma](atg_r833_a_single_actual_unit_page_weight_improves_the_geometric_fibre_filling_genus_bound_and_saturated_local_caps_have_only_sphere_or_projective_passive_factors.md), and the new result removes the unit restriction in the stated multi-cusp setting. The result is a geometric upper bound, not a claim of equality for every filling or of literature priority.
