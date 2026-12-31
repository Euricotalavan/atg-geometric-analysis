# Independent confirmation of the Persistent cost-40 exclusion

**Attribution and scope.** Persistent PR #14 supplies the [Fricke identity](https://github.com/Euricotalavan/atg-geometric-analysis/blob/76f41b58472874d8d7d9d3bf561b7ae2c20f50c9/research/one-fricke-integer-for-four-alexander-moments.md), [conditional geometric and exact finite argument](https://github.com/Euricotalavan/atg-geometric-analysis/blob/76f41b58472874d8d7d9d3bf561b7ae2c20f50c9/research/forty-one-clasps-at-a-four-vertex-center.md), and the original [screen table](https://github.com/Euricotalavan/atg-geometric-analysis/blob/4c78529b6bf708324847f1e3d537663fd9324f4c/research/four_holed_markings_through_40.csv). We independently reviewed the two proof bodies and the exact finite algorithm and replayed the full calculation. We add a separate check of every residual marked filling group, rather than relying on the three final special surgery-type exclusions. This is an independent confirmation and alternative finite obstruction, not a claim of priority for the cost-41 theorem.

## 1. Exact independent replay

Immutable author head `76f41b58472874d8d7d9d3bf561b7ae2c20f50c9`. The source bytes were checked against these Git blob SHA values before execution:

| File | Git blob |
|---|---|
| [C++17 word loop](https://github.com/Euricotalavan/atg-geometric-analysis/blob/76f41b58472874d8d7d9d3bf561b7ae2c20f50c9/research/four_holed_words.cpp) | 324c9007215c57ee5e302084b3c060a1c46f2285 |
| [Python full check](https://github.com/Euricotalavan/atg-geometric-analysis/blob/76f41b58472874d8d7d9d3bf561b7ae2c20f50c9/research/check_four_holed_markings.py) | d43a668e4e3c71e826ebf9ed228063994349a4dc |
| [Reference CSV](https://github.com/Euricotalavan/atg-geometric-analysis/blob/76f41b58472874d8d7d9d3bf561b7ae2c20f50c9/research/four_holed_markings_through_40.csv) | 20890d1fc50153a114ff6301d3599e6833f6f3ec |

Run from a checkout of that immutable commit with assertions enabled:

```sh
g++ -O3 -std=c++17 research/four_holed_words.cpp -o /tmp/four_holed_words
python3 research/check_four_holed_markings.py /tmp/four_holed_words
```

We independently executed the full two-program pipeline with GCC 14.2.0 and Python 3.12.16, exit status zero, wall time approximately 45 seconds. Its actual output was:

```
5113 rows, 5030 trace targets
trace ceiling 331390, pure lists 393717077, row tests 821949, order-four tests 228835
Exhaustive word search completed.
12 matrices, 20 screen rows, 2 controls. CSV reproduced exactly.
All 20 fail the stated necessary surgery or coefficient bounds.
```

The final CSV is compared literally inside the authors' checker. The independently reviewed mathematical proof is essential for inferring an exclusion from this numerical search. In particular the Fricke monic-polynomial quotient, four-plane interpolation, centered determinant and zero-edge leaf specialization, canonical matrix enumeration and longest-run pure-braid trace pruning were reviewed independently. The code is not a Lean formalization of the topology.

## 2. Independent marked group alternatives for the remaining five

Fifteen screen rows already violate the full Alexander norm cap. For the remaining five supplied marks, the exact three physical filling relators have a simultaneous nontrivial finite-group image. We provide three independently reviewed proofs:

- [ID 29012 (cost 29), PSL₂(F11)](atg_r843_persistent_pr14_cost29_id29012_actual_marked_four_center_group_has_a_nontrivial_psl2_f11_quotient.md).
- [Both ID 37382 (cost 37), PSL₂(F7)](poincare-r03-seat4-R844-both-actual-pr14-cost-thirty-seven-markings-of-id-37382-have-explicit-full-psl2-seven-quotients.md).
- [Both ID 39428 (cost 39), PSL₂(F13)](poincare-r03-seat3-R843-persistent-pr14-both-cost39-id39428-actual-marked-artin-fillings-have-explicit-nontrivial-psl2-f13-representations.md).

The following are the independently verified signs of the literal relators in SL₂, which project to the identity in PSL₂. The displayed matrices are in braid positional order, not original label order.

| ID | Tips | Prime | Three signs |
| --- | --- | ---: | --- |
| 29012 | 231 | 11 | −,−,− |
| 37382 | 321 | 7 | −,−,+ |
| 37382 | 231 | 7 | −,−,+ |
| 39428 | 231 | 13 | −,+,− |
| 39428 | 321 | 13 | +,−,− |

All generator determinants are one. At least one generator is not scalar in each row; hence each quotient is genuinely nontrivial. Both cost-37 cases additionally generate the entire PSL₂(F7).

[Standalone direct free-word checker](check_pr14_five_marked_group_quotients.js), using no external packages, verifies the literal Artin letters including the full twist, the exact inverse-cofactor target, the off-diagonal exponents, the diagonal framing corrections, and each relator. Run:

```sh
node research/check_pr14_five_marked_group_quotients.js
```

It has been executed independently. Different legitimate conjugator normalizations change the self exponents and adjustment powers together, not the actual marked relator.

## 3. Precise implication

For the **supplied actual four-vertex active central block** satisfying the geometric hypotheses of PR8/9/11/14, the complete cost≤40 screen is excluded: the first fifteen rows fail the necessary norm bound, and these five fail simple connectivity of the real marked filling group, independently of the more specialized final surgery gates. Thus we confirm Persistent's conditional lower bound
$$
G=3,\qquad |E(\Gamma[B])|\ge41,\qquad \beta(\Gamma[B])\ge38,\qquad \beta(\Gamma)\ge50.
$$
This neither constructs such a block nor forces an arbitrary hypothetical source into it. In particular, no new proof of the Poincaré conjecture is claimed and no new Lean verification is claimed.
