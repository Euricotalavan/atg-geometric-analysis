# An actual order-five triangle cap restricts the marked icosahedral quotient

Keep the genuine genus-three reciprocal chart with original \(\pi_1(E(\mu))=1\) and an actual order-five lens triangle bank as in [the marked trace theorem](poincare-r03-global-an-actual-order-five-triangle-cap-has-an-exact-opposite-projective-test.md). If the opposite cap maps onto \(A_5\), let \((o_1,o_2,o_{12})\) be the projective orders of the images of its **two actual ordered spans** and of their product. The profiles \((3,5,2),(3,5,3)\) and their first-two-entry reversals are impossible. In the profile \((5,5,3)\), the two marked order-five elements must belong to **different** order-five conjugacy classes of \(A_5\). These are necessary constraints on this particular marked quotient. They do not exclude all icosahedral quotients or recognize the original filling.

## 1. The actual lift equation in the icosahedral model

Apply the standard orientation-preserving rotational representation of \(A_5\) to the actual quotient of the opposite cap. Its marked span images generate the full rotation group by the marked cap-span theorem; no choice of a more convenient abstract generating pair is made. The projective representation is irreducible because a finite group of rotations with a common fixed direction is cyclic. Identify its determinant-one lifts with the usual unit-quaternion double cover of the rotations. For \(\phi=(1+\sqrt5)/2\), the numerical model consists of the 8 signed coordinate vectors, the 16 vectors \((\pm1,\pm1,\pm1,\pm1)/2\), and the 96 even permutations of \((0,\pm1,\pm\phi,\pm(\phi-1))/2\). This is the usual 600-cell model of the binary icosahedral group, as in [Choi–Lee, *Binary Icosahedral Group and 600-Cell*, Theorem 2](https://www.mdpi.com/2073-8994/10/8/326) and [Baez, *From the Icosahedron to E8*, PDF p. 4](https://math.ucr.edu/home/baez/icosahedron.pdf#page=4). The supplied replay also checks exact unit norm, closure, distinctness, and projective order histogram for the particular numerical ordering used.

For an ordered pair of individual lifts \(A,B\) in this model, let \(a,b,z\) be \(\operatorname{tr}(A),\operatorname{tr}(B),\operatorname{tr}(AB)\). These are twice the scalar quaternion entries of the two lifts and their quaternion product, respectively. The actual marked trace theorem forbids
\[
                 z+1+ab=k(a^2+b^2+ab-1),
                 \qquad k\in\{\phi-1,-\phi\},
\]
for any of the two possible roots and any choices of the individual lifts for the two genuine ordered images. Changing their signs independently multiplies \(a\) by \(s\), \(b\) by \(t\), and \(z\) by \(st\), as in the actual equation. No independent change of the product sign is allowed. In particular the signs checked here are exactly the available individual lifts, not arbitrary changes of the oriented span labels. Every equality in the replay violates this true marked obstruction; a failed equality alone does not prove realizability.

## 2. Exact enumeration by the genuine ordered generators

The [reproducible integer checker](poincare-r03-global-an-actual-order-five-triangle-cap-restricts-the-marked-icosahedral-quotient-check.js) stores quaternion numerators over \(2\), with coefficients in \(\mathbb Z[\phi]\) and exact reduction \(\phi^2=\phi+1\). It builds the actual 60-element projective multiplication table by identifying antipodes, checks the identity and the actual element-order counts \(1,15,20,24\) for respective orders \(1,2,3,5\), and tests generation for each ordered pair by closing the identity under right multiplication by the two proposed generators. In a finite group this produces exactly their subgroup. For each generating pair it computes the actual signed product before taking its order projectively, and then checks the real equation from §1 for both roots and all four lift-sign combinations. This takes 2,280 ordered generating pairs and excludes exactly 600 of them by this equation. No numerically approximated trace is compared.

The only profiles with any excluded pairs are as follows; every omitted profile has zero exclusions from this test (the checker outputs the complete 16-row table).
\[
\begin{array}{c|r|r}
(o_1,o_2,o_{12})&\text{ordered generating pairs}&\text{excluded}\\\hline
(3,5,2)&120&120\\
(3,5,3)&120&120\\
(5,3,2)&120&120\\
(5,3,3)&120&120\\
(5,5,3)&240&120
\end{array}
\]
In the last row the checker also records the exact squared traces and the lift-independent product \(abz\). Of its 240 pairs exactly 120 have \(a^2=b^2\), and all those pairs have \(abz>0\) and are excluded; the other 120 have different squared traces and are not excluded by this test. Equality of the squared order-five traces exactly means the two elements lie in the same \(A_5\) conjugacy class: the two classes have class sizes 12 each, and are the rotations through angles of absolute value \(2\pi/5\) or \(4\pi/5\) in the usual \(\mathrm{SO}(3)\) convention. Equivalently the magnitudes of the traces of their determinant-one lifts differ. This same-class condition is unchanged by switching an identification with the abstract \(A_5\), even if that switch interchanges both classes. Thus the excluded rows hold for the genuine ordered opposite span images of any such quotient. No condition is asserted for opposite groups lacking an \(A_5\) quotient.