# Marked homology coinvariants of the actual common-kernel cover record finite original order

Let \(M\) be an actual closed oriented integral homology sphere with a genus-\(g\ge2\) Heegaard splitting. Let \(G=\pi_1(\Sigma)\) for its original marked level, \(K\) the actual common bank kernel, \(H=G/K\) its actual deck image, and \(\Sigma_K\) the connected covering. Put \(W=H_1(\Sigma_K;\mathbb Z)=K_{\mathrm{ab}}\). For a genuine subgroup \(J\le H\), write \(W_J=W/\langle jx-x:j\in J,\ x\in W\rangle\), using the original deck action (equivalently conjugation, which is well defined on abelianization independently of representative in \(G\)). Then:
- If \(Q=\pi_1(M)\) has finite order \(q\), the actual integral coinvariant group is
\[
                    W_H\ \cong\ \mathbb Z^{\,q(g-1)^2+2g-2}.
\]
In particular its rank is \(g^2-1\) exactly when \(Q\) is trivial in this finite case. The displayed rank is a lower bound for the number of any normal generators of \(K\) in the actual original surface group.
- The original \(Q\) is finite if and only if \(W_J\otimes\mathbb Q\) is finite-dimensional for every finite-index \(J\le H\). If \(Q\) is infinite, one genuine marked \(J\) from the explicit finite rose construction already has infinite-dimensional coinvariant space. There is no claim that testing only \(W_H\) detects this infinite case or that the condition is forced.

## 1. Finite group: exact primitive surface class and integral quotient

Use [the actual finite-deck filling theorem, §2](poincare-r03-coarse-filling-of-the-actual-common-kernel-cover-detects-finite-original-group-and-exact-order.md). When \(q<\infty\), its true \(q\)-sheeted two-dimensional classifying complex of \(H\) gives \(b_1(H;\mathbb Q)=2g\), \(b_2(H;\mathbb Q)=q(g-1)^2+2g-1\). Moreover \(H_2(H;\mathbb Z)\) is free abelian, a subgroup of the finite free cellular group in degree two. The map \(H_1(G;\mathbb Z)\to H_1(H;\mathbb Z)\) is surjective. Its source is free of rank \(2g\) and the target has that same rational rank. Its kernel is therefore a rank-zero subgroup of a free abelian group, hence zero, and this map is an integral isomorphism.

The integral homological five-term sequence of \(1\to K\to G\to H\to1\) reads in part
\[
 H_2(G;\mathbb Z)\longrightarrow H_2(H;\mathbb Z)\longrightarrow
 W_H\longrightarrow H_1(G;\mathbb Z)\longrightarrow H_1(H;\mathbb Z)\longrightarrow0 .
\]
Since the final map is an isomorphism, \(W_H\) is the quotient of \(H_2(H;\mathbb Z)\) by the image of the original oriented fundamental class of \(\Sigma\). This is an actual integral class: the closed hyperbolic surface \(\Sigma\) is a classifying space for \(G\).

That image is primitive. Indeed the two true bank homology kernels in \(H_1(\Sigma;\mathbb Z)\) are primitive Lagrangians. Mayer–Vietoris and \(H_1(M;\mathbb Z)=0\) make their sum all of \(H_1(\Sigma;\mathbb Z)\), hence a direct sum. The images of the two bank \(H^1\)'s are their respective annihilators, complementary integral Lagrangians for the surface cup pairing (self-cups within one bank vanish because the bank has the homotopy type of a graph). The cross pairing is unimodular: the entire surface cup form is unimodular, and in bases of the complementary Lagrangians its diagonal blocks are zero. Hence some integral classes from the two actual banks evaluate by cup product to \(1\) on \([\Sigma]\), after an orientation sign choice. Their product already exists on the actual product of bank roses defining the joint subgroup, and restricts to an integral cohomology class of \(H\). Its evaluation on the image of \([\Sigma]\) is \(1\) by naturality. This proves primitivity and gives the asserted free integral quotient and rank. Images of any proposed normal generating set for \(K\) generate its coinvariants as an abelian group, proving the stated numerical lower bound.

## 2. Infinite group: one genuine finite-cover coinvariant obstruction

For infinite \(Q\), take the exact finite-index \(J\le H\) from [the actual finite rose torus construction, §1](poincare-r03-coarse-filling-of-the-actual-common-kernel-cover-detects-finite-original-group-and-exact-order.md), for which \(H_2(J;\mathbb Q)\) contains infinitely many independent actual lifted torus cycles. The inverse image \(G_J\) of \(J\) in \(G\) is the subgroup of the true finite surface cover \(\Sigma_K/J\to\Sigma\); the original \(K\)-cover remains the same \(\Sigma_K\), now with this named subgroup as deck group. In the rational five-term sequence for \(G_J\to J\), \(H_2(G_J;\mathbb Q)\) has dimension one by the genuine closed oriented surface cover. Its image cannot remove the infinitely many dimensions of \(H_2(J;\mathbb Q)\). Exactness therefore gives an infinite-dimensional subspace in \(W_J\otimes\mathbb Q\). Conversely, if \(Q\) is finite, every finite-index \(J\le H\) has an actual finite classifying two-complex by taking its finite cover of the one for \(H\). The same five-term sequence, with the actual finite closed surface level for \(G_J\), makes \(W_J\) finitely generated even integrally. This is a marked action criterion, not a consequence of the unmarked one-ended infinite-genus surface type.
