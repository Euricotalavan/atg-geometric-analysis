# The actual six-turn native branch covers have an exact doubled integral homology register

Combine the genuine [linear integral half-Alexander module](poincare-r03-the-actual-six-turn-native-family-has-a-linear-half-alexander-module-and-no-cyclotomic-roots-at-nonunit-powers.md) and the independently exact [all-power Fox polynomial](poincare-r03-the-actual-six-turn-native-family-has-an-exact-square-alexander-polynomial-of-radius-six-at-every-nonzero-power.md), keeping the signed power convention of the latter. Write
\[
 B(t)=6(t^3+t^{-3}-t^2-t^{-2}),\qquad f_j(t)=1+jB(t),\qquad
 N_m(t)=1+t+\cdots+t^{m-1}.
\]
Then the actual upstairs Alexander module is \(\bigl(\mathbb Z[t^{\pm1}]/(f_j(t))\bigr)^{\oplus2}\), and the actual downstairs half module is \(\mathbb Z[s^{\pm1}]/(f_j(s^2))\). For the actual degree-\(m\) full cyclic branched cover \(U_{j,m}\) of \(K\subset U_j\),
\[
 H_1(U_{j,m};\mathbb Z)\ \cong\
     \bigl(\mathbb Z[t]/(N_m(t),f_j(t))\bigr)^{\oplus2}.
\]
Here the notation \(f_j(t)\) in the displayed polynomial quotient uses \(t^{-1}=t^{m-1}\), valid there because \(t^m=1\). This is a group/module presentation, not just a resultant value. Every one of these actual covers is a rational homology sphere, including at \(j=\pm1\); for every nonzero \(j\) its order is a perfect square congruent to \(1\) modulo \(12|j|\).

## 1. Recover the exact half-module entries instead of guessing factors of a norm

The true upstairs presentation of the half-module proof gives
\[
  \det=1+2\epsilon j\,a(t)+j^2\bigl(a(t)^2+b(t)b(t^{-1})\bigr),
\]
normalized as an actual symmetric Laurent polynomial with value one at \(t=1\). The same actual normalized polynomial from the separate marked Fox proof is
\[
     1+2jB(t)+j^2B(t)^2
\]
for every integral \(j\). These identities have the same actual parameter since both track the same \(c,d\) gluing powers, with the sign \(\epsilon\) recording which local preferred surgery convention realizes the displayed gluing. Comparing the linear terms gives \(\epsilon a=B\); the quadratic terms then give \(b(t)b(t^{-1})=0\). The genuine Laurent coefficient ring is an integral domain and its inversion is an automorphism, so \(b=0\). This is stronger than choosing some plausible polynomial square root: the actual off-diagonal integral entries vanish, and both genuine diagonal entries are \(f_j(t)\). The actual one-generator quotient relation is correspondingly \(f_j(s^2)\).

## 2. Exact integral cyclic caps and degrees two and three

The genuine finite-degree cyclic covering and branched meridian calculation of the half-module proof specializes the actual upstairs presentation to \(\mathbb Z[t]/(t^m-1)\). Each summand is then its genuine quotient by \(f_j\). Since \(f_j(1)=1\), the Laurent polynomial \(f_j(t)-1\) is divisible by \(t-1\). Thus \(t-1\) is a unit modulo \(f_j(t)\), and the relation \(t^m-1\) is equivalent to \(N_m(t)=0\) in that quotient. This proves the displayed integral branched group, with exactly two summands because the earlier **presentation** diagonalized. No finite-index change of basis or cyclotomic splitting over \(\mathbb Z\) is being assumed.

For nonzero \(j\), no root of unity \(\zeta\) can annul \(f_j\): it would make \(-1/(6j)=\zeta^3+\zeta^{-3}-\zeta^2-\zeta^{-2}\) a rational algebraic integer. At \(j=0\) the actual presentation is already the identity. Over the genuine free rank-\(m\) cyclic ring, multiplication by \(f_j\) therefore has nonzero integral determinant \(D\). Its matrix is the identity modulo \(6|j|\), so \(D=1+6|j|k\) for some integer \(k\). The two actual identical summands give group order \(D^2=1\pmod{12|j|}\), irrespective of the determinant sign in one summand.

At \(m=2\), \(N_2=t+1\) gives \(f_j(-1)=1-24j\), so the genuine group is \((\mathbb Z/|1-24j|)^{\oplus2}\). At \(m=3\), \(N_3=t^2+t+1\) gives \(t^3=1\) and \(B(t)=6(2-t^2-t)=18\). Consequently one summand is precisely the free rank-two integral ring on \(1,t\) modulo the scalar \(1+18j\), not a single cyclic resultant factor. The actual group is
\[
       H_1(U_{j,3};\mathbb Z)
           \cong (\mathbb Z/|1+18j|)^{\oplus4}.
\]
More generally \(N_d\mid N_m\) for \(d\mid m\), giving the indicated group surjection from the genuine integral presentation in degree \(m\) to that in degree \(d\). In particular for each nonzero \(j\) the true branched groups in degrees divisible by \(2\) or \(3\) are nontrivial. There is no claim here about character varieties of these covers or about arbitrary native knots. ∎
