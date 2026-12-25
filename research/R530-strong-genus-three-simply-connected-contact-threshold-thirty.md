# R530 — Strong genus-three simple-connectivity obstruction through 29 contacts

**Status:** independently reviewed bounded-contact theorem, with exact finite arithmetic and physical rotation reconstructions. Parent R529: `cfa1b5265db205315280649ce86daf3835498628`. Classical three-dimensional Poincaré was proved by Perelman. This is not a general new proof.

## Main theorem

[Full bounded theorem](poincare-r03-every-actual-strong-genus-three-integral-homology-sphere-diagram-up-to-twenty-nine-contacts-has-nontrivial-original-group.md): for a closed oriented integral homology sphere with a supplied actual strongly irreducible genus-three Heegaard splitting, every actual complete meridian diagram with at most 29 physical crossings has nontrivial original fundamental group.

Equivalently, if the original were simply connected and admitted such a strong splitting, **every** actual complete system of that splitting would have at least 30 geometric contacts. This does not bound from above the minimum number of contacts of an arbitrary splitting, force genus three, recognize arbitrary finite groups topologically, or exclude finite nontrivial original groups of rank three.

## Complete physical cases and verification

Under hypothetical trivial group, the earlier finite lower bound forces exactly 29 physical contacts. The finite minimum cut, signed unimodularity and genuinely connected opposite-sign two-contact prerequisites are properties of the same actual complete diagram. Let t be the number of size-two entries in that diagram.

- **t = 0:** the already public R527/R528 genuine no-two theorem excludes a finite original. No new search is substituted.
- **t = 1:** [Exact geometric width parity selector](poincare-r03-the-unique-two-contact-entry-of-a-finite-actual-n29-diagram-has-width-eight-at-an-end-or-widths-nine-and-nine.md) forces width pairs (8,8), (8,9), (8,10) or (9,9).
- **t = 2:** [Necessary short-pair arithmetic selector](poincare-r03-a-finite-actual-n29-diagram-with-one-or-two-two-contact-entries-has-a-short-connected-pair-outside-three-profiles.md) leaves just three unsigned no-short profiles; the [actual exceptional-profile physical replay theorem](poincare-r03-every-finite-actual-n29-diagram-with-exactly-two-two-contact-entries-has-a-short-connected-pair.md) excludes all three among 135 exact signed types (37+39+59). No completed physical diagrams in these exceptions. Therefore an actual short connected pair exists in the same supplied diagram.
- **t = 1 or 2:** [Actual one-or-two simple-connectivity composition](poincare-r03-one-or-two-two-contact-entries-exclude-a-simply-connected-original-in-an-actual-strong-genus-three-twenty-nine-contact-diagram.md) uses R529's actual two-short theorem. This branch only excludes simple connectivity, not all finite groups.
- **t = 3:** [Full exactly-three theorem](poincare-r03-no-actual-finite-strong-genus-three-twenty-nine-contact-diagram-has-exactly-three-two-contact-entries.md): all 30 unsigned and 499 signed inputs, two real terminal rotations, each represented in both actual opposite presentations. The explicit literal projective generators give full PSL(2,7) of order 168 in all four original word checks, excluding either possible finite original group order 1 or 120. Therefore original groups here are infinite.
- **t ≥ 4:** [Actual no-light four-or-more theorem](poincare-r03-no-actual-finite-strong-genus-three-twenty-nine-contact-no-light-diagram-has-four-two-contact-entries.md) retains every one of ten unsigned profiles and 48 signed types, with all actual complementary-connectedness vetoes disabled. No complete geometric terminal survives.

These are exhaustive in the hypothetical finite-minimum diagram, yielding the stated simple-connectivity obstruction.

## Previously needed arithmetic and physical light hypotheses

- [Actual twelve-letter separating foot exclusion](poincare-r03-a-finite-n29-light-two-contact-branch-cannot-have-a-twelve-letter-separating-foot.md).
- [Three genuine width-seven containing profiles](poincare-r03-a-finite-actual-twenty-nine-contact-diagram-with-a-seven-contact-rim-has-only-three-marked-contact-profiles.md): unsigned containing profiles with 1, 4, 4 signed cases; not realizations.
- [All six genuine finite-minimum rims have width at least eight](poincare-r03-every-finite-actual-strong-genus-three-twenty-nine-contact-diagram-has-all-rims-at-least-eight.md): full physical replay retained all four old control checks and all actual paired cuts with connectedness vetoes off, zero surviving terminals. 
- [Exact containing matrix register](poincare-r03-the-actual-finite-twenty-nine-contact-two-contact-branch-has-251-unsigned-and-8739-signed-containing-types.md): 251 unsigned and 8,739 signed types (not manifolds or realized diagrams), of which 158 and 3,802 respectively have a width-seven rim. Its parity and signed stabilizer quotient use only legitimate physical disk relabellings.

The full actual light and arithmetic gates were independently replayed by multiple reviewers and the integrator. The integrator's exact fresh timings (in this execution, not hardware benchmarks) were 118.504 s for light, 6.028 s for the arithmetic register; 114.992 s for t≥4; 727.558 s for t=3; 229.633 s for t=2 exceptions. Independent complete replays of every branch and actual literal proof reviews passed.

## Reproduce the exact arithmetic and physical certificates

Run from repository root with Node.js:

```sh
node research/poincare-r03-finite-twenty-nine-contact-two-contact-matrix-replay.js
node research/poincare-r03-finite-n29-light-three-profile-complete-rotation-replay.js
node research/poincare-r03-finite-n29-no-light-four-or-more-two-contacts-rotation-replay.js
node research/poincare-r03-finite-n29-exactly-three-two-contacts-rotation-replay.js
node research/poincare-r03-finite-n29-three-no-short-pair-profiles-marked-replay.js
```

The shared [physical paired scar rotation engine](replays/poincare-r03-actual-two-contact-complete-rotation-engine.js) and [fixed PSL(2,7) terminal verifier](replays/poincare-r03-finite-n29-exactly-three-two-contact-terminal-projective.js) are included. No successful search is reported from a mere signed matrix. These computer-assisted checks do not replace the analytic marked topological reductions and do not claim Lean formalization of the entire result.

## Remaining global obstacle

A general alternative proof would require a theorem that forces an arbitrary hypothetical simply connected counterexample into one of the solved chart classes, or a general mechanism reducing its Heegaard genus, or a fundamentally different argument. The lower bound 30 is a rigorous obstruction for supplied strongly irreducible genus-three diagrams, not that missing forcing theorem. Finite nontrivial original groups in the t=1,2 scope and larger diagrams are distinct remaining problems.
