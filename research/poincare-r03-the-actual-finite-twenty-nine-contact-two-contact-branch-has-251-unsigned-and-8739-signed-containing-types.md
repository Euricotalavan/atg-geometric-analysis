# The actual finite twenty-nine-contact two-contact branch has 251 unsigned and 8739 signed containing types

Let \(Y\) be a closed oriented integral homology sphere with a finite original group and a supplied strongly irreducible genus-three complete meridian diagram of total \(29\). Suppose it has at least one actual two-contact entry. Up to the actual disk labels, their directions and bank exchange, a necessary containing register has 251 unsigned and 8,739 signed types. Of these, 158 unsigned and 3,802 signed types have a rim of width seven. This is a signed matrix prefilter, not a list of realizable diagrams or of finite groups.

## 1. Necessary physical input, then exact labelled enumeration

The actual opposite-pair strong test gives \(N_{ij}\ge2\) for the geometric contact matrix \(N\). The actual signed matrix \(M\) satisfies \(|M_{ij}|\le N_{ij}\), \(M_{ij}\equiv N_{ij}\pmod2\), and \(\det M=\pm1\). Each true entry with \(N_{ij}=2\) is mixed by the [finite coherent two-contact veto](poincare-r03-a-finite-actual-genus-three-strong-original-cannot-have-a-coherent-two-contact-pair.md), so \(M_{ij}=0\) there. These constraints apply to the same actual meridians, independently of whether the complement of a chosen true two-contact pair is connected. The [actual minimum](poincare-r03-the-finite-twenty-nine-contact-lower-bound-supplies-the-actual-old-theta-bank-minimality-hypotheses.md) also gives genuine whole cut bounds and loop-freedom, but neither is used to remove a signed type in this arithmetic register.

Distribute eleven indistinguishable increments among the nine geometric entries initially equal to two. Discard distributions with no two: there are exactly \(\binom{19}{8}-\binom{10}{8}=75537\) labelled remaining matrices. Keep those whose reduction modulo two is invertible, since it agrees with the actual \(M\) modulo two. Exactly 15,642 remain. The width-seven minimum is not an extra pruning assumption in this enumeration: every row and every column of an invertible parity matrix has an odd place, so along that meridian at least one contact count exceeds the default two. In particular this stage does not assume all rims have width at least eight or try to rule out a light rim.

Every parity-admissible \(N\) has an actual odd bijection between the three row and the three column disks, by a nonzero term in the mod-two determinant. For its containing type, enumerate all independent row and column renamings and either bank order that put an odd matching on the diagonal, and use the lexicographically least encoded tuple. Every admissible unsigned equivalence class has a nonempty set of these encodings, and equivalent inputs give the same set because the two full permutation groups and bank exchange act before the diagonal restriction. For the resulting fixed \(N\), make its three odd signed diagonal entries positive by reorienting the actual row disks, then enumerate all signed entries with their exact range, parity and two-contact zero constraints and determinant \(\pm1\).

The signed quotient includes every actual independent row-and-column permutation preserving this very \(N\), and either bank order if it preserves this same matrix after that permutation. Upon switching banks the signs may first be all negated; reorienting all row disks has exactly this effect, so it supplies the same normalized set. After any such relabelling normalize the diagonal to positive by respective row sign changes. The only remaining freedom among signs is to reverse the directions of a matched row and column together, for each of the three pairs. Reversing all three pairs simultaneously leaves \(M\) unchanged. Thus the code tries the four choices with the first pair fixed and takes the least encoded \(M\) over the exact unsigned stabilizer and those sign choices. This is a quotient by actual renaming operations, not an assertion that an odd matching is uniquely determined in a diagram.

## 2. Exact counts by actual light status and number of two-contact entries

In each table cell the pair is (unsigned types, signed types). A light diagram here means that some actual row or column sum is seven, with no prescribed chosen pair.
\[
\begin{array}{c|r|r}
\text{two-contact entries}&\text{some rim of width seven}&\text{all rims of width at least eight}\\\hline
1&(0,0)&(10,1886)\\
2&(16,1406)&(43,2504)\\
3&(71,1904)&(30,499)\\
4&(56,442)&(8,44)\\
5&(12,47)&(1,3)\\
6&(3,3)&(1,1)
\end{array}
\]
There are no other rows. In particular a possible finite diagram with exactly one actual two-contact position has no width-seven rim; this also follows because a width-seven rim has entries \(2,2,3\). Each nonempty table cell is only a necessary arithmetic class. Cyclic words, planar positions of the two systems, their paired scar rotations, physical connectedness, the existence of weak disks and the original \(\pi_1\) all remain distinct tests.

Run the [exact standalone matrix replay](poincare-r03-finite-twenty-nine-contact-two-contact-matrix-replay.js) with Node.js from the research directory. Its exported function retains the actual labelled representative arrays and all signed matrix types, not just the aggregate table.
