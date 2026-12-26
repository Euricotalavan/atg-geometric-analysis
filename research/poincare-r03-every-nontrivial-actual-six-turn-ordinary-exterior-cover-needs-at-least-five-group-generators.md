# Every nontrivial actual six-turn ordinary exterior cover needs at least five group generators

For the genuine six-turn native exterior \(E_j\), \(j\ne0\), let \(E_{j,m}\) be its actual connected ordinary degree-\(m\) cyclic cover. Denote by \(g(E_{j,m})\) its minimum Heegaard genus. For every \(m\ge2\),
\[
 L(m)\ \le\ \operatorname{rank}\pi_1(E_{j,m})\ \le\ g(E_{j,m})\ \le\ 2m+1,
 \qquad
 L(m)=
 \begin{cases}
   13 & 12\mid m,\\
   9 & m\equiv6\pmod{12},\\
   7 & m\equiv4,8\pmod{12},\\
   5 & \text{otherwise}.
 \end{cases}
\]
At \(m=2\) the actual rank and genus are both five. All lower bounds here are for the actual ordinary **exterior**, not the closed branched cap or other fillings.

## 1. The genuine Laurent specialization and the uniform floor

For the actual primitive covered degree \(\phi_m=\phi/m\), its kernel is the old kernel and its genuine Laurent action is \(s=t^m\). The [actual integral norm presentation](poincare-r03-every-actual-six-turn-ordinary-cover-has-a-radius-six-nonmonic-integral-alexander-order.md) is the restriction of two copies of \(\Lambda_t/(f_j)\), where
\[
     \Lambda_t=\mathbb Z[t^{\pm1}],\qquad
     f_j=1+6j(t^3+t^{-3}-t^2-t^{-2}).
\]
For any field \(k\) of prime characteristic and \(a\in k^\times\), base change along \(s\mapsto a\) gives in each summand the exact quotient
\[
             k[t]/(t^m-a,\ t^3 f_j).
\]
Here \(t\) remains invertible because \(t^m=a\ne0\); clearing \(t^{-3}\) changes nothing. This quotient has dimension the degree of the monic gcd of its two polynomials. An integral Laurent generating set maps to a spanning set over \(k\), also when \(k\) is an extension of the prime field. Actual group rank is at least one more than any such doubled dimension: Nielsen operations shift the degrees of a group generating tuple to \((1,0,\dots,0)\), and the conjugates of its degree-zero members by the degree-one element give the genuine kernel's Laurent generators on abelianizing, as in the [actual exact degree-two proof](poincare-r03-the-actual-degree-two-six-turn-native-exterior-has-exact-group-rank-and-minimum-heegaard-genus-five.md).

* If \(m\) is even, choose \(\ell\mid |1+12j|\) prime and let \(k=\mathbb F_\ell,\ a=(-1)^{m/2}\). The integer has absolute value greater than one for either sign of \(j\), and \(\ell\ge5\). The quadratic \(t^2+1\) divides \(t^m-a\) and divides \(t^3 f_j\bmod\ell\), since \(f_j=1+12j\) in the true quotient by \(t^2+1\). This gives two dimensions per summand. The actual degree-two upper bound five then gives its exact equality.
* If \(m\) is odd and \(m\notin\{1,5\}\), its [true closed meridional branch cap is not an integral homology sphere](poincare-r03-the-actual-six-turn-native-branched-cover-is-an-integral-homology-sphere-exactly-in-degrees-one-and-five.md), and its first homology is finite by the [exact doubled integral register](poincare-r03-the-actual-six-turn-native-branch-covers-have-an-exact-doubled-integral-homology-register.md). Choose a prime \(\ell\) dividing its order. The actual branch register gives a nonconstant gcd of \(t^m-1\) and \(t^3f_j\bmod\ell\), and \(\ell\nmid6j\) since otherwise \(f_j\equiv1\) is a unit. One common root in the algebraic closure is nonzero, is not \(1\) since \(f_j(1)=1\), and is not \(-1\) since \(m\) is odd and \(\ell\) is odd. Its inverse is a different common root by reciprocity, so the gcd has degree at least two, whether or not it is separable. This is the actual exterior specialization \(a=1\), giving four doubled dimensions, not a closed group rank inference.
* At \(m=5\) the branch first homology argument does not apply. The [actual degree-five quadratic specialization](poincare-r03-the-actual-degree-five-six-turn-native-exterior-has-group-rank-at-least-five.md) at \(a=-1\) and a prime factor of \(1+12j-144j^2\) instead gives dimension at least two per summand, including a repeated quadratic if the prime is five.

The true one-boundary-torus exterior has a handlebody on one side of each Heegaard splitting, so genus bounds rank. The [actual lifted native level](poincare-r03-the-actual-six-turn-native-cyclic-branch-family-hides-finite-targets-in-every-degree-and-its-fifth-degree-is-integral.md) is connected and of genus \(1+m(3-1)\); its true lifted banks are a handlebody and a compression body with one negative torus. This gives the indicated honest upper bound.

## 2. The actual order-six and order-twelve witnesses

Fix any prime \(\ell\mid |1-6j|\), which is at least five. As checked in the [actual period-twelve register](poincare-r03-twelve-divisible-actual-six-turn-branch-degrees-have-a-uniform-twelve-dimensional-prime-homology-witness.md), in characteristic \(\ell\),
\[
                     t^3 f_j=\Phi_6(t)\Phi_{12}(t).
\]
These have simple roots of exact orders six and twelve, respectively. At \(12\mid m\) the \(a=1\) specialization retains all six roots. At \(m\equiv6\bmod12\) the \(a=-1\) specialization retains exactly the four order-twelve roots. These yield the bounds thirteen and nine.

If \(m\equiv4\) or \(8\bmod12\), take \(k=\mathbb F_{\ell^2}\), which contains every twelfth root of unity because \(12\mid\ell^2-1\). Let \(a\) be either primitive cube root in this field. Using a primitive order-six root as generator, the two primitive order-six roots have exponents \(1,5\), which map under the \(m\)-th power to the two distinct primitive cube roots since \(\gcd(m,6)=2\). Using a primitive order-twelve generator, the four primitive order-twelve roots have exponents \(1,5,7,11\); their reductions mod three contain each nonzero class twice, and \(\gcd(m,12)=4\), so precisely two of those roots have \(m\)-th power \(a\). Thus the specialized gcd has exactly three distinct roots, hence degree three, giving six doubled dimensions and actual exterior rank at least seven. The characteristic may divide \(m\), but none of these counts changes: the polynomial whose gcd we take with \(t^m-a\) is square-free. This uses a nontrivial cube-root specialization, not the \(a=1\) branch quotient. ∎
