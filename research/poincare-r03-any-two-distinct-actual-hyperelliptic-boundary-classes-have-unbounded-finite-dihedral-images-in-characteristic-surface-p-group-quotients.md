# Distinct actual hyperelliptic boundary classes have unbounded finite dihedral images in characteristic surface p-group quotients

**R610 — exact finite algebraic diagnostic, not a finite geometric action.** On a supplied closed oriented genus-\(g\ge2\) surface \(S\), take two actual hyperelliptic boundary classes \(h_1,h_2\) of order two; for example the two genuine handlebody classes transported to the original actual Heegaard surface. Suppose \(h_1\ne h_2\). Put \(G=\pi_1(S)\) and \(t=h_1h_2\). For every prime \(p\) and every integer \(N\ge1\) there is a characteristic finite \(p\)-group quotient \(P\) of this actual \(G\) for which the induced outer classes of \(h_1,h_2\) generate a finite dihedral group of order
\[
                         2p^e,\qquad e\ge N.
\]
The image of the actual product \(t\) has order \(p^e\) (one can take \(e\ge2\) for \(p=2\)). This can be done in a descending nested sequence of characteristic kernels for a fixed prime, with \(e\to\infty\). In contrast, for \(h_1=h_2\) every such two-class image has order at most two. These are finite outer automorphism groups of actual surface group quotients; they are **not** asserted to lift to finite subgroups of the original mapping class group or act on the actual three-dimensional banks.

## 1. A separating characteristic finite p-group surface quotient

Both actual hyperelliptic classes act as \(-I\) on \(H_1(S;\mathbb Z)\). Thus \(t\) is a nonidentity element of the closed Torelli group; its infinite order follows from the integral torsion-free Torelli theorem (or the usual Nielsen realization and fixed-point/Lefschetz argument, as in the actual two-class infinite dihedral result). This is exactly the product of the two supplied classes, not of newly chosen abstract representatives.

Fix \(p\), and let \(m=N-1\) if \(p\) is odd, or \(m=\max\{N-1,1\}\) if \(p=2\). The nonidentity mapping class \(t^{p^m}\) has a noninner automorphism representative \(\alpha\) of the actual \(G\), by closed Dehn–Nielsen–Baer. By [Grossman's Property A for surface groups, 1974](https://doi.org/10.1112/jlms/s2-9.1.160), as explicitly used by [Paris, arXiv:math/0703703, §1 and proof of Thm. 2.5](https://arxiv.org/pdf/math/0703703#page=3), there is \(v\in G\) such that \(v\) and \(\alpha(v)\) are not conjugate in \(G\). The primary [Paris Thm. 1.7/4.1, p. 11](https://arxiv.org/pdf/math/0703703#page=11) gives a homomorphism \(q:G\to Q\) to a finite \(p\)-group \(Q\) for which \(q(v)\) and \(q(\alpha(v))\) are not conjugate.

Set \(K_0=\bigcap_{\phi\in\operatorname{Hom}(G,Q)}\ker\phi\). There are only finitely many such homomorphisms, because \(G\) is finitely generated and \(Q\) finite. The subgroup \(K_0\) is characteristic (precomposition by any automorphism permutes this entire finite set), and \(G/K_0\) is a subgroup of the finite product of the indicated copies of \(Q\), hence a finite \(p\)-group. Let
\[
               K=K_0\cap (G^p[G,G]),\qquad P=G/K .
\]
This is still a characteristic finite \(p\)-group quotient, by its embedding in \((G/K_0)\times H_1(G;\mathbb F_p)\); it has the useful exact canonical isomorphism \(H_1(G;\mathbb F_p)\cong H_1(P;\mathbb F_p)\), since \(K\subset G^p[G,G]\). Since \(K\subset\ker q\), the two indicated images of \(v,\alpha(v)\) in \(P\) cannot be conjugate (otherwise their further \(Q\) images would be conjugate). It follows that \(t^{p^m}\) induces a noninner automorphism of the actual \(P\).

The characteristic property is essential: it gives well-defined homomorphisms from the actual \(\operatorname{Out}(G)\) into \(\operatorname{Out}(P)\) because automorphisms descend, and changing a representative by an inner automorphism only changes its descended representative by an inner one. It is not assumed that the first separating map \(q\) itself has characteristic kernel.

## 2. The induced product has p-power order

For any finite \(p\)-group \(P\), write \(\Phi=P^p[P,P]\) for the kernel of its mod-\(p\) abelianization. The automorphism kernel
\[
 A_0=\ker\bigl(\operatorname{Aut}(P)\to
                  \operatorname{Aut}(P/\Phi)\bigr)
\]
is a \(p\)-group. To see this, choose an ordered basis of the \(\mathbb F_p\)-vector space \(P/\Phi\), of size \(d\); consider the \(|\Phi|^d\) ordered lift tuples. Each tuple generates \(P\): any proper subgroup lies in a maximal subgroup, and every maximal subgroup of a finite \(p\)-group is normal of index \(p\), hence contains \(P^p[P,P]\). A proper generated subgroup therefore cannot map surjectively onto \(P/\Phi\). Every \(A_0\)-element permutes those lift tuples, and fixing one complete generating tuple forces the automorphism to be identity. The permutation action is free, so \(|A_0|\) divides \(|\Phi|^d\), a \(p\)-power. Since \(\operatorname{Inn}(P)\le A_0\), the corresponding outer kernel \(A_0/\operatorname{Inn}(P)\) is also a finite \(p\)-group.

The actual \(t\) acts trivially on \(H_1(G;\mathbb Z)\), so its image \(\bar t\in\operatorname{Out}(P)\) acts trivially on \(H_1(P;\mathbb F_p)\). Hence its order is \(p^e\) for some \(e\ge0\). By §1 its power \(\bar t^{p^m}\) is nonidentity, so \(e>m\), in particular \(e\ge N\); for \(p=2\) also \(e\ge2\).

## 3. Exact finite dihedral image and nested strengthening

Write \(\bar h_1,\bar h_2\) for the induced outer classes. They square to one and their product \(\bar t\) has order \(p^e\ge3\) by our choice of \(m\); thus neither is trivial. The relation \(\bar h_1\bar t\bar h_1^{-1}=\bar t^{-1}\) holds exactly. Because \(p^e>2\), \(\bar h_1\notin\langle\bar t\rangle\): membership in the cyclic subgroup would make it commute with \(\bar t\), contradicting this inversion relation. Every word in the two involutions can be rewritten as \(\bar t^j\) or \(\bar h_1\bar t^j\), and these are exactly \(2p^e\) distinct elements. This proves the claimed actual algebraic finite dihedral subgroup. (For odd \(p\), the two involutions also retain their \(-I\) action on the entire mod-\(p\) homology via §1, while \(\bar t\) is identity there.)

For fixed \(p\), construct such characteristic quotients with \(N=1,2,\dots\), and at stage \(i\) intersect the new chosen kernel with all preceding ones. The intersection is still characteristic and has finite \(p\)-group quotient, by the finite product embedding. The separation for the new power remains true on a refinement of its kernel. The actual two-generator images at successive levels map onto the preceding two-generator images by the same words: if a word in the original two classes induces an inner automorphism on a finer quotient, that same representative on the original \(G\) induces an inner automorphism on the coarser quotient, since it descends to both. (We do not need a map between the full outer automorphism groups of two arbitrarily nested finite quotients.) The product orders are nondecreasing and unbounded. This also identifies the inverse limit of these two-generator images, with the specified generators, with the prodihedral group \(\mathbb Z_p\rtimes C_2\) with inversion action: rotations form the inverse system \(\mathbb Z/p^{e_i}\) under the natural reductions of their indicated generator, and the involution is consistently the indicated reflection. In particular the original infinite dihedral two-class subgroup embeds into this inverse limit.

This proves finite detectability of any fixed nonagreement of two actual hyperelliptic boundary classes, in every prime, with unbounded order on refinements. It is compatible with separate examples in which another actual marking evades any prescribed *finite* Johnson truncation. None of the finite images asserted here is a geometric finite action on the original splitting: a homomorphic image of the original infinite dihedral subgroup in a finite outer automorphism group does not supply a finite mapping-class subgroup extending to both banks. No common involution forcing, spherical recognition, or intrinsic gluing invariant follows. \(\square\)
