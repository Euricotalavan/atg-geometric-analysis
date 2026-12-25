# The actual isolated-involution native exterior has an exact all-length fibering test from its attaching word

Supply the genuine isolated orientation-reversing survivor with its [actual native Klein-bottle exterior \(M\) and orientation double \(E\)](poincare-r03-the-actual-isolated-involution-survivor-gives-a-marked-klein-bottle-exterior-and-two-equivariant-filling-slopes.md). Assume the supplied original \(Q\) is irreducible and nonstandard, so its native \(E\) is irreducible with injected boundary by the [actual native topology theorem](poincare-r03-the-actual-isolated-involution-native-exterior-is-irreducible-over-an-irreducible-original-and-compression-forces-an-opposite-double.md). Keep the genuine one-relator presentation
\[
        \pi_1(M)=\langle x,y\mid v\rangle,\qquad
        \phi_M(x)=1,\quad \phi_M(y)=0.
\]
Here the free coordinates have been normalized by integral Nielsen operations on the genuine quotient group, then the actual attaching word has been cyclically reduced. They need not be prescribed meridian-disk positions or the original physical basis. The actual \(\phi_M\) is primitive, its mod-two reduction is the orientation character, and its actual restriction to \(\pi_1(E)\) is twice the true primitive meridional character of \(E\).

Write \(v\) around its cyclic word. At each \(y^{\epsilon}\) contact in this word, record the integer height \(h\) (the signed sum of the preceding \(x\)-letters) and the sign \(\epsilon=\pm1\). Let \(m\) and \(n\) be respectively the least and greatest of these heights. Count **occurrences** at those heights, not distinct letters or the algebraically cancelled coefficient. Then the following is an exact test, with no bound on the word length:
\[
 \boxed{\ E\text{ fibres over the circle}
 \ \Longleftrightarrow\
 \text{each of the heights }m,n\text{ occurs at exactly one }y^{\pm1}
 \text{ letter of the cyclic word}. \ }
\]
When this holds \(M\) also fibres in its actual \(\phi_M\), the native fibre in \(E\) is orientable of genus \(g=(n-m)/2\ge1\) with precisely one true preferred-longitude boundary, and the degree-one shift of \(M\) on its fibre homology is the integral companion matrix of the monic polynomial
\[
       P(t)=\epsilon_n\sum_{y^\epsilon\text{ at }h}
                         \epsilon\,t^{h-m},
\]
where \(\epsilon_n\) is the sign of the unique occurrence at height \(n\). Its degree is \(2g\), and it satisfies
\[
             t^{2g}P(-t^{-1})=(-1)^gP(t),
             \qquad
             P(-1)=(-1)^gP(1).
\]
The actual native monodromy on homology is the square of the degree-one shift, up to the choice of deck direction. This is a geometric fibering and genus test in the actual native chart, not an assertion that every abstract one-relator presentation is this exterior.

## 1. Brown's genuine finite-generation criterion in the specified degree

The quotient bank is free of rank two prior to attaching its true \(\beta\)-rim. Its actual attaching word has primitive nonzero signed abelian row, because the [marked square-rim quotient](poincare-r03-the-actual-isolated-involution-quotient-has-a-marked-two-handle-presentation-with-one-geometric-square-rim.md) has a unimodular pair of signed rows. The presentation after attaching only that rim is the genuine \(\pi_1(M)\). Integral elementary changes of a free basis realize the Euclidean algorithm on the primitive degree, so the displayed \(x,y\) can be chosen with degrees \(1,0\); the signed exponent sum of \(y\) in \(v\) is then \(\pm1\), and that of \(x\) is zero. Thus there is a nonempty finite sequence of \(y^{\pm1}\)-occurrences in the cyclically reduced relator. Changing cyclic start adds a common constant to all recorded heights and permutes the sequence.

Use [K. S. Brown, *Trees, valuations, and the Bieri–Neumann–Strebel invariant*, Corollary 3.2 and Theorem 4.2, printed pp.488–489, 491](https://pi.math.cornell.edu/~kbrown/scan/1987.0090.pdf#page=13). The latter theorem applies to a nontrivial cyclically reduced relator on two generators and an arbitrary nonzero character, not its later rank-two abelianization specialization. For the present normalized degree its sequence of valuations is infinite on \(x^{\pm1}\)-letters and equals the negative height on the \(y^{\pm1}\)-letters, because \(\phi_M(y)=0\). Its prescribed absence of a repeated minimum is exactly the uniqueness of the greatest recorded \(y\)-height. Applying the same theorem to \(-\phi_M\) gives the uniqueness of the least height. Brown's corollary therefore identifies the two unique-height conditions with finite generation of the actual kernel \(K=\ker\phi_M\). This does not replace the height-occurrence condition by mere monicity of an abelianized polynomial.

The actual orientation double subgroup is \(\phi_M^{-1}(2\mathbb Z)\). Its primitive degree \(\phi_M/2\) has exactly the same kernel \(K\). Thus if the genuine \(E\) fibres, its primitive degree has a finitely generated surface group kernel; conversely the height criterion is precisely finite generation of this very kernel. We next identify that kernel and its geometric fibre.

## 2. The true cyclic relation, genus, and the orientation-reversing shift

Use Reidemeister–Schreier for the actual quotient by \(\phi_M\), with \(y_i=x^iyx^{-i}\). A letter \(y^\epsilon\) at height \(h\) gives \(y_h^\epsilon\). The resulting relation and all its integer shifts are the actual presentation of \(K\). The least index is \(m\), the greatest \(n\), and each appears once in the relator when the test holds. Translate indices so the least is zero and the greatest is \(N=n-m\). If \(N=0\), the actual relator has just one \(y^{\pm1}\) occurrence, and after cyclic reduction must be \(y^{\pm1}\), since its signed \(x\)-sum is zero. This would make \(\pi_1(M)=\mathbb Z\) and the actual orientation double cyclic, contrary to its injected torus boundary. Hence \(N>0\).

For \(N>0\) the shifted relations solve uniquely in succession for \(y_N,y_{N+1},\ldots\) in terms of the previous \(N\) generators, using the sole greatest-index occurrence. They also solve uniquely in succession for \(y_{-1},y_{-2},\ldots\) in terms of the subsequent \(N\) generators, using the sole least-index occurrence. Define these words recursively in a free group on \(y_0,\ldots,y_{N-1}\); every translated relation then holds by one of the defining recursions. The resulting homomorphism from the presented kernel is inverse to the map from that free group, since the defining recursions express every presented generator in those \(N\) base generators. This proves \(K=F_N\) exactly, not only an upper bound on its rank.

The actual \(E\) is compact and irreducible, and this free kernel is finitely generated and not \(C_2\). Apply [Stallings, *On Fibering Certain 3-Manifolds*, Theorem 2, printed p.95](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/stallfib.pdf#page=1) to its actual primitive degree. The genuine bundle has connected orientable fibre (the total space and base are orientable) and precisely one boundary component, because its actual one torus boundary has degree image all of \(\mathbb Z\) under the true meridional character. The single geometric fibre boundary is the kernel slope on that torus, namely the actual preferred longitude. Thus \(N=2g\) and \(g\ge1\).

The actual \(M\) is irreducible as well: any embedded sphere in it has two disjoint lifted spheres in the irreducible \(E\), each bounding a unique ball because \(E\) has a torus boundary. Those balls are disjoint or nested, and strict nesting is impossible since the deck map exchanges the two balls. Their disjoint projected ball bounds the original sphere. The same Stallings theorem applies to \(M\), with no orientability requirement. Its fibre is orientable because \(\phi_M\bmod2\) is the true orientation character and hence trivial on the fibre group. On its single Klein-bottle boundary the degree is onto (the actual Möbius core has degree one), so it too has a single boundary curve. Its monodromy reverses orientation, since the total space is nonorientable and the base circle oriented. The actual \(E\) is the pullback of this genuine bundle along the two-fold cover of its base circle, by the exact identification of the orientation character. Thus the true squared shift is its monodromy.

In the free kernel basis \(y_0,\ldots,y_{2g-1}\), abelianization of the actual relation has integer coefficients \(d_i=\sum_{h-m=i}\epsilon\), with \(d_0,d_{2g}\in\{-1,1\}\). Conjugation by \(x\) shifts each of the first \(2g-1\) generators to the next, and expresses the last image by the exact abelian relation. This gives the companion matrix \(A\) of \(P(t)=d_{2g}\sum_i d_i t^i\). Up to inverse convention it is the orientation-reversing monodromy of the actual \(M\). Its integral fibre homology carries the ordinary nondegenerate symplectic intersection form \(J\), because the orientable fibre has exactly one boundary. Hence \(A^TJA=-J\), so \(A^{-1}\) is conjugate to \(-A^T\); moreover \(\det A=(-1)^g\), by its action on the top exterior power of this symplectic form. Consequently, as Laurent polynomials,
\[
 t^{2g}P(-t^{-1})
    =\det(I+tA)
    =\det(A)\det(tI+A^{-1})
    =(-1)^gP(t).
\]
Set \(t=1\) for the second displayed identity. The signs and powers here use the genuine orientation-reversing quotient bundle, not an unmarked choice of a complex square root of the original Alexander polynomial. This is compatible with the [integral Fox norm](poincare-r03-the-actual-isolated-involution-klein-bottle-exterior-has-an-integral-fox-norm-and-sum-of-two-squares-determinant.md) and additionally distinguishes an actual fibre from a merely monic Alexander polynomial.