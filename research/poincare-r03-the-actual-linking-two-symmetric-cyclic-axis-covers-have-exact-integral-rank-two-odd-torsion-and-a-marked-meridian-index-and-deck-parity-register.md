# Actual L=2 symmetric cyclic covers: integral rank, odd torsion, meridian index and involution parity

R768 Seat5 derivative of the exact actual mod-two branch-transfer theorem CURRENT @06:30:02.035696Z11620B, with its SAME genuine M=Q\N(R), X=q⁻¹M, actual R disk, ξ=q^*ℓ_R, and real cyclic covers. Now assume the actual regular W is an integral homology sphere and signed |L|=2 (the principal normalized case). Keep the true orientations of the two R lifts, so H₁(X)=Z² on their meridians μ₁,μ₂ and ξ=(1,1). Denote by X_n the connected ordinary cyclic cover of degree n, and its two actual boundary-torus meridian lifts m₁,n, m₂,n (the primitive closed curves lifting n times the respective oriented meridians in X).

Then for every n≥1 the following hold:
- H₁(X_n;Z)≅Z² ⊕ T_n for a finite group of odd order (possibly trivial). Its two actual meridian lifts span a sublattice of exact index n in H₁(X_n;Z)/torsion.
- The true deck generator of the ordinary cyclic cover acts identically on this rational/free homology (no assertion on T_n).
- The actual ramification-double involution h_n on H₁(X_n;F₂) is the identity for even n, and is a nontrivial involutive transvection for odd n: then it exchanges the two real meridian classes and their sum is the nonzero generator of the kernel of q_n,*:H₁(X_n;F₂)→H₁(M_n;F₂) (M_n the actual base cover). For even n their mod-two sum is zero.

In the actual infinite cyclic cover, even without the W IHS assumption, there is additionally the integral identity
                    h∞,* = −I on H₁(X∞;Z)
for the genuine lifted involution fixing the branch lines, and H₁(X∞;Z) has no nonzero element of 2-power order. These are actual module constraints, not a claim the module or finite odd-primary torsion vanishes.

## 1. Rank and exact meridian lattice

The actual two-axis exterior in the IHS W has H₁=Z² on the two coherent meridians, by the genuine torus filling MV sequence. Its finite ordinary cyclic cover X_n has b₁(X_n;Q)≥2 by the classical finite rational transfer (projection composed with transfer is n times identity). On the other hand the previous actual mod-two theorem gives dim H₁(X_n;F₂)=2 for |L|=2. A finitely generated integral homology group has mod-two dimension equal to its rank plus the number of nontrivial cyclic 2-primary torsion summands (UCT, connected H₀). Hence its rank is exactly two and its entire torsion group T_n has odd order. In particular no extra rational Betti number can appear at any genuine finite cyclic level. The ordinary deck acts trivially on rational H₁ since projection to H₁(X;Q) is a surjection of equal dimensions and is deck invariant. It therefore acts identically on the integral free quotient as well.

The image of H₁(X_n;Z)→H₁(X;Z) is precisely the sublattice
           L_n = {(u,v)∈Z² : u+v≡0 mod n}.
Indeed any loop lying in X_n projects into the corresponding subgroup of π₁(X), so its class satisfies the stated congruence. Conversely every integral pair is represented by a based actual loop (abelianization of π₁(X)); if its sum is a multiple of n then that very loop lifts to a closed loop in the actual ordinary cyclic cover. Thus the image is L_n, of index n. Since rational rank is equal, projection injects the free quotient onto this lattice, the kernel in integral homology being exactly torsion. Each boundary torus lifts connectedly, because ξ restricted to that genuine cusp takes meridian value one, so the primitive cyclic covering lift of μ_i to its actual boundary is the closed curve covering μ_i exactly n times (primitive in the covering slope lattice). Their projected homology classes are the two independent columns n μ₁,n μ₂, spanning nZ² in Z². Hence their classes in the free homology lattice span index
                           [L_n:nZ²]=n²/n=n.
There is no assumption that a multiple of a meridian is primitive in the original torus, nor that these peripheral generators already form a full basis in the finite cover.

## 2. Actual integral involution on the infinite cyclic module

In the actual pullback q∞:X∞→M∞ use the real branch-compatible cellular structure of the previous proof. There is an integral cellular transfer T_Z:C_*(M∞;Z)→C_*(X∞;Z): an ordinary cell maps to the sum of its two oriented lifts, and a branch cell maps to TWICE its single oriented fixed lift. Orient lifted cells by their actual projected orientations (the maps on cell interiors are homeomorphisms, including on branch cells). This is a chain map: for an ordinary lifted-cell pair, a branch face contributes its single fixed lift twice, while an ordinary face contributes its two lifts, exactly matching this definition. For a branch cell all faces are branch cells. Consequently on every actual cell
                         T_Z q∞,* = 1+h∞,*.
These are maps with the true involution fixing branch lines, not an abstract choice of deck sign.

As in the previous base-disk-chain argument, H₁(M∞;Z)=0 integrally: its finite subchain pieces are the actual punctured IHS Q glued along actual disks. Therefore the displayed identity on H₁(X∞;Z) has zero left side and gives h∞,*=−I on the entire integral Alexander module. No torsion freeness is needed for this identity.

Moreover H₂(M∞,J∞;F₂)=0 since H₂(M∞;F₂)=0 and each actual J∞ component is a line with H₁=0. The exact mod-two branch chain sequence of the previous theorem then has
                 0=H₂(M∞,J∞) → H₂(X∞;F₂) → H₂(M∞;F₂)=0,
so H₂(X∞;F₂)=0. By ordinary UCT its quotient Tor(H₁(X∞;Z),F₂)=0. Thus H₁(X∞;Z) has no nonzero element killed by two, and hence no nonzero 2-power torsion (any such element would yield a nonzero one killed by two after multiplication by a suitable power of two). This is a statement about this actual module as an abelian group, not an assumption it is finitely generated over Z.

## 3. Finite deck h parity from the real lifted lines and meridian transfer

Let M_n be the actual cyclic degree-n cover of the lower punctured R exterior M, corresponding to ℓ_R mod n. The actual ξ cover X_n is the pullback double branched cover over M_n, with genuine lifted singleton link J_n and true involution h_n fixing it. We have H₁(M_n;F₂)=F₂ on the primitive lifted meridian and H₂(M_n;F₂)=0: cut M by its actual spanning-disk scar, assemble n punctured-IHS pieces cyclically along actual disk scars. The ordinary graph-of-spaces MV has zero positive H_i in the actual pieces and one cycle in its gluing graph, giving the exact H₁ (integrally also Z) and H₂. The primitive base character is the genuine old ℓ_R divided by n on this cover.

Write d=gcd(n,2). The actual lifted J_n has d components, each wrapping |L|/d=2/d times in absolute value under that primitive base character. This follows from the ordinary cyclic preimage of the actual oriented J and its linking character L; every lift traverses original J exactly n/d times, giving winding L/d upstairs. Apply the same exact mod-two branch-chain transfer (3) now to the compact base and actual fixed link. Its homology part is
             0→ H₁(M_n,J_n;F₂) --T--> H₁(X_n;F₂)
                --q_n,*--> H₁(M_n;F₂) →0
since H₂(M_n)=0 and H₀(M_n,J_n)=0. The actual relative LES gives the following exact two cases.

If n odd, d=1, the single lifted J wraps twice and hence maps zero to H₁(M_n;F₂); its connected H₀ maps isomorphically onto H₀(M_n). Thus H₁(M_n)→H₁(M_n,J_n) is an isomorphism of one-dimensional vector spaces. In the actual chain construction, the mod-two transfer of its primitive meridian generator is exactly m₁,n+m₂,n, because the local ordinary cover splits near the original R and its lifted meridian has these two literal degree-one lifts. Therefore that sum is nonzero and spans ker q_n,*.

If n even, d=2, the two actual J_n components each wrap once and hence the map H₁(J_n)→H₁(M_n) is onto. Thus H₁(M_n)→H₁(M_n,J_n) is zero, and H₁(M_n,J_n) is generated instead by the relative class with boundary the sum of the H₀ classes of the two real branch components (the one-dimensional kernel on H₀). Accordingly the transfer of the actual primitive meridian is zero, and m₁,n+m₂,n=0 in H₁(X_n;F₂).

Reduce the integral chain identity from §2 in this finite actual covering; equivalently the mod-two transfer on absolute cycles factors through C_*(M_n,J_n) because the doubled fixed cells become zero. It gives
                    1+h_n,* = T_abs q_n,*
on H₁(X_n;F₂). Since q_n,* onto H₁(M_n) and the absolute transfer generator is nonzero exactly in the odd case, the endomorphism 1+h_n,* is zero for even n and nonzero of rank one for odd n. Thus for even n h_n,*=I. For odd n both actual meridian classes project to the same nonzero base generator and have nonzero sum, hence form a basis of this actual two-dimensional mod-two homology. The genuine h_n exchanges them. Its matrix is the nontrivial swap in that basis, conjugate over F₂ to a transvection (1+h rank one). The two cases are therefore explicit real marked involution registers, not just abstract parity of Betti numbers.

These results do not infer a low group rank or fibration from abelian cyclic homology, nor an upper norm bound. In particular the actual Xi exterior can be hyperbolic with large norm despite this module and rank behavior. Independent whole requested, especially the genuine finite base disk-chain MV, degree count on the lifted branch, and the integral transfer convention.
