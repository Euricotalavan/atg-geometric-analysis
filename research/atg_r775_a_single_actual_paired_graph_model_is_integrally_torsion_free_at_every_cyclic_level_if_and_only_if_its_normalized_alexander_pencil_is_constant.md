# A single actual paired graph model is integrally torsion-free at every cyclic level if and only if its normalized Alexander pencil is constant

Supply a genuine paired zero-Hopf IHS two-color chart with actual graph cyclic tower Y_d and its exact integer normalized Alexander pencil F(x) from the independently verified genuine Laurent and finite cyclic MV registers @09:18:44.540641Z9524B and @08:50:49.800784Z12732B. Thus F(x)∈Z[x], F(0)=F(1)=1, and the abelian group H1(Y_d) is Z plus the actual finite cyclic module obtained from the graph Laurent matrix by t^d=1. In particular if its square presentation is integrally unimodular, the finite cyclic torsion and every extra free direction vanish; its ordinary integer determinant has absolute value one exactly when that cokernel vanishes. The Laurent determinant, up to the one fixed normalization sign, equals F(2+t+t^{-1}).

Then for a SINGLE such fixed chart the following are equivalent:
  (i) H1(Y_d;Z)=Z for EVERY positive integer d;
  (ii) H1(Y_d;Z)=Z along a cofinal divisibility roster (every positive integer divides at least one of its specified d values);
  (iii) F(x)≡1;
  (iv) The genuine common infinite cyclic graph cover has H1=0.
No fibering or source recognition is implied.

Consequently combining this with the actual same-source μ=0 normalization
 poincare-r03-every-actual-rochkhlins-zero-integral-homology-sphere-admits-a-same-source-paired-model-with-identically-unit-graph-alexander-pencil-by-even-K3-stabilization-and-physical-repair.md @10:07:32.695316Z17697B,
an actual oriented IHS Q admits SOME actual paired chart which works on all cyclic levels if and only if μ(Q)=0. For an actual μ(Q)=1 IHS, the independently established arbitrary finite roster theorem
 atg_r775_every_actual_paired_ihs_source_admits_arbitrary_finite_rosters_of_torsion_free_graph_cyclic_levels_by_generalized_geometric_doubling_and_integral_polynomial_linearization.md @10:07:57.103110Z19354B
is therefore genuinely sharp in its finite-roster qualification: every finite set of levels can be made to have H1=Z simultaneously, but no one actual paired chart can have this on EVERY level.

## 1. Actual cyclic determinants and the elementary resultant condition

Let r=deg F. Write P(t)=t^r F(2+t+t^{-1}) ∈Z[t]. If r=0 then F=1 by the normalization and there is nothing to prove. Otherwise P has degree 2r, its leading and constant coefficients are the same nonzero integer (the leading coefficient of F), and its roots are all nonzero. The integer presentation determinant on the actual cyclic coefficient ring Z[t,t^{-1}]/(t^d−1) is, in absolute value,
              R_d=|product_{ζ^d=1} P(ζ)| .
Indeed the genuine cyclic group-ring translation matrix diagonalizes over C with its d distinct root-of-unity eigenvalues. The extra factors ζ^r between P and the actual Laurent determinant have absolute value one; the red-block normalization sign also does not affect the absolute value. Thus R_d is the true absolute integer determinant of the genuine finite graph module presentation. If all these H1 groups are exactly Z, each of their reduced cokernels vanishes and R_d=1. A root of unity among the roots of P would give R_d=0 at a multiple of its order, so none can occur.

If d divides e, every zero modulo t^d−1 is a zero at that same root of unity for the e-level, and more directly the actual module specialization at d is the quotient of that at e by imposing t^d−1=0. Hence if the e-level cokernel is zero, so is the d-level cokernel integrally. This proves that (ii) implies (i) and the converse is immediate.

## 2. Elementary simultaneous recurrence produces Mahler measure one

Factor P(t)=a∏_{j=1}^{2r}(t−α_j) over C, with roots repeated according to multiplicity and nonzero integer leading coefficient a. The exact elementary product identity gives
              R_d = |a|^d ∏_{j=1}^{2r}|α_j^d−1|.
Under (i) this is 1 for every d and no α_j is a root of unity.

We require no transcendence-theoretic lower bound on unit-circle factors. Let the finitely many roots of absolute value one have ordered vector z in the compact product of unit circles. There are unbounded positive integers k_l with z^{k_l}→1 in this torus. Proof: if all powers were a finite set, take unbounded multiples of their common order. Otherwise the sequence of nonnegative powers has an accumulation point; choose a strictly increasing subsequence n_l tending to infinity with z^{n_l} converging to that point, then refine to have n_{l+1}−n_l→∞. The ratios z^{n_{l+1}−n_l} converge to 1. If there are no unit-modulus roots, any k_l→∞ works. Put d_l=k_l+1. For each actual unit-circle root α_j we obtain α_j^{d_l}→α_j≠1. Thus |α_j^{d_l}−1| is bounded above and bounded away from zero eventually, and its d_l-th root tends to 1. For |α_j|<1 the same limit is 1 by ordinary convergence to zero, and for |α_j|>1 the d_l-th root tends to |α_j| by factoring out α_j^{d_l}. Taking d_l-th roots of the exact resultant product now gives
                   1=|a|∏_j max(1,|α_j|).
Each factor is at least one, including |a| which is a positive integer. Hence |a|=1 and every root has absolute value at most one.

Since P has a nonzero integral constant coefficient, the product of root absolute values equals |P(0)/a|≥1, while each is at most one. Therefore every root has absolute value precisely one.

## 3. Elementary Kronecker argument and genuine module conclusion

For completeness the needed algebraic-integer fact has a short proof here. Normalize P to monic (multiply by sign). For each positive k form the monic polynomial P_k(T)=∏_j(T−α_j^k). Its coefficients are symmetric integer polynomials in the original roots, hence integral by the fundamental theorem of symmetric polynomials and the monic original P∈Z[t]. Its coefficient absolute values are bounded uniformly in k by the relevant binomial coefficients, because all |α_j|=1. Only finitely many such monic integer polynomials can occur. The union of their finite root sets is a finite set. Each sequence α_j^k lies in that finite union for all k, so two distinct positive powers of α_j coincide; each α_j is a root of unity. This contradicts the exact absence of root-unity roots proved from the true cyclic determinants unless P has no roots. By the known degree 2r of P this means r=0, and F(0)=1 gives F≡1. Thus (i) implies (iii).

If F≡1, the genuine square Laurent presentation matrix has determinant a Laurent unit (indeed the constant ±1), hence has an integral Laurent inverse by its adjugate. Its actual cokernel H1 of the common infinite cyclic cover is zero, and every cyclic specialization likewise is invertible over the actual integer cyclic coefficient ring. This proves (iv) and (i). Conversely if the common infinite cyclic H1 vanishes, that square matrix over the commutative Laurent ring is surjective and thus invertible (a right inverse exists by choosing preimages of the finite free basis; determinant a unit). Its normalized Laurent determinant is F(2+t+t^{-1}), invariant under t↔t^{-1}. The only Laurent units invariant under this inversion are ±1; evaluating at t=-1 gives F(0)=1. As substitution x=2+t+t^{-1} is injective on Z[x] by the highest Laurent exponent, F≡1. This completes all equivalences.

The actual Rokhlin-only consequence uses the exact independent μ=0 theorem's sufficiency and necessity: a real same-source spin K3 stabilization/paired repair gives a constant-pencil chart when μ=0, whereas a constant pencil implies zero signature of the true even surgery trace, hence μ=0. For μ=1 every actual paired model therefore fails (i), even though arbitrarily many specified finite levels can be normalized in another actual model by the independent finite-roster construction. There is no convergence of those diagrams to a single tame source presentation implied. No source sphere theorem, norm-zero assertion, or arbitrary group recognition follows.

Independent hostile WHOLE requested, particularly the genuine integral cyclic determinant condition, recurrence subsequence avoiding all unit-circle small factors simultaneously, and constant-penciled actual module and μ consequence.