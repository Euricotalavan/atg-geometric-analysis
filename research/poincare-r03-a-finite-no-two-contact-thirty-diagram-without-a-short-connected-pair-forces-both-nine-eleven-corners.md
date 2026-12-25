# A finite thirty-contact diagram without a short connected pair forces both nine/eleven corners

Let \(M\) be an actual integral homology sphere with finite original group and a supplied genuine strongly irreducible genus-three complete meridian diagram. Suppose the diagram has exactly thirty physical contacts and no entry of size two. Either a genuine mixed three-contact pair with both rim widths at most ten has connected complementary pants, or **both** distinct actual \(9/11\) corners are mixed and have connected complementary pants. In the latter alternative their width-nine ends have one explicit signed local word up to actual marking choices, and the full signed matrix has at most twenty-nine ordered forms in a specified normalization. Neither alternative claims realization of a formal row or exclusion of the entire thirty-contact branch.

## 1. The actual singleton bigons force all six triples mixed

The [actual finite lower bound](poincare-r03-every-finite-group-actual-strong-genus-three-diagram-has-at-least-twenty-nine-contacts.md) already supplies the loop-free and geometric-minimality facts at finite thirty: a true same-scar defect lowers the same supplied splitting by at least two, and a nonminimal geometric pair would lower the total by at least two upon passing to simultaneous geometric representatives of the two real multicurves, by intersection parity. In particular the two genuine mixed bigon cuffs are essential. With actual row and column widths \(11,10,9\), the [unsigned shape](poincare-r03-an-actual-strong-genus-three-thirty-contact-diagram-without-a-two-contact-entry-has-a-single-unsigned-shape.md) is
\[
     L=\begin{pmatrix}4&4&3\\4&3&3\\3&3&3\end{pmatrix}.
\]
Write the same signed matrix \(M=\left(\begin{smallmatrix}a&b&c\\d&e&f\\g&h&k\end{smallmatrix}\right)\). The [actual short mixed selector](poincare-r03-a-thirty-contact-diagram-without-a-two-contact-entry-has-a-mixed-pair-with-both-widths-at-most-ten.md) supplies at least one mixed entry among \(e,f,h,k\). Suppose none of the short mixed pairs has connected complement. The [actual short disconnected octagon veto](poincare-r03-a-finite-thirty-contact-diagram-cannot-have-a-disconnected-short-mixed-pair-with-singleton-octagon.md) makes every such pair a genuine singleton bigon with once-holed torus, with its other two actual cuffs joined by an annulus.

A true separating bigon must have at least four contacts on its retained interval, by the [actual separating-track proof](poincare-r03-a-light-actual-mixed-theta-pair-cannot-have-three-separate-complementary-cuff-pieces.md#1-a-real-separating-bigon-uses-at-least-four-of-the-retained-contacts). All counts on a separating track have signed sum zero separately by retained disk name. Each interval is linearly reduced by the same-scar guard; the other essential bigon has a nonempty interval since a cuff missing all retained disks (and already missing the selected disk) would be a genuine weak disk. On width nine the separating length is therefore exactly four: it is even and has at most five of the six retained contacts available. It must use both names twice with opposite signs. Linear non-backtracking makes the two names alternate, so this is a real cyclic commutator track. Both retained triples of this original width-nine rim are therefore mixed. On width ten the separating length is four or six (at most six of seven retained contacts are available), and it again must use both names. Its retained triple therefore gives exactly two opposite contacts; the retained four gives at least two opposite contacts. Thus the other triple of this width-ten rim is mixed, and its signed four-entry has magnitude at most two.

Apply these one-bank facts to the same actual named disks. In the following implications a letter means that the respective real three-contact pair is mixed:
\[
 e\Rightarrow f,h,\qquad f\Rightarrow e,k,c,\qquad
 h\Rightarrow e,k,g,\qquad k\Rightarrow f,h,c,g.
\]
They force all six triples mixed in the stated fallback, with \(|b|,|d|\le2\). No implication about physical coexistence is read from a formal signed row.

## 2. Exact ordered signed domain in the fallback

The five real entries \(c,f,g,h,k\) form a spanning tree in the row–column incidence graph, so true independent rim orientations make all five \(+1\). The remaining overall simultaneous reversal fixes all signs. Write \(e=\epsilon\in\{1,-1\}\); the original parity bounds now give
\[
     a\in\{-4,-2,0,2,4\},\qquad b,d\in\{-2,0,2\},\qquad
     \det M=\epsilon(a-1)-a-bd+b+d .
\]
For \(\epsilon=1\) this equals \(-(b-1)(d-1)\), so \(b,d\in\{0,2\}\), with all five \(a\)'s allowed by determinant alone. For \(\epsilon=-1\) put \(P=(b-1)(d-1)\); the condition is \(|2-2a-P|=1\). The complete ordered arithmetic table is
\[
\begin{array}{c|r|l}
P&a&(b,d)\\ \hline
 9&-4&(-2,-2)\\
 3&0&(-2,0),(0,-2)\\
 1&0&(0,0),(2,2)\\
-3&2&(-2,2),(2,-2)\\
-1&2&(0,2),(2,0)
\end{array}.
\]
This counts \(20+9=29\) formal signed patterns. The widths distinguish the row and column roles, so there is no within-bank relabelling left in this display. We have not identified patterns by transposition, made an orientation-dependent claim from a transposed count, or imposed any additional geometric invariants on the formal table.

## 3. The true narrow word gives two different bigon names at the long corner

Follow one genuine width-nine rim, in either bank. Label its width-eleven partner \(0\), and its two short partners \(1,2\). The two actual short singleton separating tracks each see two \(0\)'s separated by one genuine contact, with respective middle labels \(2\) and \(1\). These determine distinct length-two cyclic gaps between \(0\)'s (there are nine marked positions, so a pair at length two has only one such middle). Among the three actual \(0\)'s the two gaps meet at the common \(0\) and are consecutive. After rotation and reversal we can read the span as
\[
                            0\,1\,0\,2\,0.
\]
The separating interval for \(2\) must have two \(1\)'s separated by a \(0\). All three \(0\)'s are in this span. Such a pair must include the \(1\) already in the span: the remaining four positions constitute the long \(0\)-free gap and only one remaining \(1\) can be next to each of the two outer \(0\)'s there; the \(0\) in the middle of the span is flanked by distinct labels. The \(1\) in the span can pair across the first \(0\), not the second \(0\) which has \(2\) on its far side. Thus the other \(1\) is immediately before the first \(0\). More explicitly, a length-two pair separated by an outer \(0\) has one endpoint inside this span, and no pair lies across the interior \(0\) with two equal endpoint labels. The same argument at the other end puts a \(2\) immediately after the last \(0\). The separating interval for \(1\) now contains the two \(2\)'s at that end. Its four-letter alternating track must be \(0\,2\,0\,2\), with the \(1\)'s at its two ends. The rest is forced, giving the literal unsigned cyclic word \(010202121\).

In that displayed order the genuine separating interval for \(1\) goes from position \(1\) to \(6\), and the one for \(2\) from position \(7\) to \(3\), with positions numbered \(0,\ldots,8\) and the latter interval taken cyclically. Each has opposite signed occurrences for each retained name in its commutator interior. Its two true bigon endpoints also have opposite signs (these are the opposite corners of a real bigon). The signs on the repeated \(0\)'s in positions \(0,2,4\) are therefore \(+,-,+\) after choosing the physical direction of the \(0\)-rim; the \(1\)'s in positions \(1,6,8\) and the \(2\)'s in positions \(3,5,7\) have signs \(+,-,-\) after their own physical direction choices. Equivalently the actual width-nine word is
\[
                        0^+1^+0^-2^+0^+2^-1^-2^-1^- .
\]
Rotation and reversal were marking choices, not changes to any curve. The four-hit gap between \(0\)'s has same-sign endpoints, so cannot be a real bigon; in particular the \(9/11\) corner cannot have a singleton bigon (which would need four retained contacts on its width-nine side).

The **two actual bigon tracks** of this \(9/11\) corner are now the one-hit intervals with labels \(1\) and \(2\). They have distinct actual meridian-dual homology vectors up to sign in the *same* old cut genus-two bank; these are its two retained disk names. The narrow-side router allows at most two complementary components, with singleton and paired cuffs if disconnected. The singleton must then be the octagon. A singleton-octagon disk is excluded by the [actual disk-octagon torus theorem](poincare-r03-an-actual-disk-bounded-mixed-theta-octagon-forces-an-injected-trefoil-torus-in-every-strong-genus-at-least-three.md), using the same true essential bigons. Otherwise the singleton octagon bounds a once-holed torus and the two bigon cuffs co-bound the real complementary annulus. That annulus lies in the true boundary of the same old cut bank and would give equal homology classes up to sign for its two cuff curves. This contradicts the different basis vectors just found. Therefore this long corner has connected complementary pants. The identical argument on the width-nine rim of the other bank supplies the other distinct actual \(9/11\) corner.

At either such genuine narrow bank the two true bigon cuff classes form an integral basis and the octagon class is their negative sum in coherent boundary orientations. Thus all three cuff words are root-free and pairwise nonconjugate even up to inversion in this bank. With the ordinary actual loop-free/minimality hypotheses already verified, they lie in the clean rank-two row class of the [previously vetted width-nine register](poincare-r03-every-vetted-old-nine-ten-theta-row-has-the-actual-connecting-arcs-needed-for-a-finite-marked-phase-test.md); its only width-nine type with all roots unit and no conjugate pair is the clean type. This makes no assertion about the other width-eleven bank or any realized twist phase.
