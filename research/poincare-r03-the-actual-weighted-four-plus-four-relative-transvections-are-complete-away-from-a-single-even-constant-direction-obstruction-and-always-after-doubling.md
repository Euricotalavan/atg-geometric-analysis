# The actual weighted four-plus-four relative transvections are complete away from a single even constant-direction obstruction, and always after doubling

Supply the same actual weighted 4+4 primitive interface, A=Z[x], D=x+2, Ω=J⊕D J, P=diag(1,1,1,D), as in the exact actual partial transvection theorem

research/atg_r781_actual_weighted_four-plus-four_words_realize_all_unramified_relative_transvections_with_a_coprime_mixed_constant_direction.md @13:10:49.738787Z9108B.

Write v=(a,b,c,d) for any constant primitive integer vector in the standard form J₄=J⊕J. For f∈A, denote the actual integral weighted conjugated relative map by G_v(f)=P⁻¹ τ_v^{J₄}(D f) P, in the preceding convention.

Then the following stronger exact actual families are realized by genuine lower Ψ-preserving words:

1. G_v(2 f) for EVERY constant primitive v and every f∈A, with no coprimality condition.
2. G_v(f) itself whenever gcd(a,b,d) is ODD, including arbitrary odd powers and products of primes; likewise if d=0 as before.

Thus only the case d≠0 and all a,b,d even remains outside complete arbitrary-coefficient realization. Odd c there follows from primitivity. We do not claim that those remaining maps are impossible, or that arbitrary weighted symplectic matrices factor into only the now-realized relative family. No actual source or seam norm conclusion is inferred without the prior genuine weighted orbit/marking gates.

## 1. Construct a physical-available constant orthogonal auxiliary direction

The d=0 case is already exactly proved by the antecedent, using constant weighted directions and scaling their contents. For d≠0 replace v by −v if necessary, so d>0, and set g=gcd(a,b,d)>0 (if a=b=0 then g=d). If g=1 the antecedent already gives every coefficient; the argument below also works.

We construct a constant integral auxiliary vector w=(A₀,B₀,C₀,0) with
                       ω(v,w)=a B₀−b A₀−d C₀=0
in the ordinary standard form J₄. Require for every prime power p^e||d:

* If p does not divide g, put (A₀,B₀)=(0,0) modulo p^e.
* If p|g, put (A₀,B₀) a solution of a B₀−b A₀=0 modulo p^e that is NOT both zero modulo p. Such a solution always exists. If t=min(v_p(a),v_p(b),e) is below e, use the integral vector (a/p^t,b/p^t), with one entry primitive at p and exact orthogonality before reduction. If t=e, use (1,0) because both a,b are divisible by p^e. This handles zero entries by declaring v_p(0)=∞.

The integer Chinese remainder theorem simultaneously gives A₀,B₀ with these residues. Set C₀=(a B₀−b A₀)/d, an integer by the chosen congruences. Thus the actual constant direction w is standard symplectically orthogonal to v. Its last coordinate is zero, so every G_w(f) is covered by the genuine preceding constant-direction formula, even if w itself is nonprimitive: scale the coefficient by its integer content squared.

For any integer k with gcd(k,g)=1, v+k w has last coordinate d and gcd(a+k A₀,b+k B₀,d)=1. Indeed at p|g its first two entries reduce to k(A₀,B₀), not both zero; at p∤g the w entries vanish modulo p and the old pair is not both zero. This common-quotient primitivity implies ordinary full primitivity as well. Therefore each G_{v+k w}(f) is a GENUINE geometric lower word by the antecedent coprime theorem. All these actual matrices commute, because the directions lie in the same isotropic standard two-plane (or line), so their nilpotent increments have pairwise zero products. These are actual realized factor matrices even though the auxiliary w was chosen arithmetically; no independent geometric realization of a nonconstant direction is assumed.

## 2. Exact two interpolation identities

For k=±1 the direction gate always holds. Expanding the genuine rank-one increments, the two square terms for v+w and v−w have opposite cross terms. Hence
             G_{v+w}(f) G_{v−w}(f) G_w(−2 f) = G_v(2 f).
The identity holds first in the ordinary standard symplectic module and then by actual P conjugation in the weighted module. Every displayed factor has just been geometrically realized. This proves the all-directions even-coefficient claim.

If g is odd, both k=1 and k=2 satisfy the direction gate. The integer polarization
                   2(v+w)²−(v+2w)²+2w²=v²
here means equality of their rank-one symplectic increments (the symmetric tensor notation is only a linear identity). It gives the exact actual word identity
              G_{v+w}(2 f) G_{v+2 w}(− f) G_w(2 f) = G_v(f).
Again each factor is actual, all increments commute and their products vanish, so the displayed equality is a literal matrix identity, not a formal approximation or a division by two. This gives arbitrary coefficients for all odd g.

The previous construction of each coprime G_{·} uses only genuine mixed and diagonal lower twists. The present compositions therefore also preserve the exact full marked Ψ and colors. The possible even residue is genuine only as a limitation of this family: for v=(0,0,1,2), any orthogonal affine shifting strategy v+k w as above with k odd has the odd cross-term obstruction to single quadratic interpolation modulo two, although its double is now available. We do not claim a group-theoretic nonrealizability result. A further nonorthogonal geometric word or a full relative weighted group generation theorem could still remove it.

Independent hostile WHOLE requested on the integer CRT vector construction, pairwise zero increment products, and both exact signed identities.