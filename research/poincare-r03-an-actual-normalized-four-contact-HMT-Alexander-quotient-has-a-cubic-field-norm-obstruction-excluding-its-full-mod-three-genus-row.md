# An actual normalized four-contact HMT Alexander quotient has a cubic-field norm obstruction excluding its full mod-three genus row

R743 new conditional exclusion of one entire actual four-hit Alexander row, not a complete four-hit recognition. Here “cubic” refers to the order-three deck action (the coefficient field itself is quadratic). Supply the exact actual same-Q normalized HMT zero/±4 pair, geometric spanning disk with n≤4, and genuine ordinary threefold equal-zero surgery cover of the previous result
research/poincare-r03-the-actual-normalized-four-contact-HMT-residual-has-an-integral-one-parameter-Alexander-quotient-and-a-sharp-mod-three-leading-row.md @18:08:14.041090Z6845B.
In particular g(K)≤2, g(J′)=3g(K)−2, and in symmetric integral Laurent normalizations
 Δ_J′(t)=Δ_K(t)F(t²), F(t²)=(At−Bt⁻¹)(At⁻¹−Bt), 
 A=(q+1)/2, B=(q−1)/2, q a positive odd integer.
The actual lower polynomial is a(t²+t⁻²)+b(t+t⁻¹)+1−2a−2b, with b≡1 and a≡0 or2 modulo3, and the second row a≡2 is equivalent to 3|q. We will rule out this second row using the actual regular C3 rational Alexander action already present in the genuine equal-zero cover, strengthening a bare square and modular multiplicity test.

## 1. The actual rational anti-C3 Alexander module

Use the true infinite cyclic pullback of the actual ordinary threefold zero-surgery covering in
research/poincare-r03-an-actual-equal-zero-surgery-ordinary-threefold-cover-in-the-HMT-normalization-forces-an-even-Alexander-quotient-and-equal-knot-determinants.md @16:46:50.123318Z6678B
and the exact actual normalized slopes. The lower H1 primitive map is the meridional Z coordinate and the actual upper H1 map is an isomorphism, so this pullback has an actual regular degree-three ordinary covering with cyclic deck action c and a genuine primitive infinite cyclic generator T which chooses a lift. Its conjugation sends c to c⁻¹, because the downstairs meridian has transposition monodromy in the actual S3 and the subgroup after passing to the infinite cyclic cover is the true A3=C3. The filled actual knots' infinite cyclic H1 modules agree with the usual exterior Alexander modules as in that proof, since the true lifted longitude bounds and meridional filling introduces no new homology. Work over Q on their finite-dimensional rational Alexander modules; the actual operator T is invertible.

Ordinary finite-cover transfer and semisimplicity over Q give the decomposition of the upper rational Alexander module M into the c-invariant lower module M^c and a complementary actual D=ker(1+c+c²)=im(c−1). Both are preserved by T. The actual characteristic polynomial of T on M^c is the normalized monic-up-to-scalar rational version of Δ_K, and on M is that of Δ_J′; these follow by the usual presentation/order of an Alexander module over Q[t^{±1}] and the elementary structure theorem for a finite-dimensional torsion module with invertible t. Hence the characteristic polynomial of T restricted to D has precisely the roots, with multiplicities, of F(t²), ignoring ordinary Laurent units and multiplying to make the polynomial monic. This uses the actual transfer splitting, not a formal polynomial factorization purporting to give a deck action.

On D, c²+c+1=0; if D≠0 this realizes an action of the FIELD E=Q(ζ_3) by sending ζ_3 to c. Since the minimal polynomial x²+x+1 is irreducible over Q, this makes D a bona fide E-vector space. The map T is conjugate-semilinear: for u∈E,
 T(u v)=conjugate(u)T(v).
In particular T² is E-linear. These operator identities are inherited from the original actual deck actions, even if the torsion-free rational kernel is only known indirectly via Alexander equality.

If q=1 then F=1 and D=0; the claimed exclusion is immediate from the prior mod-three row. Suppose q>1. Then A,B are positive coprime integers, A=B+1. The nonzero roots of F(t²) are the four DISTINCT values whose squares are r=B/A and r⁻¹=A/B, with 0<r<1. Thus D has rational dimension four and E-dimension two. The operator T² is diagonalizable over Q with two distinct rational eigenvalues r,r⁻¹, each with rational multiplicity two. Its actual eigenspaces are E-lines: T² is E-linear, both kernels of T²−r and T²−r⁻¹ are E-subspaces, and both have rational dimension two.

Each of these lines is also preserved by T, since T commutes with T². On the first line choose ANY nonzero E-basis vector v; there is u∈E× with T(v)=u v. Then
 r v = T²(v) = T(u v)=conjugate(u)u v.
Consequently
 **B/A = N_{Q(ζ_3)/Q}(u).**
The same argument on the other line gives the reciprocal norm, equivalently redundant. The original ordinary cyclic regular action is necessary here; not every arbitrary reciprocal square-root polynomial admits this semilinear realization.

## 2. Genuine arithmetic consequences of this norm equation

For each rational prime p≡2 (mod3), the polynomial X²+X+1 is irreducible over F_p. For p=2 the same assertion follows directly from its two residues. Equivalently write the Eisenstein norm of an element x+yζ_3 as x²−xy+y². If p≡2 mod3 divides this integer norm, then both x and y are divisible by p: when y≠0 modulo p, x/y solves X²−X+1, whose roots are negatives of nontrivial cubic roots and therefore do not exist; if y=0 then x=0 also. Iterating after factoring a gcd shows that the p-adic valuation of the norm of any nonzero integral Eisenstein integer is EVEN. Every rational field element is an Eisenstein integer divided by a nonzero rational integer, so subtracting the denominator's doubled valuation shows the same even-valuation conclusion for any nonzero element of E.

Thus v_p(B/A) is even for every such p. Since A,B are coprime positive integers, it follows separately that each inert prime p≡2 modulo3 occurs to EVEN exponent in A and in B. This is stronger than a modular test on q alone. Any positive integer with these inert prime parity conditions is either 0 or 1 modulo3: factor out powers of 3, then all remaining primes are 1 modulo3 or have even exponent at 2 modulo3. Since B=A−1, it is impossible that A≡0 modulo3 (then B≡2), or that A≡2 (itself disallowed). Hence
 A≡1, B≡0 modulo3.
In particular q=A+B≡1 modulo3. Because q is also odd, q≡1 mod6, and q>1 forces q≥7. The same congruence q≡1 modulo6 holds when q=1, considered separately.

Combining the prior proven mod-three row, a≡2 iff 3|q, with the true deck norm condition thus eliminates that row entirely. Every actual normalized n≤4 presentation as supplied has a≡0 modulo3. Its actual mod-three Alexander spans are exactly TWO for both K and J′, even in genus two. In genus two, either F=1, or the first nontrivial possible q is at least seven and d=(1−q²)/4≤−12, with the further necessary individually even inert prime exponents in consecutive A,B. The explicit degree-two real reciprocal factor of the preceding note is allowed only under these field norm constraints.

Equivalently whenever the actual lower branch has genus two and full symmetric degree-two Alexander coefficient nonzero modulo3, no genuine normalized four-or-fewer-contact HMT disk presentation of this exact type exists: its actual geometric n must exceed four. The parity of n and |L|=2 then gives n≥6. This is a meaningful strict widening of a lower bound in that supplied subtype, not an upper bound and not a topology-only proof that all n4 sources recognize. The a≡0 row and arbitrary larger n remain open. No arbitrary ordinary-cover action inferred from two polynomials. The true S3 monodromy, cyclic pullback, original Q companion surgery and genus control are essential.

Independent whole review requested.