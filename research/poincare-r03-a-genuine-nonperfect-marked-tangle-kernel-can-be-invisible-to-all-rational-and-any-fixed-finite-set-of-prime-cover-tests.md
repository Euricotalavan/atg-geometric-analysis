# A genuine nonperfect marked tangle kernel can be invisible to all rational and any fixed finite set of prime cover tests

Supply a genuine circle-free regular marked top-cell tangle extension of an actual integral homology-sphere Heegaard diagram, with actual exterior \(W\) in the known domain ball and its true onto rose map \(q:\pi_1(W)\to F_g\), \(g\ge1\). Assume the initially marked kernel is perfect and has its genuine dual-surface hierarchy as in the [actual kernel module theorem](poincare-r03-the-actual-dual-surface-hierarchy-gives-a-square-group-ring-kernel-module-and-finite-cover-homology.md). Use the actual local null-marked Whitehead unknot and its mirror-calibrated signed reciprocal surgery from the [corrected sphere-returning local theorem](poincare-r03-every-actual-perfect-marked-tangle-kernel-admits-a-sphere-returning-null-marked-move-to-a-nonperfect-kernel.md). The true meridian reading \(u\) of the affected proper fibre is a conjugate of the actual second-bank angular relator or its inverse; it is primitive in the **abelianization** of \(F_g\) by the actual integral homology-sphere exponent matrix. No assumption that \(u\) is part of a free basis is made.

For every positive integer \(n\), the genuine sphere-returning local reciprocal move produces a marked exterior \(W_n\) with **nonperfect** marked kernel. Nevertheless every finite regular cover of \(W_n\) coming from its actual \(F_g\) quotient has exactly its expected free-quotient dimension of rational first homology. Moreover, given any fixed finite set of prime numbers, one may choose a single positive integer \(n\) so that every such finite regular cover also has exactly its expected first-homology dimension over each of those prime fields. These are actual local modifications preserving the full angular marks and known domain sphere. Thus the earlier exact general finite-witness test for perfectness cannot be replaced by rational homology tests even over all factoring regular covers, or by tests in any one fixed finite set of characteristics, even on this one genuine local family.

## 1. All finite regular rational tests vanish

In the original perfect kernel cover the actual one-component equivariant linking coefficient of the local surgery is
\[
                         L=2-u-u^{-1}
\]
by the corrected marked Whitehead theorem, in the indicated actual reciprocal sign convention (the selected \(+1\) filling makes the figure-eight local knot). The genuine modified kernel has first homology presented by
\[
                 (1+nL)=1+n(2-u-u^{-1})
                          \quad\text{over }\mathbb Z[F_g].
\]
The old perfect-kernel and actual drilled-cover hypotheses are exactly those under which that real presentation was proved. The same local theorem shows that every \(n\ne0\) makes the kernel nonperfect. One can also see it from the direct induced Alexander summand of the [actual local insertion law](poincare-r03-an-actual-local-knot-insertion-adds-an-induced-alexander-module-to-the-whole-marked-kernel.md): the local cyclic Alexander module has the nonunit polynomial \(1+n(2-x-x^{-1})\), and induction along the true cyclic subgroup on \(u\) preserves nonzero modules.

For any finite quotient \(F_g\twoheadrightarrow G\) let \(U\) be the actual regular permutation matrix of the image of \(u\) acting on the finite deck basis. It is orthogonal; its inverse is its transpose. The corresponding ordinary relation matrix is
\[
                I+n(2I-U-U^{-1})
                    =I+n(I-U)^{\mathsf T}(I-U).
\]
For \(n>0\) this is positive definite over the reals, since its quadratic form on a nonzero real vector \(v\) is
\[
                     \lVert v\rVert^2+n\lVert(I-U)v\rVert^2>0 .
\]
In particular it is invertible over \(\mathbb Q\), so this finite regular rational cokernel is zero for **every** finite quotient \(G\).

The actual covering subgroup of \(\pi_1(W_n)\) is the preimage of the finite-index normal subgroup \(N=\ker(F_g\to G)\). Its extension of the marked kernel by \(N\) splits as a group extension because \(N\) is free. Its first homology over any field is the direct sum of the appropriate coinvariants of the marked kernel's first homology and the ordinary first homology of \(N\) (this follows also directly by abelianizing the split extension). The former is exactly the indicated regular evaluated cokernel. Therefore over \(\mathbb Q\) the whole actual covered exterior has first-homology dimension
\[
                      \operatorname{rank}(N)=1+(g-1)|G|,
\]
the expected free-quotient dimension, with no extra rational classes. This result does not use a claim about homology of an unrelated cover or about unmarked peripheral words.

## 2. Avoid every prescribed finite set of prime characteristics, but retain actual torsion

Let \(S\) be any finite set of primes. Choose a positive integer \(n\) divisible by each \(p\in S\) (the empty product permits \(n=1\)). At such a prime the very same finite regular relation matrix reduces to the identity, for every finite \(G\), independently of the order of its image of \(u\). Thus all the actual factoring regular covers over \(\mathbb F_p\) again have exactly dimension \(1+(g-1)|G|\) by the same split extension. No bounded degree or particular finite quotient hypothesis is needed for these simultaneous failures to detect the nonperfect kernel.

There is still an actual two-sheeted factoring regular cover with visible integral torsion. Since \([u]\) is primitive in the true free abelianization, some character \(F_g\to C_2\) sends \(u\) to its nonidentity element; indeed a primitive integral abelian vector has an integral linear functional taking value one, and reduce it modulo two. The ordinary \(2\times2\) regular matrix of the above single relation is
\[
                 \begin{pmatrix}1+2n&-2n\\-2n&1+2n\end{pmatrix}.
\]
Its entries have greatest common divisor \(1\), and its determinant is \(1+4n>1\). Its integral cokernel is therefore exactly \(C_{1+4n}\). Splitting the actual covering extension as above gives the actual integral first homology
\[
                  \mathbb Z^{\,2g-1}\ \oplus\ C_{1+4n}.
\]
Every prime divisor of \(1+4n\) lies outside \(S\), since \(n\) is divisible by every member of \(S\); at any such prime the same actual cover has extra first homology. The marked kernel is indeed nonperfect despite all the displayed zero-defect rational tests and all tests at the arbitrarily prescribed finite set of prime characteristics.

This separates the present negative control from the earlier nontrivial **perfect** marked kernel examples: here the kernel abelianization itself is nonzero. It proves a uniform limitation of rational or fixed-characteristic cover criteria, not a limitation of the exact all-primes finite witness algorithm, and no obstruction to actually repairing a marked extension is asserted.
