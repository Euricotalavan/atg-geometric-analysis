# A dense finite ordered twist grid at a genuine strong anchor is exactly bank ordered

Take a supplied genuinely ordered family \(T_{\gamma_1}^{a_1}\cdots T_{\gamma_m}^{a_m}\varphi\) on an actual genus-\(g\ge2\) Heegaard level, allowing crossing or repeated projected curves, and fix one actual anchor \(\mathbf a_*\) whose genuine splitting is strongly irreducible and whose oriented manifold is a finite-group integral homology sphere. At that anchor transport the ordered curves by the fixed preceding base factors:
\[
        P_i=T_{\gamma_1}^{(a_*)_1}\cdots T_{\gamma_{i-1}}^{(a_*)_{i-1}},
        \qquad \delta_i=P_i(\gamma_i).
\]
Use the actual two disk sets of the anchor, with the second bank viewed in the true common level by its anchor gluing.

Then the following are equivalent.

1. The actual finite-group integral homology-sphere exponent vectors are Zariski dense.
2. Every transported \(\delta_i\) bounds a genuine essential disk in one of the two actual anchor banks, and their ordered bank labels consist of first-bank entries followed by second-bank entries (either block may be empty).

In the second case all actual exponent vectors give the same ordered splitting up to a genuine bank-preserving oriented homeomorphism. This is a criterion on the actual **anchored ordered** factors, not a criterion on their untransported curves or on a proper finite-locus block fibre.

## 1. Actual anchoring and uniqueness of the bank labels

Write \(F_*=T_{\gamma_1}^{(a_*)_1}\cdots T_{\gamma_m}^{(a_*)_m}\varphi\) for the actual anchor gluing. Set \(s_i=a_i-(a_*)_i\). Moving only the fixed anchor factors to the right, using the true conjugation identity \(P_iT_{\gamma_i}^{s_i}P_i^{-1}=T_{\delta_i}^{s_i}\), telescopes to
\[
 T_{\gamma_1}^{a_1}\cdots T_{\gamma_m}^{a_m}\varphi
              =T_{\delta_1}^{s_1}\cdots T_{\delta_m}^{s_m} F_* .
\]
Indeed after moving the first \(i-1\) fixed factors the cumulative fixed prefix is \(P_i\), and conjugating the variable \(i\)-th factor places its actual transported curve at its same ordered slot. This is an identity of the real gluing maps (up to their usual boundary isotopies), not a reordering of the variable factors.

Assume condition 1. The [actual separated-height density theorem](poincare-r03-a-dense-homology-sphere-sample-of-an-actual-ordered-twist-grid-forces-a-zero-framed-actual-layer-link.md) makes every exponent an actual finite-group integral homology sphere. Varying only \(s_i\) at the actual strong anchor and applying the [one-curve real disk lemma, §1](poincare-r03-a-dense-finite-group-ordered-twist-grid-with-a-strong-anchor-preserves-the-actual-heegaard-splitting.md#1-a-true-repeated-finite-reciprocal-return-on-one-strong-level-is-a-disk-twist) shows that every \(\delta_i\) bounds a genuine meridian. It cannot bound meridians on both banks: parallel perturbations of that same true rim on opposite sides would be a weak pair. Thus its bank label is genuinely unique at the anchor.

## 2. The genuine reverse order violates the bounded one-bank annular hole

Suppose an earlier index \(i\) has second-bank label and a later index \(j\) has first-bank label. Set all other differences zero. At the phase \((s_i,s_j)=(n,0)\), the actual gluing is \(T_{\delta_i}^n F_*\). The left-composed twist is a genuine second-bank disk twist in the target marking, so the phase is bank-preservingly homeomorphic to the strong anchor. In target-level coordinates its first-bank disk set is still \(D_A\), and its second-bank disk set is literally the same set of isotopy classes \(D_B\), because
\[
                                T_{\delta_i}^{n}(D_B)=D_B .
\]
Now vary \(s_j\). Since \(i<j\), the real change relative to this phase is left twisting along the actual curve \(T_{\delta_i}^n(\delta_j)\):
\[
       T_{\delta_i}^{n}T_{\delta_j}^{s_j}F_*
          =T_{\,T_{\delta_i}^{n}(\delta_j)}^{s_j}\,
                     (T_{\delta_i}^{n}F_*) .
\]
All members of this coordinate line are actual finite-group integral homology spheres, so the local one-curve disk lemma applies at the genuine strong \((n,0)\) level. Its new curve cannot be a second-bank meridian, since \(T_{\delta_i}^{-n}\) preserves \(D_B\) and \(\delta_j\) has the unique first-bank label. Hence \(T_{\delta_i}^{n}(\delta_j)\) belongs to \(D_A\) for every integer \(n\).

But the actual second-bank meridian \(\delta_i\) is diskbusting in the anchor first bank by strong irreducibility. The actual annulus about it is therefore a hole for \(D_A\), and its projection has diameter at most **11** by the final [Masur–Schleimer, Theorem 10.1, physical p. 19](https://sschleimer.warwick.ac.uk/Maths/2012geom_disk_complex.pdf#page=19). Its closed boundary surface is spotless, and every true disk really cuts the annulus. In particular \(\delta_j\) intersects \(\delta_i\), so the annular projection of its \(n\)-twist moves at least \(|n|-3\) in the usual arc graph by the actual signed twisting formula [Farb–Lubotzky–Minsky, equation (2), physical p. 5](https://www.math.uchicago.edu/~farb/papers/flm.pdf#page=5) and the elementary arc-distance comparison. Both the base and the \(n\)-twisted rim cannot lie in \(D_A\) for arbitrarily large \(|n|\). The reverse order is impossible, proving condition 2.

Conversely, under condition 2 all first-bank factors occur on the left of the anchored gluing and their actual product extends over that first bank. The actual product of the second-bank factors, transported back by \(F_*^{-1}\), extends over the genuine second bank. Thus the resulting gluing has the form \(U_A F_* U_B\) with real extending end maps, and yields an actual oriented equivalence of the ordered splitting with the anchor for every exponent. The anchor is a finite-group integral homology sphere, so all integer parameters are such members and in particular are Zariski dense. No crossing factors within a block are commuted in this proof.