# The native unit six-star capacity is exactly 2/3 at simultaneous minimum width

Let T be the actual unit six-star (arms O–X₁,X₂,X₃,V₁,V₂,V₃ of length 1), in one compatible spectral price over a fixed field with Grenfell's **simultaneous minimum width profile** on the whole old star. This means W(A)=C(A) for every old finite subset, as supplied by [Shared-label prices, Theorem 1.1](https://hexagonmath.org/pdf/2612.03435v1#page=1), not merely minimal width at the six tips. Let S={O,X₁,X₂,X₃} and V=V₁. Then its native controlled-vector capacity is exactly
```
M_S(V)=2/3 .
```
No choice of higher tensor prices consistent with that whole minimum width profile changes this rate. The proof below also specifies the less extensive width data actually used.

The center O has zero width increment over X={X₁,X₂,X₃}, since it lies in every segment between two different X tips. The minimum width is W(S)=W(X)=8/3, by uniform mass on three equidistant tips (mass on O cannot help: O is their free convex-hull point under the stated profile). For an old point z_t at distance t from O along the V-arm, d(z_t,X_i)=1+t. In computing the width of X∪{z_t}, let q be the mass of z_t and distribute the other mass equally among the three equidistant X tips. This is optimal for each q by minimizing the sum of squares of their masses. The mass expression becomes
```
Q(q) = (8/3)(1−q)² + 4(1+t)q(1−q).
```
It is strictly concave for t≥0 and its initial derivative is 4(t−1/3). For 0≤t≤1/3 it is maximized at q=0, so the native minimum width of S∪{z_t} is still 8/3. In particular z_(1/3) is an actual old free point over S, and Chessa's [free-site capacity formula, Theorem 1 and Proposition 5](https://hexagonmath.org/pdf/2612.04680v1#page=4) gives M_S(V)≤d(V,z_(1/3))=2/3.

Conversely consider any actual new z free over S in any same-old-price spectral extension. Its support with the three X tips has width 8/3 by freedom and monotonicity. Use masses (1−q)/3 at each X and q at z in Grenfell's mass inequality. Put A=(Σ_i d(z,X_i))/3. Then for every q∈[0,1],
```
(8/3)(1−q)² + 4 A q(1−q) ≤ 8/3 .
```
Equality at q=0 forces A≤4/3 by the right derivative. Each actual old d(V,X_i)=2 is preserved, so the triangle inequality yields d(V,z)≥2−A≥2/3. Taking the infimum over such extensions proves the opposite inequality for capacity.

The upper bound needs the native width equality W(S∪{z_(1/3)})=W(S)=8/3 in the chosen old host. The lower bound only needs W(S)=8/3 plus the old unit star distances. Keeping only the entire six-tip width 10/3 but not the intermediate width is not the simultaneous minimum hypothesis, and this argument does not decide that weaker class. This is an exact native one-controller rate, not an impossibility of all crossed-tripod spectra or all fresh selections that change the old mixed rows.
