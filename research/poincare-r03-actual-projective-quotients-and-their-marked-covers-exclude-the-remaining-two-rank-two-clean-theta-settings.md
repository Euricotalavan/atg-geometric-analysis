# Actual projective quotients and their marked covers exclude the remaining two-rank-two clean theta settings

In the supplied actual connected light mixed genus-three integral homology sphere theta chart of old widths nine and ten, with both actual old banks clean, both actual cuff maps of rank two, and at most 29 total contacts, the original cannot be both strongly irreducible and have finite fundamental group. In the [complete normalized register](poincare-r03-the-two-clean-rank-two-light-theta-chart-has-a-complete-32728-setting-marked-phase-register.md) of 32,728 short marked settings, the [retained and banded actual disk tests](poincare-r03-actual-retained-meridians-and-face-bands-leave-only-348-normalized-two-rank-two-clean-theta-settings.md) give genuine weak pairs in 32,380. All 348 remaining marked settings have infinite original group by one of the explicit witnesses below. No count of separately labelled traversals, claim of realizability as a strong diagram, or statement for a missing-star chart is made.

## 1. All three original disk relators and genuine projective images

For each of the 348 real remaining markings retain the three full wide meridian words in the actual narrow cut-ball free basis. The selected wide meridian and both retained wide meridians are present, including every true \(N\) contact and marked exterior contact. The physical A/face input verifies their literal mutual identification in the two old gauges. These are relators for the actual original closed group: the real wide complete disk system gives its actual 2-handle attachments, and the last 3-cell does not affect the fundamental group.

As a storage convention, for each triple take the least cyclically reduced ordered triple up to independent relator inversion and cyclic conjugation, relator permutation, and signed permutation of the three true free generators. There are 82 resulting **word-triple types**, with no claim they present inequivalent abstract groups. The groups and their actual marking are not changed by the storage convention: each fixed matrix tuple is pulled back along the signed free permutation for each actual row. The verifier substitutes the pulled-back matrices into **all three literal original relators** and checks each projective identity independently. It also computes the complete generated projective matrix group using the three marked images and their inverses, identifying just the two scalar signs.

For eight true residual rows the joint image is \(\mathrm{PSL}_2(\mathbb F_7)\) of order 168; for 76 more it is \(\mathrm{PSL}_2(\mathbb F_{13})\) of order 1092. Neither is a quotient of a finite integral homology three-sphere group, by the [PC-free finite binary classification](poincare-r03-a-nontrivial-finite-original-homology-sphere-group-is-binary-icosahedral-without-sphere-recognition.md): a finite group here has order \(1\) or \(120\).

## 2. Exact connected sixty-sheet covers in the other 264 rows

For each of the other 264 true rows the matrices over \(\mathbb F_5\) have full projective image of order 60. Thus the regular cover given by the **actual** kernel is connected and has exactly sixty sheets. Keep the original marked presentation 2-skeleton. Its lifted 1-skeleton has one vertex per projective image and three positively directed edges from each vertex, obtained by right multiplication by the three actual generator images. The marked inverse letter traverses the corresponding edge backwards. Lift each of the three literal actual relators from each of the sixty vertices; every lifted word closes. These are all 180 lifted 2-cells. Their oriented edge chains compute first homology of the cover, since adding lifts of the top cell does not change first homology.

The verifier makes a spanning tree with exactly 59 edges of the connected marked 1-skeleton. Contracting this tree leaves one vertex and \(180-59=121\) free oriented loop generators. For every actual lifted 2-cell, sum its traversed off-tree edges over \(\mathbb F_2\); this is its exact cellular boundary after contraction. Exact row elimination on these 180 rows gives the following dimensions. No approximation over the reals or unmarked relator substitution is involved.

| Witness | Number of actual markings |
|:---|---:|
| Full projective order 168 | 8 |
| Full projective order 1092 | 76 |
| Degree-60 cover, \(\dim H_1(-;\mathbb F_2)=9\) | 24 |
| Degree-60 cover, \(\dim H_1(-;\mathbb F_2)=11\) | 36 |
| Degree-60 cover, \(\dim H_1(-;\mathbb F_2)=13\) | 44 |
| Degree-60 cover, \(\dim H_1(-;\mathbb F_2)=19\) | 8 |
| Degree-60 cover, \(\dim H_1(-;\mathbb F_2)=21\) | 152 |
| **Total** | **348** |

If the actual original group in a degree-60 row were finite, the honest quotient excludes order one, so its order would be 120. The actual degree-60 kernel would have order two and hence first homology over \(\mathbb F_2\) of dimension one. Each computed dimension is larger, a contradiction. No manifold is recognized from the abstract finite group in this argument.

For precision, at relative contacts \(10,11,12,13\) the two witness families (direct, cover) have counts \((0,8),(4,40),(12,32),(68,184)\). All actual rows are included, with no lower-contact assumption substituting for a witness. The [complete public Node launcher](poincare-r03-both-clean-two-rank-two-normalized-terminal-infinitude-replay.js) regenerates the whole normalized physical phase/A/face register and invokes the [fixed exact witness module](replays/poincare-r03-both-clean-two-rank-two-normalized-terminal-infinitude-witnesses.js). The latter does not search for new images: it checks the stored exact matrices, every original relator, every actual generated image order, and all marked cover ranks directly. It prints each full original relator triple, its marked pullback matrices and the relevant certificate.
~~~sh
node research/poincare-r03-both-clean-two-rank-two-normalized-terminal-infinitude-replay.js
~~~
