# An actual strong genus-three thirty-contact diagram without a two-contact entry has a single unsigned shape

Let an actual strongly irreducible genus-three Heegaard splitting of a closed oriented integral homology sphere carry a supplied complete meridian diagram with exactly thirty physical contacts and no two-contact opposite entry. Up to genuine row and column names its unsigned geometric contact matrix is
\[
                         \begin{pmatrix}
                           4&4&3\\
                           4&3&3\\
                           3&3&3
                         \end{pmatrix}.
\]
Exactly one rim on either side has width nine; the other two widths on that side are ten and eleven. There is a mixed three-contact pair incident to a width-nine rim. If the actual width-nine by width-nine pair is coherent, there are two light mixed pairs in different rows and columns. This lemma does not force their complementary seams connected or their partner width at most ten.

## Proof

Every entry is at least three by the [actual monochromatic cut bound](poincare-r03-actual-strong-homology-sphere-diagrams-have-monochromatic-cut-bounds-and-an-exact-theta-equality.md) and the absence of entries of size two. Beginning with all nine threes uses twenty-seven contacts, so there are three additional contacts. The mod-two reduction of the signed unimodular matrix agrees with the entrywise unsigned parity. Begin there with the all-ones matrix \(J\) over \(\mathbb F_2\). If the three contacts are not added to three separate entries, there is just one parity toggle, making the matrix a sum of two rank-one matrices and therefore singular. Thus precisely three distinct entries increase to four.

Three parity toggles in one row or one column give the same rank obstruction. If the three toggles occupy three rows and three columns, they form a permutation matrix \(P\), and \(J+P\) kills the all-ones vector in dimension three over \(\mathbb F_2\). If they occupy two rows and three columns, the new sum of those two rows is the all-ones third row, since the two parity supports toggle once collectively in each column. This also gives singularity; transposition handles three rows and two columns. Therefore the three toggles occupy two rows and two columns, where three distinct positions are exactly the displayed \(L\) shape up to names. Its widths are explicit.

The actual signed matrix is also invertible modulo three. Its width-nine row and column consist of geometric threes, so a respective signed entry is zero modulo three exactly when those three genuine crossing signs all coincide. Neither row nor column can vanish modulo three. If their common signed entry does not vanish, the width-nine by width-nine pair itself is mixed. Otherwise each row or column must use a different, genuine mixed entry away from their common position, and those two entries are in different rows and columns.

There is no further purely signed-determinant forcing to a partner of width at most ten: the integral array
\[
 \begin{pmatrix}0&0&1\\0&1&3\\1&3&3\end{pmatrix}
\]
has determinant \(-1\) and its signs are entrywise possible for the displayed unsigned shape. Its only mixed entries incident to a width-nine rim both have opposite width eleven. This is an arithmetic control, not a claim that there exists a corresponding strong physical diagram.
