# A nontrivial perfect marked tangle kernel has a simple-group witness in a regular factoring cover

Supply the genuine circle-free marked top-cell tangle exterior \(W\) of an actual integral homology-sphere Heegaard presentation, its true epimorphism
\[
 q:G=\pi_1(W)\twoheadrightarrow F_g,\qquad K=\ker q,
\]
and the supplied actual dual-surface hierarchy of the [square kernel module theorem](poincare-r03-the-actual-dual-surface-hierarchy-gives-a-square-group-ring-kernel-module-and-finite-cover-homology.md). For \(U\le F_g\) of finite index, the actual corresponding factoring cover of \(W\) has group \(q^{-1}(U)\) with the same genuine restriction onto \(U\).

The following are equivalent:
1. \(K\) is perfect.
2. Every finite abelian quotient of every actual finite regular \(q\)-factoring cover factors through the indicated free quotient \(U\).
3. Every finite solvable quotient of every such cover factors through that indicated \(U\).

It would be enough in condition 2 to test quotients onto prime-order cyclic groups.

If \(K\) is perfect but nontrivial, then there nevertheless exists an actual finite **regular \(q\)-factoring cover** \(W_U\) and a genuine epimorphism from its fundamental group onto some finite nonabelian simple group \(S\), whose restriction to the same kernel \(K\) is onto \(S\). In particular it does not factor through \(U\). There also exists an actual finite connected cover that is **not** a \(q\)-factoring cover, in which the first homology modulo a prime has dimension strictly larger than the rank of its actual free \(q\)-image. These witnesses are allowed to depend on the supplied \(W\) and marked \(q\). No universal fixed simple group or degree bound is asserted.

## 1. Solvable factorization exactly detects perfectness, not triviality

If \(K\) is perfect, its image under any homomorphism is perfect: a homomorphism sends the commutator subgroup onto the commutator subgroup of the image. A solvable group has no nontrivial perfect subgroup, since its subgroups are solvable and a perfect solvable group has zero derived series only when it is trivial. Therefore every homomorphism from \(q^{-1}(U)\), which contains this same \(K\), into a solvable group kills \(K\), and factors through the actual \(U=q(q^{-1}(U))\). This direction holds even without normality of \(U\) or finiteness of the solvable group.

For the converse use the [actual perfectness decision theorem](poincare-r03-perfectness-of-the-actual-marked-tangle-kernel-is-decidable-by-a-finite-cover-or-an-integral-inverse.md). Its exact module and finite regular action proof shows that if \(K\) is not perfect, there is a normal finite-index \(U\lhd F_g\) and a prime \(p\) for which the actual factoring cover group \(H=q^{-1}(U)\) has
\[
 \dim_{\mathbb F_p}H_1(H;\mathbb F_p)
       > \operatorname{rank}(U)=1+(g-1)[F_g:U].
\]
The actual surjection \(H\to U\) induces injective pullback on homomorphisms to the additive field \(\mathbb F_p\). Their factoring subspace has dimension exactly \(\operatorname{rank}(U)\), because \(U\) is free of that Schreier rank. The displayed strict inequality thus gives a genuine homomorphism \(H\to C_p\) outside that subspace, which necessarily is onto and does not kill \(K\). So already finite cyclic prime-order factorization for all actual regular factoring covers forces perfectness. This proves the equivalence.

## 2. A genuine nonabelian simple witness in one regular factoring cover

For this actual \(W\), \(G\) is residually finite by the [actual finite exterior witness theorem, §1](poincare-r03-an-actual-circle-free-top-cell-tangle-has-a-finite-witness-or-an-exact-handlebody-certificate.md#1-an-actual-link-exterior-retracts-to-the-actual-tangle-exterior). Recall the geometric scope: doubling the actual proper tangle along the known domain ball boundary gives a real link exterior in the independently known sphere with a folding retraction onto \(W\). Split factors are handled by actual spheres and free products, unknot factors by the genuine solid torus, and nonsplit nontrivial pieces by irreducibility, boundary-injected torus doubles and the cited pre-Perelman Haken residual-finiteness theorem. The actual \(G\) embeds in that residually finite group. This does not use an unknown simply connected original as a recognized sphere.

Suppose \(1\ne K=[K,K]\). Choose an element of \(K\) different from the identity. Residual finiteness gives a finite quotient \(\pi:G\twoheadrightarrow Q\) detecting it (replace a finite target by the actual image). Put \(N=\pi(K)\). The subgroup \(N\) is nontrivial, finite, normal in \(Q\), and perfect, because \(K\) was normal and perfect. Set
\[
 H=\pi^{-1}(N),\qquad U=q(H).
\]
Then \(H\) is normal and finite-index in \(G\), contains \(K\), and is exactly \(q^{-1}(U)\): if \(q(g)\in U\), choose \(h\in H\) with that same image, so \(h^{-1}g\in K\subset H\). Its quotient \(U\) is normal in \(F_g\), and \(F_g/U\cong G/H\cong Q/N\). Thus \(H\) is precisely the actual regular \(q\)-factoring cover group for this finite-index normal \(U\), with degree \([Q:N]\). No covering condition is inferred from an abstract equality of ranks.

Choose a maximal proper normal subgroup \(N_0\lhd N\), which exists in the nontrivial finite group \(N\). The group \(S=N/N_0\) is nontrivial finite simple and perfect, so it is nonabelian: an abelian perfect group would be trivial. The composite
\[
 H\xrightarrow{\ \pi|_H\ }N\twoheadrightarrow S
\]
is an epimorphism, and its restriction to \(K\) is onto as well because \(\pi(K)=N\). This is the required genuine finite nonabelian simple quotient of an actual regular factoring cover. It need not extend to a map of the whole \(G\) or of the whole \(Q\): only \(N_0\lhd N\) was chosen, and no assertion that it is normal in \(Q\) is made. It certainly cannot factor through the actual \(U\).

Everything here is an existence statement for a witness on the supplied exterior. If one wishes to find it, enumerate finite quotient assignments of a finite presentation of \(G\) until some prescribed normal generator of the actual nontrivial \(K\) survives, using the previous finite-witness theorem's normal generators. Finite group operations compute \(N\) and then a maximal normal subgroup in \(N\); all such operations are exact on the resulting finite group. There is no claim of a uniform quotient size or universal particular simple group.

## 3. A first-homology witness after leaving the factoring covers

From the same detected finite \(N\), choose a subgroup \(C_p\le N\) of prime order \(p\) by Cauchy's theorem. It is proper in \(N\), since \(N\) is nontrivial perfect and cannot itself be cyclic. Let \(H'=\pi^{-1}(C_p)\), an actual finite-index subgroup of \(G\) and thus a true connected finite cover group for \(W\), of degree \([Q:C_p]\). In general it is not normal. It is not a \(q\)-factoring cover: \(K\) is not contained in \(H'\), because \(\pi(K)=N\) strictly contains \(C_p\).

Nonetheless \(q(H')=U\), for the same normal finite-index \(U=q(H)\) of §2. Indeed for \(h\in H\) and any \(c\in C_p\) there is \(k\in K\) with \(\pi(k)=\pi(h)^{-1}c\), since \(\pi(h)\in N\) and \(\pi(K)=N\). Then \(hk\in H'\) has the same \(q\)-image as \(h\). The opposite containment follows from \(H'\subset H\). Also
\[
 \pi(K\cap H')=C_p,
\]
because each \(c\in C_p\subset N\) has a preimage in \(K\), and any such preimage lies in \(H'\).

The restricted group extension \(1\to K\cap H'\to H'\to U\to1\) splits: choose arbitrary lifts in \(H'\) of a genuine free basis of \(U\), and freeness makes this a section of the indicated map. Its abelianization is the direct sum of \(U^{\rm ab}\) and the \(U\)-coinvariants of \((K\cap H')^{\rm ab}\); this follows by imposing the commutators between the kernel and the lifted free generators. In particular the pullback of homomorphisms from \(U\) is the free-quotient contribution. Thus in the true finite cover \(H'\), the quotient homomorphism \(\pi|_{H'}:H'\to C_p\) is nonzero on its actual restricted kernel \(K\cap H'\). In particular it is not in the space of the pulled-back homomorphisms \(H'\to U\to C_p\). The latter space has dimension exactly \(\operatorname{rank} U\) over \(\mathbb F_p\) by surjectivity onto the free \(U\). Therefore the actual finite cover has
\[
    \dim_{\mathbb F_p} H_1(H';\mathbb F_p)
           \ \ge\ \operatorname{rank}U+1
           \ =\ 2+(g-1)[F_g:U].
\]
Here the comparison rank is that of its **actual** free \(q\)-image \(U\), not the Schreier rank computed from the larger physical cover degree \([Q:C_p]\). This is an explicit mod-\(p\) homology defect on a cover that no longer factors through the marked \(q\). It is fully consistent with perfect kernels being invisible in the homology (and all solvable quotients) of every actual \(q\)-factoring cover.

These are additional detecting tests for a nontrivial perfect kernel of a fixed actual marked extension. They do not say that any regular extension contains a nontrivial kernel, give a way to eliminate it by permitted marked surgeries, or recognize an arbitrary simply connected original.
