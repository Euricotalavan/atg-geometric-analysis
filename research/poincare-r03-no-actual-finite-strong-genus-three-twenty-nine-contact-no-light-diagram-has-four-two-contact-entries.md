# No actual finite strong genus-three twenty-nine-contact no-light diagram has four two-contact entries

Suppose a closed integral homology sphere with finite original group has an actual strongly irreducible genus-three complete meridian diagram with \(29\) contacts. Assume all six actual rims each have at least eight contacts. There can be at most three actual opposite pairs meeting exactly twice. No connectedness hypothesis on those pairs is used. Together with the [actual finite light-rim exclusion](poincare-r03-every-finite-actual-strong-genus-three-twenty-nine-contact-diagram-has-all-rims-at-least-eight.md) and the [actual finite no-two exclusion](poincare-r03-every-actual-strong-genus-three-no-two-contact-diagram-with-at-most-twenty-nine-contacts-has-infinite-group.md), this leaves exactly the possibilities of one, two, or three two-contact entries for a finite diagram at this bound. It does not assert that any remaining possibility is realized.

## Proof

The [actual minimum at 29](poincare-r03-the-finite-twenty-nine-contact-lower-bound-supplies-the-actual-old-theta-bank-minimality-hypotheses.md) rules out same-scar loops and gives the true mate-separation cut thresholds in both sets of six scars. Every actual two-contact pair has opposite signs by the [finite coherent-pair exclusion](poincare-r03-a-finite-actual-genus-three-strong-original-cannot-have-a-coherent-two-contact-pair.md). Each individual color is spanning and bridge-free by the old strong condition. These apply to the same supplied real complete pair.

In the [complete necessary matrix register](poincare-r03-the-actual-finite-twenty-nine-contact-two-contact-branch-has-251-unsigned-and-8739-signed-containing-types.md), keep the cases with all rims at least eight and at least four actual two-contact entries. The relevant unsigned counts for four, five and six such entries are respectively \(8,1,1\), with signed counts \(44,3,1\). Keep all 48 signed representatives, not just a favourable signed assignment for each shape. For two of these unsigned shapes transpose the whole marked representative, including every signed entry and both banks, to lower the longest row width. This is only a true bank exchange; it is not an imposed geometric symmetry.

Apply the genuine paired scar and face-insertion rotation engine, with the same justified order-preserving gap, cut-profile and simple-planarity tests as in the [physical light check, §2](poincare-r03-every-finite-actual-strong-genus-three-twenty-nine-contact-diagram-has-all-rims-at-least-eight.md#2-retain-every-actual-planar-completion-of-those-exact-inputs). A complete genuine diagram passes all those necessary tests, independent of the topology of the actual complement of any two-contact pair. Accordingly the replay switches off all such complement-connectedness vetoes; no actual disconnection is used to prune. The number of vertices is still the actual six old scar vertices, and the bit masks and rotation store remain within the \(29\)-contact bounds.

Use the zero-based indices from the published unsigned register. The exact rotation replay is:
\[
\begin{array}{r|r|r|r|r|r}
\text{index}&\text{signed}&\text{first trials}&\text{first planar}&
\text{planar two-color stages}&\text{terminal}\\\hline
247&1&3072&288&32&0\\
248&3&3072&288&32&0\\
249&3&6144&576&4&0\\
250&3&6144&576&8&0\\
199&4&1096&280&28&0\\
233&5&12660&912&700&0\\
224&6&9216&864&956&0\\
244&6&7932&528&688&0\\
228&8&10764&780&0&0\\
231&9&10764&780&0&0
\end{array}
\]
There are no third-color gap trials surviving the necessary partial and cut tests in any row. The full replay asserts the actual signed multiplicities, reports every intermediate exact count, and checks that the optional connectedness veto counters stayed zero. Since every possible supplied finite diagram under the hypotheses would give one of these actual physical records, its absence proves the claim.

Run the [exact standalone no-light replay](poincare-r03-finite-n29-no-light-four-or-more-two-contacts-rotation-replay.js), which imports the unchanged [genuine rotation module](replays/poincare-r03-actual-two-contact-complete-rotation-engine.js) and the exact unsigned/signed representative module. This is a bounded contact-pattern exclusion, not a general strong genus-three classification.
