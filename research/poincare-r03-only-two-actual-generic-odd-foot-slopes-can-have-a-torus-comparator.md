# Only the two actual reciprocal unit-adjacent slopes can have a torus comparator in the generic finite branch

Use the actual generic finite critical branch with \(p\ge7\) odd, \(2\le q\le p-2\), \(\gcd(p,q)=\gcd(p,q-1)=1\), and genuine odd charge \(n>1\) coprime to \(p\), as in [the marked Caudell gate](poincare-r03-a-finite-generic-odd-equivariant-daughter-satisfies-an-exact-critical-charge-and-alexander-gate.md). If the Caudell comparison knot is a torus knot, the **actual** product-bank meridian slope must satisfy
\[
                           q=2\quad\text{or}\quad 2q\equiv1\pmod p .
\]
Together with [the cable exclusion](poincare-r03-the-actual-generic-odd-critical-alexander-register-excludes-every-cable-comparator.md), this is a necessary condition on any finite original in this genuine generic odd-equivariant \(n>1\) branch. It does not assert existence at either of the two surviving slopes.

## 1. At the \(p\)-th roots, the true Christoffel register must itself be an interval

Let \(k=q-1\), \(\rho\equiv(q-1)q^{-1}\pmod p\). In the [exact actual integral factorization](poincare-r03-the-actual-generic-odd-opposite-lid-exterior-has-a-marked-integral-alexander-factorization.md#2-the-integral-module-and-the-exact-product-bank-residue), the normalized \(R\)-Fox coefficient times \(J(u)=(u^k-1)/(u-1)\) is the marked residue
\[
                      S(u)=\sum_{j=1}^{k}u^{\rho j}
                      \pmod {u^p-1},\qquad u=t^n .
\]
The exact boundary-fixed positive Nielsen word gives the upper \(x\)-levels \(\lceil jp/q\rceil\); the corresponding cyclic register uses \(D=x^{-1}b\) and therefore excludes the initial \(x\). In particular there is no entry at residue \(0\) and none at residue \(k=q-1\): since \(\rho q=k\) and \(\rho\) is a unit, those would require \(j=0\) or \(j=q\), neither in the stated actual index interval.

For the torus comparator the positive reducible surgery has the unmarked torus knot \(T(p,n)\) and precisely the same symmetric torus factor as the ordinary \(Z\) polynomial. After dividing that factor, the critical correction vanishes at \(t^p=1\), leaving value one. The genuine integral MV expression there is \((1-u)d(1)-B(u)c(1)\), up to one Laurent unit. At \(t=1\) its value is \(-c(1)\) with \(c(1)=\pm1\), so the unit's sign is fixed. Since \(u=t^n\) ranges through every \(p\)-th root, the unit's monomial becomes \(u^h\) for a single signed \(h\bmod p\). As in the cable calculation, multiplication by \(J\) therefore gives the coefficient identity
\[
                  S(u)=u^h(1+u+\cdots+u^{k-1})+A(1-u^k)
                            \pmod {u^p-1}, \qquad A=d(1)/c(1)\in\mathbb Z .
\]
Equality can be tested on all \(p\) distinct roots and then on the unique degree-\(<p\) coefficient functions. Both coefficients of \(S\) at \(0,k\) are zero. On the right the interval indicator has nonnegative coefficients, while the two extra coefficients are \(A,-A\). Hence both of the interval coefficients must vanish at those sites and \(A=0\). Thus the actual progression \(\{\rho,2\rho,\ldots,k\rho\}\) is itself a cyclic interval of \(k\) consecutive residues.

## 2. The interval forces exactly the two stated necessary slopes

If \(k=1\), the first possibility is \(q=2\). Now suppose \(k>1\), so also \(p-k\ge3\) by the supplied generic range. The actual progression has overlap of exactly \(k-1\) entries with its translate by \(\rho\), since \(\rho\) is a unit and the two index ranges are \(\{1,\ldots,k\}\) and \(\{2,\ldots,k+1\}\). On the other hand, a cyclic interval \(I\subset\mathbb Z/p\) of length \(k\), translated by \(r\in\{0,\ldots,p-1\}\), has
\[
                        |I\cap(I+r)|=k-\min(r,p-r,k,p-k).
\]
For an explicit count translate \(I\) to \(\{0,\ldots,k-1\}\), and replace \(r\) by \(p-r\) if necessary so \(0\le r\le p/2\). The overlap has linear part \(\max(k-r,0)\) and wrap part \(\max(k+r-p,0)\). Their sum is \(k-\min(r,k,p-k)\), giving the formula. Taking \(r=\rho\bmod p\), the actual overlap \(k-1\) and \(k,p-k>1\) force \(\rho\equiv\pm1\pmod p\). Since \(\rho=1-q^{-1}\), \(+1\) is impossible, and \(-1\) is equivalent to \(q^{-1}=2\bmod p\). This gives the second possibility. No operation required \(p\) to be prime. The two survivors are necessary only; the proof does not infer any geometry for the corresponding actual cap from the equality of these residues.