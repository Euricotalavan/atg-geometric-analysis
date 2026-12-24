# An actual opposite-lid Casson grid has an exact finite divisor screen

For the [fixed actual order-five equivariant cap grid](poincare-r03-the-actual-odd-order-five-solid-torus-cap-locus-is-one-exact-two-twist-grid.md), all marked integer points whose original integral homology sphere has finite group belong to an explicitly computable finite list. The list below is **exactly** the points with Casson value \(-1,0,1\); a point on the list need not have finite group. This bound uses no choice of a hyperbolic short-slope threshold. The same integer argument applies to any supplied genuine grid with the signed coefficient hypotheses stated below.

## 1. The finite signed divisors

Use the [actual Casson polynomial](poincare-r03-the-actual-odd-order-five-three-cusp-grid-has-a-casson-gate-with-at-most-one-unbounded-finite-group-row.md) and its [two-cuff nonvanishing calculation](poincare-r03-the-actual-order-five-cap-grid-has-nonzero-mixed-casson-coefficient-and-only-finitely-many-finite-group-points.md):
\[
        \lambda(Y_{j,k})=\Lambda+2aj+\beta j^2+(c+2dj)k,
        \qquad |c|=3,\qquad |\beta|=|d|=5.
\]
More generally let \(p=|d|=|\beta|>0\) and suppose \(c\) is odd. If \(d<0\), replace the coordinate \(j\) by \(-j\) (and its coefficient \(a\) by \(-a\)). This is a re-indexing of the same actual marked twists, not an orientation change of an original manifold. In the resulting notation \(d=p\). Set \(\varepsilon=\beta/p\in\{1,-1\}\) and \(D=c+2pj\). Direct substitution of \(2pj=D-c\) gives the identity
\[
4p\lambda(Y_{j,k})=
 D\bigl(\varepsilon D-2\varepsilon c+4a+4pk\bigr)
      +4p\Lambda+\varepsilon c^2-4ac .
\]
For any prescribed integral value \(v\), put
\[
             R_v=4p(v-\Lambda)-\varepsilon c^2+4ac .
\]
This is nonzero: since \(c\) is odd, \(R_v\equiv-\varepsilon\pmod4\).

Enumerate signed divisors \(D\) of this one known nonzero integer \(R_v\) and keep precisely those satisfying
\[
   D\equiv c\pmod{2p},\qquad
   R_v/D-\varepsilon D+2\varepsilon c-4a\equiv0\pmod{4p}.
\]
Each such divisor gives exactly one point, with the original sign of \(j\) restored if it was changed:
\[
        j=\frac{D-c}{2p},\qquad
        k=\frac{R_v/D-\varepsilon D+2\varepsilon c-4a}{4p}.
\]
Every point with \(\lambda(Y_{j,k})=v\) gives one of these divisors by the identity. Conversely the two congruences make the recovered \(j,k\) integers, and reinserting them gives the identity with \(\lambda=v\). This uses signed divisors, not an assertion about positivity of either coordinate.

## 2. The actual finite-group eligibility list

The four integers \(\Lambda,a,c,\beta\) in the normalized coordinates are determined by Casson values of finitely many actual marked partial fills, as in the two source calculations; \(p=5\) is fixed in this chart. Run the preceding enumeration for \(v=-1,0,1\). Thus the list has at most \(2\sum_{v=-1}^1\tau(|R_v|)\) entries, where \(\tau\) counts positive divisors. For the actual order-five seed this improves to \(\sum_{v=-1}^1\tau(|R_v|)\), since \(c=\pm3\) and hence at most one of \(D,-D\) satisfies \(D\equiv c\pmod {10}\). In particular every eligible point has \(10|j|\le \max_{|v|\le1}|R_v|+3\). No effective number for a particular seed is being asserted without its actual Casson inputs.

For a finite original group the [integral homology-sphere Casson bound](poincare-r03-the-actual-finite-group-of-an-integral-homology-sphere-bounds-its-absolute-casson-invariant-by-one.md) gives \(\lambda\in\{-1,0,1\}\). Therefore every actual finite-group daughter of this grid occurs on the computed list, with no appeal to hyperbolic confinement in the proof of finiteness. Neither vanishing Casson nor occurrence on this list recognizes the actual daughter or forces its group to be finite.