# An infinite actual double-wrapped planar slope family has marked free kernels and is not Seifert

Supply any actual nonprimitive planar coherent layer of the [actual annular-cut theorem](poincare-r03-a-nonprimitive-actual-planar-coherent-layer-has-a-marked-annular-cut-with-a-genuine-lens-filling.md) with the genuine marks
\[
                   j=12m-1,\qquad k=4,\qquad r=3,\qquad m\ge1 .
\]
This is a family of supplied marks, not an assertion that any of these diagrams must occur. The two true directions are both wrapped for the [actual no-wrap test](poincare-r03-a-nonwrapping-planar-track-block-gives-an-actual-two-cone-layer-and-a-regular-lens-dual.md). The actual cut piece \(S=U[a]\) fibres over the circle with a connected one-boundary fibre of genus \(6m-4\) and is not Seifert fibred. Its marked primitive Alexander polynomial, with the sign and Laurent shift fixed by constant coefficient one and lowest exponent zero, is
\[
\begin{split}
P_m(T)={}&\sum_{i=0}^{3m-2}T^{4i}
        -\sum_{i=0}^{m-2}T^{1+4i}
        -\sum_{i=0}^{m-1}T^{4m-2+4i}
        -\sum_{i=0}^{m-2}T^{8m-1+4i}.
\end{split}
\]
Empty sums are zero. The true fibration kernel and its shift presentation are explicit below. In the first case \(m=1\) this recovers the actual \(j=11\) polynomial and fibration. There is no claim of a torus decomposition, finite-filling classification, or original-core placement for \(m>1\).

## 1. Actual word, extremal indices and the genuine fibre

The inverse step for \(r=3\) modulo \(j\) is \(4m\). Its normalized absolute value is \(4m\), while the [genuine reciprocal chart](poincare-r03-the-two-actual-planar-ribbons-of-a-coherent-layer-have-reciprocal-marked-blocks.md) has smaller block \(4m+1\) (the two genuine residues of \(4\cdot4m\) up to sign give the block sizes \(4m+1,8m-2\)), and reciprocal inverse step \(3\). Thus both no-wrap left sides, \((4-1)(4m)\) and \((4m+1-1)3\), equal \(12m=j+1\) and fail the required strict bound. The actual normalized \(3\not\equiv\pm4\bmod j\) and neither chart has a singleton, so this family is outside the primitive sector.

Translate the real cyclic angular labels so that the block of four extra annular factors is \(0,1,2,3\). By the [genuine track-word proof](poincare-r03-a-nonsingleton-planar-coherent-ribbon-has-a-genuine-once-dual-disk-exactly-at-two-marked-successor-residues.md#1-the-positive-primitive-word-uses-the-actual-two-track-blocks), its four chronological appearances are \(0,1,4m,8m\), not guessed positions in a word of those exponents. Specifically they are the images of \(0,1,2,3\) times the inverse \(4m\) of the actual successor; \(12m\equiv1\bmod j\). Applying the real track closures \(x,xf\), the actual cyclic attaching word is thus
\[
                  w=xf\,xf\,x^{4m-1}f\,x^{4m}f\,x^{4m-2}.
\]
The sum of the \(x\)-exponents is \(12m-1\), and all four annular traversals read the same chosen oriented \(f\). The actual primitive character \(\phi\) sends \(x\) to \(4\) and \(f\) to \(-(12m-1)\).

Use the algebraic Nielsen basis \(t=x^{3m}f,\ y=x t^{-4}\), where \(\phi(t)=1,\phi(y)=0\), and put \(y_i=t^iyt^{-i}\). Write \(A=3m-1\). Substitute \(f=x^{-3m}t\), without commuting letters, to get exactly
\[
                w=x^{-A}t\,x^{-A}t\,x^{m-1}t\,x^mt\,x^{4m-2}.
\]
Substitute \(x=yt^4\). The first \(x^{-A}\)-block reads the inverse \(y\)-letters at indices \(-4,-8,\ldots,-4A\), and the second reads inverse letters at \(-4A-3,-4A-7,\ldots,-8A+1\). The positive blocks have successive starting indices \(-8A+2,\ -8A+3+4(m-1),\ -8A+8m\), step four, and lengths \(m-1,m,4m-2\), respectively. The final \(t\)-exponent is zero. Since \(4m-2\ge A\), the last \(A\) letters of the last block cancel cyclically with the first \(A\) inverse letters: their indices at the end are \(-4A,\ldots,-8,-4\). Exactly \(m-1\) letters remain in that last block. Now shift all indices by \(8A-1\), conjugating the relator by that power of \(t\). The reduced inverse block has indices \(0,4,\ldots,12m-8\) (in descending order in the word); the three positive blocks have indices
\[
      1+4i\ (0\le i<m-1),\qquad
      4m-2+4i\ (0\le i<m),\qquad
      8m-1+4i\ (0\le i<m-1).
\]
These progressions have respective residues \(1,2,3\) modulo four, so there are no further inverse cancellations. Every positive index is strictly between \(0\) and \(12m-8\); both extremal inverse letters occur exactly once, including when \(m=1\) and both side blocks are empty. For \(m=2\) the inverse indices are \(0,4,8,12,16\) and the positive indices are \(1,6,10,15\), keeping the first and last distinct.

Reidemeister–Schreier rewriting gives this one relator and every integer translate on the actual kernel generators \(y_i\). Let \(D=12m-8\). The first \(D\) generators \(y_0,\ldots,y_{D-1}\) freely generate the actual kernel: successively solve the highest-index single letter from the relation for each \(y_i\) with \(i\ge D\), then the lowest-index single letter from the relation for each \(i<0\). Conversely these recursions define all generators in the free group on the indicated first \(D\), and satisfy each translated relation, giving an actual inverse. In the abelianization the signed relation is the negative inverse sum plus the three positive sums above. The shift by \(t\) therefore has the displayed monic characteristic polynomial \(P_m\) on this cyclic Alexander module (the inverse convention changes only its Laurent unit). There is no normalization ambiguity in the displayed formula.

The actual \(S\) is irreducible by the real handle-addition argument in the annular-cut theorem. Apply [Stallings, original *On Fibering Certain 3-Manifolds*, Theorem 2, printed p. 95](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/stallfib.pdf#page=1) to this actual finitely generated free kernel, which is not of order two. This is the irreducible version explicitly not using Poincaré. The supplied actual primitive boundary degree map is onto: the actual regular annular slope and section have coefficients \(j,m_s\) in \(H_1(S)=\mathbb Z\) with \(\gcd(j,m_s)=1\). Thus the single boundary torus corresponds to an orbit of one actual boundary component of the bundle fibre (the restriction of the bundle character to the torus has index equal to that orbit size). The actual oriented connected fibre has rank \(D\) free fundamental group and one boundary; its genus is \(D/2=6m-4\).

## 2. Exact exclusion of a Seifert description

For \(m=1\) this is the [actual centreless \(j=11\) calculation](poincare-r03-the-first-actual-double-wrapped-planar-layer-has-a-trefoil-root-amalgam-and-a-genus-two-fibration.md). For \(m\ge2\), suppose the actual \(S\) were Seifert. A nonorientable base gives the fibre inversion relation \(2h=0\) in \(H_1(S)\), in addition to the genuine \(n_i x_i+\nu_i h=0\) at the actual exceptional fibres. Eliminate the one boundary section by the real base relation. The crosscap variables are free and the remaining finite summand on the fibre and cone sections has determinant \(2\prod n_i>1\). Thus \(H_1(S)=\mathbb Z\) rules out this base. With orientable base the first homology rank is \(2g_{\mathrm{base}}+1\), using that same elimination with the oriented handle variables; it follows that the base is a disk. There are at least two cone points, since zero or one gives an actual solid torus, contrary to the already genuine boundary injection. The cone orders \(n_i\) are pairwise coprime: killing the central actual regular fibre gives the free product of their cyclic groups, whose abelianization must be cyclic as a quotient of the given \(H_1(S)\).

Put \(N_f=\prod_i n_i\). The same actual fibre-quotient and cyclic-cover chain calculation as in the [marked Seifert branch proof, §1](poincare-r03-a-genuine-charge-two-instanton-minimal-seifert-branch-is-a-trefoil-exterior-with-a-two-surgery-comparison.md#1-the-supplied-seifert-base-is-forced-by-the-actual-alexander-polynomial) gives
\[
              \Delta_{\rm Sf}(T) \doteq
              \frac{(1-T)(1-T^{N_f})^{r_f-1}}
                   {\prod_i(1-T^{N_f/n_i})},
\]
where \(r_f\ge2\) is the number of actual cone points. To recall the computation, the primitive degree on the true fibre is \(N_f\), so the infinite cyclic kernel is identified with the kernel of the map from \(*_i C_{n_i}\) onto \(C_{N_f}\) induced by the actual degree modulo \(N_f\); every actual finite factor embeds there. Its finite quotient Bass–Serre tree graph has \(N_f\) central vertices and \(N_f/n_i\) vertices of type \(i\), with \(N_f\) edges of each type. The determinant of its deck action on \(H_1\) is the edge determinant divided by the vertex determinant, multiplied by the trivial \(H_0\) factor. This gives exactly the displayed normalization.

In the actual \(P_m\) for \(m\ge2\), the initial coefficients are \(1-T+T^4\) through degree \(4\). In the Seifert expression, the first positive coefficient after the initial \(1-T\) is at \(T^{\min_i(N_f/n_i)}\): expand the denominator at zero, and the numerator correction starts at degree \(N_f\) strictly beyond that first minimum. Thus \(\min_i(N_f/n_i)=4\). With at least three pairwise coprime actual cones this complementary product is at least \(2\cdot3=6\), impossible. With exactly two cone orders the smaller must be four. If the other is \(q\), the Seifert polynomial degree is \(3(q-1)\), but the actual degree \(12m-8\) is not divisible by three. This also is impossible. Therefore no supplied actual \(S\) in this infinite family is Seifert fibred. No conclusion here distinguishes a genuinely toroidal piece from a hyperbolic one beyond the separately proved \(m=1\) topology.
