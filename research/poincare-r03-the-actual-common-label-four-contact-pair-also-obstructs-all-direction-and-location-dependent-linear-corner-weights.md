# The actual common-label four-contact pair also obstructs direction- and location-dependent linear corner weights

**R611 — precise limitation of a proposed signed refinement, not a signed singular Loop Theorem.** In the actual common-label two-minimum-four-bank case of [the genuine four-contact disk promotion and nonnegative rail saturation](poincare-r03-every-actual-nonproduct-four-contact-theta-bank-has-a-two-one-one-disk-and-common-label-pairs-saturate-all-nonnegative-rail-weights.md), the same obstruction holds for arbitrary nonnegative real scalar corner weights depending on the bank, the point of the actual rail and the direction of crossing that rail. More precisely there can be no assignment satisfying both of the following universal conditions:

1. Every actual essential meridian rim in every bank has total weight at least one, for **each** of its two orientations and every actual choice of transverse rim representative.
2. For every point of every actual rail and each of the two possible orientation choices of an ordinary local trivalent disk transverse to that rail, the sum of the three incident corner weights is at most one-half.

The assertion allows zero weights, arbitrary point dependence with no continuity or measurability requested, and arbitrary choices of the two direction labels on each actual bank cuff. It does not assert a directed version of Coffey–Rubinstein's singular-to-embedded disk lemma, nor exclude weight or curvature conditions depending on consecutive corners, whole cyclic words, or other nonlocal data. A budget intentionally tailored to one specified singular diagram rather than both possible local orientations is not the universal hypothesis above.

## Proof

Write the actual common rails \(z,w,v\), with \(w\) the sole nontrivial constituent label of both actual minimum-four banks \(H_1,H_2\). The cited genuine disk promotion furnishes an actual essential meridian \(D_i\) in each \(H_i\), \(i=1,2\), with contact vector \((1,2,1)\) in that order. The third actual bank \(H_3\) is a handlebody.

For bank \(i\) and rail point \(x\), name the two crossing directions of a directed rim through the cuff in the rounded bank boundary by arbitrary labels \(+,-\) and write their assigned weights as \(a_i^+(x),a_i^-(x)\). Put
\[
                         \bar a_i(x)=\frac{a_i^+(x)+a_i^-(x)}2.
\]
In the ordinary three-wedge normal chart of each point of an actual rail, a small transverse normal disk has three sectors, one in each actual bank. Orient this disk and orient the boundary of each sector coherently with it. Its three corner crossings specify one sign pattern \((\epsilon_1,\epsilon_2,\epsilon_3)\). Reversing the orientation of the real disk reverses the boundary directions of **all** three sectors, so the opposite pattern \((-\epsilon_1,-\epsilon_2,-\epsilon_3)\) is also a possible actual local chart. There is no need to assume that the three sign names were chosen with any common convention. By the two budget inequalities in hypothesis 2, adding and dividing by two gives at each actual rail point
\[
                            \sum_{i=1}^3\bar a_i(x)\le\tfrac12 .
\]
Additionally, orient any genuine essential meridian rim and then reverse its orientation without moving its intersection points. Hypothesis 1 for these two actual directions, averaged, gives genuine total cost at least one under the scalar point weights \(\bar a_i\).

Choose any actual point \(z_*\) on \(z\), any \(v_*\) on \(v\), and any two distinct actual points \(w_1,w_2\) on \(w\). The two supplied genuine disks can be separately carried in their own actual banks so that their actual four intersection points become exactly these same prescribed rail points. To see the geometric freedom, on each cuff circle an orientation-preserving circle isotopy can send its one old mark to the desired mark, or its two distinct old marks to their assigned two distinct target marks in cyclic order. For two points there is no extra cyclic-order constraint. Such an isotope extends over a true narrow annular cuff collar in the actual bank boundary preserving the cuff setwise and with identity outside the collar (use the product circle isotopy and a cutoff in the transverse coordinate). The three genuine disjoint collars allow these moves simultaneously. The resulting boundary isotope extends through the genuine inward collar of that bank and carries its actual meridian disk. Thus the same actual geometric contact vector is realized at the chosen points; no independent change of a meridian's homotopy class or of any actual cuff has been made. The two disks may be considered separately as tests of the two banks, so the isotopes need not agree pointwise on the opposing banks during this test.

Apply the averaged disk inequality to these two actual rim representatives and add. With \(S=\{z_*,w_1,w_2,v_*\}\), the pointwise averaged vertex budget gives
\[
  2\ \le \sum_{x\in S}\bigl(\bar a_1(x)+\bar a_2(x)\bigr)
       \le \sum_{x\in S}\bigl(\tfrac12-\bar a_3(x)\bigr)
       =2-\sum_{x\in S}\bar a_3(x).
\]
Every summand is nonnegative, hence \(\bar a_3(x)=0\) at all four actual selected points. Each actual point of each rail can be included in such a set \(S\), so all the third bank's averaged weights vanish identically. Since its original two directional weights are nonnegative, both vanish identically too, contradicting hypothesis 1 for any essential meridian disk of the actual third handlebody. This proves the claimed obstruction for all such universal linear corner weights. \(\square\)
