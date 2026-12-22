# The quadratic deck-intersection moment is the commutator of the marked codes

Assume the true Heegaard product \(\Phi=(\alpha,\beta):\Gamma=\pi_1\Sigma_g\to P=F_A\times F_B\) is onto, and let \(K=\ker\Phi\). Work in the actual common cover \(S=\Sigma_K\). Choose dual integral bases of \(H_A,H_B\) so the [orientation tensor](R284-actual-partial-heegaard-compressions-and-brown-loday-orientation-tensor.md) is \(I_g\) up to overall sign. Use \((B\text{ row},A\text{ column})\) for the [exact integral code matrices](R288-common-kernel-coinvariant-tensor-and-actual-cutoff-lattices.md). A compact cycle \(C\) in \(S\) has a code via \(H_1(S)=K_{\rm ab}\to K/[\Gamma,K]\); denote any representative matrix by \(M_C\), defined modulo integer multiples of \(I_g\). Let
\[
 F(C,D)=\sum_{\rho\in P}(C\cdot \rho D)\,\rho\in R=\mathbb Z[P]
\]
for two compact oriented integral cycles, with the true geometric intersection pairing on the cover. The sum is finite. If \(I\) is the augmentation ideal, then \(F(C,D)\in I^2\), and the exact mixed quadratic moment, with the indicated surface orientation convention, is
\[
 \boxed{\displaystyle\
  \sum_{\rho\in P}(C\cdot\rho D)\,
       [\beta(\rho)]\otimes[\alpha(\rho)]
       = M_C M_D-M_D M_C .}
\]
Here \(\alpha(\rho)\), \(\beta(\rho)\) mean the actual projections of the deck group \(P\), and brackets in the sum are their abelianized values. The displayed sign uses \(x_i\cdot y_i=+1\) for the homology bases corresponding to A and B, and the definition \([u,v]=uvu^{-1}v^{-1}\) in the marked tensor code. Reversing the intersection convention reverses the same global sign. The right side is unchanged by both orientation shifts of \(M_C,M_D\).

## 1. First-order coordinates of the actual compact chains

Fix any standard one-vertex oriented cellulation of the original surface with its \(2g\) edges and single oriented relation cell. All computations lift to its true \(P\)-cover. The finite cellular 1-chain of a based surface loop is its lifted path chain \(\mathcal D(w)\in R^{2g}\), with a translate of an oriented reference edge written with a **left** coefficient. Thus
\(\mathcal D(uv)=\mathcal D(u)+\Phi(u)\mathcal D(v)\) and
\(\mathcal D(u^{-1})=-\Phi(u)^{-1}\mathcal D(u)\).
For \(k\in K\), its chain augmentation is zero coefficientwise: its projection is null in \(H_1(\Sigma;\mathbb Z)\) by full onto on abelianizations, and the primal one-vertex cellulation has zero ordinary 2-boundary, so it is zero as a cellular chain. This holds for every compact cycle, not only loops, by the same argument. Choosing a based loop to represent a given compact homology class is allowed since \(S\) is connected; any actual change of base stem changes no code.

For \(u\in\ker\alpha\), \(v\in\ker\beta\), their \(P\)-images commute and hence the exact chain of the commutator satisfies
\[
 \mathcal D([u,v])=(1-\Phi(v))\mathcal D(u)
                           +(\Phi(u)-1)\mathcal D(v).
\]
Reduce the coefficients modulo \(I^2\); only the augmentations of \(\mathcal D(u),\mathcal D(v)\) are then multiplied by the first-order terms. \(I/I^2\) identifies with \(P_{\rm ab}\) by sending \(p-1\) to \([p]\). Let \(x_i,y_j\) be the **integral homology basis** whose marked images are the dual A and B bases with the other coordinate zero. The basis is symplectic with \(x_i\cdot y_j=\delta_{ij}\); this is a linear re-expression of the fixed chain-coordinate basis after reduction modulo \(I^2\), and no lift of a prescribed homology basis to a surface homeomorphism is required. Denote the first-order group-ring classes of the respective P basis letters by \(A_i=a_i-1\), \(B_j=b_j-1\). For the code unit of this commutator with pure \(u\) giving B-index \(j\) and pure \(v\) giving A-index \(i\), the first-order chain is \(x_i\) with coefficient \(B_j\), and \(y_j\) with coefficient \(-A_i\). For all marked \(C\), therefore,
\[
     c_{x_i}\equiv\sum_j (M_C)_{ji}B_j,\qquad
     c_{y_j}\equiv-\sum_i(M_C)_{ji}A_i\pmod{I^2}.
\]
Indeed actual cross commutators generate \(K\) by the full Brown–Loday theorem; products add their compact path chains and actual conjugate transports act trivially to this order on augmentation-zero chains. Changing a lifted chain by a cap of the surface relation gives precisely the orientation shift at this order: the standard relation is a product of commutators, and applying the same first-order path identities yields the above expression for the tensor \(\pm I_g\). Alternatively compute the formula using any one actual commutator-product representative of the homology cycle; the final calculation is invariant under both shifts. No prescribed pure factorization length is used.

## 2. Use primal/dual chains, rather than pretending the cover intersection is ordinary cup

Represent \(C\) on the primal graph and \(D\) on its dual graph, with finite coefficients. Choose the positive dual edge \(e_s^*\) to cross the corresponding positive primal edge \(e_s\) with \(e_s\cdot e_s^*=+1\). Choose its reference lift crossing the chosen reference primal lift. Then the **exact** equivariant intersection is
\[
                        F(C,D)=\sum_s c_s\,\overline{d_s^*},
\]
where \(\overline{\rho}=\rho^{-1}\) on group-ring basis elements. A primal occurrence at translate \(u\) crosses the dual occurrence at \(v\) after translating the latter precisely by \(uv^{-1}\). This is the raw signed deck intersection even when \(C,D\) are represented by linear combinations; the chosen primal and dual edges have only the indicated transverse crossings. The dual cellulation too has one vertex and zero ordinary 2-boundary, so the projection of \(D\) is zero coefficientwise there as well. Hence both coefficient sets are in \(I\) and \(F\in I^2\).

To compare to the primal components of \(D\), use an actual cellular approximation to the identity homotopy from the primal cellulation to the dual. One can first move the primal vertex to the dual one along a fixed short connector and then read the dual edge paths. The induced equivariant finite chain matrix reduces under augmentation to the base change of coordinates on surface \(H_1\) (both ordinary 1-chain groups are exactly \(H_1\)). Thus modulo \(I^2\), since the primal coefficients of \(D\) already lie in \(I\), the dual coefficient is the ordinary pairing with \(e_s\):
\[
 d_s^* \equiv\sum_t (e_s\cdot e_t)d_t\pmod{I^2}.
\]
Any deck transports chosen in the chain comparison disappear to this order. Therefore the reduction of the exact intersection polynomial modulo \(I^3\) is just the symplectic contraction of the two first-order coefficient vectors with the inverse involution on the second:
\[
 F(C,D)\equiv
 \sum_i(c_{x_i}\overline{d_{y_i}}-c_{y_i}\overline{d_{x_i}})
                       \pmod{I^3}.
\]
The involution is negation on \(I/I^2\). The A and B first-order variables commute with one another in \(R\) (different product factors). Substituting §1 gives precisely the coefficients of \(M_C M_D-M_D M_C\) on the mixed monomials \(B_j A_i\). There is no assertion that same-factor variables commute.

The integral linear functional \(p\mapsto[\beta(p)]\otimes[\alpha(p)]\) on \(R\) kills \(I^3\): expand \((p-1)(q-1)(r-1)\) and note that its successive three differences annihilate this polynomial of degree two in the additive exponent vectors. It sends each \(B_j A_i\) to its indicated matrix unit. This proves the displayed identity over the integers. In particular the ordinary zeroth and additive first moments vanish by \(F\in I^2\).

## 3. Consequences for real contacts and for the distinct-color obstruction

Take two exposed geodesic classes \(C,D\) from the [genuine equivariant common-cover one-system](R302-effective-marked-code-search-and-common-cover-equivariant-one-system.md), with a chosen actual lift of each. Different translated circles meet at most once; coincident circles themselves have zero algebraic self-intersection. If \(r=\operatorname{rank}_{\mathbb Q}[M_C,M_D]>0\), their orbits are different and the nonzero coefficients of \(F\) are exactly genuine contacts with a single sign each. Let there be \(m\) intersections of each sign (augmentation gives these equal counts). The sums of the abelian A and B displacement vectors on the two sign classes agree by the first-moment vanishing. Subtract their common respective means from each list. The sum of the rank-one mixed tensors in each sign class is then a covariance-type matrix of rank \(\le m-1\) (the \(m\) centered columns have sum zero). Their difference is the quadratic moment and has rank \(\le2(m-1)\). Thus there are at least \(2+2\lceil r/2\rceil\) actual translate contacts, also actual projected visit pairs. In particular every exposed class of nonzero code has an exposed partner with at least four contacts: the total exposed ordinary-length roster generates \(K\) normally and therefore spans the tensor code, and a nonscalar matrix cannot commute with all representatives of a spanning roster modulo scalars. This is a necessary contact lower bound, not a decrease mechanism.

For the [distinct-color class-two polarization](R282-omitted-square-higher-lifts-and-common-cover-quadratic-adjustment.md), the displacement polynomial for a pair of distinct colors is an actual sum of two equivariant intersection polynomials \(F(C_c,D_d)+F(D_c,C_d)\) with the registered color order. Its mixed quadratic moment is accordingly a sum of two matrix commutators. In particular the **trace of this quadratic moment** annihilates the polarization, giving an exact additional affine-linear projection of that part of the obstruction. The additive image of the polarized mixed moments, when just those two colors vary, is all of \(\mathfrak{sl}_g(\mathbb Z)\): arbitrary compact-cycle codes are available, so individual matrix commutators can be realized by placing one cycle in each color. The products \([E_{ii},E_{ij}]=E_{ij}\) and \([E_{ij},E_{ji}]=E_{ii}-E_{jj}\) span all integral trace-zero matrices. This describes the additive image; it does not set an arbitrary full obstruction polynomial to zero, solve the trace affine offset, or infer an honest omitted-square lift. The even quadratic moment is not claimed to be a functional on the same-color inverse-signed block, where the inverse-displacement relation has the opposite parity.

## 4. Fixed-row trace obstruction even for an actual isotropic compact class

For one omitted color let \(\mu:R\to\operatorname{Mat}_g(\mathbb Z)\) be the integral mixed quadratic moment above. For a fixed actual compact \(C\), under any change of the actual first-stage lift from \(f\) to \(f'=f+d_D\), the [exact adjustment formula](R309-exact-finite-class-two-adjustment-by-compact-cover-cycles.md) gives
\[
          \mu(\lambda_{f'}(C))-\mu(\lambda_f(C))
                       =-[M_C,M_D].
\]
Thus the class modulo \(\operatorname{im}\operatorname{ad}_{M_C}\), and in particular every \(\operatorname{tr}(M_C^k\mu(\lambda_f(C)))\) for \(k\ge0\), is independent of the first-stage choice (the trace test for \(k=0\) does not even choose a scalar representative of \(M_C\)). Any nonzero such invariant forbids a literal unit row \(\lambda_f(C)=1\) for this fixed \(C\). If the two entire factor projections are \(1\), a group-ring unit would have to be this literal \(1\): a two-sided invariant order on \(F_A\times F_B\) forces every integral group-ring unit to be a signed monomial by unique minimum and maximum supports, and both projections then fix that monomial and its sign.

This distinction occurs even for an exactly isotropic compact cycle. In the [actual standard two-orbit example](R309-exact-finite-class-two-adjustment-by-compact-cover-cycles.md#4-a-second-actual-direction-removes-the-rank-one-obstruction-in-the-same-example) take its \(U\) with \(\mathcal F(U,U)=0,\lambda_{f_0}(U)=1\) for the indicated first-stage choice (or the same isotropic unit for the supplied modified choice there). For any \(\ell\), put \(r=(a_\ell-1)(b_\ell-1)\) and take the genuine compact class \(C=(1+r)U\), a finite integral sum of true translates. Its self-pairing remains zero, its entire two factor projections of \(\lambda\) remain \(1\), and its code and unit augmentation do not change. But at the indicated \(f_0\) its mixed trace is \(\operatorname{tr}\mu(1+r)=1\), so NO first-stage choice gives this isotropic \(C\) a group-ring unit. The obstruction concerns the specified compact direction, not the existence of the original \(U\) or of a discrete lift.

Conversely, a useful finite preprocessing for a proposed exact pure-normalized row is possible: given \(C,f\) with both whole factor projections \(1\), choose \(r\in J_{\rm mix}\) with \(\mu(r)=-\mu(\lambda_f(C))\), using the literal basis differences \((a_i-1)(b_j-1)\). Then \((1+r)C\) has zero mixed quadratic moment at that \(f\), with unchanged code and pure projections, and unchanged self-isotropy if \(C\) was isotropic. Indeed \(r\in I^2,\lambda_f(C)-1\in I^2\), so the correction product \(r(\lambda_f(C)-1)\in I^4\) is killed by \(\mu\). This elementary finite step does not invert \(1+r\) in \(R\) or cancel all higher displacements.
