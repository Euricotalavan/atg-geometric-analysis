# Classical baselines and controls for the three-dimensional topology review

The goal is a checkable reduction that genuinely uses simple connectivity on a class not already supplied as \(S^3\). Distinguish the hypothesis-to-move implication, replay of one proposed path, and relative cost of that path.

## Do not count these classical endpoints as new results

- [Homma–Ochiai–Takahashi, main theorem and Corollary 1](https://ir.library.osaka-u.ac.jp/repo/ouka/all/4753/ojm17_03_06.pdf#page=23) already gives genus-two wave reduction for noncanonical sphere diagrams and a recognition algorithm given a diagram. No sphere label is needed to run the recognizer. However, the reduction theorem used for completeness assumes the ambient manifold is \(S^3\); it is not a direct derivation from a trivial group presentation. A new move rule should be compared with the actual embedded wave steps, not just with their signed matrices.
- [Ochiai (1979), genus-four counterexample](https://projecteuclid.org/journals/journal-of-the-mathematical-society-of-japan/volume-31/issue-4/A-counterexample-to-a-conjecture-of-Whitehead-and-Volodin-Kuznetsov/10.2969/jmsj/03140687.pdf#page=4) gives a sphere diagram with no cut vertices in either of the two graphs. It defeats the proposed wave-only reduction, not arbitrary slides, stabilization or nonmonotone paths.
- [Mijatović, Theorem 1.2](https://arxiv.org/pdf/math/0008107#page=1) gives a bounded ordinary Pachner path assuming the input triangulates a sphere, with recognition as an application. This is a comparator for length and existence, not the weighted peak problem of [R15](../papers/R15-exact-pachner-peak.md).

## A non-sphere with the same signed matrix

[Calegari, Example 1.18 and Figure 5](https://math.uchicago.edu/~dannyc/books/3manifolds/3_manifolds_chapter_0.pdf#page=9) gives a genus-two diagram of the Poincaré homology sphere \(P\), with presentation
\[
\left\langle a,b\mid a^4ba^{-1}b,\ b^{-2}a^{-1}ba^{-1}\right\rangle .
\]
In this convention its signed columns are \((3,2)^T,(-2,-1)^T\). Keep the \(a,b\) handlebody's disk system fixed and apply oriented slides on the other side. For a complete disk system, cutting the surface along its boundary curves gives a connected surface with two copies of each boundary. One can choose a simple band arc between the desired sides of the two target curves, missing the other curves of that disk system. The corresponding handle slide replaces one meridian by its band sum with a signed parallel copy of the second. It preserves completeness and changes the corresponding column by the signed sum. The four updates
\[
C_1\gets C_1+C_2;\quad
C_2\gets C_2+C_1;\quad
C_2\gets C_2+C_1;\quad
C_1\gets C_1-C_2
\]
give \(I_2\) without changing the underlying three-manifold.

With permutations composed right to left, \(a\mapsto(1\,2\,3\,4\,5)\), \(b\mapsto(1\,2\,4)\) sends both relators to the identity and \(a\) to a nonidentity element. Hence \(\pi_1(P)\ne1\) and \(P\not\cong S^3\). The column updates and this finite witness were replayed in V8; the verification script does **not** draw or replay the four bands as embedded objects. The existence argument uses the standard slide operation separately.

Thus an identity signed matrix is shared by the standard diagram of \(S^3\), [R17b's complicated diagrams of the very same splitting](R17b-fixed-sphere-heegaard-control.md), and some diagrams of a nonsphere. The last is a false-positive control for a matrix-only rule, not a counterexample to a rule whose hypotheses actually include simple connectivity.

## Acceptance test

Freeze the local rule before comparing labeled controls. Log the embedded data it reads and the arc, ball or band that certifies each move. Compare to the existing algorithms on their actual hypotheses; no call to an existing recognizer or to the Poincaré theorem may discharge the premise of a proposed alternative proof. Report separately (i) passed finite replays, (ii) a proved restricted hypothesis-to-move implication, if any, and (iii) the unproved general statement. If only a path or cost bound was checked for an input already known to be a sphere, count it only in (i).
