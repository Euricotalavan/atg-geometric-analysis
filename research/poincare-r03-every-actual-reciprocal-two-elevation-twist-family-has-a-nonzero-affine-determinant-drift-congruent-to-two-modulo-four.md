# Nonzero exact affine determinant drift in every actual reciprocal two-elevation twist family

R640. Supply the actual two-elevation link R∪J in an integral homology sphere Q with the carried local unknot R and signed linking ℓ=2d, d odd, d≠0. Let J_q be the actual knots in the same oriented Q obtained by the genuine s_q=μ_R+qλ_R reciprocal surgeries, with q∈Z. This conclusion does not need any hyperbolic or distance assumption; these hold for the normalized application.

In the usual symmetric integral Alexander normalization Δ_{J_q}(t)=Δ_{J_q}(t^(−1)), Δ_{J_q}(1)=1, put a0=Δ_J(−1). Then there is an exact marked integer C such that
\[
 \boxed{\quad \Delta_{J_q}(-1)=(-1)^q(a_0+q C),\qquad
     \det(J_q)=|a_0+q C|,\qquad C\equiv 2\pmod4.\quad}
\]
In particular C cannot vanish. This is an actual nonzero linear determinant drift in both tails, unlike a possible constant drift for general twist families. Each prescribed odd determinant N can occur for at most two integers q, precisely the integral solutions q=(N−a0)/C or q=(−N−a0)/C. The determinant is always odd. No implication about the old branch presentation after twisting, fibering, or source recognition is made.

## 1. Fixed signed Alexander normalization

Let x,y be the genuine meridian variables on the original two-cusp E, in order (R,J), and let P(x,y) be a Laurent representative of its multivariable Alexander polynomial. Primary Baker–Motegi, *Twist families of L-space knots, their genera, and Seifert surgeries*, Comm. Anal. Geom. 27 (2019), 743–790, §2 equations (T1)–(T3) and (⋆), Lemma 2.5; author's arXiv:1506.04455, https://arxiv.org/pdf/1506.04455#page=7 . These primary formulas concern actual homology-sphere links, not an assumed known sphere. By Torres evaluation P(1,1)=±ℓ, choose its overall sign so that P(1,1)=ℓ.

Put S_ℓ(t)=(t^ℓ−1)/(t−1)∈Z[t^±1], valid with the actual signed ℓ; it is nonzero and S_ℓ(1)=ℓ. The exact genuine all-q specialization, independently derived from the actual change of ordered meridians (s_q,μ_J) and Torres deletion, gives
\[
 P(t^{-q\ell},t)\doteq S_\ell(t)\Delta_{J_q}(t).
\]
Recall the basis change briefly: the exterior of the new actual core c_q and J_q is exactly the old E, with μ_cq=s_q, so the old μ_R is μ_cq−qℓμ_J. The new core has true winding/linking ℓ with J_q because its oriented complementary actual slope is λ_R. Set the new core variable equal to one in the transformed two-variable polynomial using Torres. A negative ℓ gives the same Laurent formula up to a unit, since S_ℓ differs from S_|ℓ| by a Laurent unit. For all q the actual J_q lies in the same oriented Q by the genuine known-ball numerator-one surgery on its local unknot, and Δ_{J_q} is nonzero with normalization at 1. Thus
\[
 F_q(t)=P(t^{-q\ell},t)/S_\ell(t)\in\mathbb Z[t^{\pm1}]
\]
is a genuine Laurent representative equivalent to Δ_{J_q} by a monomial unit. It satisfies **F_q(1)=1** since P(1,1)=ℓ. This removes the independent sign ambiguity, but one must still track its monomial shift for the signed value at −1.

By two-variable reciprocity (primary (T1) above), for some integers a,b we have
\[
 P(x,y)=x^a y^b P(x^{-1},y^{-1}).
\]
The sign here is positive (or follows by evaluating the nonzero P(1,1)). Necessarily a is the sum of maximum and minimum x exponent, by matching support under this equality. Thus a has the parity of the x-breadth. Similarly b has the parity of the y-breadth. Primary Lemma 2.5, for nonzero linking, gives both breadths congruent to |\ell|−1 modulo 2 (the proof uses reciprocity and nonzero Torres specializations to the two actual one-knot polynomials). Since ℓ is even, both a,b are odd.

The signed factor obeys the exact identity S_ℓ(t)=t^{\ell-1} S_ℓ(t^{-1}), for positive or negative nonzero ℓ, by elementary Laurent arithmetic. Consequently
\[
 F_q(t)=t^{m_q}F_q(t^{-1}),\qquad m_q=-q\ell a+b-\ell+1 .
\]
The exponent m_q is even because ℓ is even and b odd. Therefore the standard symmetric normalized representative of the knot Alexander polynomial is exactly
\[
 \Delta_{J_q}(t)=t^{-m_q/2}F_q(t).
\]
It is symmetric, integral, normalized at 1; uniqueness within ±t^k equivalence follows by support (any further monomial shift preserving symmetry of a nonzero polynomial must be trivial). With ℓ/2=d odd and a odd, the true exponent satisfies
\[
 (-1)^{-m_q/2}=(-1)^q(-1)^{-m_0/2}.
\]
This sign correction must not be omitted when quoting the signed determinant value.

## 2. Derivative at the removable specialization and the forced nonzero drift

For the original even nonzero ℓ one has S_ℓ(−1)=0 and
\[
 S'_\ell(-1)=\frac{\ell(-1)^{\ell-1}}{-2}=\ell/2\ne0
\]
by differentiating the Laurent quotient (also valid for negative exponents at t=−1). Likewise P(1,−1)=0 either by the ordinary Torres relation deleting R or by the all-q specialization at q=0. Since the substitution t^(−qℓ) equals 1 at t=−1 and its derivative there is qℓ, the exact identity P(t^(−qℓ),t)=S_ℓ(t) F_q(t) differentiates at that point to
\[
 F_q(-1)=2q P_x(1,-1)+(2/\ell)P_y(1,-1).
\]
No limiting or analytic assumption is required: this is the derivative of an actual Laurent polynomial equality at a simple factor root. The second term is F_0(−1), an integer. Setting ε=(-1)^(-m_0/2), the signed normalized formula becomes
\[
 \Delta_{J_q}(-1)=(-1)^q\big[\Delta_{J_0}(-1)+q C\big],
 \qquad C=2\epsilon P_x(1,-1)\in2\mathbb Z .
\]
In our case \(d\) and \(a\) are both odd, so the factor (-1)^q really occurs.

For any symmetric integral Laurent polynomial Δ(t) normalized to Δ(1)=1, write Δ(t)=u_0+∑_{i>0}u_i(t^i+t^{-i}). Then Δ(−1)−Δ(1)=−4∑_{i>0,\ i\ \mathrm{odd}}u_i. Thus every actual such knot Alexander value is 1 modulo 4, including J_0 and J_1. Apply the just-proved exact signed formula at q=1:
\[
 1\equiv -(a_0+C)\equiv -(1+C)\pmod4 .
\]
It follows that **C≡2 mod4**. In particular C is nonzero, with |C|≥2. This uses the symmetric signed normalization and the true \(\ell=2d\) with odd \(d\), not merely that the linking is even.

For clarity the integer C is independent of the remaining arbitrary choice of monomial representative P. Replacing P by x^i y^j P with P(1,1)=ℓ unchanged changes the reciprocity exponents to a+2i,b+2j, so m_0 changes by 2j and ε changes by (-1)^j. At (1,−1) the new P_x equals (-1)^j times the old because the additional term i P(1,−1) vanishes. These signs cancel. Changing orientation of one true component changes the variable/sign conventions consistently; here C is the exact register in the supplied original marking and reciprocal q.

The ordinary determinant of the actual knot is the absolute value of its symmetric normalized Alexander polynomial at −1, proving the stated absolute affine law and finite prescribed-determinant test. In particular, in any fixed actual parent with this linking residue, both signed long reciprocal tails have unbounded determinants, irrespective of which tail is fibered or how the norm compares to Alexander breadth. This is an exact constraint on the real same-source twist family; it is not a proof of any prescribed determinant occurring or a recognition of Q.
