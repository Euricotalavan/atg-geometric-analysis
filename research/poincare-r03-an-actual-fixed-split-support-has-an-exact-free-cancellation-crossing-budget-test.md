# An actual fixed split support has an exact free-cancellation crossing-budget test

Work in the same genuine genus-two, known-sphere split-fibre control in which the original exterior map is unchanged outside one fixed ball \(U\), with the actual disk \(D_0\) and the genuine two proper strings fixed. The closed \(y\)-labelled fibre is the actual unknot \(\zeta\) in \(U\); in its genuine local collar the fixed map uses a specified based conjugator \(w\in F=\langle x,y\rangle\), as in the [actual reduced-word split control](poincare-r03-in-an-actual-split-fibre-control-the-disk-replacement-distance-counts-reduced-stable-letters.md). A support in this note means an actual embedded oriented circle in the exterior, missing the two fixed angular references and transverse to \(D_0\). We test whether such a circle is \(q\)-null and has nonzero ordinary linking with \(\zeta\), with an upper bound on its true number of crossings of \(D_0\). The test does not recognize an unknot, a framing, a surgery returning the sphere, or any nonsplit model.

## 1. This alphabet counts crossings of the fixed physical disk

Cap the real sphere \(\partial U\) in the outside piece to get the known trivial-string handlebody \(V\). The true split-ball free product and the actual restored one-handle for \(D_0\) give a based alphabet \(x,y,z\) for the genuine \(\pi_1(W)\). Here \(x\) is represented by the original one-crossing stable loop, \(y\) by the old cut handlebody generator, and \(z\) by the actual closed meridian with its time-zero access, all with the original physical labels. Thus
\[
             q(x)=x,\qquad q(y)=y,\qquad q(z)=w y w^{-1},
       \qquad \operatorname{lk}(\gamma,\zeta)=\operatorname{exp}_z(\gamma).
\]
The last equality holds on this actual basis: \(x,y\) lie outside \(U\) and have linking zero, while \(z\) is a positive true meridian of \(\zeta\).

An actual circle with \(k\) transverse intersections with \(D_0\) reads a word with exactly \(k\) signed occurrences of \(x\) or \(x^{-1}\), not necessarily freely reduced. Indeed cut its chronology at the genuine disk crossings and insert basing paths in the disk scars and the same connected cut-open piece; each genuine crossing reads the stable traversal or its reverse with the intervening based portions in \(\langle y,z\rangle\). Connect its start to the fixed basepoint by a true cut-avoiding path. Conversely any word in this physical alphabet is represented by a genuine circle with exactly that many crossings: concatenate actual old handle and meridional paths in the cut piece with one true disk traversal at each signed occurrence, choose distinct nearby crossing points on the real disk, and perturb away from those prescribed local crossing intervals and the fixed collars to an embedded circle by general position in dimension three. The based reading and the ordinary linking character are unchanged. Therefore the word test at each exact cost is equivalent to existence of a support with that exact physical crossing count.

## 2. A finite exact saturation for nonzero linking

Fix a maximum cost \(B\). Make a finite directed word graph with one distinguished base vertex and one subdivided based loop for each oriented letter \(x^{\pm1},y^{\pm1},z^{\pm1}\). The edge labels spell that letter's image under \(q\), with distinct interior vertices for those six based loops. Record the input letter, cost \(1\) for \(x^{\pm1}\) and \(0\) otherwise, and exponent contribution \(+1,-1\) for \(z,z^{-1}\) and \(0\) otherwise, at the first edge of its respective loop. Every based path from the base vertex to itself is an actual complete input word; no partial input is accepted there. The images of all six letters are nonempty after free reduction.

For each ordered state pair \((u,v)\) and \(0\le k\le B\) consider the set of integer \(z\)-exponents of paths from \(u\) to \(v\) of cost \(k\) whose output freely reduces to the identity. Its needed state is only “empty”, “singleton, with its exact value”, or “at least two distinct values”. These states are exact under union and addition of such sets in the following sense: a union with a multiple set is multiple; a sum with a multiple set is multiple provided the other input is nonempty, by translating two distinct integers by any one available value. In every remaining case emptiness or the unique integer can be computed directly. One can therefore store up to two genuine witness derivations in each cell, with distinct exponent values. Dropping other witnesses cannot change the existence of a nonzero value after future unions, additions or fixed integer shifts: distinguishability of two integer values is preserved by adding any fixed integer.

Seed the empty path in each \((u,u,0)\). Perform the two closure operations given by the free-cancellation grammar: concatenate two freely trivial output paths, or surround one by two edges labelled \(a,a^{-1}\), with every oriented output letter allowed. Costs add, and so do the exponents. These two operations generate every freely trivial labelled word: a complete free reduction gives a noncrossing matching of inverse letters; following the match of the first letter yields an inverse surround and the remaining matched suffix, and induction handles both. Conversely both operations preserve freely trivial output. No necessary derivation uses a cost above \(B\), since all costs are nonnegative. Each cell accepts at most two distinct witness values, so the worklist stabilizes after finitely many insertions; at stabilization it has exactly the stated three-way status for every cell by the grammar and the exact operations on those statuses. A stored witness is an actual concatenation of graph paths, and at the base-to-base cell it gives the complete signed input word and hence an actual physical circle by §1.

For each cost \(k\), the output test is positive exactly when that base-to-base cell contains a nonzero representative. A singleton is tested by its actual value, and a cell with two distinct values necessarily contains a nonzero one. In particular this is a full absence test for all words at a queried finite crossing budget, even though the lengths of the \(y,z\) portions of such words are unbounded.

## 3. Exact small pilots beyond the exponent-height obstruction

The standalone [unchanged replay](replays/poincare-r03-actual-fixed-split-support-crossing-dyck-replay.js) implements this finite worklist. It checks the output free reduction, physical crossing cost and nonzero signed exponent directly on a complete witness. For \(w\) having \(m\) reduced \(x^{\pm1}\) occurrences the uniform upper test \(B=2m\) suffices: the actual word \(z(w y w^{-1})^{-1}\), with its \(F\)-letters freely reduced, is null under \(q\), has exponent \(1\), and uses at most \(2m\) crossings. The replay gives the following exact minimum budgets for the particular actual markings listed below.

| Actual local collar word \(w\) | States in word graph | Inserted distinct cell witnesses | Least budget |
| --- | ---: | ---: | ---: |
| \(1\) | 1 | 2 | 0 |
| \(x\) | 5 | 67 | 2 |
| \(x^2\) | 9 | 284 | 4 |
| \(x^3\) | 13 | 765 | 6 |
| \(xyx^{-1}y\) | 13 | 532 | 4 |
| \((xyx^{-1}y)^2\) | 29 | 3990 | 8 |
| \((xyx^{-1}y)^3\) | 45 | 12952 | 12 |
| \((xyx^{-1}y)^4\) | 61 | 29978 | 16 |

Each of the last four actual markings has \(x\)-height zero. For each exact cheaper odd cost the base cell is empty, and for each exact cheaper even cost its only exponent is zero; the measured terminal cost has a true nonzero witness. Thus these are genuine crossing-budget obstructions missed by the scalar height. There is no formula asserted for the unmeasured words \((xyx^{-1}y)^r\) or other markings. In particular the existence of a circle detected here does not imply that it is an unknot, that a particular surgery on it returns a sphere, or that a marked restoration can be completed.
