# The actual odd peripheral sign cover detects the Alexander coefficient parity

For any one actual genus-one product probe in an oriented integral homology sphere as in the [actual two-port index](poincare-r03-the-actual-genus-one-probe-coefficient-is-the-signed-two-port-index-and-zero-gives-a-self-splice.md), let Δ_c(t)=1+k(t+t⁻¹−2). Use **based** representation spaces. Let O_X be the true binary cut-representation locus where the waist value is −I, and O_E the actual binary knot-exterior locus where its true preferred longitude value is −I. On any nonempty such locus there is a principal finite cover
```
                    O_E → O_X / H¹(X;F₂)
```
with a freely acting group of order eight which is C₂³ if k is odd and C₄×C₂ if k is even. The finite sign quotient in the base is the genuine sign-character action on the fixed X group, not global conjugation. The strata need not be manifolds or connected. We assert freeness only on the based spaces and do not identify all possible deck transformations of a disconnected cover.

## 1. Compute the exact action using the true paired axes

Use the same based upper and lower page generators a_+,b_+ and a_−,b_− and true meridian orientation as in the [four-slot quaternion register](poincare-r03-four-actual-odd-peripheral-traces-form-an-exact-quaternion-register.md). Write a point of O_E as (ρ,q), its restriction to the actual X and its meridian value, and put A=ρ(a_+), B=ρ(b_+). These are orthogonal unit imaginary quaternions. Each sign character χ on X is indexed by the true sign-difference column d=(d_a,d_b) in F₂², since the actual difference basis generates H₁(X). Put ℓ(d)=(χ(a_+),χ(b_+)) using additive F₂ signs; this is an F₂-linear operator. The earlier genuine HNN calculation gives homeomorphisms
```
                S_d(ρ,q)=(χρ,q h_d),  h_d=A^{d_b}B^{d_a},
                Z(ρ,q)=(ρ,−q).
```
Their target representations use the exact shared base access. The map Z commutes with each S_d. After applying S_d, the new upper axes are ((−1)^ℓ_a(d) A,(−1)^ℓ_b(d) B). Applying S_e then S_d is not assumed to commute: in the order first S_d then S_e, the second right factor h_e picks up the extra exponent ℓ_a(d)e_b+ℓ_b(d)e_a due to the changed axes. By AB=−BA and A²=B²=−I, the earlier factors h_d h_e differ from h_{d+e} by the central exponent d_a e_b+d_a e_a+d_b e_b. Combining these facts yields
```
   S_e ◦ S_d = Z^{C(d,e)} S_{d+e},
   C(d,e)= d_a e_b+d_a e_a+d_b e_b+ℓ_a(d)e_b+ℓ_b(d)e_a  (mod 2).
```
This formula proves closure and inverses of the eight maps (and associativity is that of the actual maps). They are distinct and free: a nonzero d changes the restriction at some true word by a nontrivial sign, and Z without a cut sign changes q to its distinct negative.

## 2. The physical port index gives the two group types

From the actual cut X to the true two-port zero-surgery connector W, one attaches the longitudinal two-handle. Its attaching core (the waist) is nullhomologous by its actual page, so H₁(X)→H₁(W) is an integral isomorphism. Capping each real page changes no first homology on that page. Under these isomorphisms the true difference of the two port inclusions is the same unimodular difference used to index d. The [signed port calculation](poincare-r03-the-actual-genus-one-probe-coefficient-is-the-signed-two-port-index-and-zero-gives-a-self-splice.md#1-the-integral-cyclic-cover-register-and-its-true-normalization) writes the two port maps as P and P+I in their common normalized H₁ basis, with tr(P)=−1 and det(P)=det(P+I)=k. Over F₂ this gives tr(ℓ)=1 and det(ℓ)=k mod 2: ℓ is the transpose of one of those normalized port matrices reduced modulo two, since sign evaluation dualizes the true difference identification. Reversing the two faces or the integral sign of their difference does not affect these mod-two assertions.

The commutator exponent from §1 is C(d,e)+C(e,d). It is
```
      det(d,e)+det(ℓ(d),e)+det(d,ℓ(e))=(1+tr ℓ)det(d,e)=0.
```
Thus the actual action group is abelian. For nonzero d, S_d²=Z^{1+det(d,ℓ(d))}; here d_a d_b+d_a+d_b=1 on all three nonzero vectors. If k is odd, ℓ has characteristic polynomial t²+t+1 and ℓ(d) is independent of d for each nonzero d. All squares are then identity and the group is C₂³. If k is even, ℓ has characteristic polynomial t(t+1); it is a rank-one idempotent, with complementary one-dimensional zero and one eigenspaces. For either nonzero eigenvector d its lift squares to Z, so the group has exponent four and, being abelian of order eight, is C₄×C₂.

By the exact one-hit extension, over each true cut representation there are exactly two binary stable lifts, differing by Z. Every orbit of the base sign characters therefore has exactly the eight true exterior points just described as one fibre. All spaces involved are compact Hausdorff as closed representation loci in finite products of SU(2), or finite quotients of them. The quotient by the eight free actual transformations is consequently homeomorphic to O_X/H¹(X;F₂). A free finite group action on a Hausdorff space has disjoint translates of a sufficiently small neighborhood of every point; the quotient is the indicated principal cover. Simultaneous conjugation is not used anywhere in this quotient.