# A simply connected actual thirty-contact diagram with a two-contact entry has only twenty-seven long unsigned shapes

Let \(Y\) be an actual oriented integral homology sphere with a genuine strongly irreducible genus-three splitting and an actual complete meridian diagram of exactly \(30\) physical contacts. Suppose its original group is finite, and at least one actual entry is two. In this same diagram the number \(t\) of actual two-contact entries satisfies \(1\le t\le5\), and some genuine such pair has a named end of width eight through ten. If the original is simply connected, then \(1\le t\le4\), and its whole unsigned contact matrix lies among the exact \(27\) shapes below: each actual two-contact pair then has a long end of width at least eleven. This does not exclude general finite originals, the no-two-contact branch, or assert realization of any retained shape.

## 1. Actual geometry before the arithmetic

The genuine strong opposite-pair condition gives at least two physical contacts per entry; the actual signed intersection matrix is unimodular. The [finite original arbitrary-diagram width bound](poincare-r03-a-finite-original-forces-width-at-least-eight-in-every-actual-strong-genus-three-complete-diagram.md) gives width at least eight at every named rim of this same supplied diagram. Every genuine size-two pair is opposite-sign by the [finite coherent-pair veto](poincare-r03-a-finite-actual-genus-three-strong-original-cannot-have-a-coherent-two-contact-pair.md), and connected by the [actual disconnected-pair finite obstruction](poincare-r03-every-actual-disconnected-opposite-sign-two-contact-chart-in-a-strong-genus-three-integral-homology-sphere-has-infinite-original-group.md). Its real four-holed complement is therefore a four-holed sphere. There is no same-scar arc in either actual cut: by the [genuine two-contact one-slot replacement](poincare-r03-every-actual-same-scar-loop-allows-a-two-contact-drop-in-one-real-disk-slot.md) it would give another actual complete diagram on this same splitting with at most \(28\) contacts, contradicting the [universal finite-group lower bound \(29\)](poincare-r03-every-finite-group-actual-strong-genus-three-diagram-has-at-least-twenty-nine-contacts.md). No global contact-minimality at \(30\) has been assumed.

Call a selected genuine pair **short** when both actual widths are at most ten. Under simple connectivity there can be no such genuine pair: the widths would be between eight and ten, and the hypotheses of the [actual local short-pair theorem](poincare-r03-a-genuine-connected-opposite-sign-two-contact-chart-with-two-short-rims-excludes-simple-connectivity.md) are exactly those just obtained, with no total-contact requirement. Hence the arithmetic needs only to retain shapes without a short size-two entry, not test whether arbitrary formal shapes have a genuine physical realization.

## 2. Exact unsigned containing register

Write \(N\) for the geometric contact matrix. The actual signed matrix reduces to \(N\) modulo two, so the latter is invertible modulo two. Start with nine entries of size two and distribute the twelve further contacts. Keep some entry two, all six margins at least eight, and odd determinant. Exactly \(125{,}805\) labelled arrays have some entry two; \(23{,}724\) of those have odd determinant, and \(7{,}704\) remain after the width bound. These are only arithmetic conditions on the actual diagram, not replacements for its genuine cut claims.

Enumerate row and column relabellings and bank exchange. Compare the comma-separated encodings that have three odd diagonal entries, choosing the lexicographically least. At least one exists because a nonzero term of the mod-two determinant gives an odd matching. Equivalent matrices have identical sets of encodings before the common restriction to odd diagonal, so this yields the exact quotient by such genuine naming operations. No interchange of banks is inferred to be a symmetry of the manifold.

The [standalone exact selector](replays/poincare-r03-n30-two-contact-unsigned-and-short-pair-selector.js) gives
\[
\begin{array}{c|rrrrr|r}
t&1&2&3&4&5&\text{total}\\ \hline
\text{unsigned containing types}&16&51&37&17&3&124\\
\text{no short actual-pair position}&4&13&6&4&0&27 .
\end{array}
\]
No row \(t\ge6\) survives. Every one of the 124 types has a size-two position at which at least one actual end width is eight, nine, or ten. The 27 fallback IDs, zero-based in the sorted containing register, are
\[
11,14,15,16,17,18,20,21,23,26,30,32,36,44,48,49,51,58,65,79,80,82,92,96,103,108,116 .
\]
The raw returns their full literal matrices and all ordered selected widths. Combining the actual short-pair obstruction with these exhaustive necessary rows proves the claimed simply connected restriction, not a physical search or a finite-original exclusion on the two-short branch. All claims use only the single supplied diagram and genuine original marked curves.