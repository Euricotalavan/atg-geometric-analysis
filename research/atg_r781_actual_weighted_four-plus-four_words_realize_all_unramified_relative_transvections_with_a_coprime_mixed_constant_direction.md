# Actual weighted four-plus-four words realize all relative transvections with a coprime mixed constant direction

This is a partial exact weighted group result, not generation of the weighted group. Use the actual reduced four-plus-four primitive character interface and its anti-invariant basis (u,w,ηv,ηz) of
research/atg_r780_actual_primitive_character_four-plus-four_perfect_banks_have_a_weighted_symplectic_lagrangian_normal_form_over_the_reciprocal_ring.md @12:35:18.482193Z14053B.
Write A=Z[x], D=x+2=η barη, Ω=J⊕D J, with J standard alternating 2×2 matrix. The already proved genuine lower actions are the same-color shears for all A coefficients and the mixed shears for all A coefficients (R780 exact @12:27:34 and @12:30:57). In particular these actions are actual color- and Ψ-preserving lower mapping words, not abstract isometries.

Put P=diag(1,1,1,D), so Ω=P^t J₄ P, where J₄=J⊕J. Let v₀=(a,b,c,d)^t be a CONSTANT primitive integral vector of the STANDARD symplectic rank-four module. Let f∈A be arbitrary. If d=0 or gcd(a,b,d)=1, then the standard relative long transvection
                  G=τ^{J₄}_{v₀}(D f)
has its weighted conjugate P⁻¹ G P realized by a genuine lower word of the actual four-plus-four interface. This includes every d=±1. No assertion is made when d≠0 and gcd(a,b,d)>1, which may occur for a primitive v₀ if c is coprime to that gcd. In particular ordinary unweighted symplectic generation cannot yet be substituted for weighted generation.

## 1. Actual elementary consequences

For any alternating form B write τ_z^B(k) for y↦y+k B(y,z)z, whenever this is integral. In the genuine weighted coordinates suppress the Ω superscript. The actual same-color actions realize τ_u(F) for all F∈A and τ_{ηv}(F/D) for all F∈A: on the B pair Ω is D J, so the latter is just the actual B diagonal shear F. Swapping either genuine handle basis by the true integer product of these shears realizes these same formulas for every primitive CONSTANT direction in either one-color handle block. For a nonprimitive constant direction scale F by the square of its content. The available same-color constant shears realize every SL₂(Z) coordinate change in the respective blocks, by the ordinary integer Euclidean algorithm.

For orthogonal vectors p,q (Ω(p,q)=0) put
            M_{p,q}(k)(y)=y+k[Ω(y,p)q+Ω(y,q)p].
If p is a constant A-handle vector and q a constant B-handle weighted-basis vector, the real mixed shear theorem says M_{p,q}(F) is realized for EVERY F∈A. For the standard primitive basis vectors it sends the A dual to itself plus F times the weighted B basis vector and the B dual to itself plus D F times the A basis vector (with signs from the chosen symplectic orientations). This is literally the Laurent pair ηF and barηF in the actual coordinates. For arbitrary constant p,q use the actual one-color constant SL₂ changes to align their primitive parts, absorbing the product of their integer contents in F. This uses actual conjugation of mapping words, not just abstract multiplication.

Consequently for every constant weighted vector z=p+q (p in A block, q in B block) and every F∈A, the transvection τ_z(F) is actual. Indeed the true identities of linear maps on the weighted module are
                 τ_{p+q}(F)=τ_p(F) τ_q(F) M_{p,q}(F);
the three operations commute since they are supported in the same isotropic span and every product of their nilpotent increments is zero. Each factor is realized by the preceding actual actions; for τ_q(F) the original B coefficient is D F. This is a statement about exact induced matrices, not about equal lower isotopy classes.

## 2. The weighted conjugate and the easy zero direction

A direct change of the pairing shows P⁻¹ τ^{J₄}_{v₀}(D f) P is the Ω-transvection along P⁻¹ v₀ with parameter D f. Clearing that vector's denominator gives
                   P⁻¹ G P = τ_z(f/D),
              z=(D a,D b,D c,d)^t.
This is integral in the weighted module since Ω(y,z) is divisible by D for every integral y. If d=0, write z=D z' with z' constant integral. Then τ_z(f/D)=τ_{z'}(D f), already realized by §1. For d≠0 reverse the entire vector if necessary so d>0; this does not change the transvection.

## 3. The genuine normalized last-coordinate-one directions

For an arbitrary constant integer A-vector U and integer C, define
                    z_i=(D U,D C,1).
The actual weighted B basis vector z_B=(0,0,0,1) is sent to z_i by actual lower actions. First apply the real mixed root combining U in A and the first weighted B direction v_B, choosing its sign so z_B is sent to z_B+D U. (Ω(z_B,v_B)=±D, and its pairing with U is zero.) Then apply the real B diagonal shear with coefficient D C, choosing sign as necessary to add D C v_B. It fixes the A component. Thus actual conjugation of the real B diagonal transvection τ_{z_B}(f/D) realizes τ_{z_i}(f/D) for every f∈A. This includes arbitrary U,C, not only primitive U. All apparent denominators here are integral actual actions because each z_i pairs every integral vector to a multiple of D.

## 4. Orthogonal integral decomposition under the coprime condition

Suppose gcd(a,b,d)=1 and let U=(a,b). Choose a constant integral two-vector U₀ with
                 ω(U₀,U)≡c (mod d),
where ω is the ordinary J pairing on the A block. Such U₀ exists by the integer Bezout identity on the coefficients a,b,d. Let
                 C₀=(c−ω(U₀,U))/d ∈Z,
                 U₁=U−(d−1)U₀,
                 C₁=C₀+ω(U₀,U₁).
For d=1 this simply gives U₁=U, C₁=c. In general take d actual algebraic direction vectors z_i of the preceding normalized type: one with (U₁,C₁) and d−1 copies of (U₀,C₀). Their SUM is exactly z, since the A components sum to D U, the last coordinates sum to d, and
                 C₁+(d−1)C₀=d C₀+ω(U₀,U)=c.
They are pairwise Ω-orthogonal. Indeed for any such two directions the Ω pairing divided by D² is
                  ω(U_i,U_j)+C_i−C_j
                = ω(U_i−U₀,U_j−U₀).
All differences from U₀ are either zero or the single vector U₁−U₀, so every such pairing vanishes, including repeated directions.

Each direction z_i has actual normalized transvection τ_{z_i}(f/D) by §3. The difference z_i−z_j is D times a constant weighted vector (their final coordinate is the same), so the actual transformation τ_{z_i−z_j}(f/D)=τ_{(z_i−z_j)/D}(D f) is realized by §1. For the orthogonal pair the identity
           M_{z_i,z_j}(f/D)=τ_{z_i}(f/D) τ_{z_j}(f/D) τ_{z_i−z_j}(−f/D)
holds exactly, again because all increments multiply to zero. The left is integral, as is each right-hand factor, and is thus actual by composition.

Finally use the actual realization of all the preceding factors in the linear identity
              τ_{Σ_i z_i}(f/D)
                = (∏_i τ_{z_i}(f/D)) (∏_{i<j} M_{z_i,z_j}(f/D)).
All increments have pairwise zero products by the genuine Ω orthogonality, so expansion gives precisely the transvection on the sum with the full cross terms. The products are finite (d is a fixed positive integer; no infinite limiting action). This proves the claimed actual realization of τ_z(f/D)=P⁻¹ G P. The argument is fully integral: no division by the possibly nonunit polynomial D occurs in matrix entries because of the actual weighted normalizations and pairings.

## 5. Exact residual

There is an algebraic standard symplectic elementary generation theorem over Z[D] in ranks ≥2, already used legitimately in the UNWEIGHTED two-plus-multitip interface. It is NOT enough here. Even reducing the conjugated standard matrix modulo D puts the weighted isometry into a restricted parabolic setting, and conjugates of relative standard roots may involve primitive constant vectors with gcd(a,b,d)>1. For example (a,b,c,d)=(0,0,1,2) is a primitive vector not covered. Our orthogonal normalized direction construction cannot simply ignore this obstruction: if all normalized directions have last entry 1, pairwise orthogonality forces their A-block differences from one chosen U₀ to lie in an isotropic rank-one direction over Q, and the same computation of their C-sum implies c≡ω(U₀,U) mod d. This is impossible in the example. We make no claim that the example transvection is not realizable by some DIFFERENT construction; only that this explicit construction is incomplete.

Accordingly the theorem supplies a substantial actual relative transvection family for weighted four-plus-four. Any particular actual weighted pair whose desired isometry admits a factorization entirely into these conjugates and the known genuine diagonal/mixed words is geometrically realizable, with the separately necessary finite HB/source marking corrections. No general such factorization, arbitrary seam preservation, source recognition or norm reduction is inferred. Independent hostile WHOLE requested on the exact Ω/P normalization, the actual mixed root signs/factors, and the integer orthogonal decomposition.