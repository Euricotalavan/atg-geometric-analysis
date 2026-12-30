# The actual mixed three-braid has a colored positive two-state transfer and a six-block bound under coherent odd character weights

Supply the actual 2+1+1 four-puncture pseudo-Anosov braid suspension and genuine simply connected filling of the R791 Hopf-pair and colored torsion notes @17:57:13.147730Z11178B and @18:03:26.073156Z8891B. Assume its supplied nonstandard branch. After the actual conjugacy and central shear of the classical Murasugi normal form as used in the R791 actual single-knot word theorem @17:48:41.935480Z10870B, write its actual braid word

    β = σ₁^{a₁} σ₂^{-b₁} ... σ₁^{a_k} σ₂^{-b_k},  a_i,b_i≥1,

with the two K-strands and one B-strand transported literally at each crossing. The same normal-form theorem applies to the actual 3-braid mapping class regardless of its permutation. Thus this is a conditional geometric word normal form for the supplied mixed braid, not a topology change in the unknown source. All surgery coordinates below are those after the true central shear, with D≠0, x_A=−q_A R_A, x_B=−q_B R_B as before.

Then the actual colored trace on twisted page H₁ has a two-state representation by triangular matrices whose entries are Laurent monomials/sums, with actual colors transported. Replacing the two independent color values by −U,−V makes EVERY matrix entry a nonnegative Laurent polynomial in U,V. In this formal trace, the coefficient of the monomial U plus that of V is at least k, regardless of the actual exponents a_i,b_i or starting location of the singleton tip. Consequently if the two actual nonzero character weights D,x_B have the same 2-adic valuation (equivalently both D/g,x_B/g odd for g=gcd(|D|,|x_B|)), then the genuine actual mixed braid word has at most SIX positive/negative block pairs. This is a real syllable bound in the specified parity slice, not recognition of the remaining words. No word length or parity forcing is asserted outside this guard.

## 1. Literal colored Fox projection to two states

Use the actual based meridian bouquet of the punctured disk and the exact colored Fox operation of the R791 companion. At a step with target colors z₁,z₂,z₃, the source colors are permuted by that actual elementary crossing. Work first over the rational function field of the two independent formal puncture colors. In C₁ define normalized basis f_i=e_i/(z_i−1); each has boundary 1. The actual twisted H₁ is the kernel of the row (z₁−1,z₂−1,z₃−1), with basis

    a=f₁−f₂,   b=f₂−f₃.

This defines the basis in EACH actual target/source color tuple separately. A positive Artin σ₁ has source colors (z₂,z₁,z₃), and its actual Fox columns are e₁↦(1−z₂)e₁+z₁e₂, e₂↦e₁, e₃↦e₃. Source normalized f₁ maps to −(z₁−1)f₁+z₁f₂ in the target, f₂↦f₁, f₃↦f₃. Thus source a↦−z₁a and b↦a+b. Its two-state matrix is

    U(z₁) = [[−z₁,1],[0,1]].

The corresponding σ₂ positive matrix is [[1,0],[z₂,−z₂]]. Inverting this actual map with the target/source colors interchanged gives the actual negative σ₂ matrix in target color tuple z₁,z₂,z₃:

    L(z₃) = [[1,0],[1,−z₃^{-1}]].

The matrix product is taken in the actual Artin composition convention, carrying the current colors to the next tuple by the indicated transposition. At the end the color tuple returns because β preserves the actual components. Therefore the trace of the resulting 2×2 product is exactly the actual trace of the page return, not a matrix on arbitrary invented colors. This computation is over a field only to choose a convenient basis; the resulting trace Laurent polynomial is integral. It can therefore be specialized even when a normalized basis denominator vanishes, by its equality with the full Fox trace minus one proved in the earlier colored torsion theorem.

Now substitute z=−U for each K puncture and z=−V for B. The matrices are then [[U or V,1],[0,1]] and [[1,0],[1,U^{-1} or V^{-1}]], all entry coefficients nonnegative. For each actual block σ₁^{a_i} followed by σ₂^{-b_i}, multiply its matrices to obtain

    Ublock=[[A_i,P_i],[0,1]],   Lblock=[[1,0],[Q_i,B_i]].

Here A_i is a product of a_i positive single-variable monomials (U or V), B_i is a product of b_i negative-power single-variable monomials, and P_i,Q_i have nonnegative coefficients and constant term at least one. Explicitly P_i=1+w₁+w₁w₂+...+w₁...w_{a_i−1}, where w_j are the actual U-block diagonal monomials in order. For Q_i the formula is 1 plus successive products of negative diagonal monomials, in the reverse order appropriate to the actual lower-triangular product (in either convention every exponent is nonpositive). In particular Q_i contains 1. If a_i=1, A_i itself is U or V. If a_i≥2, P_i contains its first diagonal monomial U or V. Thus the top-left entry A_i+P_iQ_i of the combined block contains the constant 1 and at least one occurrence of U or V. Multiplying the k combined blocks, choose for each block one respective indicated U or V contribution to its top-left, and the indicated constant of all other blocks, staying in the top state throughout. These are k distinct nonnegative product contributions, each monomial U or V. Hence the trace (which includes that top-left term and no negative contributions) has total coefficient on U and V at least k. No assumption that words with such formal trace are actually realizable was needed.

## 2. Coherent sign specialization

Write g=gcd(|D|,|x_B|)>0. If D/g and x_B/g are both odd, specialize t=ζ x where x is a positive formal variable and ζ=exp(π i/g). Then t^D=−x^D,t^{x_B}=−x^{x_B}. The actual colored trace becomes the nonnegative Laurent polynomial from §1 with U=x^D,V=x^{x_B}. Thus its coefficient at exponent D plus at exponent x_B is at least k if those exponents are distinct, and the single coefficient at that exponent is at least k if they coincide. Other formal monomials colliding with these only add nonnegative contributions.

On the other hand the actual colored surgery torsion formula gives

    F(t)=1−t^{x_A} tr M_β(t)−t^W,

with W the actual determinant exponent of the companion; every coefficient of F has absolute value at most TWO by the genuine alternating instanton prefix formula. Substituting t=ζ x does not change any coefficient absolute value: each coefficient is multiplied by a unit-modulus scalar. The trace term now has a common scalar −ζ^{x_A} times a shifted nonnegative Laurent polynomial. At any given exponent, only one or both of the two extreme monomials (the explicit 1 and −t^W) might cancel this coefficient. If the trace coefficient is T and n of these two monomials occur there, the triangle inequality gives T≤2+n. Therefore summing over the one or two distinguished trace exponent positions gives total ≤4+2=6 (if just one position the stronger bound is ≤2+2=4). Consequently k≤6 as claimed. This includes possible equal or negative weights, and does not infer bound when the phases cannot both be made negative. The inequality is independent of whether either explicit monomial actually cancels.

In the specific odd-weight case of the actual mixed Hopf presentation, D and x_B odd imply ℓ,p_A,q_B odd: R_B=ℓp_A−2q_A and its coefficient in x_B give this immediately. Then the parity of x_A is q_A, and the exponent W is odd. Substituting t=−x, if x_A is odd all three terms of F(-x) are nonnegative (the explicit −t^W becomes +x^W). Hence each trace coefficient is at most two without cancellation and k≤4 in this further subcase. If x_A is even, the sharper general k≤6 still applies. This is an arithmetic consequence of the literal actual colors, not a forced parity selection.

All statements concern the same supplied actual surgery and the actual normal-form word after physical shear. This result does not recognize an arbitrary mixed braid filling or eliminate the other parity slices.
