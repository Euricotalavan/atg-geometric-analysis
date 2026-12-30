# The actual coherent six-full-twist source family has at most one Alexander-trivial classical knot and unbounded genus

Use the actual mixed-order same-source gluing theorem @11:30:28.674265Z13466B. The classical knots J_n are obtained from J_0 in the *same classical twist family* along a genuine circle C=γ which bounds the physical disk with two coherent J intersections. Thus after assigning the orientation of C to make lk(J_0,C)=2, and possibly reversing the integer parameter convention, J_n is the result of 6n full twists along C. This is surgery of slope −1/(6n) on the actual unknot C with its classical disk framing, with the usual meridian convention for n=0. Every J_n has the same actual irregular source Q after the retained strong inversion. Then AT MOST ONE integer n in this entire family has Alexander polynomial one (equivalently the integral classical Alexander module zero). Moreover the Seifert genera of J_n tend to infinity as |n|→∞, with an exact affine Alexander-breadth formula at each far tail. In particular no nonzero move along this fixed mixed-order kernel family preserves the perfect cyclic-kernel subclass when J_0 is its Alexander-trivial classical residual. This is a fixed-family obstruction, not a universal prohibition of combining different actual kernel twists.

## 1. The actual coherent disk determines the full Alexander breadth in the second variable

Let P(x,y) be the two-variable symmetrized Alexander polynomial of the actual link J_0∪C, with x corresponding to the meridian of J_0 and y to the meridian of C. We use half-integral exponents if required for symmetry P(x,y)=P(x⁻¹,y⁻¹), choosing the sign so P(1,1)=2. The actual exterior M of this classical two-component link has b₁(M)=2, and both boundary components are tori. The properly embedded oriented surface obtained from the true C-spanning disk by trimming its two J punctures and its C-collar is a pair of pants. It represents the Poincaré dual of the integral class sending μ_C to 1 and μ_J to 0: the actual linking-with-C character is intersection with that oriented spanning disk, and this remains the intersection with its trimmed proper surface in the exterior. Its χ₋=1.

Apply McMullen's Theorem 1.1 (Comparison of norms), Ann. Sci. ENS 35 (2002), 153–171, p.154, primary text https://www.numdam.org/article/ASENS_2002_4_35_2_153_0.pdf#page=2. For an actual compact orientable connected manifold with torus boundary and b₁≥2, Alexander norm is bounded by Thurston norm. Here it gives breadth_y P≤1. Torres specialization at x=1 is, up to a unit, P(1,y)=(y²−1)/(y−1)=1+y, because the actual linking number is 2 and C is the actual unknot. In particular P is nonzero and its y breadth is at least one. Thus breadth_y P=1 exactly. Symmetrization and integrality of the exponent differences give the form

                      P(x,y)=F(x)y^(−1/2)+G(x)y^(1/2),

where F and G are nonzero Laurent polynomials in x^(1/2), with integer coefficients, and G(x)=F(x⁻¹). Indeed symmetry in both coordinates interchanges the two y exponent rows. The sign normalization is possible because Torres gives P(1,1)=±2, and then F(1)=G(1)=1. This uses the actual two-hit disk, not a mere algebraic linking number.

## 2. Exact specialization of the actual full-twist orbit

The twisting formula from Baker–Motegi, Twist families of L-space knots, their genera, and Seifert surgeries, Comm. Anal. Geom. 27 (2019), proof of Theorem 2.1, equation (⋆) on p.751, primary PDF https://www.intlpress.com/site/pub/files/_fulltext/journals/cag/2019/0027/0004/CAG-2019-0027-0004-a001.pdf#page=7, states up to Laurent unit that for ordinary m full twists along the unknot with linking ω>0,

          ((t^ω−1)/(t−1)) Δ_{J(m)}(t) ≐ P(t,t^{mω}).

Their derivation uses the actual unchanged two-component exterior and the actual meridian replacement μ_C−mλ_C, followed by Torres. Here ω=2, m=6n, with the sign of n chosen as in that formula. Because our P is symmetric and has P(1,1)=2, the corresponding equality of the symmetrized Laurent polynomials (choosing Δ_{J_n}(1)=1) is EXACT:

          (t^(1/2)+t^(−1/2)) Δ_{J_n}(t)
                = t^(−6n) F(t) + t^(6n) G(t).

Indeed both sides have symmetric support under t↦t⁻¹, and a nonzero Laurent polynomial has a unique centering exponent; evaluating at 1 removes the remaining sign. This holds for all n, including zero; any parameter reversal just interchanges the two tails.

Suppose Δ_{J_a}=Δ_{J_b}=1 for distinct integers a,b. Put U=t^(−6a)F(t), V=t^(6a)G(t), z=t^[6(b−a)], and C₀=t^(1/2)+t^(−1/2). The two exact equalities read U+V=C₀ and z⁻¹U+zV=C₀. Since z≠1, subtract and solve in the rational function field; these identities force

                           U=zV,       (1+z)V=C₀.

In the integral Laurent polynomial ring in t^(1/2), all factors here are nonzero. The breadth in t exponents of a product is the sum of the breadths: the outermost coefficient products are nonzero in this integral domain. Hence the second equality would force

                           6|b−a|+breadth(V)=1.

This is impossible for distinct integers a,b as breadth(V)≥0. Thus at most one Alexander-trivial member of the genuine six-twist orbit exists. The same argument in the ordinary full-twist variable m shows that two Alexander-trivial members of ANY coherent two-strand full-twist family must differ by at most one full twist.

Finally let the exponent support of F have min p and max q; G's extremes are −q and −p. For large positive n, the translated supports of t^(−6n)F and t^(6n)G are disjoint, first on the left, second on the right. Their total breadth is exactly 12n−2p. For large negative n, reversing order gives 12|n|+2q. There is no extreme coefficient cancellation in these disjoint support regimes. Dividing by C₀ of breadth one shows that the symmetrized knot Alexander breadth is exactly 12n−2p−1 or 12|n|+2q−1 respectively. The genuine Seifert genus satisfies twice the genus≥Alexander breadth, so g(J_n)→∞. The actual graph norm in the explicit winding-two model is 4g(J_n)−2 by @11:22:30.160428Z13492B whenever J_n is nontrivial, so that norm also grows away from a finite interval in this supplied family. No global minimum shift or perfect-family descent is inferred.

In the perfect anti-dihedral standard residual, J_0 has integral Alexander module zero by the previous genuine nonzero-character cap transfer. A classical knot has zero integral Alexander module exactly when its Alexander polynomial is a Laurent unit (square Seifert-matrix presentation V−tVᵀ has determinant that polynomial; if determinant unit the matrix has inverse over Z[t±1], and conversely). Therefore all nonzero n in this genuine broad same-source orbit fail the perfect-class guard. This is a negative but exact compatibility register: source equivalence and the perfect integral cyclic constraint are distinct. It does not preclude combinations of genuinely different twist supports which later restore the perfect condition, or other geometric descents.
