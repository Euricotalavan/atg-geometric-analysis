# An actual simply connected nonstandard three-strand knot braid can only be a single opposite-sign stabilization after an axis shear

This is a severe restriction on the supplied *actual* classical three-strand KNOT-braid plus ordinary unknot axis surgery model, regardless of which degeneration cusp is short. It controls the entire braid word up to conjugacy, full axial shear, and one remaining integer, not just a numerical slope register. It uses the general-IHS instanton chain for the genuine surgery dual, not a knot Floer theorem restricted to S³. No arbitrary-source normalization into three braid strands is claimed.

Supply an actual classical positive-direction three-strand closed knot braid K in the actual exterior solid torus of an unknot axis A, with true linking +3. Its genuine oriented capped pointed monodromy is pseudo-Anosov. Cap the two actual classical cusps along primitive rational slopes, yielding a simply connected Q. Suppose Q not the known standard sphere. Then after an actual same-Q physical axis shear, conjugacy, and if necessary mirroring the whole actual model, the genuine braid is

                         σ₁^a σ₂⁻¹,    a≥1 odd.

In particular it is the literal negative Markov stabilization of a two-braid, and in the new classical embedding K is a (2,a)-torus knot (including the unknot at a=1). THIS statement does not simply destabilize the two-cusp model: removing the stabilization may move the actual axis relative to K and its surgery mark. No assertion of same-Q two-strand descent by ordinary Markov destabilization is made.

## 1. A genuine Alexander torsion specialization of the retained partial bank

By
[poincare-r03-seat3-R788-an-actual-simply-connected-degree-one-knot-braid-residual-has-a-nontrivial-lens-axis-cap-and-an-integral-knot-cap.md](poincare-r03-seat3-R788-an-actual-simply-connected-degree-one-knot-braid-residual-has-a-nontrivial-lens-axis-cap-and-an-integral-knot-cap.md) @16:37:43.555978Z7682B
and the broader actual oriented source-dual calculation
[poincare-r03-seat3-R790-an-actual-unknot-axis-two-component-surgery-has-a-portable-signed-lens-recognition-whenever-the-axis-order-divides-winding-square-minus-one.md](poincare-r03-seat3-R790-an-actual-unknot-axis-two-component-surgery-has-a-portable-signed-lens-recognition-whenever-the-axis-order-divides-winding-square-minus-one.md) @17:35:11.933075Z6180B,
we may orient the two actual cap slopes as p μ_A+q λ_A, b μ_K+λ_K with p≥2, gcd(p,3q)=1 and s=pb−9q=±1. In fact p>2, since p=2 divides 3²−1 and the exact signed-lens recognition gives Q standard in that case. Keep the actual axis-only fill U=E(p μ_A+q λ_A), exterior of the genuine second cap core J in Q. The actual signed integral surgery Q_{−sp}(J)=L(p,q) is a known lens, so the general-IHS instanton chain @17:25:27.686476Z16893B applies to actual J: every nonzero Alexander grade has dimension one, and its symmetric normalized Alexander polynomial Δ=Δ_J has all nonzero coefficients ±1, alternating in order with first and last +1. There is no assumption Q itself known S³.

In the actual two-cusp E, use the true abelian character induced by H₁(U)=Zh, which sends classical μ_A to −3q and μ_K to p. On the actual cap solid torus its core has value 3: the true longitudinal slope c μ_A+d λ_A with pd−qc=1 represents 3h because [λ_A]=3[μ_K]. Thus the true infinite cyclic coefficient system specializes the actual multivariable link Alexander polynomial by x↦t^(−3q), u↦t^p. The filled-axis solid torus has torsion (t³−1)⁻¹, and the unbranched actual boundary torus has torsion 1 in this coefficient field (its core character is nonzero). The old E torsion is the multivariate Alexander invariant with this specialization. The new actual knot exterior U torsion is Δ_J(t)/(t−1), up to a Laurent monomial unit. These are the actual torsion identities of Milnor/Turaev and the usual exact torsion excision sequence, as stated in Kadokami, *Reidemeister torsion and lens surgeries on knots in homology 3-spheres I*, Osaka J. Math.43 (2006), pp827–828 Theorems 2.1/2.2 (primary https://ir.library.osaka-u.ac.jp/repo/ouka/all/11351/1794ojm.pdf#page=4). All the complexes here are acyclic over Q(t): the actual knot exterior has nonzero Alexander polynomial in an IHS, and the actual cap and seam torus are acyclic as their core characters nonzero; the actual excision sequence then makes E acyclic.

For completeness the specialized E torsion can be calculated directly by the actual braid mapping torus presentation so no invalid specialization of a zero determinant is needed. H. R. Morton, *The multivariable Alexander polynomial for a closed braid*, Contemp. Math. 233 (1999), Theorem 1 and §2.1, primary https://www.liverpool.ac.uk/~su14/papers/multiburau.pdf#page=3, gives det(I−x B_β(u)) for the actual braid plus axis, where B is the reduced Burau matrix. The proof deletes the stable-generator column of the actual Fox relation matrix, divides by 1−x (the true stable word column elementary chain factor), and cancels the invariant unreduced eigenfactor to obtain the reduced matrix determinant. The same calculation is valid over Q(t) in this actual specialized system since x=t^(−3q)≠1 (p>2 and primitive p,q force q≠0). In this convention x is the positively oriented actual axis-meridian time loop; equivalently relation Fβ(g)=x⁻¹gx gives the displayed matrix (see Morton proof p4–6). A convention replacing the braid action by its inverse and reversing time must consistently reverse these coordinates as well. The physical sign is calibrated by the actual axial disk shear: a positive full twist adds 6 crossings and multiplies the reduced Burau matrix by u³, while the transported cap denominator is q+p. The determinant specialization is unchanged, exactly as the physical homeomorphism.

The actual total identity is therefore, up to ±t^k,

             (1+t+t²) Δ_J(t)  ≍
      1 − t^(−3q) tr B_β(t^p) + t^(−6q) det B_β(t^p).

Here det B_β(u)=(-u)^w, where w is actual braid exponent sum, and w is even since a genuine three-cycle knot permutation is even. The first and last displayed monomial terms lie respectively in exponent residue classes 0,−6q modulo p, while all trace terms are in −3q modulo p. These three classes are distinct because gcd(p,3q)=1 and p>2. This separation is independent of common monomial shifts.

## 2. Alternating instanton support forces coefficient-one Burau trace

For any symmetric normalized polynomial with alternating nonzero ±1 coefficients, every coefficient of (1+t+t²)Δ has absolute value at most one: it is the sum of at most three consecutive coefficient positions, and the nonzero entries within such a window alternate, hence their sum is 0 or ±1. Multiplying by a Laurent monomial unit does not alter the bound. Apply this to the genuine dual polynomial just obtained. Since the three residue classes above cannot interfere, every coefficient of the original reduced Burau trace tr B_β(u) has absolute value at most one. In particular no cancellation between a trace coefficient and either outer monomial could conceal a multiple trace coefficient after filling.

## 3. Exact pseudo-Anosov three-braid normal form and nonnegative trace

Use the classical Murasugi classification of B₃ conjugacy classes with its actual pseudo-Anosov type. It gives, for genuine pseudo-Anosov β, after conjugacy,

                 β = c^k σ₁^{a₁} σ₂^{-b₁} ··· σ₁^{a_m} σ₂^{-b_m},
                 a_i,b_i≥1, m≥1, c=(σ₁σ₂)^3.

The other classes c^k σ₂^u are reducible or periodic, and c^k σ₁^u σ₂⁻¹ for u∈{−1,−2,−3} are periodic or reducible: on the actual double-capped torus lift their SL₂Z traces are respectively ±2 or ±1,0,∓1, excluding hyperbolicity. A pseudo-Anosov four-punctured sphere lifts to genuine hyperbolic torus matrix; this is also the standard BH pillowcase correspondence. Primary normal form discussion in Morton, *Alexander polynomials of closed 3-braids*, Math. Proc. Camb. Phil. Soc.96 (1984), 295–299, author's copy §2 https://livrepository.liverpool.ac.uk/3005304/1/Alexander3braids.pdf#page=3 and Murasugi class Ω₆; see also Hubbard–Lee's exact displayed classification in §3.2 https://par.nsf.gov/servlets/purl/10184339#page=10. Conjugacy is actual fiber chart isotopy of the closed braid retaining its axis and framing; the central power can subsequently be changed by the true same-source axial disk shear @17:27:07.479161Z7582B. It does not change trace coefficient absolute values since the Burau matrix of c is a monomial times identity.

Set u=−x temporarily (x now a purely algebraic trace variable, not the old axis character). In the standard reduced Burau representation, the two alternating generators are the genuine matrices

       B(σ₁)(−x) = [[x,1],[0,1]],     B(σ₂⁻¹)(−x) = [[1,0],[1,x⁻¹]].

These are precisely Morton's matrices in §2 of his 1984 paper. Thus each block has a matrix with nonnegative Laurent-polynomial coefficients:

       M(a,b) = [[x^a + P_a Q_b, P_a x^(−b)], [Q_b,x^(−b)]],
       P_a=1+x+···+x^(a−1),   Q_b=1+x⁻¹+···+x^{−(b−1)}.

Every upper-left polynomial contains at least one occurrence of x^0 and one occurrence of x^1, even if a=1 (then x^1 is x^a); this uses only b≥1. If m≥2, the upper-left entry of their full product contains the full term ∏_i (x^{a_i}+P_{a_i}Q_{b_i}), whose x^1 coefficient is at least m simply by choosing one of the contributing x^1 terms and constant terms from the others. All further contributions to the matrix and its trace are nonnegative. Therefore the trace has a coefficient at least two, contradicting the exact coefficient-one gate. This is also consistent with Morton's Theorem 1 on the coefficient of x after degree normalization. We conclude m=1.

For a single block, tr M(a,b)=x^a+x^(−b)+P_a Q_b. If a,b≥2 its constant coefficient is ≥2 from the distinct summands 1·1 and x·x⁻¹, contradiction. Thus min(a,b)=1. The true overall braid has a three-cycle permutation, and the full twist is pure, so both a,b are odd: both transposition powers must be odd (otherwise their product cannot be a three-cycle). Remove the full twist by the physical axial shear: it genuinely changes the classical embedded braid carrying both original surgery caps. If a=1 instead of b=1, mirror the whole classical pair and conjugate to swap σ₁ and σ₂, then cyclically conjugate the product; this gives σ₁^b σ₂⁻¹ with b positive odd. Finally the one occurrence of σ₂⁻¹ is a literal Markov destabilization site, hence the classical knot alone is a (2,a)-torus knot in the newly chosen known S³, though the actual axis marking is NOT thereby removed. This completes the word restriction.

No general Poincaré recognition or forcing of three strands, and no same-source destabilization claimed.
