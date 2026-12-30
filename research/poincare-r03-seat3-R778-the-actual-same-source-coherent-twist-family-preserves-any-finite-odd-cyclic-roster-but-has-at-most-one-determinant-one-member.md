# The actual same-source coherent twist family preserves any finite odd cyclic roster but has at most one determinant-one member

Use the actual mixed-order gluing @11:30:28.674265Z13466B and the exact coherent Alexander specialization @11:31:59.807660Z7125B. For every actual strongly inverted classical knot J_0 in that source model, there is a genuine same-Q family J_n obtained by 6n full twists about the same actual coherent two-hit disk, and

 (s+s⁻¹) Δ_{J_n}(s²) = s^(−12n) f(s)+s^(12n) f(s⁻¹)

for an integral Laurent polynomial f, the positive-at-one symmetrized normalizations, and a choice of sign of n. In this family:

1. The signed classical determinant Δ_{J_n}(−1) is an affine linear function of n with slope ±12 times an odd integer. In particular at most one n has determinant of absolute value one.
2. For any fixed finite roster of odd cyclic orders, all their branch-cover first-homology orders are exactly preserved along an infinite arithmetic progression of n through zero, with equality including the infinite-order cases. In particular whenever all these old groups are zero, every such new group is zero integrally; no assertion of group structure for arbitrary nontrivial finite groups is made. The classical cyclic-three regular cover always retains its old homology order (and retains actual integral-homology-sphere status if it had it).
3. No nonzero n retains integral homology sphere status of the classical double branched cover if its old group is zero, and no nonzero n retains the classical Alexander-trivial condition if that held initially. This contrasts genuine source equivalence with the much stronger perfect graph kernel. It does not rule out other actual changes restoring the determinant.

## 1. The nonzero odd slope of the determinant

Write t=s². In the normalized multivariable Alexander polynomial of J_0∪C, the x exponents belong to a single coset of Z, since this polynomial is originally an integral Laurent polynomial up to monomial shift. Torres at y=1 gives the symmetric specialization

                  P(x,1)=(x^(1/2)+x^(−1/2)) Δ_{J_0}(x).

It is nonzero, and its exponents are half-odd integers (the symmetric knot polynomial has integral exponents). Thus the whole x-exponent coset of P is 1/2+Z. The previous exact breadth-one form P=F(x)y^(−1/2)+F(x⁻¹)y^(1/2) yields f(s)=F(s²) with exclusively odd integer Laurent exponents. By the actual Torres sign normalization F(1)=1 so f(1)=1.

At s=i each odd Laurent monomial i^k is either i or −i, hence f(i)=i a for an integer a whose parity is the parity of the sum of the Laurent coefficients, namely 1. Thus a is nonzero odd. Also f(i⁻¹)=f(−i)=−f(i). Let D_n(s)=Δ_{J_n}(s²). The exact twist identity above can be differentiated as an identity of Laurent polynomials in s. At s=i its left derivative is simply 2D_n(i), since s+s⁻¹=0 and its derivative 1−s⁻²=2. The zero-twist equality yields f'(i)+(d/ds f(s⁻¹))|_{s=i}=2D_0(i). Since i^(12n)=1, the new numerator derivative differs from the old by

         (−12n/i) f(i)+(12n/i) f(i⁻¹) = −24n a.

Therefore the exact determinant identity is

                  Δ_{J_n}(−1)=Δ_{J_0}(−1) −12 n a,
                              a∈2Z+1.

The absolute value could be one at two integers only if either the two signed values were both equal, contradicting the nonzero slope, or differed by 2, impossible for a nonzero difference divisible by 12. Thus determinant-one at most once. All nonzero n from a determinant-one initial knot fail that condition regardless of the rest of its Alexander module. The sign of a and n depends on orientation/twist convention but the conclusion is invariant.

## 2. The exact finite odd-roster transfer

Let d be odd and take d|6n. For every nontrivial d-th root of unity ζ, choose either square root s of ζ. Since ζ≠−1, the factor s+s⁻¹ is nonzero. We have s^(12n)=ζ^(6n)=1, and the exact comparison of the twist identity at n and at zero gives

                           Δ_{J_n}(ζ)=Δ_{J_0}(ζ).

At ζ=1 the same equality holds by normalization. Thus every actual odd cyclic branch cover of order d has the same total first-homology order for these n: the elementary classical cyclic branched cover formula is the absolute product of the normalized knot Alexander polynomial at the nontrivial d-th roots, interpreting a zero factor as infinite first homology. One can see this directly from a square integral Seifert presentation over Λ=Z[t±1] for the Alexander module and imposing t^d=1; over Q its determinant is the product over the d-th roots, with the root 1 contributing ±1. The actual branched cyclic filling kills the free meridional cycle and leaves exactly the module quotient, by the true cyclic exterior cover chain calculation. A determinant absolute value one therefore makes the finite abelian group literally zero, not merely rationally zero. No higher homotopy information is inferred.

For a finite list of odd d_j choose n any multiple of their least common multiple, or more economically of lcm(d_j/gcd(d_j,6)). This is an infinite progression, and all the retained equalities hold simultaneously. For d=3 there is no restriction on n. In particular a starting Alexander-trivial classical residual yields same-Q strongly inverted classical knots J_n with actual cyclic-three regular completion W_{J_n} still integral homology spheres for every n, and with all levels in any finite odd roster still integral homology spheres along the corresponding progression. Yet for nonzero n the classical double (d=2) does not have zero H₁, by the determinant formula. If one uses the broad winding-two N cap on these J_n, the true perfect infinite graph kernel can no longer be asserted, indeed the classical Alexander module is nonzero. Thus these genuine local changes separate finite odd-level cyclic constraints from the perfect infinite constraint. They are actual source-preserving families, not an abstract polynomial construction.

The source equivalence and local twist geometry use the full prior boundary-lift theorem; the Alexander calculation does not itself recognize Q, and neither all odd levels in a single unbounded roster nor a genus decrease is claimed. The existence of a genuine perfect initial residual is conditional on the earlier supplied one-color minimal geometry.
