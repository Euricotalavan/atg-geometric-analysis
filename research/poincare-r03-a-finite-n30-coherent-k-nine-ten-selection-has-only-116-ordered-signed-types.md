# A finite N30 coherent-k nine/ten selection has only 116 ordered signed types

Supply an actual strongly irreducible genus-three complete meridian diagram of an integral homology sphere with finite original group, exactly thirty physical contacts and no two-contact entry. Suppose it has a genuine connected mixed \(9/10\) pair and its genuine \(9/9\) corner is coherent. Then one can select a genuine connected mixed \(9/10\) pair in this **same** diagram, and describe the genuine banks in its order, so that its normalized full signed matrix lies in a containing set of \(116\) ordered types rather than the \(166\) types of the [fixed-pair coherent sector](poincare-r03-a-finite-n30-nine-ten-comparison-without-a-connected-nine-nine-pair-has-two-marked-sign-sectors.md). This is an existence-of-a-selected-pair reduction, not a claim that every supplied connected pair has the reduced signed type. In particular it must not be used to prune a census intended to cover every fixed given pair.

Use the actual original width ordering \(11,10,9\) in both banks and choose the supplied connected pair as the \(f=(10,9)\) position, by exchanging the genuine banks if necessary. As in the cited signed-sector theorem, the actual signed normalized matrix is
\[
 M=\begin{pmatrix}a&b&c\\d&e&1\\g&h&3\end{pmatrix},
 \quad a,b,d\in\{-4,-2,0,2,4\},\quad e\in\{-3,-1,1,3\},
 \quad c,g,h\in\{1,3\},
 \quad |\det M|=1 .
\]
The tree entries \(c,f,g,h,k\) are made positive by actual rim orientations, without changing any physical positions or the width labels. The entry \(h=(9,10)\) is the other short \(9/10\) position of this same diagram.

If \(h=1\), it is mixed. It must also be genuinely connected: otherwise the [finite short singleton-octagon obstruction](poincare-r03-a-finite-thirty-contact-diagram-cannot-have-a-disconnected-short-mixed-pair-with-singleton-octagon.md) makes its true disconnected singleton a bigon, and the real separating-interval argument on its width-nine end forces the two other retained triples on that end to be mixed, including the actual \(9/9\) entry \(k\). This contradicts its coherent sign of magnitude three. Note that both widths of \(h\) are short, so the singleton theorem's scope applies. No such inference is made from a mixed \(9/11\) position.

Thus when \(h=1\), the physical original supplies **both** \(f,h\) as connected mixed short pairs. We can retain the selected \(f\), or choose this other genuine pair \(h\) and exchange the two banks in its description. With the old oriented level fixed, exchanging banks negates and transposes the intersection matrix by antisymmetry. Reverse all new row orientations to obtain precisely \(M^{\mathsf T}\); these are genuine rim orientation changes. Equivalently using the opposite level orientation after exchanging the banks gives this transpose directly. It preserves the fixed width order and the normalized positive tree entries, since \(f=h=1\). In these normalized coordinates it exchanges \(c,g\) and \(b,d\), and leaves \(a,e,k\) unchanged. The two choices are of two actually available disk pairs, not an assumption that the original splitting has a bank-exchange symmetry or that their physical phase charts are equivalent.

Select the orientation of this genuine choice so that
\[
                  c<g \quad\hbox{or}\quad c=g,\ b\le d .
\]
This is possible on each two-element transpose orbit, and it keeps its only element when the matrix is fixed by transpose. When \(h=3\) we make no additional selection or restriction.

The [exact short arithmetic replay](replays/poincare-r03-n30-coherent-k-selectable-nine-ten-signed-types-replay.js) checks the literal determinant over the displayed ordered signed domain. There are \(111\) matrices with \(h=1\), and \(55\) with \(h=3\). The former are closed under transposition, with \(11\) fixed matrices (exactly \(c=g,b=d\)); the stated selection keeps \(61=(111+11)/2\). The full containing set has \(61+55=116\) types. It enumerates no surface phase, asserts realization of none of these matrices, and makes no new finite exclusion. The reduction is safe for a search whose goal is to exclude the existence of a finite original by exhausting a genuinely selectable comparison. A larger exact fixed-pair census remains valid, and is not declared redundant for its stronger fixed-pair conclusion.