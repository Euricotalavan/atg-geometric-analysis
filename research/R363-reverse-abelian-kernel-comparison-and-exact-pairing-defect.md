# Reverse abelian-kernel comparison and the exact defect of compact intersection

Use an actual closed oriented genus-\(g\) Heegaard map \(\Phi:\Gamma\to P=F_A\times F_B\) jointly onto. Write \(K=\ker\Phi\), \(L=K_{\rm ab}\) as a left \(R=\mathbb Z[P]\)-module, and \(G=\Gamma/[K,K]\). Choose actual factor bases normalizing the integral cross cup matrix to the identity (integer unimodular basis changes lift to free basis changes), so the marked fundamental class is the same \(\kappa=\sum_i[a_i]\otimes[b_i]\) as for the native standard map \(\Phi_0:\Gamma_0\to P\) of a genus-\(g\) surface. Only the existence of this standard *reference map* is used. There is an actual finite reverse marked lift \(s:\Gamma_0\to G\) over \(P\). It need not give any honest return map to \(\Gamma\). Its precise defect for the equivariant compact intersection pairings is equivalent to its obstruction to continuing to \(\Gamma/\gamma_3K\).

## 1. Finite reverse lift through the action-retaining abelian kernel

Choose any actual based words \(U_i,V_i\in\Gamma\) with pure images \(a_i,b_i\) by full onto. Each commutator is a genuine element of \(K\). In the module \(L\) put
\[
                            S=\sum_i[U_i,V_i].
\]
By the [actual marked tensor code](R288-common-kernel-coinvariant-tensor-and-actual-cutoff-lattices.md), \(L_P=K/[\Gamma,K]\) is the marked tensor group modulo its orientation tensor. The B-then-A pure commutator convention gives the corresponding rank-one unit; here the A-then-B commutator gives its negative. Consequently the exact code of \(S\) is \(-I_g=0\) in the (normalized) orientation quotient. Thus \(S\in I L\), for \(I\) the actual augmentation ideal of \(R\). The elements \(1-b_i,a_i-1\) generate this ideal **as a right ideal**, by the group-difference identity \(1-pq=(1-p)q+(1-q)\) and the basis words in both factors. Therefore there are genuine finite module elements \(D_i,E_i\) with
\[
                   S+\sum_i(1-b_i)D_i+(a_i-1)E_i=0.
\]
Choose true based K-words representing them and replace \(U_i,V_i\) by \(D_iU_i,E_iV_i\) (multiplication here denotes these chosen representatives). Because each projected \(a_i,b_i\) commutes in \(P\), calculation in the actual extension with **abelian kernel \(L\)** changes the native commutator by exactly \((1-b_i)D_i+(a_i-1)E_i\); this compares the two ordered products, using left kernel coordinates. All native commutators themselves project to \(1\), so their module sum is the new surface relator. It is zero, giving the stated reverse map. All coefficient witnesses can be found by finite-word enumeration and the effective marked \(L\) presentation, or via the exact primitive-cell split of the [stable module computation](R343-actual-common-kernel-module-is-stably-free.md). This is not a use of a putative lift through a lower-central completion.

In particular the actual chosen loops give a comparison of the \(R\)-cellular common-cover complexes: their \(\Gamma_0\) relator cycle is null in actual \(H_1\), so choose its finite actual 2-cap. The cap is unique as cellular chain, since the infinite common cover has zero \(H_2\). This chain comparison has ordinary oriented degree one: after composing with the actual marked map to the product of roses it is chain homotopic to the standard comparison (the lifted target is contractible and both maps induce the same marked deck action and agree on augmentation in degree zero); on augmentation \(\Phi_*[\Sigma]=\kappa\) has infinite order. This argument establishes a chain comparison, **not** a map of surfaces preserving their diagonals or their intersection pairings.

## 2. The exact reverse H₂ defect

The actual \(L\) is stably free by the cited marked module computation, and hence projective. In the homology LHS for \(1\to L\to G\to P\to1\), \(H_1(P;L)=H_2(P;L)=0\) and \(\operatorname{cd}P=2\). Thus the \((0,2)\) term \((\Lambda^2 L)_P\) survives injectively and the only other total-degree-two term is \(\ker(d_2:H_2(P)\to L_P)\). Naturality with the actual surface extension, or its five-term exact sequence, identifies that kernel as \(\mathbb Z\kappa\): \(H_2(\Gamma)=\mathbb Z\) maps to the primitive cup vector \(\kappa\). The actual surface fundamental class, pushed to \(G\), splits this sequence. Thus
\[
                    H_2(G)=\mathbb Z[\Sigma]\oplus(\Lambda^2 L)_P .
\]
Define \(\omega=s_*[\Sigma_0]-[\Sigma]\) in the second summand. Transgression for \(1\to\gamma_2K/\gamma_3K\to\Gamma/\gamma_3K\to G\to1\) is, up to the common orientation, the projection to that summand: \(K\) is free as the fundamental group of the infinite-index surface cover, and on its abelian kernel the free class-two five-term sequence identifies \(H_2(L)=\Lambda^2 L\) with the commutator kernel by the ordinary commutator convention. Naturality gives the coinvariant identity, and the actual \([\Sigma]\) lifts, hence has zero transgression. Surface duality for \(\Gamma_0\) with the actual local coefficients now gives exact equivalence: the supplied \(s\) lifts to \(\Gamma/\gamma_3K\) iff \(\omega=0\). Equivalently compute the native relator of the chosen actual U/V words in \(\gamma_2K/\gamma_3K\) and then take its \(P\)-coinvariants. This too is a finite computation: exact membership in \(\gamma_2K\) is already guaranteed, and one can enumerate a finite commutator product of true K-words giving it, then take the wedge of their actual compact classes.

## 3. Compact pairings detect all of the reverse defect

Let \(d_C,d_D:\Gamma\to R\) be actual compact dual cocycles for compact classes \(C,D\) in the actual common cover, with \(d_C(k)=\mathcal F(C,k)^*\) on \(K\) under the [true compact-cycle convention](R309-exact-finite-class-two-adjustment-by-compact-cover-cycles.md). Each factors through \(G\), since its restriction to \(K\) is additive. Pull them back along \(s\) and use actual compact Poincaré duality in the standard common cover to obtain compact classes \(C_0,D_0\). The map \((m,n)\mapsto m^*n\) on the diagonal regular tensor module is \(P\)-invariant, so its cup product is an ordinary coefficient-\(R\) class with trivial \(P\)-action. Its evaluation on the oriented surface is \(\mathcal F(C,D)\): a local first dual branch on translate \(p\) has coefficient \(p^{-1}\), a second on translate \(q\) has \(q^{-1}\), and the product is \(pq^{-1}\), the exact deck transport to their actual ordered intersection. Equivalently this follows by pairing the actual oriented primal/dual chains at one base lift in each chart; the local deck transports of the cup align these reference lifts. The ordinary unweighted sign is the one for \(d_C(k)=C\cdot k\). Thus
\[
 \mathcal F_0(C_0,D_0)-\mathcal F(C,D)
      =\big\langle (d_C\smile d_D)_{m^*n},\,\omega\big\rangle .
\]
For a term \([x\wedge y]\) in the wedge summand, this evaluation is
\(d_C(x)^*d_D(y)-d_C(y)^*d_D(x)\).

There is no hidden undetectable wedge defect here. For a finite wedge sum \(\eta\), set
\[
 H_\eta(u,v)=\sum(u(x)^*v(y)-u(y)^*v(x)),\qquad u,v\in L^*.
\]
The map from \((\Lambda^2 L)_P\) to these skew-Hermitian forms is injective. In a finite free module evaluate on coordinate functionals: each distinct color gives the literal displacement coefficient, and the same color gives the signed inverse-pair embedding \(r\mapsto r-r^*\), injective since \(P\) is torsion-free. Pass to the stably free \(L\) by a literal direct-summand inclusion with retraction; wedge coinvariants respect that retraction and every ambient functional restricts to \(L\). Also
\(H_\eta(u,v)=u(T_\eta v)^*\) with \(T_\eta v=\sum v(y)^*x-v(x)^*y\in L\).
The image in \(L^*\) of actual compact duals separates points: the [exact dual sequence](R343-actual-common-kernel-module-is-stably-free.md) proves this by the compact pairing injection and its skew adjointness. If \(H_\eta\) vanishes on compact duals in both variables, first fix such a \(v\), so separation forces \(T_\eta v=0\). It then vanishes for arbitrary \(u\) and compact \(v\); skew adjointness and separation force \(T_\eta u=0\) for all \(u\). Hence \(H_\eta=0\) and \(\eta=0\).

Therefore the supplied reverse map preserves all these **pulled-back** equivariant compact pairings if and only if it has an actual action-retaining class-two lift. This is not a conclusion that the pullback is an isomorphism, nor that a suitable reverse \(s\) always has zero defect. In particular it does not transfer a standard isotropic unit to a genuinely strong actual splitting without paying for the specific finite wedge defect.

Independent analytic review: the actual commutator convention, marked augmentation splitting, LHS filtration, transgression, compact cup transport, and stable-summand wedge detection were checked separately. No formal Lean verification is claimed.
