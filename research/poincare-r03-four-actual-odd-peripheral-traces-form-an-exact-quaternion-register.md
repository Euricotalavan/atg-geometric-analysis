# Four actual odd peripheral traces form an exact quaternion register

In any one actual genus-one product probe V=P×I in an oriented integral homology sphere, keep the genuine knot exterior E, cut X, and old preferred slopes μ,λ. From **each** genuine binary representation of E with λ↦−I one obtains four genuine binary representations of the same E with λ↦−I. In the common upper binary axes, their meridian scalar parts, up to sign, are exactly the four quaternion coordinates of the original meridian value. Therefore their eigenangles α_j have
```
                              Σ_j cos² α_j=1 .
```
The four register slots are labelled by the actual sign characters of X, not by unmarked character classes. The angles need not be distinct. If Δ is the projective mismatch in the two actual page generators, the sign register preserves that mismatch, and its closest meridian eigenangle α_* to a central endpoint satisfies
```
            Δ/4 ≤ sin α_* ≤ sqrt(1−sqrt(1−Δ²/4)),  0≤α_*≤π/3 .
```
In particular any true small projective mismatch forces an actual peripheral point near (0,π), even without knowing that the two binary frames in the original witness chose the same signs. This is not a zero-gap theorem for the original manifold.

## 1. Change actual cut signs and exactly restore the one-hit meridian

Let a_+,b_+ and a_−,b_− be the genuine two bases with the common product access of the [marked one-hit presentations](poincare-r03-the-actual-one-hit-genus-one-probe-gives-marked-coequalizers-for-both-original-groups.md#1-the-old-meridian-and-the-actual-surgery-core-are-one-hit-stable-letters). Orient μ so its true stable conjugation sends the upper to the lower pair. If ρ is the given exterior representation, put A=ρ(a_+), B=ρ(b_+), q=ρ(μ). Because the longitude is the actual boundary commutator, A and B are orthogonal unit imaginary quaternions; the other pair is qAq⁻¹,qBq⁻¹.

Let χ be a true sign character of π₁(X), and write d=(d_a,d_b) for the two sign differences χ(a_+)−χ(a_−), χ(b_+)−χ(b_−) in F₂. The true H₁(X) is Z² by integral Mayer–Vietoris for the actual V and X; after quotienting by these two genuine page-difference classes the result is H₁(M)=0. Thus the two classes form an integral basis, and each d in F₂² belongs to exactly one actual χ. Define h_d=A^{d_b}B^{d_a}. Conjugating A by h_d gives (−1)^{d_a}A and conjugating B gives (−1)^{d_b}B. Therefore after multiplying the restriction ρ|_X by the genuine binary sign χ, the element q h_d still conjugates each new upper generator to its actual new lower target. Van Kampen now gives the new actual exterior representation, with μ image q h_d (or −q h_d). The latter sign is also allowable by the true exterior sign character of H₁(E)=Z. The sign does not change the longitude, which is a commutator on the actual page. The cut representation has not been assumed to extend as the **same** sign character on E; the stable value is deliberately changed by h_d.

The axes 1,A,B,AB are an oriented orthonormal quaternion basis. The scalar parts of q, qA, qB, qAB are the scalar coordinate of q and the negatives of its three imaginary coordinates in that basis. This gives the stated squared trace identity and the bound α_*≤arccos(1/2)=π/3, choosing each sign to lie near 0 if desired. All four true restrictions project to the same SO(3) representation of X, so their page mismatch is exactly the same Δ.

## 2. Read the quantitative corner bound without selecting binary signs in advance

Let x₀,x₁,x₂,x₃ be the squares of the coordinates of q in 1,A,B,AB, and let R=Ad(q) on imaginary quaternions. The paired projective frame entries on each side are the half-turns about the axes A,B and R A,R B, respectively. A half-turn about a unit axis u is H_u=2uuᵗ−I. For unit u,v the operator-norm length of H_u−H_v is 2 sqrt(1−(u·v)²), by diagonalizing the difference of their rank-one orthogonal projections in their span. Quaternion multiplication gives A·R A=2(x₀+x₁)−1 and B·R B=2(x₀+x₂)−1. Thus, writing ℓ_a=x₀+x₁ and ℓ_b=x₀+x₂, the common Δ is exactly the maximum of 4 sqrt(ℓ_a(1−ℓ_a)) and 4 sqrt(ℓ_b(1−ℓ_b)).

Set ε=(1−sqrt(1−Δ²/4))/2. Each of the two coordinate partitions {0,1}|{2,3} and {0,2}|{1,3} has a side of mass at least 1−ε, by the last equation. The intersection of the selected sides is a single coordinate and has mass at least 1−2ε. Hence max x_i≥sqrt(1−Δ²/4). By §1, cos² α_*=max x_i, giving the upper sine bound. For any slot with true meridian projective rotation p, the relation between its paired projective generators yields Δ≤2‖p−I‖=4 sin α for that slot, so it also holds for α_*. The entire statement is native to one genuine product and simultaneously based marking. When Δ=0 the sign register has one genuine central-meridian slot, but the estimates do not make Δ vanish.