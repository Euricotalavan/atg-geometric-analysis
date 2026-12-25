
# R530 short-pair containing arithmetic: narrow kernel-checked certificate

Source: R530 geometric one/two short pair arithmetic selector and unique-two parity argument. This is a check of the normalized positions of the size-two entries (one at flat index0, two same row indices0,1, two disjoint indices0,4); the other seven/eight entries start at3 and receive four/three nonnegative increments. We enumerate these finite composition lists (120,210), filter by odd unsigned determinant and no light widths. The actual topological reduction to these positions and the separate signed and marked geometric realization are not formalized by this file. Permuting both actual disk labels or exchanging banks is the previously reviewed analytic marking normalization.

Lean 4.19.0 pinned official compiler, commit6caaee842e94. Source SHA256 7e5ea4c4583dc9cbee1eb7b31fc648f6106397a2f9e9914cb43eae0213080db1. Successful exact local compile exit0; all five theorems use kernel decide and `#print axioms` reports no axioms:
~~~text
'ATG.R530ShortPair.one_pair_short' does not depend on any axioms
'ATG.R530ShortPair.shared_row_two_pairs_short' does not depend on any axioms
'ATG.R530ShortPair.disjoint_pairs_only_three_exception_orbits' does not depend on any axioms
'ATG.R530ShortPair.candidate_counts' does not depend on any axioms
'ATG.R530ShortPair.intended_contact_totals' does not depend on any axioms
~~~

For the explicitly generated normalized labelled containing lists, one pair has64 candidates, share-row two pair10, disjoint129; eight disjoint labelled no-short candidates all belong to the three stated unsigned exception orbits under row/column/bank exchange. This does not assert uniqueness of labeling or any of eight actual diagrams. The totals/size-two entries are checked for all three filtered lists. No sorry/admit/native_decide/custom axiom in final source. Initial parse error because 'at' is a Lean keyword was corrected to entry; no failed source is reported as proved. No external mathlib. Reproduce with `lean R530ShortPair.lean` in pinned toolchain. Not a Lean proof of the physical ribbon engine or Poincaré.
