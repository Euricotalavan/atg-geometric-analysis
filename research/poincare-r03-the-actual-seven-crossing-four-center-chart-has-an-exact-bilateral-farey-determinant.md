# The actual seven-crossing four-center chart has an exact bilateral Farey determinant

Use only the [actual seven-crossing four-center chart](poincare-r03-the-actual-seven-crossing-four-center-chart-has-five-small-marked-handlebody-targets-and-an-exact-conic.md) for the old visit word \(01203415635246\) and mask \(50\), including its fixed four original based loops \(P,Q,R,S\). Suppose this exact trace dies in both original genus-two handlebodies. On either side put \(C=\det(P_1,S_1)\) as in the marked conic theorem. If one side has \(C=0\), the actual closed original has integral-sphere homology only if the other has \(|C|=1\), so both belong to the five explicit marked handlebodies. If both sides have \(C\ne0\), their two genuine primitive conic parameters \((m,n),(m',n')\) must, in the integral-homology-sphere case, have \(|mn'-nm'|=1\) and exactly one pair with both entries odd. These are precise tests on the actual marking, not a trivial-group test or an existence/recognition claim for large conic parameters.

## 1. The genuine stacked map on the old \(H_1\)

The four marked loops are the regular graph basis after collapsing the true three-edge tree of the four-center chart. Its only additional two-dimensional cell is the middle face, whose actual word is balanced. Thus \([P],[Q],[R],[S]\) is an integral basis of \(H_1(\Sigma;\mathbb Z)\). Take independent integral coordinate bases on the two actual \(H_1\) handlebody targets. Write their respective signed minors \(A,B,C,D,E,F\) and \(A',B',C',D',E',F'\) in the fixed basis of that chart, in column order \(P,Q,R,S\). The integral Mayer–Vietoris sequence gives \(H_1\) of the original closed manifold as the cokernel of the two \(2\times4\) maps stacked, with an inessential sign on the second block. By the complementary-minor expansion the determinant in absolute value is that of
\[
                 AF'-BE'+CD'+DC'-EB'+FA'.
\]
When \(C=0\), the true word theorem gives \(P=S=1\) and \(Q,R\) an actual basis, so only \(D\) can be nonzero, and it is \(\pm1\). This makes the stacked determinant magnitude \(|C'|\), including zero when both \(C,C'\) vanish. The small-target consequence follows.

## 2. The nonzero conic indices

For a nonzero sector, use the exact marked minors
\[
  (A,B,C,D,E,F)=(A,E-A,C,-E,E,-A-E-C),
  \qquad A^2+E^2+C(A+E)=0.
\]
The analogous identities hold on the other actual side. Substitution into the complementary-minor expansion gives the signed expression
\[
           -2(AA'+EE')-C'(A+E)-C(A'+E')
              = CC'-\tfrac12\operatorname{Re}(Z\overline{Z'}),
       \qquad Z=(2A+C)+i(2E+C).
\]
By the primitive conic parameterization, for a common sign \(\varepsilon\) on its three minors,
\[
   C=-\varepsilon (m^2+n^2)/g,\qquad
   Z=\varepsilon(1-i)(m+in)^2/g,\qquad
   g=\gcd(m+n,2)\in\{1,2\}.
\]
Use the same on the other side. The identity \(|z|^2-\operatorname{Re}(z^2)=2(\operatorname{Im}z)^2\), now for \(z=(m+in)(m'-in')\), gives the exact absolute stacked determinant
\[
                       \frac{2(mn'-nm')^2}{g g'}.
\]
The sign or global choice of representative of either primitive direction does not affect this absolute value. Within the nonzero sectors a determinant of magnitude one is therefore equivalent to \(|mn'-nm'|=1\) and \(gg'=2\). If \(gg'=1\) the determinant is even, while if \(gg'=4\) both ordered pairs are all-odd and their cross determinant is even, giving magnitude zero or at least two. Exactly \(gg'=2\) is the stated parity rule. This equivalence is only for the first homology of the already supplied actual two-sided marked gluing; it does not realize additional handlebody quotients or decide the original group.
