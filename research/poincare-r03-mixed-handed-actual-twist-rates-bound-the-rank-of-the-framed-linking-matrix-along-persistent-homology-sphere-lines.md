# Mixed-handed actual twist rates bound the rank of the framed linking matrix along persistent homology-sphere lines

Keep a genuine multitwist line on an actual Heegaard level as in the [surface-framing and same-handed test](poincare-r03-a-persistent-actual-same-handed-multitwist-of-integral-homology-spheres-has-zero-framed-linking-matrix.md). The base actual member is an integral homology sphere. Use the true disjoint link of the active twist curves on its level and its actual integral framed linking matrix \(G=U^{\mathsf T}V\) up to one common sign, in the signed complementary meridian coordinates. Write \(K=\operatorname{diag}(k_i)\) for the actual nonzero active rates, in one common handedness convention. There are \(p\) positive and \(q\) negative rates; delete zero rates before counting them. If infinitely many actual members of this line are integral homology spheres, then
\[
           \operatorname{rank}_{\mathbb Q}G\le 2\min(p,q),\qquad
                         (KG)^{\,2\min(p,q)+1}=0 .
\]
In fact the real Jordan chain lengths \(\ell_j\) of \(KG\) satisfy
\(\sum_j\lfloor\ell_j/2\rfloor\le\min(p,q)\). When there is just one handedness this again gives \(G=0\). The rank and index bounds in mixed handedness are necessary restrictions, not a claim that the remaining matrices all occur or that these bounds alone suffice for homology-sphere persistence.

## 1. The true linking form and its indefinite symmetry

By the exact determinant identity of the preceding actual test, infinite integral homology-sphere members imply that the true \(N=KG\) is nilpotent. This step uses the actual change of the second-bank meridians by the supplied real twists and the chosen actual integral homology-sphere base; it is not an assumption about a generic affine matrix family. The common sign of the framing convention has no effect on nilpotence.

On the real vector space indexed by the active linked circles use the nondegenerate symmetric bilinear form
\[
                             d(x,y)=x^{\mathsf T}K^{-1}y .
\]
Its signature has \(p\) positive and \(q\) negative directions. The actual disjointness of the curves made \(G\) symmetric, and hence \(N\) is self-adjoint for \(d\):
\[
                   d(Nx,y)=x^{\mathsf T}G y=d(x,Ny).
\]
No positive definiteness of this form is assumed. If there are no active rates, the corresponding empty matrix and assertions are vacuous.

## 2. Orthogonal nilpotent chains and the exact bound

For completeness, decompose any such self-adjoint nilpotent operator by induction on the real dimension. Let \(\ell\) be the maximal nonzero chain length, so \(N^\ell=0\) and \(N^{\ell-1}\ne0\) on the current nonzero space. The form \(d(x,N^{\ell-1}y)\) is nonzero and symmetric, by nondegeneracy and self-adjointness. By polarization choose a vector \(x\) with \(a=d(x,N^{\ell-1}x)\ne0\). Its chain
\[
                          x,Nx,\ldots,N^{\ell-1}x
\]
is independent: applying a suitable high power of \(N\) to the first nonzero coefficient of a putative relation isolates the nonzero \(N^{\ell-1}x\). The restricted Gram matrix has entries \(d(N^i x,N^j x)=d(x,N^{i+j}x)\). It has the same nonzero \(a\) on the antidiagonal \(i+j=\ell-1\) and zero entries for \(i+j\ge\ell\). Reversing its columns makes a triangular matrix with nonzero diagonal, so this chain block is nondegenerate. The block is \(N\)-invariant, and its \(d\)-orthogonal complement is \(N\)-invariant by self-adjointness. Induction yields an orthogonal decomposition into actual cyclic chains, which are Jordan blocks for \(N\). For the zero operator this gives chains of length one.

In a chain block of length \(\ell\), its last \(\lfloor\ell/2\rfloor\) vectors span a totally isotropic subspace: both indices are at least \(\lceil\ell/2\rceil\), so their sum is at least \(\ell\), where the Gram entries vanish. A totally isotropic subspace of a nondegenerate real form has dimension at most either index, by injecting it into each of the positive and negative parts. Therefore this block consumes at least \(\lfloor\ell/2\rfloor\) positive **and** negative directions. Summing over the orthogonal blocks gives the claimed chain inequality. The rank of \(N\) on each block is \(\ell-1\le 2\lfloor\ell/2\rfloor\), so the total rank is at most \(2\min(p,q)\). The largest \(\ell\) is at most \(2\min(p,q)+1\), giving the asserted power zero. Since \(K\) is invertible on the actual active indices, \(\operatorname{rank}G=\operatorname{rank}N\); the rational and real ranks are equal for the integral matrix.

This is a joint restriction on the true signed rates and the genuine framed link on one supplied twist line. It makes no assertion about arbitrary diagrams, arbitrary contact counts, or classification of the original groups that survive these necessary arithmetic conditions.
