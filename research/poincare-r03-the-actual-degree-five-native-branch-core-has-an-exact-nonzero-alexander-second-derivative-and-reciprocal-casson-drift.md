# The actual degree-five native branch core has an exact nonzero Alexander second derivative and reciprocal Casson drift

Keep the genuine six-turn native family \(K\subset U_j\), with the actual sign convention of its [all-power Fox polynomial](poincare-r03-the-actual-six-turn-native-family-has-an-exact-square-alexander-polynomial-of-radius-six-at-every-nonzero-power.md). Let \(W_j=U_{j,5}\) be its actual degree-five full cyclic branched cover and \(K_5\) the genuine branched core. This is an actual integral homology sphere by the [degree-five integral theorem](poincare-r03-the-actual-six-turn-native-cyclic-branch-family-hides-finite-targets-in-every-degree-and-its-fifth-degree-is-integral.md), not just a rational homology sphere. In the true preferred marking on \(K_5\), its normalized symmetric Alexander polynomial satisfies
\[
 \widetilde\Delta_j''(1)=720j^2,\qquad
 \lambda\!\left(W_j{}_{\mu_5+q\lambda_5}(K_5)\right)=360qj^2
                         \quad(q\in\mathbb Z).
\]
The Casson convention is \(\lambda(Y_{\mu+\lambda}(K))-\lambda(Y)=\Delta_K''(1)/2\) in an oriented integral homology sphere; \(\lambda_5\) denotes the preferred longitude in the displayed slope. For every nonzero \(j\) this actual knot has an irreducible \(SU(2)\) representation at every nonmeridional filling, including preferred zero. No claim about all meridional powers, density at every slope, or general recognition is made.

## 1. Exact norm and its second derivative without a fibration hypothesis

Write \(\Lambda_t=\mathbb Z[t,t^{-1}]\), \(s=t^5\), and \(\Lambda_s=\mathbb Z[s,s^{-1}]\). The genuine primitive cover of the old exterior is obtained using the actual degree on the true meridian. Its genuine covered exterior has peripheral lattice \((\mu_5,\lambda_5)\mapsto(5\mu,\lambda)\). The lifted longitude is the actual preferred one: a real Seifert surface has trivial degree on its loops (push them off into the surface's product collar), so a chosen lift maps homeomorphically to that surface and has the actual lifted longitude as its boundary. This marking retains the genuine branch-core framing, rather than a longitude shifted by meridian powers.

The infinite cyclic cover of this actual covered exterior is the same infinite cyclic space as for the original exterior, with the actual deck generator now \(s=t^5\). The [doubled exact integral Alexander module](poincare-r03-the-actual-six-turn-native-branch-covers-have-an-exact-doubled-integral-homology-register.md) gives two genuine summands \(\Lambda_t/(f_j(t))\), where
\[
                  f_j(t)=1+6j(t^3+t^{-3}-t^2-t^{-2})
                        =1+6j(t^5-1)(t^{-2}-t^{-3}).
\]
Regard each actual summand as a module over \(\Lambda_s\). The Laurent ring \(\Lambda_t\) is free of rank five over \(\Lambda_s\) with basis \(1,t,t^2,t^3,t^4\); the map of that free module given by multiplication by \(f_j(t)\) is an exact genuine presentation for each restricted summand. Its determinant is the Laurent norm: over \(\mathbb C(t)\) with \(s=t^5\) the multiplication operator splits into the five roots of \(x^5-s\), so its determinant is \(\prod_{\zeta^5=1}f_j(\zeta t)\). The two summands yield the genuine normalized identity
\[
                 \widetilde\Delta_j(t^5)=
                     \prod_{\zeta^5=1} f_j(\zeta t)^2.
\]
Indeed the determinant lies in \(\Lambda_s\), is symmetric by replacing every root with its inverse and using the actual symmetric \(f_j\), and has value one at \(s=1\), because \(f_j(\zeta)=1\). Thus neither unit nor sign is missing in this actual Alexander normalization. No mapping-torus fibre for the knot is assumed.

Set \(t=e^x\) in the last identity. At each fifth root \(\zeta\), the function \(F_\zeta(x)=f_j(\zeta e^x)\) has
\[
 F_\zeta(0)=1,\quad
 F_\zeta'(0)=30j(\zeta^{-2}-\zeta^{-3}),\quad
 F_\zeta''(0)=30j(\zeta^{-2}+\zeta^{-3}).
\]
These follow by differentiating the displayed Laurent factorization at \(t^5=1\). The sum of the first derivatives and the sum of the second derivatives over the five roots are both zero. The sum of the squares of the first derivatives is
\[
 900j^2\sum_{\zeta^5=1}
          (\zeta^{-4}-2\zeta^{-5}+\zeta^{-6})=-9000j^2.
\]
The logarithm of the genuine normalized norm is analytic near \(x=0\) (all its factors there are one), and its second derivative is therefore \(2\sum_\zeta(F_\zeta''(0)-F_\zeta'(0)^2)=18000j^2\). Because the shifted actual symmetric polynomial has first derivative zero at one and value one there, this is exactly \(25\widetilde\Delta_j''(1)\). Hence \(\widetilde\Delta_j''(1)=720j^2\) with its sign as written.

## 2. The actual reflected pair and exact marked Casson drift

The real orientation-reversing action in the six-turn construction preserves the actual original native tube and its knot as a set. It preserves the index-five subgroup of the exterior group (its action on the true integral degree is multiplication by a sign), so it lifts to an orientation-reversing homeomorphism of the genuine fivefold exterior cover. On the true peripheral lattice it takes the lifted meridian line to itself because it was a homeomorphism of the marked original tube. It therefore extends across the actual meridional filling of that cover, preserving its actual added core. Only the existence of this orientation-reversing map is needed; no assertion about the order of a chosen lift is made. By oriented Casson invariance \(\lambda(W_j)=0\), and the actual pair symmetry forces every Tristram–Levine signature of the lifted knot to vanish, by ambient mirror negation and the orientation-of-knot invariance of the Hermitian signature as in [the actual all-slope compact theorem](poincare-r03-the-actual-six-turn-native-knot-has-an-irreducible-su2-representation-at-every-nonmeridional-filling-at-every-nonzero-power.md#2-apply-the-obstruction-to-the-actual-six-turn-native-family-and-treat-zero-independently).

The standard signed Casson surgery formula ([Casson's theorem as stated in Meilhan, *Borromean surgery formula for the Casson invariant*, Theorem 2.1(2), printed p.789, physical PDF p.3](https://msp.org/agt/2008/8-2/agt-v8-n2-p05-s.pdf#page=3)) on the **actual preferred** reciprocal slope \(\mu_5+q\lambda_5\) in the oriented integral homology sphere \(W_j\) now gives
\[
                \lambda(W_j{}_{\mu_5+q\lambda_5})
                    =\lambda(W_j)+(q/2)\widetilde\Delta_j''(1)
                    =360qj^2 .
\]
It uses the **signed** integer \(q\); negative reciprocal slope reverses the increment, and \(q=0\) is the original meridional cap. This is the ordinary invariant of the actual filled integral homology sphere, not a quotient equivariant count.

For nonzero \(j\) no root of unity can vanish in the exact norm polynomial: if \(s\) is a root of unity, each of its fifth roots and their translates by fifth roots of unity are again roots of unity, and the original \(f_j\) has no such zero by its algebraic-integer obstruction. The actual lifted knot consequently satisfies every hypothesis of the portable signed obstruction in the all-slope theorem, §1, including the nonzero derivative and the just-proved genuine Casson/signature zeros. This yields irreducible compact representations for every nonzero nonmeridional rational slope. For the zero slope the exact determinant is a positive absolute integer strictly greater than one: the norm at \(s=-1\) has the factor \(f_j(-1)^2=(1-24j)^2>1\), and the product of the other factors is a nonzero integer because it is the Galois-invariant algebraic-integer product over primitive tenth roots. Its actual determinant is odd as for every normalized knot Alexander polynomial in an integral homology sphere. The genuine [binary-dihedral theorem](poincare-r03-an-actual-integral-homology-sphere-knot-with-nonunit-determinant-has-a-binary-dihedral-representation-at-every-four-divisible-numerator.md) at numerator zero supplies the remaining irreducible representation. This uses the actual lifted preferred longitude just identified. ∎