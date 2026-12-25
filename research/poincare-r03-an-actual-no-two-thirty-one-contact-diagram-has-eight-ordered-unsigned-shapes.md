# An actual no-two thirty-one-contact diagram has eight ordered unsigned shapes

Let an actual strongly irreducible genus-three Heegaard splitting of a closed oriented integral homology sphere carry a supplied complete meridian diagram with exactly \(31\) physical contacts and no opposite entry of size two. Up to actual row and column names, the unsigned contact array belongs to the eight ordered-side shapes below (six if the two genuine banks may be exchanged). Six shapes necessarily have an actual mixed three-contact pair. In the remaining two shapes arithmetic alone does not force **any** mixed three-contact pair. If the original is simply connected, the same supplied diagram also has no same-scar return arc and every opposite pair is geometrically minimal. The unsigned calculation alone does not assert realization of any shape, exclude a thirty-one-contact case, or give these last minimality conclusions for an arbitrary finite nontrivial original.

## 1. Exact unsigned restriction

By the [actual monochromatic cut bound](poincare-r03-actual-strong-homology-sphere-diagrams-have-monochromatic-cut-bounds-and-an-exact-theta-equality.md) there is no entry zero or one. Start with the nine threes, and distribute the four additional contacts as a nonnegative \(3\times3\) matrix. The signed actual intersection matrix is unimodular, and its reduction modulo two is the entrywise unsigned parity. With \(J\) the all-ones matrix over \(\mathbb F_2\), this is \(J+T\), where \(T\) toggles precisely the odd increments.

* Increment partitions \(4\) or \(2+2\) give no toggles and are singular. Partitions \(3+1\) and \(2+1+1\) have two toggles. They must be in distinct rows and columns (otherwise \(T\) has rank one), and that condition is sufficient for invertible parity: move them to the first two diagonal cells and add the all-ones third row to the first two rows. For \(3+1\) this gives one ordered shape and \(9\cdot4=36\) labelled placements. For \(2+1+1\) the remaining increment two can lie in one of the two other cells using the already-touched rows and columns, in an already-touched row and the unused column, in the unused row and an already-touched column, or in the unused row and column. These give \(36,36,36,18\) labelled placements.
* Partition \(1+1+1+1\) gives four toggles. No row or column can have three toggles, or it vanishes. The sorted toggle degrees on each side are \((2,2,0)\) or \((2,1,1)\). If both sides have \((2,2,0)\), the toggles are a full \(2\times2\) block and two rows agree. If one side has \((2,2,0)\) and the other \((2,1,1)\), the two nonzero toggle rows omit different columns, so the two modified parity rows are distinct unit vectors and the third is all ones (or use the transpose). Each ordered choice gives \(3\cdot6=18\) placements. If both sides have \((2,1,1)\), their degree-two row and column must meet at a toggle: otherwise the two single-toggle rows agree. When they do meet, the shape consists of a three-edge path with those two vertices internal and one disjoint edge. The parity matrix is invertible (test the toggles \(11,12,21,33\)); the degree-two row and column can be chosen in \(9\) ways and their two other incident edges in \(4\) ways. This gives \(36\) placements.

The [standalone unsigned replay](replays/poincare-r03-thirty-one-no-two-unsigned-selector-replay.js) independently takes all \(\binom{12}{8}=495\) ordered nonnegative compositions of four among nine entries and checks literal parity. The \(234\) passing matrices separate exactly as follows. Strings display the nine unsigned cells in row order; widths are listed in descending order separately on each bank.
\[
\begin{array}{c|r|c|c}
\text{representative}&\text{labelled count}&\text{row widths}&\text{column widths}\\\hline
333334345&36&(12,10,9)&(12,10,9)\\
333334363&36&(12,10,9)&(12,10,9)\\
333334453&36&(12,10,9)&(11,10,10)\\
333344434&18&(11,11,9)&(11,10,10)\\
334335343&36&(11,10,10)&(12,10,9)\\
334343344&18&(11,10,10)&(11,11,9)\\
334343434&36&(11,10,10)&(11,10,10)\\
334343533&18&(11,10,10)&(11,10,10)
\end{array}
\]
Transposition matches exactly the third and fifth rows and the fourth and sixth rows; the other representatives are self-transpose up to names.

## 2. Mixed-three and actual simple-connectivity guards

If every genuine geometric three-contact entry is coherent, its signed value is zero modulo three. Invertibility modulo three then requires that the cells of geometric size greater than three contain a transversal: otherwise every determinant term vanishes. Only the last two shapes have such a transversal. The obstruction is sharp as **arithmetic only**, since the following two ordered unsigned arrays and signed arrays obey all cellwise magnitude/parity rules, have determinant respectively \(+1,-1\) on the signed side, and every true-sized three cell has coherent signs:
\[
 \begin{pmatrix}4&4&3\\4&3&3\\3&3&4\end{pmatrix}
 \quad\longleftrightarrow\quad
 \begin{pmatrix}0&2&3\\2&3&3\\3&3&2\end{pmatrix},
 \qquad
 \begin{pmatrix}4&3&3\\3&4&3\\3&3&5\end{pmatrix}
 \quad\longleftrightarrow\quad
 \begin{pmatrix}2&3&3\\3&4&3\\3&3&1\end{pmatrix}.
\]
No actual realization of either control is asserted. In particular a three-contact theta selector from the earlier budgets cannot simply be assumed at thirty-one contacts.

Finally, in the simple-connectivity case, the [genuine one-slot removal of a same-scar arc](poincare-r03-every-actual-same-scar-loop-allows-a-two-contact-drop-in-one-real-disk-slot.md) would give an actual complete meridian diagram on the same strong level with at most twenty-nine contacts. That contradicts the [bounded simple-connectivity obstruction through twenty-nine](poincare-r03-every-actual-strong-genus-three-integral-homology-sphere-diagram-up-to-twenty-nine-contacts-has-nontrivial-original-group.md), without even needing the thirty-contact extension. If a supplied opposite pair does not realize geometric intersection, take simultaneous geodesic representatives of the two actual disjoint complete systems. These are genuine actual representatives, do not increase any opposite-pair count, and decrease at least one pair by at least two (the parity of intersection is invariant under isotopy). The complete systems on the same actual level then again have at most twenty-nine contacts, a contradiction. Thus the actual no-defect and geometric-minimality conclusions hold in the stated simple-connectivity branch only. No phase sweep or thirty-one-contact exclusion is used.
