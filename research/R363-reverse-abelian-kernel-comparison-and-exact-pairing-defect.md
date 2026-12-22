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


## 4. Zero reverse defect would give true module isometry and all mask class-two lifts

Suppose the **supplied** reverse \(s\) has \(\omega=0\). It induces an actual \(R\)-linear map \(S_0:L_0=(\ker\Phi_0)_{\rm ab}\to L\). Let \(T:L\to L_0\) be the compact pullback of §3. Its actual cocycle restriction gives the adjunction
\[
                   \mathcal F_0(TC,D_0)=\mathcal F(C,S_0D_0).
\]
By zero defect the left side at \(D_0=TD\) is \(\mathcal F(C,D)\). The exact compact pairing has zero radical by the marked dual sequence, so \(S_0T=1\). In fact \(T\) is onto as well. Both \(L_0,L\) are stably free of the same rank and the same explicit stabilization. Their splitting \(L_0=T L\oplus \ker S_0\) therefore gives \(\ker S_0\oplus R^n\cong R^n\) for some finite \(n\). The ring \(R=\mathbb Z[P]\) is stably directly finite in this case: if square matrices satisfy \(AB=1\), then \(BA=1\) after every finite group quotient, because the regular matrices of its finite group ring embed in ordinary integer matrices. Residual finiteness of the product of free groups separates the finitely many distinct labels of any nonzero coefficient of \(BA-1\), so \(BA=1\) in \(R\) itself. Applying this to the injection and projection of the free summand forces the complementary module to be zero. Thus \(T,S_0\) are inverse actual equivariant isometries. This uses no unstable cancellation theorem for arbitrary stably free modules.

The map \(s\) also induces a marked isomorphism \(G_0=\Gamma_0/[K_0,K_0]\cong G\), by the two extensions over the identity on \(P\) with kernel map \(S_0\). Its actual class-two continuation from §2 induces \(\Gamma_0/\gamma_3K_0\cong\Gamma/\gamma_3K\): on the additional central kernel its map is \(\Lambda^2S_0\), again an isomorphism by freeness of the actual common kernels. This is not an isomorphism of the original surface groups over the markings.

In particular every zero-cup mask admits an actual class-two lift of the original marking under this condition. Start with any actual first-stage \(f:\Gamma\to E_1\) for the mask. As \(f\) sends \(K\) into an abelian kernel, it factors as \(\bar f:G\to E_1\). Compare \(\bar f s\) with the native standard honest lift of \(\Gamma_0\) (all native diagonals are retained in the normalized marking). Their difference is a true crossed cocycle, modulo a module conjugation, represented by an actual compact cycle in the standard cover in each color. Since \(T\) is onto, choose the corresponding compact cycles in the actual cover and adjust \(f\) by them in the needed direction. The adjusted \(\bar f's\) is conjugate to the standard native lift at \(E_1\), so its \(E_2\) obstruction is zero.

For precision on coefficients, pull back the extension class for \(E_2\to E_1\) along \(\bar f'\) on \(G\), then map its coefficient module to the \(P\)-coinvariant group (now a trivial coefficient group). On each closed oriented source surface, this last map gives exactly the surface duality identification of \(H^2\) with the coinvariant group. Equality \(s_*[\Sigma_0]=[\Sigma]\) in ordinary \(H_2(G)\) now identifies the two evaluations, so the actual \(E_2\) obstruction vanishes as well. Everything after a supplied \(\omega=0\) has actual finite witnesses via the marked modules and word enumeration. The hypothesis that one can choose such an \(s\) is not proved here, and neither higher-stage compatibility nor geometric reduction follows just from this conditional class-two transfer.


## 5. A finite actual factorization that kills a controlled reverse defect

The adjunction from §4 holds **without** assuming \(\omega=0\). For \(D\in L\) define
\[
      B_\omega(D)=\sum\bigl(\mathcal F(D,y)x-\mathcal F(D,x)y\bigr),
            \qquad \omega=\sum[x\wedge y].
\]
It is independent of the chosen finite wedge representative: replacing \(x,y\) simultaneously by \(p x,p y\) multiplies the scalar on the right by \(p^{-1}\) and the vector on the left by \(p\), so the two cancel. It is a genuine left \(R\)-linear operator. The cup-defect identity and adjunction give
\[
  \mathcal F(C,(S_0T-1)D)=\mathcal F(C,B_\omega D),\qquad
                         S_0T=1+B_\omega,                       \tag{8}
\]
the second by the proved nondegeneracy. In particular \(S_0,T\) are already inverse modulo \(J_{\rm mix}=I_A\otimes I_B\): the image of \(B_\omega\) lies in \(J_{\rm mix}L\), so \(S_0T=1\) after this reduction. The two resulting modules are stably free of equal rank, and \(R/J_{\rm mix}\) is stably directly finite since it embeds in the product of the two stably directly finite factor group rings. Therefore the direct split from \(S_0T=1\) has zero complement after reduction. This exact pure comparison does not eliminate the mixed defect.

Here is one nonformal **sufficient finite factorization** of the actual mixed operator. Suppose a representative \(\omega=\sum[x_r\wedge y_r]\) is found with \(y_r\) mutually isotropic for the true compact-cover form. Put
\[
    N(D)=\sum_r\mathcal F(D,y_r)x_r,\qquad
    N^\dagger(D)=-\sum_r\mathcal F(D,x_r)y_r .
\]
This is an actual adjoint pair by skew adjointness of \(\mathcal F\), and \(B_\omega=N+N^\dagger\). The condition on the \(y_r\)'s gives \(NN^\dagger=0\). If \(1+N\) is invertible as a genuine finite \(R\)-endomorphism of \(L\), then
\[
                        1+B_\omega=(1+N)(1+N^\dagger).
\]
One concrete condition is that the finite cross-pairing matrix of the \(x_r,y_r\) (with entries \(\mathcal F(x_r,y_s)\)) is strictly triangular in the given order. Iterating \(N\) then marches strictly along the finite index order on its image in the span of the \(x_r\)'s, so \(N\) is nilpotent, and the inverse is a finite integral geometric sum. The especially simple case \(\mathcal F(x_r,y_s)=0\) has \(N^2=0\); there is no requirement that the \(x_r\)'s be mutually isotropic.

No perfection of the equivariant pairing is needed to invert the adjoint. Write \(N=\phi\psi\), where \(\phi(r)=\sum r_i x_i\) from the finite free row module and \(\psi(D)_i=\mathcal F(D,y_i)\). With row-coordinate matrices, \(\psi\phi\) has entries \(\mathcal F(x_i,y_j)\). The inverse of \(1+\psi\phi\) is \(1-\psi(1+\phi\psi)^{-1}\phi\). For \(N^\dagger=\phi'\psi'\), use \(\phi'(r)=\sum r_i y_i,\ \psi'(D)_i=-\mathcal F(D,x_i)\). Then the finite matrix \(\psi'\phi'\) is exactly the conjugate transpose of \(\psi\phi\), hence \(1+\psi'\phi'\) is invertible. The same inverse identity gives a finite inverse of \(1+\phi'\psi'=1+N^\dagger\). This also gives the adjoint relation for the two inverses by composing the original adjunction with these actual maps.
The factorization lifts to an actual group operation. The genuine compact regular cocycles \(d_{y_r}\) on \(G\) give an \(L\)-valued cocycle \(d(g)=-\sum_r d_{y_r}(g)x_r\) using the actual left-linear maps \(R\to L\). Since \(d_{y_r}(k)=\mathcal F(y_r,k)^*=-\mathcal F(k,y_r)\), its restriction to the abelian kernel is \(N\). Thus \(\theta:g\mapsto d(g)g\) is an actual endomorphism of \(G\) over \(P\), with kernel action \(1+N\), hence is an actual automorphism in the invertible case. Its inverse on \(g\) is the finite expression \(-(1+N)^{-1}d(g)\cdot g\). Replace \(s\) by \(\theta^{-1}s\). On compact modules this replaces \(S_0\) by \((1+N)^{-1}S_0\) and \(T\) by \(T((1+N)^\dagger)^{-1}\) through the actual adjunction. Equation (8) now has \(S_0'T'=1\). Nondegeneracy and the full defect detection of §3 force \(\omega'=0\), so §4 gives the actual finite all-mask class-two transfer under this supplied factorization.

This is a test using finitely many true compact cycles and their exact full group-ring pairings. It does not assert that an actual strong-case defect admits the indicated wedge representation or that its inverse exists without the stated condition.

Independent review: the finite inverse adjoint is justified by the finite free matrix identity rather than perfection of the form. The conditional group and all-mask transfer and half-isotropic wedge factorization both passed independent analytic checks.


## 6. A chosen finite reverse inducing the native identities on both larger planar covers

One can choose an actual reverse \(s\) whose comparison on each entire planar-cover \(H_1\) is the native identity, not just whose restriction to the two kernel-image modules is an isomorphism. Write \(N_A=\ker\alpha,\ N_B=\ker\beta\), and choose independently native symplectic systems for each handlebody with the respective fixed free basis. On the A side let \(y_i^A\) be the A-native meridian with \(\beta(y_i^A)_{\rm ab}=[b_i]\), by the normalized cross cup. On the B side use the negative of the B-native meridian orientation: write its actual reversed loop \(x_i^B\), so \(\alpha(x_i^B)_{\rm ab}=[a_i]\). Indeed the B-native symplectic pair has B on the first generator, so evaluating the A-then-B cup makes the A image of the second generator \(-[a_i]\). The respective actual native relations give
\[
   \sum_i(a_i-1)[y_i^A]=0 \;\text{ in }H_1(N_A),\qquad
   \sum_i(1-b_i)[x_i^B]=0 \;\text{ in }H_1(N_B).
\]

Now \(\beta:N_A\to F_B\) and \(\alpha:N_B\to F_A\) are actually onto. Each derived subgroup therefore maps onto the corresponding free derived subgroup. Change \(y_i^A\) on the right by a finite word of \([N_A,N_A]\) with B image \(\beta(y_i^A)^{-1}b_i\); this gives \(V_i\) with pure deck image \(b_i\) and unchanged class \([y_i^A]\) in \(H_1(N_A)\). Likewise make \(U_i\) from \(x_i^B\) using a finite word of \([N_B,N_B]\), preserving its planar class and giving pure image \(a_i\). For the sum \(S=\sum [U_i,V_i]\in L\), its two images in the full planar abelianizations are respectively the two displayed zero sums (conjugation by \(U_i\) or \(V_i\) acts there by the indicated deck letter).

The five-term sequences of \(1\to K\to N_A\to F_B\to1\) and its B analogue inject \(L/I_B L\) into \(H_1(N_A)\) and \(L/I_A L\) into \(H_1(N_B)\), since the quotient free groups have zero second homology. Thus \(S\in I_B L\cap I_A L=J_{\rm mix}L\), where the equality follows by projecting a literal finite free module onto its projective summand \(L\) and using the direct A/B/mixed splitting of the ring in the free module. Express \(S=\sum_i(a_i-1)E_i\) with \(E_i\in I_B L\); the A augmentation ideal has the right basis \(a_i-1\), and the B ideal is preserved by these coefficients. Replace only \(V_i\) by \((-E_i)V_i\) in the actual abelian-kernel extension. Its native commutator sum now vanishes, while the A-cover classes \([V_i]=[y_i^A]\) do not change (the image of \(I_B L\) there is zero). The \(U_i\) and their B-cover classes are unchanged. This constructs the actual finite reverse \(s\).

The restriction of \(s\) to the standard \(N_{A,0}\) maps into \(N_A/[K,K]\), whose abelianization is exactly \(H_1(N_A)\). It therefore induces an actual module map of the entire planar-cover abelianizations, not only a map of the kernel terms of their five-term sequences. In native A coordinates
\[
             H_1(N_A)= R_A^g / R_A(a_i-1)_i
\]
with the named meridian-coordinate generators: the other coordinates form the A Cayley tree, and the remaining relation is the actual displayed planar relation. The standard A-cover has that same presentation, and the chosen \(s\) sends each named generator to its identical native class. Equivariance is over the identity on \(F_A\). The B-cover has the respective identical presentation with coefficients \(1-b_i\) in the chosen reversed meridian coordinates, and \(s\) is the same identity there. The diagrams also commute with the quotient maps to \(H_1(F_B)\) and \(H_1(F_A)\), so their kernel identifications are compatible with the factor module comparisons of §5. This is exact native normalization over both individual factors at once; it does not assert preservation of full equivariant compact intersection or vanishing of \(\omega\).

Independent analytic review checked actual native orientations, both five-term injections, the projective summand intersection, and equivariance of the entire planar-cover H1 maps. This does not settle the mixed defect.


## 7. Exact additive source repair; two phases are necessary and sufficient in a real supplied example

There is also a source correction that does not invert the supplied reverse. Let \(L_0=K_{0,\mathrm{ab}}\), \(L=K_{\mathrm{ab}}\), and use \(S_0:L_0\to L\), \(T:L\to L_0\) and \(\omega\) from §§2–3. Choose actual finite compact source cycles \(Y_1,\ldots,Y_m\in L_0\) with \(\mathcal F_0(Y_i,Y_j)=0\) for every \(i,j\), and arbitrary finite compact target cycles \(X_1,\ldots,X_m\in L\). The source crossed cocycle
\[
        d(g)=-\sum_i d^0_{Y_i}(g)X_i
\]
uses the compact duals of the actual standard surface, with convention \(d^0_Y(k)=\mathcal F_0(Y,k)^*=-\mathcal F_0(k,Y)\) on \(K_0\). Replacing the supplied map by \(s'(g)=d(g)s(g)\) is a genuine homomorphism to the same abelian-kernel group \(G\), since the kernel action of the source factors through the unchanged projection to \(P\). Its kernel map changes by
\[
        D(W)=\sum_i\mathcal F_0(W,Y_i)X_i,\qquad
        D^\dagger(C)=-\sum_i\mathcal F(C,X_i)Y_i.
\]
The second formula is the actual adjoint for the compact skew pairings; consequently the compact dual map changes to \(T+D^\dagger\), by nondegeneracy. Source isotropy gives \(DD^\dagger=0\). Expanding the exact identity in §3 gives
\[
  (S_0+D)(T+D^\dagger)-1=B_\omega+S_0 D^\dagger+DT
      =B_{\omega+\sum_i X_i\wedge S_0(Y_i)}.
\]
By injectivity of the defect pairing in §3 this identifies the new defect itself:
\[
                  \omega'=\omega+\sum_i X_i\wedge S_0(Y_i).      \tag{11}
\]
In particular the update works even if \(S_0\) is singular. A phase here means one such additive correction with its own mutually isotropic *source* pool, not one compact cycle and not a target postcomposition.

**Two literal mutually isotropic pools in the standard marking.** Take the actual standard genus-\(g\) surface for both source and target, with native pairs \(x_i,y_i\) mapping to \(a_i,b_i\). Every word below stands for its genuine compact lift class. Write
\[
 C_{ij}=[x_i,y_j]\quad(i\ne j),\quad S_j'=b_j^{-1}[x_j,y_j],
 \qquad A_j=1-b_j,\quad B_i=a_i-1,\quad v_{ij}=(1-a_i)(1-b_j).
\]
The classes \(S_j'\) are translates of disjoint simple native handle separators, and have all equivariant pairings zero. In the oriented native rose use the cyclic order of blocks \((x_i^+,y_i^+,x_i^-,y_i^-)\). If “\(j<k\) after \(i\)” denotes the cyclic order of the other handles starting just after \(i\), then the compact ribbon chain formula gives
\[
\begin{split}
 \mathcal F(C_{ij},S_i')&=v_{ij},&
 \mathcal F(C_{ij},S_j')&=-v_{ij},&
 \mathcal F(C_{ij},S_k')&=0\quad(k\notin\{i,j\}),\\
 \mathcal F(C_{ij},C_{ij})&=v_{ij}^*-v_{ij},\\
 \mathcal F(C_{ij},C_{ik})&=A_j v_{ik}^*
       &&\text{if \(j<k\) after \(i\)},\\
 \mathcal F(C_{ij},C_{kj})&=-B_i v_{kj}^*
       &&\text{if \(i<k\) after \(j\)}.
\end{split}                                                       \tag{12}
\]
Here is a direct check of these signs. The edge coefficients of \(C_{ij}\) at \(x_i,y_j\) are \(A_j,B_i\); its outward sums in blocks \(i,j\) are \(+v_{ij},-v_{ij}\). The halfedge formula is one half of the skew sum of \(X_pY_q^*\) over \(p<q\) in the oriented cyclic order. At block \(i\), insert \((A_j,0,-A_j a_i,0)\) and the unshifted separator tuple \((1-b_i,a_i-1,-(1-b_i)a_i,-(a_i-1)b_i)\). The value is \(v_{ij}b_i^{-1}\). At block \(j\), insert \((0,B_i,0,-B_i b_j)\) and the analogous separator tuple; the value is \(-v_{ij}b_j^{-1}\). Each separator block has outward sum zero, so all interblock terms involving it vanish. Right multiplication by \(b_i\) or \(b_j\) after translating the second argument yields the first line. For the row cross term the common \(x_i\) block contributes \(A_j(a_i-a_i^{-1})A_k^*/2\), and the three interblock terms sum to \(v_{ij}v_{ik}^*/2\), giving \(A_j(1-a_i^{-1})A_k^*\). For the column the analogous common \(y_j\) block contributes \(B_i(b_j-b_j^{-1})B_k^*/2\), and the interblock terms again sum to \(v_{ij}v_{kj}^*/2\), giving \(B_i(1-b_j^{-1})B_k^*\). In the self row the interblock terms vanish, while the two single-strand terms give
\[
 \tfrac12 A_j(a_i-a_i^{-1})A_j^*+\tfrac12B_i(b_j-b_j^{-1})B_i^*
       =v_{ij}((a_i b_j)^{-1}-1)=v_{ij}^*-v_{ij}.
\]
These formulas use commuting A/B coefficients only when they lie in different factors.

For fixed \(i\), order the other indices after \(i\); for fixed \(j\), order those after \(j\). Then the full-ring families
\[
 Y_{ij}=C_{ij}-S_j'-A_j\sum_{k>j}S_k'
       \quad\text{(fixed \(i\))},\qquad
 X_{ij}=C_{ij}+S_i'-B_i\sum_{k>i}S_k'
       \quad\text{(fixed \(j\))}
                                                                  \tag{13}
\]
are individually mutually isotropic. In each self-pair the indicated unit separator cancels \(v_{ij}^*-v_{ij}\). In a row pair \(j<k\) the only new cross term is \(\mathcal F(-A_j S_k',C_{ik})=-A_jv_{ik}^*\); in a column pair it is \(\mathcal F(-B_i S_k',C_{kj})=B_i v_{kj}^*\). This verifies literal integral isotropy, not just isotropy in a ring quotient.

**Actual example and its sharp phase count.** Specialize the deck action to the sign character \(\chi:P\to\mathbb F_3^\times\) with \(\chi(a_1)=\chi(b_1)=-1\) and all other letters mapped to \(1\). This involution-compatible specialization of the compact pairing on \(L_\chi\) is pulled back from the true twisted surface intersection on
\[
                    V=H_1(\Sigma;\mathbb F_{3,\chi}).
\]
Indeed the low-degree cover sequence gives \(L_\chi\twoheadrightarrow V\) since \(H_1(P;\mathbb F_{3,\chi})=0\); each factor has zero twisted \(H_0\) and Künneth gives that vanishing. Equivariant intersection specializes to local-coefficient intersection on the closed surface. Thus the kernel of the projection is precisely the radical of the specialized compact pairing. Nontrivial rank-one self-dual coefficients give \(H_0=H_2=0\) and \(\dim V=2g-2\); the untouched \(g-1\) handles give a symplectic basis. In (13) take the column \(j=1\) and the row \(i=1\). Their separator modifications are on the untouched handles and are zero after specialization as actual chains. The \(X_{k1}\) and \(Y_{1k}\), \(k\ge2\), specialize to \(2x_k\) and \(-2y_k\) respectively, paired by \(-4=-1\) on the matched handle.

Let \(U_\ell\) run through these two pools, and choose \(V_\ell\) successively to be \(-Y_{1k}\) on the \(X\) pool and \(X_{k1}\) on the \(Y\) pool. Then
\(\mathcal F_\chi(U_\ell,V_m)=\delta_{\ell m}\) on \(V\). The two corresponding blocks of \(V_\ell\)'s are individually isotropic over the full ring by (13). Set \(r=(a_1-1)(b_1-1)\), so \(r\in J_{\rm mix}\) and \(\chi(r)=1\), and take \(Z_\ell=-rU_\ell\). The model map \(s_{\rm bad}:\Gamma_0\to G\) is the quotient map \(s_{\rm id}\) of this literal standard marking followed by the actual cocycle endomorphism
\[
       \theta(g)=\Bigl(-\sum_\ell d_{V_\ell}(g)Z_\ell\Bigr)g
\]
of \(G\). The compact cocycles descend to \(G\) because their restrictions to \(K_0\) factor through \(L_0\). This is the collapse construction of [the mixed twisted countercontrol](R373-reverse-defect-mixed-twisted-collapse-countercontrol.md) with specified actual compact bases. Its specialized kernel map lands in the radical and is zero on \(V\): its kernel action is \(W\mapsto W+\sum \mathcal F(W,V_\ell)Z_\ell\). In particular its image in \(L_\chi\) is proper, so postcomposition by any endomorphism over \(P\) cannot make this kernel map onto (over the finite-dimensional specialized module). A reverse of zero defect would be an isomorphism there by §4.

Nevertheless, applying the negatives of the two displayed cocycle blocks as two successive **source** phases literally returns \(s_{\rm bad}\) to \(s_{\rm id}\); the two groups of duals in (13) are actual full-ring isotropic pools. Therefore this is a finite exact repair of all mixed displacement coefficients. One such phase cannot work for this supplied reverse: after reducing at \(\chi\) and projecting to \(V\), its additive change has rank at most \(g-1\). Namely its scalar functionals are pairings with the projected source pool, whose span is isotropic in the \(2g-2\) dimensional symplectic space. These functionals annihilate the radical. Since \(s_{\rm bad}\) already maps the radical into the radical and induces zero on \(V\), after one phase the projected map still has rank at most \(g-1\); this is incompatible with the isometry of §4. Thus exactly **two phases** suffice and are necessary in this example. The rank bound is on the genuine twisted surface quotient, not on the entire compact specialized module. This repair uses the actual standard handle separators in (13). No analogous pools in an arbitrary strong splitting, or general discrete lift, are asserted.

Independent review checked the actual finite source-cocycle correction and ran noncommutative free-factor halfedge identities in genus four across all index choices and row/column pool pairs; no mismatches. The exact two-phase lower bound and repair were checked on the actual standard countercontrol only.


## 8. Every reverse has the same whole planar homology maps

The identities in §6 hold in fact for **every** actual reverse over \(P\). For two reverses \(s_1,s_2\), their difference \(s_2(g)=d(g)s_1(g)\) is an actual crossed cocycle with values in \(L\). Embed the projective \(L\) as a summand of a finite regular \(R\)-module. Each coordinate of \(d\), modulo a principal coboundary, is the compact dual of a true source cycle in the actual standard \(P\)-cover by compact surface duality.

Let \(g\in N_{A,0}\). Its actual period path in the source \(P\)-cover may be open, but projects to a **closed** lift in the planar A-cover. For every fixed A deck translate, the coefficient of the projected scalar cocycle \(R\to R_A\) is the signed intersection of that closed lift with the projection of the true compact source cycle. Indeed each projected parametrized contact aligns with one residual B deck translate before summing the coefficients. These are two compact closed cycles in a planar surface, so that coefficient is zero. Principal coboundaries also project to zero on \(N_{A,0}\), as its A monodromy is trivial. Summand projection therefore gives \(d(g)\in I_B L\), and this is zero in the whole \(H_1(N_A)\) by the actual five-term map of §6. Thus both reverses induce the same map on the entire A-cover homology. The B argument is identical. In particular each agrees with the literal native presentation identity constructed in §6. This does not imply \(d(g)\in J_{\rm mix}L\) on every source element, and does not eliminate the equivariant mixed intersection defect.

Independent analytic review checked that the actual period path may be open in the full cover but is closed after projection to the planar factor; the residual deck alignment gives the signed intersection cancellation on that cover.


## 9. Exact finite removal of the whole pure wedge quotient

Write \(J_{\mathrm m}=I_A I_B\). For an arbitrary finite source cocycle correction as in §7, do not assume that the \(Y_i\) are isotropic. The actual corrections are \(s'(g)=d(g)s(g)\) with \(d(g)=-\sum d^0_{Y_i}(g)X_i\), for true compact \(Y_i\in L_0\), \(X_i\in L\). Put \(h_{ij}=\mathcal F_0(Y_i,Y_j)\). The exact update is
\[
 \omega'=\omega+\sum_i[X_i\wedge S_0Y_i]
              +\sum_{i<j}[X_i\wedge h_{ij}X_j]
              +\sum_i\tfrac12[X_i\wedge h_{ii}X_i].                \tag{14}
\]
Here every wedge is taken in \((\Lambda^2_{\mathbb Z}L)_P\). The last half is the **integral signed half**: write \(h_{ii}=\sum_{q}\gamma_q(q-q^{-1})\) over one representative from each nonidentity inverse pair, and read this term as \(\sum_q\gamma_q[X_i\wedge q X_i]\). This is independent of representatives.

Indeed in §7 the exact \(S_0,T\) corrections are \(D,D^\dagger\), whether or not the pool is isotropic. The two linear terms in their product are \(B_{\sum [X_i\wedge S_0Y_i]}\). The remaining term acts on \(W\) by
\[
 DD^\dagger(W)=-\sum_{i,j}\mathcal F(W,X_i)h_{ij}X_j .
\]
For \(i<j\) pair the two ordered terms using \(h_{ji}=-h_{ij}^*\); the result is precisely \(B_{[X_i\wedge h_{ij}X_j]}(W)\). For \(i=j\), the operator of the indicated integral signed half gives \(-\mathcal F(W,X_i)h_{ii}X_i\): simultaneous deck transport turns \([X_i\wedge q^{-1}X_i]\) into \(-[X_i\wedge qX_i]\). The injective exact defect operator of §3 proves (14), rather than merely a necessary scalar evaluation.

One actual finite correction now arranges
\[
       \omega'\ \in\ 
       \big\langle[X\wedge Z]:X\in L,\ Z\in J_{\mathrm m}L\big\rangle
                \ \le\ (\Lambda^2_{\mathbb Z}L)_P .                \tag{15}
\]
Write the supplied defect as a finite sum \(\omega=\sum_i[X_i\wedge Z_i]\). The proved exact isomorphism \(S_0\bmod J_{\mathrm m}\) of §5 lets us choose actual finite \(Y_i\in L_0\) with \(S_0Y_i\equiv Z_i\bmod J_{\mathrm m}L\). If explicit witnesses are needed, enumerate finite native source module elements until this congruence holds; membership in \(J_{\mathrm m}L\) is tested in the fixed split finite free embedding by the two actual factor projections. A split projection gives \(J_{\mathrm m}L=L\cap J_{\mathrm m}R^n\) in that embedding. Use (14) with the source \(Y_i\) and target pulses \(-X_i\). The linear term now cancels the original wedge modulo the subgroup in (15). Every mixed-color quadratic term has a leg in \(J_{\mathrm m}L\), since true planar cover projection gives \(\mathcal F_0(L_0,L_0)\subset J_{\mathrm m}\).

For the same-pulse term use an integral argument rather than dividing by two after the quotient. The star-stable additive decomposition
\[
        R=\mathbb Z\cdot1\ \oplus I_A^{\rm factor}
                 \oplus I_B^{\rm factor}\ \oplus J_{\mathrm m}
\]
implies that the kernel of the two pure projections on the signed quotient \(R/\langle1,q+q^{-1}\rangle_{\mathbb Z}\) is exactly the signed image of \(J_{\mathrm m}\). Here \(I_A^{\rm factor},I_B^{\rm factor}\) mean the two pure summands, not their extended ideals. Since \(h_{ii}\) has both pure projections zero, its signed half \([\sum_q\gamma_q q]\) has both pure projections zero as well: \(r\mapsto r-r^*\) is injective on each free factor's signed quotient. Thus this signed half has a representative \(r_i\in J_{\mathrm m}\), and the last term of (14) is \([X_i\wedge r_iX_i]\). It too has a mixed leg. Equivalently (15) is exact vanishing in \((\Lambda^2_{\mathbb Z}(L/J_{\mathrm m}L))_P\), by the exterior-square quotient followed by right exact coinvariants. No torsion-freeness of that quotient is asserted or needed. The correction has not changed the pure **kernel** comparison because \(D\) itself takes values in \(J_{\mathrm m}L\); it need not be the identity as a correction cocycle on every source generator modulo that ideal.

## 10. Any finite literal reverse wedge window can be set exactly

Fix an actual split embedding \(L\hookrightarrow R^n\) from the stable module theorem. It gives an injective map on wedge coinvariants, with retraction. In the ambient finite free module use the ordinary color blocks: a pair of coefficients at \(u,v\in P\) has relative label \(u^{-1}v\); for a repeated color use the signed inverse quotient. Prescribe any finite set of these literal coefficient positions. From an arbitrary supplied reverse one can make an actual finite source-cocycle correction whose new defect agrees on those positions with any other **specified actual finite wedge class**. In particular it can agree with zero there. The correction can preserve (15) if already achieved, and can leave the entire actual reverse homomorphism unchanged modulo any prescribed finite mixed augmentation filter.

It suffices to insert a specified finite difference \(\eta=\sum_\ell[X_\ell\wedge W_\ell]\) in the monitored window. The standard source has true compact seeds \(Y,Z\) with \(\mathcal F_0(Y,Z)_t=\epsilon=\pm1\): in the actual standard native row, \(C_{ij}\) and \(S'_i\) for \(i\ne j\) give \(v_{ij}\) in (12). For one summand use two distinct source-pulse indices with these seeds and target vectors
\[
                rX_\ell,\qquad \epsilon\, t^{-1}r W_\ell .
\]
The mixed quadratic term in (14), after simultaneous transport by \(r^{-1}\), has the contribution \([X_\ell\wedge W_\ell]\) from the \(t\)-coefficient. Its other terms use relative deck transport \(r^{-1}q t^{-1}r\), with \(q\ne t\). After expanding the two fixed finite free-coordinate supports, a monitored satellite would require \(r^{-1}(q t^{-1})r\) to hit a fixed element. Exclude its (possibly empty) centralizer coset. Same-index quadratic terms involve only nonidentity displacements, so their supports are excluded by the same calculation, and their signed halves introduce no new displacements. Linear terms pair a movable pulse with the fixed true image \(S_0(Y)\) or \(S_0(Z)\), and exclude only finitely many \(r\). In successive pairs each cross term with an earlier **fixed** pulse similarly excludes only finitely many \(r\). The finite avoiding argument of the [forward coefficient interpolation](R404-exact-finite-displacement-interpolation-by-true-compact-pairs.md), §2 applies verbatim: for every nonidentity element in a conjugation constraint use one nontrivial free factor coordinate and its infinite-index cyclic centralizer. Include inverse positions in the monitored list, so changing from one color order to the other cannot hide a collision. This is one finite cocycle correction; all pairs are placed before applying (14), which includes every cross term.

For a chosen filter \(J_N=I_A^N I_B^N\) with \(N\ge1\), replace the two **source** seeds by \(Y=\mu Y^0,Z=\nu Z^0\) with the actual binomial factors of the forward interpolation §3. The distinguished coefficient at \(t\) is retained by its word-length isolation argument. The actual cocycle is \(J_N L\)-valued because \(\mu,\nu\) multiply the corresponding scalar duals on the right by their involutions. Each \(S_0(Y_i)\) is in \(J_N L\) and each mixed quadratic wedge has a leg there. For a same-index term with \(Y_i=\mu_iY_i^0\), its half has the literal integral expression
\[
          \sum_q \gamma_q [\,\mu_i^*X_i\wedge q\,\mu_i^*X_i\,],
       \qquad \mathcal F_0(Y_i^0,Y_i^0)=\sum_q\gamma_q(q-q^{-1}).
\]
Both of its legs are filtered; this is the exact same signed half under transport of each coefficient, not division in a quotient with possible torsion. Thus the correction to the defect has a leg in \(J_N L\) in every term. In particular it retains (15) and any desired finite augmentation order, as well as the actual homomorphism modulo the selected filter.

The satellites avoid only the finitely monitored coordinates. Neither (15) nor this literal interpolation establishes a single finite correction annihilating the entire reverse defect, or a true reverse lift into the discrete surface group.


## 11. Exact no-satellite reverse moves from orthogonal source reserves

There is a finite full-ring move on a specific real submodule of the remaining mixed defect. Let \(Y,Z,U,V\) be genuine compact classes of the **standard source** \(L_0\). Assume each is self-isotropic, \(\mathcal F_0(U,V)=0\), and all pairings between \(\{Y,Z\}\) and \(\{U,V\}\) vanish in the entire group ring. Put \(h=\mathcal F_0(Y,Z)\), which need not vanish. Starting from **any** supplied reverse \(s\), for arbitrary \(r,s_1\in R\) use (14) with four source slots \(Y,Z,U,V\) and the respective true target coefficients
\[
       r S_0(U),\qquad s_1 S_0(V),\qquad
       r^* S_0(Y),\qquad s_1^* S_0(Z).                            \tag{16}
\]
By simultaneous deck transport \([r X\wedge W]=[X\wedge r^*W]\); therefore the first and third linear terms cancel exactly, as do the second and fourth. All four self halves are zero. The only quadratic term is the ordered \(Y,Z\) term. Thus the full exact change is
\[
                      \omega'-\omega
                =[\,S_0(U)\wedge r^* h s_1 S_0(V)\,].              \tag{17}
\]
This calculation does not presume that any of the four **target** images are isotropic. If \(U,V\) are the same actual cycle, one simply has two source slots with that same compact dual; the same cancellation is literal and (17) is a genuine signed same-cycle wedge. In particular one does not replace either \(r\) or \(s_1\) by an augmentation or by a commutative scalar.

The kernel map difference satisfies \(D(U)=D(V)=0\), since all their pairings against the four source slots vanish. Hence the two target endpoints in (17) stay exactly fixed during this operation. Decompose any \(\zeta\in RhR\) as a finite sum of two-sided products and repeat (16), taking the current images of \(Y,Z\) each time. The net change is exactly \([S_0(U)\wedge\zeta S_0(V)]\) with no extra support outside that polynomial. In particular, whenever a specified actual component of the defect is the negative of such a wedge, it can be removed in finitely many true phases without affecting any other wedge coefficient. Because \(h\in J_{\mathrm m}\), the entire move preserves the exact mixed-wedge condition (15). If an actual congruence of the homomorphism itself modulo a two-sided star-stable ideal is also required, restricting both \(r,s_1\) to that ideal makes the four actual cocycle targets lie there; the corresponding exact operation uses that restricted two-sided product.

These source reserves are real in the literal standard source. In two selected handles \(i\ne j\), take \(Y=C_{ij}-S'_j\), \(Z=S'_i\) of §7; (12) gives \(\mathcal F_0(Y,Y)=\mathcal F_0(Z,Z)=0\) and \(h=(1-a_i)(1-b_j)\). The true two-handle region can be chosen disjoint from a remaining native handle. For \(g\ge3\) its simple native separator gives the choice \(U=V=S'_k\) for a remaining handle \(k\). For \(g\ge4\) two remaining native separators give distinct independent source endpoints, or a disjoint source block with an actual isotropic row from (13) gives the required pair. All cross-pairings of curves in physically disjoint source regions vanish for every deck translate. No common separator or isotope pair is assumed in the actual strong target. This proves finite cancellation of these whole signed mixed wedge directions, not that an arbitrary remaining mixed defect decomposes into directions available from the registered source reserves.

Independent analytic review checked the exact reverse wedge update and integral signed half, the actual pure-quotient reduction, monitored reverse interpolation with exact cochain filter, and the orthogonal-source-reserve four-pulse cancellation and fixed endpoints. No general defect factorization, isotropic target pair, or discrete reverse lift is asserted.
