# The actual generic odd critical Alexander register excludes every cable comparator

Keep the supplied generic odd equivariant finite branch of [the actual critical-charge gate](poincare-r03-a-finite-generic-odd-equivariant-daughter-satisfies-an-exact-critical-charge-and-alexander-gate.md): \(p\ge7\) odd, \(2\le q\le p-2\), \(\gcd(p,q)=\gcd(p,q-1)=1\), \(n>1\) odd and coprime to \(p\). The original, if its group is finite, has the independently recognized actual oriented Poincaré-sphere and hyperbolic marked core exterior of that theorem. For its actual positive critical surgery \(pn\), Caudell's \(S^3\) comparison knot **cannot** be a cable with nontrivial torus-knot companion. The proof uses the actual generic integral Alexander marking, not only the two lens orders. It holds for composite \(p\) as well as prime \(p\), and makes no converse assertion for any remaining torus comparator.

## 1. The reflection of the true product-bank residue

Write \(k=q-1\), \(\rho\equiv kq^{-1}\pmod p\), and denote the exact [actual product-bank residue](poincare-r03-the-actual-generic-odd-opposite-lid-exterior-has-a-marked-integral-alexander-factorization.md#2-the-integral-module-and-the-exact-product-bank-residue) by
\[
       S(u)=\sum_{j=1}^{k}u^{\rho j}
          \quad\text{in}\quad \mathbb Z[u^{\pm1}]/(u^p-1).
\]
This is the marked upper word with its actual first \(x\) removed, and not an arbitrary cyclic rotation of its \(x\)-addresses. Put \(J(u)=(u^k-1)/(u-1)\). By the actual critical gate, a genuine cable comparator would use a torus companion \(T(a,b)\), with positive coprime integers \(a,b\ge2\), true winding \(n\), and
\[
                         p=nab\pm1 .
\]
Indeed the integral positive cable slope has \(r=p,s=n\) by the actual generic lens parameter criterion; its lens companion filling requires \(|p-nab|=1\). This also forces \(ab>0\) in signed companion coordinates, so using positive \(a,b\) neither changes its symmetric Alexander polynomial nor the displayed equation. Let \(\Delta(u)=\Delta_{T(a,b)}(u)\) be symmetric with \(\Delta(1)=1\).

The true normalized critical identity and the exact marked MV factor have the same symmetric torus factor for \(T(p,n)\). Divide it as a polynomial first. The MV expression is \((1-u)d(s)-B(u)c(s)\), \(u=t^n,s=t^p\), up to its one Laurent unit, and the critical expression is \(\Delta(u)+t^{-(p+n)/2}(t^p-1)(t^n-1)\). On setting \(t^p=1\), the correction vanishes and \(s=1\). At \(t=1\) the MV expression has value \(-c(1)\), while the critical expression has value one. Since \(c(1)=\pm1\), this fixes the sign of their Laurent unit. The monomial part of that unit becomes \(u^h\) for some integer \(h\bmod p\) since \(u=t^n\) permutes the \(p\)-th roots. Thus the exact residue after dividing by \(c(1)\) and multiplying by \(J\) is
\[
                  S(u)=u^h J(u)\Delta(u)+A(1-u^k)
                     \pmod{u^p-1},\qquad A=d(1)/c(1)\in\mathbb Z .
\]
The identity is valid on **all** the \(p\)-th roots, including nonprimitive ones. It results from the same genuine restoring-core polynomial on both sides; no identification of the meridian of the comparator with the mark of \(Z\) is made.

The register \(S\) is invariant under the reflection \(f(u)\mapsto u^k f(u^{-1})\), since \(\rho(k+1)=k\bmod p\) pairs \(j\) with \(k+1-j\). The symmetric \(\Delta\) is invariant under \(u\mapsto u^{-1}\), and \(J(u^{-1})=u^{1-k}J(u)\). Subtracting the reflected equality from the old equality and cancelling \(J\) gives
\[
               \bigl(u^h-u^{1-h}\bigr)\Delta(u)=-2A(1-u)
                        \qquad(u^p=1,\ u\ne1).
\]
Here \(J(u)\ne0\) at each such root because \(\gcd(k,p)=1\). If \(A\ne0\), the right side is never zero on this set, so \(r=1-2h\) must be a unit modulo \(p\): otherwise some nontrivial \(p\)-th root satisfies \(u^r=1\). Moreover \(a,b,ab\) are units modulo \(p\) by the true \(p=nab\pm1\). For a unit exponent \(j\), the product of \(|1-u^j|\) over **every** nontrivial \(p\)-th root equals the same product with \(j=1\), since the roots are permuted. Use the ordinary symmetric torus polynomial
\[
         \Delta(u)=
         u^{-(a-1)(b-1)/2}\frac{(1-u^{ab})(1-u)}
                                      {(1-u^a)(1-u^b)} .
\]
Divide the reflection equality by \(1-u\) at each nontrivial root. The absolute product of the left sides is one: both the ratio from \(1-u^r\) and the ratios in this torus polynomial have absolute product one, and monomials have modulus one. The absolute product of the right sides is \(|2A|^{p-1}>1\). This contradiction proves \(A=0\). In particular \(S=u^hJ\Delta\) at the actual roots. All denominators in this calculation were nonzero at every root where they were used.

## 2. The four signed corners rule out a cable

The [actual signed surgery-linking relation](poincare-r03-the-actual-order-five-lens-bank-forces-a-nonsquare-opposite-abelian-charge.md) has general marked order \(p\) here: \(nk^2\equiv\pm q\pmod p\). Thus \(\rho k=k^2q^{-1}\equiv\pm n^{-1}\pmod p\). The independently forced cable equality \(p=nab\pm1\) gives \(ab\equiv\pm n^{-1}\pmod p\), so
\[
                            \rho k\equiv\pm ab\pmod p .
\]
For each nontrivial \(p\)-th root \(u\), use \(S(u)=u^\rho(1-u^{\rho k})/(1-u^\rho)\) and the preceding formula for \(u^hJ\Delta\), in which \(1-u\) cancels. The common factors \(1-u^{\rho k}\) and \(1-u^{ab}\) differ by a signed monomial, for either sign of the congruence, and are nonzero. Cancelling them yields
\[
                 (1-u^a)(1-u^b)=\varepsilon u^\ell(1-u^\rho)(1-u^k)
\]
for one fixed \(\varepsilon\in\{1,-1\}\) and \(\ell\bmod p\), not choices depending on the root. It also holds at \(u=1\), where both sides vanish. Therefore the two polynomials have equal coefficient functions in \(\mathbb Z[u^{\pm1}]/(u^p-1)\): take the degree-\(<p\) representative, which vanishes at all \(p\) distinct roots for their difference.

On the left, the four signed residues \(0,a,b,a+b\) are distinct, since \(a,b>1\) coprime make \(a\ne b\) and \(a+b<p\). On the right, \(k,\rho\) are units and \(\rho\ne\pm k\bmod p\): either equality would imply \(q=\pm1\bmod p\), excluded by the genuine generic range. Thus its four signed residues are distinct as well. For the left signed coefficient function take all four differences “negative residue minus positive residue.” The multiset is \(\{a,b,-a,-b\}\). This multiset is unchanged by a common translation, and by a global change of sign since the multiset is symmetric under negation. The identical computation on the right gives \(\{\rho,k,-\rho,-k\}\). Therefore, after possibly exchanging \(a,b\), there are signs \(e,d\in\{1,-1\}\) with \(k\equiv e a\), \(\rho\equiv d b\pmod p\).

The old marked identity \(\rho q=k\), with \(q=1+k\), now gives
\[
                           ed\,ab\equiv e a-d b\pmod p.
\]
But \(a+b<ab\) for coprime \(a,b>1\): \((a-1)(b-1)>1\) since the pair is not \((2,2)\). The absolute difference of the displayed two integers is at most \(ab+a+b<2ab\), while \(p=nab\pm1\ge3ab-1>2ab\). The congruence would therefore be an equality of integers. Their absolute values cannot agree, since \(|e a-d b|\le a+b<ab\). This final contradiction excludes every such cable comparator. The entire argument preserves the true generic cap hypotheses and uses no search over residues or relevant manifold examples.