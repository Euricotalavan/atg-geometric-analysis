# Actual pure threefold level moves have an exact per-branch track congruence lattice and finite quotient obstruction

## 1. Actual per-branch identities

Fix a genuine connected simple threefold level restriction p:Σ_g→S² with g≥2, n=2g+4, and label the actual branch points p_i, ramified points R_i, and pseudobranch points J_i by their true projection. Let f be a pure liftable downstairs class with actual lift h unmarked-isotopic to the identity. All actual R_i,J_i are fixed by h. In H=H1(Σ_g;Z), write r_i,j_i for their genuine individual track classes along an unmarked isotope id→h, with the same increasing-time convention. The preceding [actual total-track theorem, §§1–3](poincare-r03-actual-unmarked-identity-threefold-level-moves-have-an-exact-ramified-and-pseudobranch-total-track-divisibility-law.md) gives total classes Σr_i=2c, Σj_i=2g c for an integral c∈H, and proves the track classes independent of the unmarked isotopy by the centerless surface group.

**Theorem.** Every such actual move satisfies the more precise necessary identities
```
              2r_i + j_i = c   (every i),    Σr_i=2c.
```
In particular all actual pseudobranch tracks are congruent to a single c modulo 2H, and the entire tuple (j_i) determines the entire tuple (r_i) uniquely and conversely among tuples satisfying these constraints.

Proof: In the actual fibrewise mapping-torus branched cover used in the total-track theorem, now use the normal Thom class of each separate downstairs section over p_i. Its weighted pullback is the sum of twice the degree-two normal section and once the degree-one section over this very p_i. In the sphere product, every oriented individual section has the same dual A (one positive base circle and no sphere track since H1(S²)=0). Its pullback is 3B+x in the surface product in the notation of the preceding proof. The section classes upstairs have PD B+I(r_i), B+I(j_i), using the same horizontal PD isomorphism I and orientation. Comparison gives 2I(r_i)+I(j_i)=x, hence 2r_i+j_i=c=I^{-1}(x). The total Euler relation proven there yields Σr_i=2c, so summing the individual identities yields the consistent total Σj_i=(n−4)c=2g c. Since H is torsion-free and g>0, c is uniquely recovered integrally from either total.

## 2. Exact algebraic necessary lattice and actual braid quotient obstruction

The two possible tuples of homology classes have a particularly simple lattice description. For ramified tracks the necessary domain is
```
        E_H = { (r_i)∈H^n : Σr_i∈2H }.
```
For any vector in this algebraic lattice, write uniquely c=(Σr_i)/2. The forced pseudobranch tuple is T(r)=(c−2r_i)_i. Thus all actual pseudobranch track tuples lie in a specific full-rank sublattice L_J=T(E_H) of H^n. Equivalently, this algebraic necessary lattice consists precisely of the tuples with Σj_i=2g c for some c∈H and with j_i≡c modulo 2H for every i. Indeed the reverse formula r_i=(c−j_i)/2 is integral and has total (nc−2g c)/2=2c. These are exact equivalences of the integral *lattice constraints*, not existence assertions about actual moves.

Since H is free of rank 2g, compute the quotient for one integral coordinate and then take that many copies. In Z^n the lattice E={r:Σr_i even} has basis e_i−e_n for i<n and 2e_n. The images under T are −2(e_i−e_n) and 1−4e_n, respectively, where 1 is the all-ones vector. In the ambient integral basis d_i=e_i−e_n (i<n) together with e_n, the necessary quotient therefore has precisely the relations
```
              2d_i=0 (i<n),    Σ_{i<n} d_i + (n−4)e_n=0 .
```
The n−1 binary generators can be changed by an integral unimodular basis change so that one of them is their sum (e.g. replace the last by that sum). Eliminate that generator by the last relation, using n−4=2g: its order-two relation becomes 4g e_n=0. The exact abstract quotient is
```
              H^n / L_J  ≅ ( (C_2)^(n−2) ⊕ C_(4g) )^(2g).
```
Its order is (g·2^n)^(2g).

There is also a genuine group meaning for this obstruction. In the actual pure pseudobranch-marked identity-lift kernel B_J=ker(PMod(Σ_g,J)→Mod(Σ_g)), taking its individual marked track classes defines a homomorphism B_J→H^n: marked isotopies contribute constant mark tracks, an unmarked isotopy loop contributes a central (hence trivial) based surface loop, and one may concatenate isotopies for pure maps to add their track classes. This homomorphism is onto, since each point alone can be pushed around loops avoiding the finitely many other points, whose homology images generate H, with all other points stationary (extend the actual point isotopy by the ordinary point-push construction of the Birman sequence). Consequently B_J has an actual finite abelian quotient isomorphic to the quotient H^n/L_J computed above. Every pseudobranch braid arising from a genuine pure liftable downstairs move with unmarked-identity lift lies in its kernel by §1. Thus the actual lift-image subgroup has at least (g·2^n)^(2g) cosets in B_J, since distinct quotient elements certify distinct subgroup cosets. The previous independent infinite-index theorem is stronger as a bare index statement. Likewise the individual ramified-track tuple must belong to the index 2^(2g) sublattice E_H.

No claim is made that the actual lift-image fills either necessary lattice, that the finite quotient detects every missing braid, or that arbitrary changes of bridge presentation or ambient normalized covers preserve these fixed-level marked invariants.
