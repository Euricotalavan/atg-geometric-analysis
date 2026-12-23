# Actual carrier genus bounds a shifted square and the marked matrix commutators

Use the genuine surface and onto joint Heegaard setting of the [connected-complement tensor support theorem](poincare-r03-global-connected-complement-carriers-have-an-exact-mixed-tensor-support-obstruction.md). Use its normalized integral coinvariant matrices \(Z=M^{\mathsf T}U\) modulo \(\mathbb Z I_g\). Suppose a class is carried by an actual essential compact connected subsurface \(S\) of genus \(p\), with \(b\ge1\) boundary circles and connected complement. Then there is one integer \(n\) for which the **same** supported matrix \(Z-nI_g\) satisfies
\[
       \operatorname{rank}_{\mathbb Q}(Z-nI_g)\le
                  \left\lfloor\frac{2p+b-1}{2}\right\rfloor,
       \qquad
       \operatorname{rank}_{\mathbb Q}\big((Z-nI_g)^2\big)\le p.
\]
In particular \(n\) is an eigenvalue of \(Z\) of algebraic multiplicity at least \(g-p\) when \(p<g\). Also, if two classes are carried by that **same actual \(S\)**, their normalized commutator has rank at most \(2p\), a condition not requiring any choice of scalar shifts from the two displayed classes. These are necessary restrictions, not a procedure to find a subsurface realizing the support.

## 1. Actual restricted intersection and rank of a product of lifts

Let \(W\) be \(H_1(S)\) in its primitive actual joint marking, with pure-coordinate sublattices \(W_A,W_B\). The tensor theorem supplies for every carried class a lift \(T=M^{\mathsf T} U_S\), with \(U_S\in W_A\otimes W_B\), representing its global coinvariant. Thus \(T=Z-nI_g\) for some integer \(n\). It has rank at most the smaller of the two pure ranks, hence at most \(\lfloor(2p+b-1)/2\rfloor\) since \(W_A\oplus W_B\subset W\) and the rank of the actual \(H_1(S)\) is \(2p+b-1\).

In the tensor bases, a matrix \(U_S\) maps \(H_B^*\) to \(W_A\) by first evaluating on \(W_B\); the normalization then puts its image in \(\mathcal A=M^{\mathsf T}W_A\subset H_B^*\). In particular every normalized lift factors as
\[
     H_B^*\xrightarrow{\;\operatorname{ev}_{W_B}\;}W_B^*
           \xrightarrow{\;T_*\;}\mathcal A
\]
over \(\mathbb Q\). For two lifts \(T,T'\) supplied by this actual \(S\), the middle map in their composition is the restriction \(\mathcal A\to W_B^*\) of evaluation. Its matrix is the genuine signed cross pairing \(W_A\times W_B\to\mathbb Z\), by the very meaning of \(M^{\mathsf T}\). Both \(W_A,W_B\) are isotropic for the original intersection form, being contained in its two actual handlebody Lagrangians. The alternating form on \(W_A\oplus W_B\) therefore has matrix with off-diagonal blocks this cross pairing and its negative transpose, of rank twice the cross rank. The actual surface form on \(W=H_1(S)\) has rank \(2p\) (its boundary classes are the radical), so the cross rank is at most \(p\). This proves \(\operatorname{rank}(TT')\le p\) for every two such lifts, including \(T'=T\). In particular \(\ker (Z-nI_g)^2\) has dimension at least \(g-p\), giving the stated lower bound on the algebraic multiplicity of \(n\), since the kernel of the square belongs to the generalized zero eigenspace.

For two carried matrices \(Z,Z'\), their supported lifts differ by possible different integer scalars from \(Z,Z'\), but these scalar terms disappear in the commutator. Therefore
\[
      \operatorname{rank}(ZZ'-Z'Z)=\operatorname{rank}(TT'-T'T)
                   \le \operatorname{rank}(TT')+\operatorname{rank}(T'T)\le2p.
\]
This is an actual genus lower bound from the [marked equivariant leading form](poincare-r03-global-marked-equivariant-intersection-has-leading-matrix-commutator.md), not merely an absence of disjointness. Both arguments used lifts furnished by the same connected-complement carrier. If a planar connected-complement \(S\) is supplied, they specialize to its whole supported submodule having pairwise zero products.

## 2. Actual class-specific consequences without a converse

The integral normalized matrices below give genuine coinvariant classes: take the fixed based products of actual native cuff commutators with exponents the entries of \(M^{-{\mathsf T}}Z\), as in [the actual spectral filling examples](poincare-r03-global-no-integral-eigenvalue-forces-actual-filling-kernel-classes.md), §2. The products need not be embedded.

* If \(Z\) is diagonal with \(g\) different integral entries, \(\operatorname{rank}((Z-nI_g)^2)\ge g-1\) for every integral \(n\). Thus any proper connected-complement carrier of that particular class must have genus at least \(g-1\), even though \(Z\) has integral eigenvalues. For one nilpotent Jordan block of size \(g\) the corresponding lower bound is \(g-2\): a nonzero integral shift is invertible, and at zero the square has rank \(g-2\).
* Take \(Z=\operatorname{diag}(0,1,\ldots,g-1)\) and \(Z'\) the cyclic permutation matrix on the same actual \(g\) coordinates. Their commutator is a signed and integer-weighted permutation matrix: on each coordinate its single weight is the difference of the two distinct diagonal entries at the ends of that actual permutation step. None of those weights is zero, so its rank is \(g\). The two supplied actual classes cannot share a connected-complement carrier of genus less than \(\lceil g/2\rceil\), irrespective of their separate choices of scalar representatives.

The statements exclude specific low-genus carriers; neither a sharply matching carrier nor a weak reduction is asserted.