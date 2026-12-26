# The actual octahedral closure has three marked double-branch intermediate covers of mod-two Betti one

## 1. Physical intermediate covers

Retain the exact actual normalized simple threefold cover with its octahedral S4 regular closure Y, old S3 regular closure N=Y/V4, and the three actual inertia circles F_1,F_2,F_3 of N, as constructed in [poincare-r03-the-actual-double-branch-of-a-normalized-threefold-ramification-has-a-regular-octahedral-closure-and-two-fixed-cores.md](poincare-r03-the-actual-double-branch-of-a-normalized-threefold-ramification-has-a-regular-octahedral-closure-and-two-fixed-cores.md). Let v_i be the unique nontrivial element of V4 that stabilizes the actual inertia circle type over F_i; these are the three distinct elements. Put U_i=Y/⟨v_i⟩, with its genuine manifold structure from the ordinary cyclic branch quotient.

**Theorem.** For each i, the ordinary map U_i→N is the actual connected double branch exactly along F_j∪F_k for {i,j,k}={1,2,3}. It is unbranched over F_i, whose preimage comprises two actual degree-one circles. The other actual degree-two map Y→U_i branches precisely along these two circles. Further
```
                         dim H1(U_i;F2) = 1.
```
All local markings and longitudinal degrees in this statement are the actual ones.

In the actual S4 cover Y→known sphere each of its six inertia circles maps with longitudinal degree one. In the original S3 closure N each of the three does likewise (the original meridian is a transposition, whose centralizer in S3 equals its cyclic group; the true peripheral image is therefore exactly that cyclic subgroup). The quotient by V4 sends the six circles of Y to these three; hence there are exactly two actual circles above each F_i, both of longitudinal degree one. Their pointwise local stabilizer for the V4 action is exactly ⟨v_i⟩: intersect their actual order-four inertia with the normal V4. The genuine V4 action acts transitively on the two circles over that F_i, with setwise stabilizer of order two since the two circles are distinct and longitudinal degree one; it is therefore precisely the pointwise group already specified.

For F_i, quotienting first by its actual ⟨v_i⟩ retains its two distinct circles and removes their ramification for the remaining double quotient. For either F_j with j≠i, v_i exchanges its two covers in Y, since it is not their setwise stabilizer. Thus one circle remains over F_j in U_i, and the residual degree-two map has local order two there. The normal cyclic local charts verify these statements directly, and there is no other branch locus because the actual original V4 action is free off the six circles. Each longitudinal degree stays one by the original degree-one projection to the base knot. In particular Y→U_i branches at exactly the two under-F_i circles and is unbranched elsewhere.

## 2. Exact mod-two homology

The original N is the actual twofold cyclic branch of the integral homology sphere Q along its one pseudobranch circle, so it is a mod-two homology sphere. The relevant calculation for any genuine connected double branch M→W of a mod-two homology sphere W along k embedded circles L is elementary. Choose equivariant cellular subdivisions having the fixed circles as a subcomplex; no cell inversions remain. Over F2 the projection map of cellular chains is onto, with kernel identified with C_*(W,L;F2) by summing the two lifted cells of each cell off the fixed subcomplex. Terms at fixed faces vanish in the sum mod two. Thus
```
0 → C_*(W,L;F2) → C_*(M;F2) → C_*(W;F2) → 0.
```
Since H2(W;F2)=H1(W;F2)=0, it yields H1(M;F2)≅H1(W,L;F2), and the latter is the kernel F2^k→F2 of the augmentation from H0(L) to the connected base. Its dimension is k−1. For N take Q as base and k=1; for each actual U_i take N as base and k=2. This proves the asserted exact dimension. No analogous arbitrary branch cover with unspecified inertia is substituted, and no homology rank of Y is inferred merely from the ranks of the three intermediates.
