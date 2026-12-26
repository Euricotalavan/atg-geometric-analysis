# The actual octahedral regular closure has mod-two Betti one or three, detected by each intermediate branch pair

## 1. Stronger exact necessary rank

Retain the true octahedral regular manifold cover Y of a normalized simple threefold knot cover from an integral homology sphere source with disk-bounding ramification. Let V=V4 be the original regular N quotient kernel, and let U_i=Y/⟨v_i⟩ be each of its three actual double-branch intermediate manifolds. By the physical intermediate cover theorem [poincare-r03-the-actual-octahedral-closure-has-three-marked-double-branch-intermediate-covers-of-mod-two-betti-one.md](poincare-r03-the-actual-octahedral-closure-has-three-marked-double-branch-intermediate-covers-of-mod-two-betti-one.md), each U_i is a closed orientable connected manifold with dim H1(U_i;F2)=1, and Y→U_i is the genuine double branched cover along its two degree-one lifts L_i of the missing inertia circle F_i. The actual Klein module theorem [poincare-r03-the-actual-octahedral-regular-closure-has-one-klein-four-mod-two-coinvariant-and-only-three-possible-deck-modules.md](poincare-r03-the-actual-octahedral-regular-closure-has-one-klein-four-mod-two-coinvariant-and-only-three-possible-deck-modules.md) confines its mod-two b1 to {1,3,4}, and identifies the corresponding genuine F2[V]-modules as R/I, R/I², R respectively.

**Theorem.** The row b1(Y;F2)=4 is impossible. For each actual i, define r_i as the rank of the map H1(L_i;F2)→H1(U_i;F2) induced by the actual two branch core inclusions. Then
```
r_i=0  ⇔  b1(Y;F2)=3  ⇔  H1(Y;F2)≅R/I²,
r_i=1  ⇔  b1(Y;F2)=1  ⇔  H1(Y;F2)≅R/I .
```
The three actual branch-pair tests therefore give the same rank. No row occurrence or recognition of the source is asserted.

## 2. True relative chain sequence and dimension accounting

Use the genuine degree-two branch chain exact sequence (over F2) already proved for the actual intermediate covers:
```
0 → C_*(U_i,L_i) → C_*(Y) → C_*(U_i) → 0 .
```
The kernel map is the paired-cell transfer off the fixed link, not an ordinary unbranched transfer through the filled branch tube. Since L_i is nonempty and U_i connected, H0(U_i,L_i)=0. Therefore its long exact sequence contains
```
H2(U_i) --δ_i--> H1(U_i,L_i) → H1(Y) → H1(U_i) → 0 .
```
All groups here have F2 coefficients. By the ordinary pair sequence, the dimension of H1(U_i,L_i) is the sum of dim coker(H1(L_i)→H1(U_i)) and dim ker(H0(L_i)→H0(U_i)), namely (1−r_i)+1=2−r_i. The rank r_i is zero or one, and dim H2(U_i)=1 by the genuine closed orientable manifold Poincaré duality with b1(U_i)=1. Put e_i=rank δ_i ∈{0,1}. The displayed actual sequence gives exactly
```
                  b1(Y;F2)= (2−r_i−e_i)+1 = 3−r_i−e_i .
```
This already excludes the regular-four-dimensional row. The independently obtained actual module register excludes b1=2. If r_i=0, the right side is 3 or 2, so it is exactly 3 and e_i=0. If r_i=1, it is 2 or 1, so it is exactly 1 and e_i=1. The claimed module identification follows from the exact prior module classification. Since this proof uses each true intermediate independently, the three r_i give the same result (also consistent with their conjugation by the actual S4 action).

The rank-four exclusion by the actual double-branch relative sequence was suggested by seat 6; the rank dichotomy follows from combining it with the exact module guard. This is a statement about the supplied physical marked covers, not the general group algebra by itself or an arbitrary abstract quotient.
