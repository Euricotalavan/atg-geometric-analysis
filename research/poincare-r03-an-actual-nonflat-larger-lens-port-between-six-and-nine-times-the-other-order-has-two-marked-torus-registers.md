# An actual nonflat larger lens port between six and nine times the other order has two marked torus registers

Supply an actual rank-minimal preferred integer surgery \(Y_{\epsilon pq}(K)=L_p\#N_q\) on a genuine knot in a framed-rank-one integral homology sphere, where \(\epsilon=\pm1\), \((p,q)=1\), \(q>1\), and \(6q<p<9q\). Here \(L_p\) is a genuine lens of order \(p\), with its actual projected inverse surgery dual \(\pm k\) in the named meridian of the true oriented reference \(S^3_{p/r}(U)\), and \(N_q\) is a genuine rank-minimal rational homology sphere of order \(q\), possibly retaining order-one factors. Assume the actual larger port is nonflat. There are only the following necessary marked possibilities for the genuine normalized local polynomial \(P\):
\[
\begin{array}{c|c|c|c}
\text{actual orders}&P(x)&\{[k],[kr]\}&
             \text{actual }r\text{ for the two successive }k\text{ classes}\\ \hline
 p=6q+1&x^{-1}\Phi_6(x)&\{[2],[3]\}
              &-\epsilon\,3/2,\quad-\epsilon\,2/3\\
 2p=15q-\delta,\quad \delta=\pm1,\ q\text{ odd}
            &x^{-4}\Phi_{15}(x)&\{[3],[5]\}
              &\epsilon\delta\,5/3,\quad\epsilon\delta\,3/5 .
\end{array}
\]
Brackets denote residues up to sign modulo \(p\); all indicated fractions use actual unit inverses. The second row lies strictly between \(7q\) and \(8q\). There is no nonflat row between \(8q\) and \(9q\). The actual normalized Alexander polynomial follows from the centered local factor theorem, with only its possible odd endpoint. This is a necessary classification on supplied actual markings, not a topology claim about the companion or a sufficiency claim.

## 1. Fifteen possible normalized shapes reduce to eleven cyclotomic ones

By the [actual normalized local-factor theorem](poincare-r03-an-actual-two-summand-rank-one-surgery-has-a-normalized-local-alexander-factor-and-one-possible-endpoint.md), the true degree radius is at most four here, and \(P\) has augmentation one, is reciprocal, and has alternating nonzero coefficients beginning and ending with \(+1\). Its zero index must occur (odd total number of nonzero coefficients and reciprocity), so an actual nonflat polynomial is determined by one of the fifteen nonempty positive subsets of \(\{1,2,3,4\}\).

If \(p>162\), the [actual large-order cyclotomic theorem](poincare-r03-an-actual-marked-larger-lens-port-forces-cyclotomic-local-alexander-factors-when-its-order-is-large-enough.md) applies since \(p>36\cdot4+18\). Write \(z=x+x^{-1}\) when checking a candidate. Four shapes are noncyclotomic, as follows.
* Positive subset \(\{1,3\}\) gives \(z^3-4z+1\), with value \(1\) at \(-2\) and hence a root \(<-2\).
* Subset \(\{1,4\}\) gives \(z^4-4z^2-z+3=(z^2-2)^2-z-1\). It is positive for \(z\le0\), checking \(z\le-1\) and \([-1,0]\) separately. Its derivative \(4z^3-8z-1\) has just one positive root by Descartes' rule, so even counting multiplicities there are at most two real roots.
* Subset \(\{1,2,4\}\) gives \((z-1)(z^3+z^2-4z-3)\); the latter factor has value one at \(-2\) and a root \(<-2\).
* Subset \(\{2,3,4\}\) gives \(z^4-z^3-3z^2+3z-1\); it is negative on \([0,1]\), since \(z^4-z^3\le0\) and \(-3z^2+3z-1\le-1/4\). For \(z<0\) replace \(z\) by \(-u\), giving \(u^4+u^3-3u^2-3u-1\); for \(z>1\) replace \(z\) by \(u+1\), giving \(u^4+3u^3-2u-1\). Each has at most one positive root, counting multiplicities, by Descartes' rule. This again leaves a nonreal root.
Any of these failures to have all roots \(z\) in \([-2,2]\) forces a corresponding \(x\)-root off the unit circle.

For the other eleven subsets, expansion gives the following complete list (all products centered to the indicated true degree):
\[
\begin{array}{c|l}
\{1\},\{2\},\{3\},\{4\}&x^{-s}\Phi_6(x^s),\quad s=1,2,3,4\\
\{1,2\},\{2,3\},\{1,2,3\}
          &T_{2,5,\mathrm{sym}},\ T_{3,4,\mathrm{sym}},\ T_{2,7,\mathrm{sym}}\\
\{2,4\}&x^{-4}\Phi_{10}(x^2)\\
\{3,4\}&x^{-4}\Phi_{10}(x)\Phi_{12}(x)\\
\{1,3,4\},\{1,2,3,4\}
          &T_{3,5,\mathrm{sym}},\ T_{2,9,\mathrm{sym}} .
\end{array}
\tag{1}
\]
Here \(T_{A,B,\mathrm{sym}}\) denotes the actual usual normalized torus polynomial formula in the formal argument \(x\); recognizing this polynomial is not recognizing the underlying knot.

## 2. Actual pure character identities at unbounded order

Set \(x=t^q\), and write \(a=k,\ b=(qk)^{-1},\ c=q^{-1}=ab\bmod p\) in the true \(p\)-character register. As in the [actual single-lens phase theorem](poincare-r03-one-actual-marked-larger-lens-port-fixes-the-entire-signed-local-alexander-register.md), the actual pure quotient magnitude is
\[
                        \left|\frac{(1-x^c)(1-x)}
                                          {(1-x^a)(1-x^b)}\right|.
\tag{2}
\]
Its product over primitive roots of any divisor \(l>1\) of \(p\) is one, by the unit permutation of each of the four exponents. Its values at primitive orders \(2,3,4\) are in fact individually one. All all-roots comparisons below square (2) and use the genuine [Franz lemma](https://www.math.uni-bonn.de/people/lueck/data/ictp.pdf#page=53), applied to a symmetric zero-sum difference of unit exponents at every nonidentity root of the stated modulus.

For \(s=2\) the point tests at orders \(3,4\) exclude those divisors of \(p\), by candidate moduli \(2,3\). For \(s=3\), order \(2\) is excluded by modulus \(3\), and order \(9\) by product \(2^6\). For \(s=4\), order \(3\) is excluded by modulus \(2\), and order \(8\) by product \(3^4\). Thus for \(s=2,3,4\) respectively there is a divisor \(d_0\) of \(p\) coprime to six with \(d_0\ge p/2,\ p/3,\ p/4\) respectively. In particular \(d_0>36\) under the present actual \(p>162\) guard. Compare \(x^{-s}\Phi_6(x^s)\) with (2) using its binomial exponents \((6s,s)/(2s,3s)\) on all \(d_0\)-characters. Franz yields
\[
                  \{[c],[1],[2s],[3s]\}
                         =\{[a],[b],[6s],[s]\}\pmod{d_0}.
\]
Both right classes \([s],[6s]\) are distinct from every fixed left class and from one another (all relevant positive-argument sums are at most \(9s\le36\)). They cannot both occupy the single free \([c]\) slot.

For \(x^{-4}\Phi_{10}(x^2)\), order \(4\) has modulus \(5\) and the primitive order \(5\) product is \(2^4\). Exclude those divisors and use the largest odd divisor \(d_0\ge p/2\) coprime to ten. The actual binomial exponents \((20,2)/(4,10)\) give \(\{[c],[1],[4],[10]\}=\{[a],[b],[20],[2]\}\) modulo \(d_0\), again impossible by two right classes competing for \([c]\). For \(\Phi_{10}\Phi_{12}\) centered, the moduli at primitive orders \(2,3\) are \(5,2\) respectively, and the primitive order-five product is \(2^4\) (the \(\Phi_{12}\) binomial factors each have unit exponents modulo \(5\), so cancel there). Thus \(p\) is coprime to \(30\). At the actual \(p\)-roots use its ordinary binomial formula with exponents \((10,12,1)/(5,4,6)\); cancel the common \(|1-x|\), then Franz gives \(\{[c],[5],[4],[6]\}=\{[a],[b],[10],[12]\}\), again impossible at the actual \(p>162\).

The remaining six candidates are the genuine formal torus polynomials with pairs \((A,B)=(2,3),(2,5),(3,4),(2,7),(3,5),(2,9)\). In each case \(p\) must be coprime to \(A B\). For \((2,3)\) the orders two and three give modulus \(3,2\); for \((2,5),(2,7)\) order two gives modulus \(5,7\) and the primitive order-five or order-seven product of \((1+x^\ell)/(1+x)\) is \(2^{\ell-1}\). For \((3,4)\) orders two and three give modulus \(3,4\). For \((3,5)\) at order \(3\), respectively \(5\), cancel \((1-x^{15})/(1-x^3)\) or \((1-x^{15})/(1-x^5)\) at the actual roots to the constant \(5\) or \(3\); the remaining factors have product one, so these prime-order products are not one. For \((2,9)\) the product \(\Phi_6\Phi_{18}\) has moduli \(9,2\) at orders two and three. This excludes every prime divisor of \(A B\) from \(p\) for these actual candidates.

The binomial formula for \(T_{A,B,\mathrm{sym}}\) now has unit exponents throughout the actual pure roots. Cross (2), cancel the common \(|1-x|\), and apply Franz to obtain
\[
                        \{[c],[A],[B]\}=\{[a],[b],[A B]\}.
\]
At actual \(p>162\), \([A B]\) differs from \([A],[B]\). Thus \(A B q\equiv\pm1\bmod p\) and \(\{[a],[b]\}=\{[A],[B]\}\). The candidate products are \(6,10,12,14,15,18\). Under the genuine interval \(6q<p<9q\), \(6q\) can only be \(p-1\); \(10q,12q\) lie strictly between \(p+1\) and \(2p-1\); \(14q\) could only be \(2p\pm1\), impossible by parity; \(15q\) can only be \(2p\pm1\); \(18q\) lies strictly between \(2p+1\) and \(3p-1\). The two remaining products give exactly the two displayed rows. In each case \(a=k\); the actual signed linking relation \(qk^2r=\epsilon\bmod p\) gives the stated two inverse denominators and the other signed core class \([kr]\).

## 3. Bounded remainder from the exact signed register

The [standalone bounded replay](poincare-r03-actual-six-to-nine-lens-ratio-short-signed-port-replay.js) lists every actual-order input \(p\le162\) in the strict coprime interval, and every possible unit \(k\) up to sign. It computes the exact integral centered rectangle counts and the genuine even half-turn parity of the actual single-port phase theorem, and then tests the full centered coefficient radius and exact alternating signs. It uses no numerical torsion approximation, geometry hypothesis or fit to unbounded values. The exact outputs are \(442\) coprime order pairs and \(16,829\) unit tests. There are \(50\) nonflat signed mark rows at \(p=6q+1,\ 2\le q\le26,\ k=2,3\), and \(40\) nonflat signed mark rows at \(2p=15q-\delta,\ 3\le q\le21\) odd, \(\delta=\pm1,\ k=3,5\), with the exact displayed coefficient registers. These recover the same true signed lens denominators by the actual linking equation. The finite portion has no extrapolative role in the unbounded proof.