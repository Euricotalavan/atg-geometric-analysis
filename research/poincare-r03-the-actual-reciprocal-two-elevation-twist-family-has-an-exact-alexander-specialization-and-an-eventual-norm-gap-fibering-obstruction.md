# Exact marked Alexander specialization, both-tail width and genus-gap obstruction for the actual reciprocal two-elevation twist family

R640. Supply the actual hyperbolic two-elevation exterior E=Q−int ν(R∪J) of the preceding normalization, over an arbitrary integral homology sphere Q, with the real local unknot R, signed ℓ=2d≠0 (d odd) and the true ordered oriented meridian variables x for μ_R, y for μ_J. Use the same actual reciprocal fillings s_q=μ_R+qλ_R, q∈Z, giving actual knots J_q in the same oriented Q by local surgery in the supplied known ball. No old simple branch projection is assumed after this filling. Write P(x,y)=Δ_{R∪J}(x,y)∈Z[x^±1,y^±1] up to a unit, and X(x_0,y_0)=x_E(PD(x_0,y_0)) for the actual marked Thurston norm (real numeric coordinates separate from the polynomial variables). Denote A=X(1,0).

## 1. All-q primitive Alexander identity from the actual meridian change and Torres formula

Use the primary Baker–Motegi, *Twist families of L-space knots, their genera, and Seifert surgeries*, Comm. Anal. Geom. 27 (2019), 743–790, §2, pp.750–752, or author's arXiv:1506.04455 https://arxiv.org/pdf/1506.04455#page=7 , printed preprint pp.6–8. Their Theorem 2.1 proof explicitly treats knots in a homology sphere, uses the ordered basis change on the identical two-cusp exterior, and proves its equation (⋆) by Torres relation (T2). The listed relations (T1)–(T3) give two-component reciprocity, single-component specialization and evaluation ±linking at (1,1). Lemma 2.5 gives each partial breadth mod2. We use the direct Laurent polynomial basis change, so no choice of torsion exponent normalization is required.

The actual surgery dual core c_q and J_q have the same two-cusp exterior E, by deleting the new core tube and retaining the unchanged exterior. On this exterior their actual oriented meridians are s_q and μ_J. Homologically, [s_q]=[μ_R]+qℓ[μ_J], so the old μ_R class is μ_cq−qℓ μ_J. The genuine linking of c_q and J_q equals ℓ with the core oriented so λ_R represents it positively: the genuine complementary basis (s_q,λ_R) has determinant +1, and after filling c_q is homologous to λ_R=ℓμ_J in E_q. Thus the new two-variable Alexander polynomial in the ordered actual core and J_q variables u,v is
Δ_{c_q∪J_q}(u,v) ≍ P(u v^(−qℓ),v)
because this is the same maximal abelian cover with the changed actual homology coordinates. Here ≍ means equality up to a Laurent monomial unit ±u^i v^j in two variables (±t^k in one). Set u=1 by the ordered Torres component-deletion formula:
\[
 \boxed{\quad P(t^{-q\ell},t)\ \doteq\
       \frac{t^\ell-1}{t-1}\,\Delta_{J_q}(t)
       \quad\text{for every }q\in\mathbb Z.\quad}
\]
For negative ℓ use the identical signed basis or reverse the appropriate original component and its associated variable; (t^ℓ−1)/(t−1) is a Laurent polynomial differing from the positive-|\ell| factor by a Laurent unit. Thus this displayed equation remains valid with the original signed ℓ, not a replacement of the actual μ relation. The polynomial Δ_{J_q} is nonzero for every q because J_q is a knot in the actual IHS Q and its Alexander polynomial satisfies normalization at t=1 equal to ±1 (ordinary Seifert matrix presentation). In particular the specialization is nonzero even for q=0; no generic cancellation assumption or exceptional q are needed for the identity.

Since R is an actual known-ball unknot in Q, its knot Alexander polynomial is 1: take the supplied embedded spanning disk, whose Seifert matrix is empty, giving determinant 1 by the ordinary IHS Seifert presentation. Alternatively its cyclic exterior cover has H1=0 by the actual π1=Γ_Q*Z and Γ_Q perfect. The other Torres relation is consequently
\[
 P(t,1)\doteq (t^\ell-1)/(t-1),\qquad P(1,1)=\pm\ell .
\]
In particular P≠0. Put w=br_x P, the maximum minus minimum exponent of x in its finite actual support. The specialization at y=1 implies w≥|\ell|−1 (cancellation can only shrink exponent breadth); the parity of both partial breadths is |\ell|−1 mod2 by BM Lemma 2.5, since the knots are in the IHS and their one-variable polynomials have even breadth. Thus **w is odd and positive**.

## 2. Eventual polynomial width and exact genus gap

Multiplying by a Laurent unit in x makes the lowest x exponent zero. Write P(x,y)=Σ_{i=0}^w f_i(y)x^i with f_0 and f_w nonzero. Denote the least and greatest y exponents of these two endpoint Laurent polynomials by l_0,h_0,l_w,h_w, respectively. For qℓ→+∞, all specialized monomials from x exponent i acquire exponent −qℓ i+j. Since the support is finite, for sufficiently large qℓ the highest exponent is h_0, contributed by the unique corresponding pair (0,h_0), and the lowest is −qℓ w+l_w contributed by (w,l_w). No other face can cancel those unique endpoint monomials, regardless of cancellations elsewhere. Similarly for qℓ→−∞ the highest exponent is |qℓ|w+h_w and the lowest is l_0. Thus exactly
\[
 \operatorname{br}P(t^{-q\ell},t)=
 \begin{cases}
 |q\ell|w+h_0-l_w,&q\ell\gg0,\\
 |q\ell|w+h_w-l_0,&q\ell\ll0 .
 \end{cases}
\]
Denote these two fixed intercepts by η_+ and η_- respectively (the subscript is the sign of qℓ). The ordinary Laurent factor in §1 has breadth |\ell|−1 and nonzero unit extremal coefficients. Multiplication of nonzero Laurent polynomials adds breadth, so for all q
\[
 \operatorname{br}\Delta_{J_q}=\operatorname{br}P(t^{-q\ell},t)-(|\ell|-1).
\]
In particular the exact eventual half-breadth increment per unit |q| on either tail is |\ell|w/2=|d|w, an odd positive integer. This follows from genuine algebraic support, not from the assumption that a particular actual knot fiber exists.

Combine the independently reviewed preceding R640 exact actual genus theorem on long slopes:
\[
 2g(J_q)=X(-q\ell,1)-|\ell|+1 .
\]
Write X(-qℓ,1)=|qℓ|A+κ_σ on the matching sufficiently long signed tail, with σ the sign of qℓ (this simply relabels its two signed intercepts). Since x_E parity gives A odd, and w odd above, we obtain the exact gap
\[
 \boxed{\quad 2g(J_q)-\operatorname{br}\Delta_{J_q}
 = X(-q\ell,1)-\operatorname{br}P(t^{-q\ell},t)
 = |q\ell|(A-w)+(\kappa_\sigma-\eta_\sigma).\quad}
\]
The first identity holds on the entire long tail before taking the eventual affine support description. The left hand side is always nonnegative (usual one-knot Seifert matrix gives a polynomial of breadth at most 2g). It follows by letting |q|→∞ that A≥w. If strict then A−w is even and at least two, so on BOTH signed long tails the deficit of Alexander breadth below twice the genuine Seifert genus grows at least linearly with leading coefficient 2|\ell|. The intercepts may differ. If A=w, each tail's nonnegative gap is its exact constant κ_σ−η_σ. These conclusions require no arbitrary-class Alexander norm theorem; they follow here from the actual filling formula and true genus identity.

## 3. Exact necessary fibering tests

If a knot J_q in this actual homology sphere is fibered, its true compact connected fiber has one boundary circle and genus g(J_q). In the infinite cyclic cover of its knot exterior, homology H1 is free abelian of rank 2g(F) on the actual fiber, with its Laurent module action the return-map integral automorphism H. Its Alexander polynomial is thus represented up to ±t^k by det(tI−H), of breadth 2g(F) and first and last coefficient ±1. The fiber realizes the norm by Thurston's original fiber norm theorem; the ordinary knot Seifert generator norm argument gives g(F)=g(J_q). Therefore a positive gap above is a genuine obstruction to fibering of J_q.

Consequently A>w implies **both sufficiently long actual signed reciprocal twist tails are nonfibered**, with an explicit odd-coefficient linear genus growth but a strictly smaller odd-coefficient half-Alexander growth. If A=w but κ_σ>η_σ, that signed tail is still nonfibered. Also it is necessary on the qℓ≫0 tail that the magnitudes of the coefficients of y^{h_0} in f_0 and y^{l_w} in f_w both be one; this is exactly the surviving high/low coefficient condition in the specialized polynomial, and dividing by the Torres factor preserves the magnitudes at its extrema. On the qℓ≪0 tail the analogous pair is y^{h_w} in f_w and y^{l_0} in f_0. If either magnitude differs from one, the indicated entire sufficiently long tail is nonfibered. These are necessary, not sufficient, tests; no strict width gap or monicity failure is asserted for every actual E. The independently established actual fibered-face criterion gives an exact topological alternative, while these polynomial obstructions are directly computable in the supplied parent.

Attribution: the all-q specialization and partial-width parity are Baker–Motegi's primary identities in the indicated marked setting. The new combination here is with the actual high-distance, same-source normalization and exact genus growth, including both signs and the actual norm-gap and coefficient register. It does not assert the original source is known, nor identify a knot via its Alexander polynomial.
