# The unique two-contact entry of a finite actual N29 diagram has width eight at an end or widths nine and nine

Let an actual complete meridian diagram of a strongly irreducible genus-three splitting of a closed oriented integral homology sphere \(Y\) have 29 physical contacts and exactly one opposite entry of size two. If \(\pi_1(Y)\) is finite, that actual pair has opposite crossing signs and a connected four-holed complement. Its unordered widths are
\[
                         (8,8),\quad(8,9),\quad(8,10),\quad(9,9).
\]
These are containing possibilities, not assertions of realization. In particular, the specified pair is in the true short four-spot range of both banks, and a width-eight end is absent only when both ends have width nine.

## Proof

The [finite-group lower bound](poincare-r03-every-finite-group-actual-strong-genus-three-diagram-has-at-least-twenty-nine-contacts.md) makes these actual disk systems a contact minimum on the same supplied splitting. The [minimum-chart geometry](poincare-r03-a-finite-actual-contact-minimum-strong-genus-three-diagram-has-no-light-rim-and-every-two-contact-interface-is-connected.md) then gives the true opposite signs, no same-scar arcs and connected complement for the unique two-contact pair. The argument for the widths uses only the actual [monochromatic entry bound](poincare-r03-actual-strong-homology-sphere-diagrams-have-monochromatic-cut-bounds-and-an-exact-theta-equality.md) and the mod-two reduction of the signed unimodular intersection matrix.

Place the two-contact entry in position \((1,1)\) by renaming the actual disks. Begin with geometric count two there and three at every other entry. This uses 26 of the 29 contacts, so the actual counts add three increments, none at \((1,1)\). Both selected widths start at eight. If the selected row has width eleven, it uses all three increments, leaving the other two rows identical modulo two. This contradicts unimodularity. Exchanging the two banks proves that neither width exceeds ten.

The increments in the selected row and selected column are disjoint, because their only common entry is the fixed two. Thus the sum of their excesses over eight is at most three. The only unordered possibility with neither width eight besides \((9,9)\) is \((9,10)\). In that case put the width-nine bank on the row side. Exactly one increment is in row \(1\), and exactly two are in column \(1\), each below row \(1\). There are no increments elsewhere. Whether the two column increments are on the same row or one on each row, rows \(2,3\) remain identical modulo two: their other coordinates are all threes, and the two affected first coordinates have the same parity. This is again contrary to unimodularity. This proves the claimed physical width list without enumerating sign choices or assuming a different diagram realizes it.
