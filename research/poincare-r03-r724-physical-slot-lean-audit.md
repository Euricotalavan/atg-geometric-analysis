# R724 finite physical-slot obstruction: Lean verification

The actual mixed three-cap/two-cap contradiction in [R724](R724-opposite-cap-incidence-and-marked-torus-tree-reduction.md) separates two assertions. The genuine local geometry maps two distinct demanded band occurrences to admissible physical edge slots, with at most one occurrence per slot. The finite rejection then follows because the two occurrences have only one allowed physical slot. The first assertion remains an analytic marked-geometry lemma; this Lean file verifies only the finite implication.

[Verified Lean source](../lean/R724PhysicalSlotOverload.lean). It proves an overload witness: a duplicate-free list of demands whose allowed slot images are covered by a shorter list cannot have an injective realization on those demands. The theorem does not assume the covering list is duplicate-free, which only weakens the certificate. It does not prove the converse to the overload criterion, infer distinct physical slots from distinct projected endpoint labels, or formalize the geometric one-slot assertion. It includes the R724 two-demand/one-slot contradiction, an overloaded proper-subset example, two distinct-slot permutation checks, and an example showing a greedy first-choice failure need not imply rejection.

## Actual verification

Compiler: Lean 4.19.0, x86_64-unknown-linux-gnu, commit 6caaee842e94, Release. Imports only Std; no Mathlib installation or package changes. Run:

    lean lean/R724PhysicalSlotOverload.lean

The exact final file compiled successfully with exit status 0 on 2026-12-29. SHA-256: `580ddd598933fe36caeb0dfa5427cd03732e3d15884c67cd1f6dfef2e863ac6a` (4,854 bytes). No sorry, admit, or separately declared axioms occur.

The compiler's actual axiom inspection output:

```text
'ATG.SlotCapacity.overload' depends on axioms: [propext, Classical.choice, Quot.sound]
'ATG.SlotCapacity.mixed_cap_terminal' depends on axioms: [propext, Classical.choice, Quot.sound]
'ATG.SlotCapacity.two_distinct_slot_fixtures' depends on axioms: [propext]
'ATG.SlotCapacity.proper_subset_fixture' depends on axioms: [propext, Classical.choice, Quot.sound]
'ATG.SlotCapacity.greedy_fixture' depends on axioms: [propext]
```

These are standard Lean axioms, not imported unproved topological facts. No Lean verification of an independent Poincaré proof is implied. The finite certificate is reusable whenever the separate geometric injection and allowed-slot coverage have been established.
