# Exact mod-two Alexander module of the actual ramification double, from a genuine local disk

R768 Seat5 new exact module obstruction, distinct from the outer det-three dihedral slab module. Supply the actual simple-threefold classical-link (in particular knot) presentation with oriented IHS Q, actual ramification knot R spanning a genuine embedded disk, and actual singleton knot J with nonzero signed linking L (the supplied connected knot case L≡2 mod4, in particular L=+2). Let M=Q\int N(R) be its actual R exterior. Let X be the actual double cover of M branched over J coming from the actual regular-to-irregular involution: in the regular W it is the exterior of the two actual other R-lift axes. The actual covering q is ordinary near R and splits into two degree-one lifts there, as in the original simple-threefold chart. Let ℓ_R:H₁(M;Z)→Z be the genuine meridional linking character (H₁(M)=Z), and ξ=q^*ℓ_R the actual primitive character on X (its value on each oriented lifted R meridian is one). We do not need W to be an IHS for the chain-module theorem below, though it is so in our principal normalization.

Let X∞ be the actual connected infinite cyclic cover for ξ, with deck generator t, and put Λ₂=F₂[t,t⁻¹]. Then the full integral-character mod-two Alexander module is the following exact module, not merely its order:

          H₁(X∞;F₂) ≅ Λ₂ / ( (t^{|L|}−1)/(t−1) ).                 (1)

For L=±2 this is exactly the one-dimensional trivial t module F₂. More generally for finite degree-n ordinary cyclic exterior covers X_n, with d=gcd(n,|L|), the exact mod-two Betti number is

          dim_F₂ H₁(X_n) = 1 + d − ε,
          ε=1 if |L|/d is odd, 0 otherwise.                         (2)

In particular in the actual |L|=2 normalized presentation every finite cyclic exterior has mod-two first Betti number exactly TWO. This does NOT assert that a geometric norm-minimizer has genus zero or that its integral homology has no torsion. It also gives a genuine fiber obstruction: if ξ actually fibers, its connected compact oriented page has exactly two boundary circles and genus (|L|−2)/2. Thus in the actual |L|=2 case a fiber is necessarily an annulus and X cannot be hyperbolic. This hyperbolic-fiber veto holds even for the standard original Q, without assuming any hypothetical nonstandard source.

## 1. Actual base cyclic cover has trivial positive-degree low homology

The actual N(R) together with the slab of a genuine truncated spanning disk D in M is the true regular neighborhood ball of the original embedded disk (a boundary-longitude disk 2-handle cancels the neighboring true solid torus). Hence M cut along the truncated D is literally Q minus a genuine ball interior, with two actual embedded disk scar faces. Since Q is an integral homology sphere, this actual cut manifold has H₁=H₂=0 with F₂ coefficients; no claim it is a known ball. The connected primitive ℓ_R cyclic cover M∞ is obtained by chaining infinitely many copies of this literal cut along their two true disk scars. The ordinary gluing MV sequence for each finite chain (joining contractible disks and connected pieces) gives H₁=H₂=0. Any ordinary singular chain or bounding chain has compact support in a finite subchain, so passage to the actual cyclic cover gives

                 H₁(M∞;F₂)=H₂(M∞;F₂)=0, H₀(M∞;F₂)=F₂,

the last with trivial deck action. This step uses only actual disk and IHS homology, not the fundamental group of an unknown closed source.

The genuine preimage J∞ of the physical J in M∞ has exactly |L| connected components, each a copy of R as a proper line. Indeed the actual ℓ_R restriction on π₁(J)=Z sends its oriented generator to the signed L. The actual covering restricted to J therefore has zero subgroup kernel and |L| orbits, indexed by residues modulo |L| of the lifts of one fixed J point. Its deck translation cyclically permutes these distinct lines with period |L|. Consequently as Λ₂ modules

             H₀(J∞;F₂)=Λ₂/(t^{|L|}−1),    H₀(M∞;F₂)=Λ₂/(t−1),

and the inclusion on H₀ is precisely the augmentation sending each line component to the actual one connected component of M∞.

## 2. Exact branch-chain transfer in the actual pullback

Since ξ=q^*ℓ_R, the actual connected ordinary cyclic cover X∞ is the pullback of M∞→M under q. It carries a literal double branched map q∞:X∞→M∞ with branch set J∞. One may construct it by taking the fiber product (local cyclic base neighborhoods evenly covered), with the usual branch chart in each actual copied base neighborhood. Connectivity follows because ξ is primitive on the actual lifted meridians. The genuine deck action t acts on the base coordinate in this pullback and commutes with q∞.

Take a genuine compatible cellular triangulation of the pair (M,J) with J a 1-dimensional subcomplex, and lift it to both covers. It can be constructed directly in the simple branch tubular charts (subdivide angular sectors along the branch edge) and in the ordinary region, or by an equivariant triangulation of the compact involution and barycentric subdivision making stabilizers fix their simplices pointwise. Each actual cell meeting the branch set only in its boundary has two ordinary lifted cell interiors and the corresponding two closures; a branch cell has one fixed lift mapping identically. Equivalently use the ordinary lifted Δ-complex; no generic singular chain lifting over the branch set is assumed. These cellular chains compute ordinary homology, using finite chains also on the noncompact covers.

With coefficients F₂ there is the exact short sequence of Λ₂ chain complexes

    0 → C_*(M∞,J∞;F₂) --T--> C_*(X∞;F₂) --q∞, *--> C_*(M∞;F₂) → 0,      (3)

where T sends each nonbranch cell to the sum of its two genuine lifts; branch cells are zero in the relative complex. Cell by cell q∞,* is onto (an ordinary cell has two preimages, branch cell one), its kernel is exactly span of the two-lift sum on each ordinary cell, and no kernel on a fixed cell. The transfer is a chain map because a branch face of an ordinary simplex has the same single branch lift in both summands and hence cancels modulo two, precisely as deleting branch faces in the relative chain complex requires. All maps commute with actual deck translation. Thus (3) is literal exact chain algebra of the actual branched cyclic construction, no external equivariant homology theorem needed.

By §1, the relevant H₂ and H₁ of M∞ vanish. The LES of (3) gives the exact natural Λ₂-isomorphism
                 H₁(X∞;F₂) ≅ H₁(M∞,J∞;F₂).
The ordinary relative LES, again with H₁(M∞)=0, identifies the right side with
                 ker[H₀(J∞;F₂)→H₀(M∞;F₂)].
Use the actual line permutation modules from §1. The kernel of augmentation is the ideal (t−1) modulo (t^{|L|}−1); multiplication by t−1 induces its Λ₂-isomorphism with the cyclic quotient in (1) (cancel the nonzero factor in the integral domain Λ₂). This proves the full module formula. In particular the action, not just the dimension, is specified. For |L|=2 the quotient polynomial is t−1 over F₂, giving exactly the trivial module.

## 3. Finite cyclic deck homology and actual fiber consequence

The actual ordinary cyclic cover X_n is the quotient of X∞ by t^n. Its cell-chain sequence
       0→C_*(X∞;F₂) --(t^n−1)--> C_*(X∞;F₂) → C_*(X_n;F₂)→0
is exact since each cellular chain group of the ordinary infinite cyclic cover is a free module on the genuine cell translates. H₀(X∞)=F₂ with trivial deck action, since it is connected. Thus the homology LES gives a short exact sequence of vector spaces
       0→ H₁(X∞;F₂)/(t^n−1) → H₁(X_n;F₂) → F₂→0.
With (1), the additional dimension is the degree of gcd((t^{|L|}−1)/(t−1),t^n−1) in F₂[t], a polynomial of nonzero constant term. Write |L|=2^s u with u odd, n=2^r v with v odd. In characteristic 2 the multiplicity of t−1 in t^{|L|}−1 is exactly 2^s, and in t^n−1 exactly 2^r (the odd factors have simple roots). Their gcd is t^d−1, d=gcd(n,|L|). Removing one factor t−1 from the first polynomial lowers the gcd degree by one exactly when r≥s, equivalently |L|/d odd, and does not change any other factor. This gives (2) for every n. For |L|=2, odd n gives d=1, ε=0, and even n gives d=2, ε=1, hence always the dimension two.

Finally if the actual ξ fibers X, its actual cyclic cover is the connected compact surface page times R, and that page is orientable. It has one boundary circle per actual boundary torus, because ξ takes value one on the genuine meridian of each; the boundary permutation degree (image index of that torus peripheral group in Z) is therefore one. There are exactly two such tori by the split ordinary R lifts. Thus if the page genus is g, its H₁ mod2 dimension is 2g+1. Formula (1) gives dimension |L|−1, so 2g=|L|−2 exactly. When |L|=2 the page is an annulus. Its mapping torus cannot be a complete finite-volume hyperbolic interior: its fundamental group is the annulus Z extended by its base-circle monodromy Z, hence virtually abelian (in fact Z² with the orientation and two boundary components fixed). This is a true geometric fiber veto; no fibration is inferred from the module, and a nonfibered surface can have much larger Euler characteristic than its module degree.

## 4. Optional exact integral Alexander polynomial parity (no ambiguity of nonprincipal ideals)

In this actual compact exterior X, χ(X)=0 since its true boundary consists of two tori. A compact connected 3-manifold with nonempty boundary has a finite 2-dimensional spine (ordinary handle decomposition with no 3-handles), giving a presentation with one vertex and m one-cells, m−1 two-cells. Because ξ is primitive, perform integral Nielsen transformations on the m free generators so its values become (1,0,…,0), rewriting the same m−1 relators. The resulting presentation still computes H₁ of the actual cyclic cover (equivalently H₁ of ker ξ; higher cells/π₂ do not affect it). For its Λ=Z[t,t⁻¹] cellular/Fox matrix, ∂₁=(t−1,0,…,0), so ker∂₁ has the other m−1 basis elements and ∂₂ has zero first row (Λ is an integral domain and ∂₁∂₂=0). Hence the actual integral Alexander module has a square (m−1)×(m−1) presentation. Reducing modulo two computes the same H₁ over F₂ (H₀ of the connected cover is free Z, so no Tor correction), and its determinant is nonzero over F₂ by (1): over the PID Λ₂ the determinant order of this square presentation equals the cyclic module order polynomial from (1) up to unit. The integral determinant is consequently nonzero too, and gives the actual one-variable integral Alexander order Δ_ξ up to ±t^k. Its mod-two reduction is exactly the polynomial in (1) up to a Laurent unit. In the case |L|=2 this says Δ_ξ reduces to t−1 up to such unit. No stronger integral coefficient or Alexander-norm equality is inferred.

The proof is solely the real disk-cut base chain, real branch line count, and exact mod-two cellular transfer. It distinguishes the actual symmetric two-axis X from the unrelated outer single-axis det-three dihedral slabs. The abelian constraint does not force any lower bound or upper bound beyond the usual norm inequalities, nor any hypothetical source recognition by itself. Independent hostile whole requested, especially relative chain exactness and cyclic action.