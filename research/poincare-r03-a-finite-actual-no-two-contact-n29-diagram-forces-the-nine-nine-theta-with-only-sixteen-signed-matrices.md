# A finite actual no-two-contact N29 diagram forces the nine/nine theta with only sixteen signed matrices

Let \(M\) be an actual integral homology sphere with finite fundamental group and a strongly irreducible genus-three Heegaard splitting. Keep its supplied genuine complete meridian diagram with at most \(29\) contacts and no entry of contact number two. Then the actual width-nine row and width-nine column meet at a mixed three-contact corner with connected theta complement. All four actual light–heavy pairs are coherent. After orienting and naming the same genuine disks, there are exactly sixteen possible signed matrices allowed by the determinant equation below. This is a necessary reduction of a finite original to its actual \(9/9\) contact census, not a claim that any of these matrices is realized or that the \(9/9\) case is closed.

## 1. The actual chart must be the unique light–light selection

The [finite threshold for every actual complete pair](poincare-r03-every-finite-group-actual-strong-genus-three-diagram-has-at-least-twenty-nine-contacts.md) forces the diagram to have total \(29\) and to be minimal in its original splitting. Every opposite pair has at least two contacts by strong irreducibility (a one-hit pair destabilizes, which in genus three makes a weak pair). Thus the no-two-contact unsigned shape has threes except for two fours. Those two fours occur in distinct rows and columns by the [actual signed odd-entry shape theorem](poincare-r03-the-no-two-contact-twenty-nine-branch-has-a-marked-three-contact-theta-block.md). The relative labels are therefore two rows and columns of width ten and one row and column of width nine.

A mixed three-contact pair with exactly one light end would be a genuine connected \(9/10\) theta interface by the [actual finite connected-light selector](poincare-r03-an-actual-finite-group-no-two-contact-n29-diagram-has-a-connected-light-mixed-theta-interface.md). Its disconnected singleton-bigon alternative is already excluded **for finite group** by the actual all-row charge-zero reduction in that proof, so there is no reliance here on a weaker trivial-group-only statement. But the [complete connected light \(9/10\) theorem](poincare-r03-every-actual-strong-connected-light-nine-ten-mixed-theta-chart-of-at-most-29-contacts-has-infinite-original-group.md) excludes a finite original in this very chart, with or without either old star. This rules out every mixed pair among the four light–heavy positions. Each such position has three actual hits and hence is coherent, with signed entry \(3\) or \(-3\).

The actual signed matrix is unimodular by the integral homology sphere hypothesis. The four light–heavy entries vanish modulo three, so the remaining light–light entry is nonzero modulo three. Its three actual hits are therefore mixed, with signed entry \(1\) or \(-1\). Apply the same finite connected-light selector to that genuine \(9/9\) corner to get its connected external pants. In both actual local width-nine inputs, each retained disk thus has three equal-sign contacts with the selected opposite disk, independently of how either retained disk is oriented.

## 2. The full signed determinant reduction for that same chart

Name the light row and column last, and place the heavy four entries diagonally by naming the heavy disk pairs. The four light–heavy entries form two disjoint trees in the row–column incidence graph: the two heavy rows join the light column, and the two heavy columns join the light row. Orient the real disk rims so all four entries are \(+3\). Reversing all rim orientations in one of the two trees preserves those four readings and changes the sign of the light–light entry, so also make that entry \(+1\). This is a choice of orientations of the same disks, not a change of curves or gluing. The matrix is now
\[
                   \begin{pmatrix}a&b&3\\ c&d&3\\3&3&1\end{pmatrix},
 \qquad
 a,d\in\{-4,-2,0,2,4\},\quad b,c\in\{-3,-1,1,3\}.
\]
Its determinant equals
\[
                    (9-a)(9-d)-(9-b)(9-c).
\]
The first product uses two factors from \(\{5,7,9,11,13\}\); the second uses two from \(\{6,8,10,12\}\). Their complete sets of products are respectively
\[
\begin{split}
  &25,35,45,49,55,63,65,77,81,91,99,117,121,143,169,\\
  &36,48,60,64,72,80,96,100,120,144.
\end{split}
\]
Their adjacent pairs, first product written first, are precisely
\[
 (35,36),\ (49,48),\ (63,64),\ (65,64),\
 (81,80),\ (99,100),\ (121,120),\ (143,144).
\]
In each pair exactly one product has two distinct factors, and factorization in the respective allowed factor set is unique (in particular \(65=5\cdot13\) while \(64=8^2\)). Therefore each product pair contributes exactly two ordered quadruples \((a,b,c,d)\), giving sixteen marked signed matrices in all. This supplies a real local restriction for the \(9/9\) phase test, without identifying cases by transpose or assuming physical realizability of either ordering.
