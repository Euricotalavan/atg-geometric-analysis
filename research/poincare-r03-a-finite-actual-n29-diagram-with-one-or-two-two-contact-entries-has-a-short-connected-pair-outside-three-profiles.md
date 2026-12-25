# A finite actual N29 diagram with one or two two-contact entries has a short connected pair outside three profiles

Let \(Y\) be a closed oriented integral homology sphere with a supplied strongly irreducible genus-three Heegaard splitting and an actual complete meridian diagram of \(29\) contacts. Suppose its fundamental group is finite and the number of actual opposite entries of size two is one or two. Then one such selected pair has both actual widths at most ten, except for the following three containing unsigned profiles in the exactly-two-entry case:
\[
 \begin{pmatrix}2&7&3\\3&2&3\\3&3&3\end{pmatrix},\qquad
 \begin{pmatrix}2&6&3\\3&2&3\\3&3&4\end{pmatrix},\qquad
 \begin{pmatrix}2&6&3\\3&2&4\\3&3&3\end{pmatrix}.
\]
Every two-contact pair used here is genuinely opposite-sign with connected four-holed complement. The exception list is an arithmetic containment, not a realization claim. Outside it the existence of the short pair is forced in that same supplied diagram.

## Proof

The [genuine monochromatic bounds](poincare-r03-actual-strong-homology-sphere-diagrams-have-monochromatic-cut-bounds-and-an-exact-theta-equality.md) give at least two contacts per entry. Reducing the actually signed unimodular matrix modulo two leaves the parity of the unsigned geometric contact counts. The [actual finite minimum geometry](poincare-r03-a-finite-actual-contact-minimum-strong-genus-three-diagram-has-no-light-rim-and-every-two-contact-interface-is-connected.md) supplies both the absence of a same-scar loop and the opposite signs and connected complement at each two-contact pair: the [finite lower bound](poincare-r03-every-finite-group-actual-strong-genus-three-diagram-has-at-least-twenty-nine-contacts.md) makes this diagram contact-minimal in exactly the supplied splitting.

If there is precisely one two, start from that fixed two and eight threes, of total \(26\). There are three excess contacts. A row containing that two starts at width eight; if its width exceeded ten, all three increments would be on that row. The two other rows would be identical all-three rows modulo two, contrary to unimodularity. The same argument for columns proves the assertion about the unique actual pair.

If there are two twos, start from their two fixed positions and seven threes, total \(25\), leaving four increments. If both twos share a row, the base width of that row is seven. Width eleven would use all four increments there, leaving identical all-three other rows modulo two. Thus its width is at most ten. The two columns containing its twos have base width eight each, and cannot both receive three increments from the four available. Hence one of the two selected pairs is short at both ends. The common-column case follows by genuinely exchanging the roles of rows and columns.

Otherwise relabel the two twos to positions \((1,1),(2,2)\). Each of their two rows and two columns starts at width eight. If there is no short pair, each two has an endpoint of width at least eleven. Two rows cannot both be such endpoints (they would require six increments in disjoint rows); the same is true of two columns. Consequently after interchanging the two names if necessary the heavy endpoints are row \(1\) and column \(2\). Their common place is not a selected two. Since each of that row and column takes at least three of the four increments, their common entry takes at least two.

If it takes two, the other two increments must go at \((1,3),(3,2)\), one to each heavy endpoint, because the actual two entries are fixed. This makes the second and third rows identical modulo two. If the common entry takes three, the last increment can fall only among the six other non-two places. The base after those three increments is
\[
 \begin{pmatrix}2&6&3\\3&2&3\\3&3&3\end{pmatrix}.
\]
Adding at \((1,3)\) gives a zero first row modulo two; adding at \((2,1)\) or \((3,2)\) gives two equal rows. The three remaining positions are \((2,3),(3,1),(3,3)\). The first two are exchanged by transposing and simultaneously swapping labels \(1,2\). This leaves precisely the last two matrices displayed above. Finally all four increments at the common place give the first matrix. Every step is a relabelling of the actual geometric matrix or a necessary parity test.

In the [arithmetic replay labels](poincare-r03-the-actual-finite-twenty-nine-contact-two-contact-branch-has-251-unsigned-and-8739-signed-containing-types.md), these three exceptional profiles are \(182,194,211\), containing respectively \(37,39,59\) allowed signed representatives. No further geometric assumption is needed to apply the [genuine width-eight short cap](poincare-r03-an-actual-eight-contact-rim-in-a-connected-mixed-two-chart-forces-a-genuine-small-genus-one-cap.md) or the [genuine width-nine and width-ten cap atlas](poincare-r03-the-actual-nine-and-ten-contact-connected-caps-are-genus-one-or-one-marked-two-three-lens-sum.md) at a forced short pair: the supplied minimum has both rims of width at least eight, no marks have moved, and its actual opposite signs and connectedness were verified above. This selector does not rule out a short connected pair or establish any finite-original occurrence.
