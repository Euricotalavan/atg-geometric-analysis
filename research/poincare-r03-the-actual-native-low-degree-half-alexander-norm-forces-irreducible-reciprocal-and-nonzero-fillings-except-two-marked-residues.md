# The actual native low-degree half-Alexander norm forces irreducible nonzero fillings except two marked residual families

Supply the actual native involution and the irreducible, boundary-injected exterior of a genuine knot in a rank-one integral homology sphere as in the [native rank ray](poincare-r03-the-actual-native-reflection-forces-an-even-instanton-rank-ray-and-excludes-all-cyclically-finite-nonzero-fillings.md). Use its actual half-Alexander polynomial \(D(t)\) and the actual normalized \(\Delta_E(s)\) with \(s=t^2\). Put \(d=\deg_{\rm Laurent}^+\Delta_E\), the maximal exponent of that centered knot polynomial, and suppose \(d\le7\).

Then every genuine nonzero rational filling \(u/v\) has an irreducible \(SU(2)\) representation, except possibly when \(24\mid u\) and the actual half-Alexander norm has precisely one of the following two marked forms:
\[
\begin{array}{ll}
d=4:&D(t)=t^4+t^{-4}-1,\qquad
      \Delta_E(s)=(s^2+s^{-2}-1)^2;\\[2pt]
d=7:&D(t)=(t^4+t^{-4}-1)
               \bigl(1+a(t-t^{-1}+t^3-t^{-3})\bigr),\quad
       a\in\mathbb Z\setminus\{0\}.
\end{array}
\]
In particular the result has **no residual nonzero filling** for actual \(d\le3\), \(d=5\), or \(d=6\), and for actual \(d\le5\) leaves just the displayed degree-four polynomial and four-divisible numerator with the stronger divisibility \(24\mid u\). The exceptional rows are necessary only; neither their occurrence nor \(SU(2)\)-abelianity at any such slope is claimed. No conclusion about the actual meridional filling is made.

## 1. The actual binary-dihedral removal of every other small cyclotomic root

Suppose an actual reduced nonzero finite slope \(u/v\) had no irreducible \(SU(2)\) representation. Put \(N=|u|/\gcd(|u|,2)\). By the [native rank ray, §2](poincare-r03-the-actual-native-reflection-forces-an-even-instanton-rank-ray-and-excludes-all-cyclically-finite-nonzero-fillings.md#2-exact-actual-cyclic-cover-regularity-and-irreducible-representations), the actual \(\Delta_E\) must vanish at some true \(N\)-th root. If its primitive order is \(m\), the [actual norm root register](poincare-r03-the-actual-native-half-alexander-norm-forces-even-unit-circle-multiplicities-and-a-sharp-central-coefficient-register.md#2-exact-restriction-on-possible-cyclic-root-degeneracy) gives that \(\Phi_m\) occurs to an even positive power, so \(\varphi(m)\le d\le7\), and \(m>1\) is not a prime power.

The complete possible \(m\) are \(6,10,12,14,18\). Indeed \(\varphi(m)\le7\) forces any odd prime divisor to be at most \(7\), and its power totient factor to be at most six. The product of two distinct odd prime factors gives totient at least \(2\cdot4=8\). Thus there is at most one odd prime-power factor, and non-prime-power \(m\) is \(2^a p^b\) with \(a,b\ge1\). For \(p=3\), \(b=1,2\) and \(a\le2\) if \(b=1\), \(a=1\) if \(b=2\), giving \(6,12,18\); for \(p=5,7\), the bounds force \(a=b=1\), giving \(10,14\). A larger prime, or a larger power, exceeds the totient bound. Every such \(m\) is even, hence \(N\) must be even and \(4\mid u\).

The [actual binary-dihedral theorem](poincare-r03-an-actual-integral-homology-sphere-knot-with-nonunit-determinant-has-a-binary-dihedral-representation-at-every-four-divisible-numerator.md) now forces \(|\Delta_E(-1)|=1\): otherwise its genuine nonabelian image with \(\mu\mapsto j,\lambda\mapsto1\) descends at this actual slope. For \(m=6,10,14,18\), one has \(\Phi_m(-1)=3,5,7,3\), respectively, by \(\Phi_{2p^b}(s)=\Phi_{p^b}(-s)\) for odd primes and evaluation at one. Any such integral divisor of the genuine polynomial would contradict unit determinant. Hence the only actual possible primitive root order is \(m=12\). In particular \(12\mid N\) and \(24\mid u\). This requires \(d\ge\varphi(12)=4\), proving the claimed degree-at-most-three exclusion.

## 2. Exact degree-four and degree-seven half-norm arithmetic

Because the actual \(\Phi_{12}(s)\) divides \(\Delta_E(s)\) to even positive multiplicity, \(\Phi_{24}(t)=t^8-t^4+1=\Phi_{12}(t^2)\) divides its actual norm in \(t\) to even positive multiplicity. This cyclotomic polynomial is unchanged by \(t\mapsto-t\); hence it divides the genuine \(D(t)\) itself. Its multiplicity in \(D\) is half that in the norm. The maximal centered exponent of \(D\) is exactly \(d\), because the highest norm term is the product of its two actual highest Laurent terms and cannot cancel. Thus its centered span is \(2d\le14\), and the degree-eight cyclotomic factor occurs precisely once in \(D\). The centered factor
\[
                         L(t)=t^{-4}\Phi_{24}(t)=t^4+t^{-4}-1
\]
is integral, is fixed by \(t\mapsto -t^{-1}\), has \(L(1)=1\), and satisfies \(L(i)=1\). Divide it from the actual \(D\) in the integral Laurent ring (the cyclotomic is monic with unit constant coefficient). The actual quotient \(F\) is again centered, has \(F(1)=1\), is fixed by \(t\mapsto -t^{-1}\), and has maximal centered exponent \(d-4\le3\). By the actual determinant norm and \(|\Delta_E(-1)|=1\), it also has \(|F(i)|^2=1\).

Write this actual quotient uniquely as
\[
 F(t)=a_0+a_1(t-t^{-1})+a_2(t^2+t^{-2})+a_3(t^3-t^{-3}),
\]
allowing the highest coefficients to vanish when its degree is smaller. The normalization gives \(a_0+2a_2=1\). Evaluation at \(i\) gives
\[
                    F(i)=1-4a_2+2i(a_1-a_3).
\]
Since this Gaussian integer has norm one, its even imaginary part is zero and its real part is \(+1\) (the real part is congruent to one modulo four). Hence \(a_2=0,\ a_1=a_3,\ a_0=1\). The only possibilities are \(F=1\), giving \(d=4,D=L\), or \(a_1=a_3=a\ne0\), giving \(d=7\) and the second exact half-norm form. These are the polynomial identities imposed by the actual determinant and actual root constraints. In neither case does meeting the stated necessary conditions show that the actual recipient is \(SU(2)\)-abelian.
