# An actual larger lens port with torus-shaped local factor has one universal ray and three Poincaré rays

Supply a genuine rank-minimal preferred integer surgery of signed coefficient \(\epsilon pq\), \(\epsilon=\pm1\), \(p>q>1\), \((p,q)=1\), over an actual framed-rank-one integral homology sphere. The actual larger-order factor \(L_p\) is a genuine lens; the rest is a genuine rank-minimal rational homology sphere of order \(q\), allowing actual order-one factors. In its true oriented unknot reference \(L_p=S^3_{p/r}(U)\), mark the projected actual inverse surgery dual by \(\pm k\) in the named meridian. Suppose the actual normalized local factor has the polynomial form
\[
 P(x)=T_{A,B,\mathrm{sym}}(x)
    =x^{-(A-1)(B-1)/2}\frac{(1-x)(1-x^{AB})}{(1-x^A)(1-x^B)},
 \qquad 2\le A<B,\quad (A,B)=1 .
\]
This is a polynomial premise, not a hypothesis identifying an actual companion knot. Then necessarily \((p,AB)=1\) and, for some \(\delta=\pm1\), there is an exact marked row
\[
\begin{array}{c|c|c}
\text{actual parameters}&\text{actual orders}&ABq-mp=\delta\\ \hline
(A,B)\text{ as supplied}&p=ABq-\delta&m=1\\
(3,5)&p=(15q-\delta)/2,\quad q\ge3\text{ odd}&m=2\\
(2,5)&p=10n+3\delta,\quad q=3n+\delta,\quad n\ge1&m=3\\
(2,3)&p=6n+\delta,\quad q=5n+\delta,\quad n\ge1&m=5 .
\end{array}
\]
In every row \(\{[k],[kr]\}=\{[A],[B]\}\bmod p\), where brackets denote classes up to sign. The oriented denominator is \(r=\epsilon\delta\,B/A\) when \(k=\pm A\), and \(r=\epsilon\delta\,A/B\) when \(k=\pm B\). No ratio assumption, actual cabling recognition, or occurrence inference is used.

## 1. Genuine lens torsion and the full-root signed classes

By the [actual single marked larger lens formula](poincare-r03-one-actual-marked-larger-lens-port-fixes-the-entire-signed-local-alexander-register.md), in the genuine \(x=t^q\) character coordinate, put \(a=k,\ b=(qk)^{-1},\ c=q^{-1}=ab\bmod p\). At each genuine nonidentity \(p\)-th root,
\[
                    |P(x)|=\left|
                    \frac{(1-x^c)(1-x)}
                         {(1-x^a)(1-x^b)}\right|.
\]
All four exponents are units, so their multiplication permutes the actual nonidentity roots. The absolute resultant of \(P\) with the genuine modulus \(x^p-1\) is therefore one, including \(P(1)=1\).

We show \((p,AB)=1\), by the integral cyclotomic-factor argument of the [actual noncyclic torus-register theorem, §1](poincare-r03-a-genuine-finite-noncyclic-low-genus-norm-one-prime-with-torus-shaped-local-polynomial-forces-a-two-three-five-pair.md#1-a-unit-actual-resultant-forces-coprimeness-of-the-torus-exponents), which uses only the unit resultant at this step. Explicitly, a prime \(\ell\mid (A,p)\) and a prime \(s\mid B\) are distinct and give an actual factor \(\Phi_{\ell s}\) of the ordinary shifted polynomial. If \(s\mid p\) it has a common root with \(x^p-1\). Otherwise, over all nonidentity \(\ell\)-th roots \(\xi\) its absolute value is \(s|1-\xi|/|1-\xi^s|\). Thus the absolute resultant with \(x^\ell-1\) is \(s^{\ell-1}>1\); by resultant multiplicativity over the integral complementary factor of \(x^p-1\), this contradicts the genuine unit resultant. Interchange \(A,B\) for the other case.

Now the supplied binomial torus-form formula and the genuine lens torsion formula have only unit exponents at all nonidentity \(p\)-roots. Cancel the common \(|1-x|\), square, and apply the [full-root Franz lemma, Lück Lemma 2.39](https://www.math.uni-bonn.de/people/lueck/data/ictp.pdf#page=53) to the symmetric zero-sum difference. The actual signed multisets satisfy
\[
                          \{[c],[A],[B]\}=\{[a],[b],[AB]\}.
\]
The actual normalized support has \((A-1)(B-1)\le\lceil p/q\rceil\), so \(A,B\le1+\lceil p/2\rceil\). For \(p\ge6\) this is at most \(p-2\), hence neither \(A\) nor \(B\) is congruent to \(\pm1\bmod p\). For \(p=3,4,5\) the sharper genuine bound \(2\lfloor \lceil p/q\rceil/2\rfloor\le2\) leaves only \((A,B)=(2,3)\); the coprimeness already excludes \(3,4\), and at \(p=5\) neither \(2\) nor \(3\) is \(\pm1\). Therefore \([AB]\) cannot match either \([A]\) or \([B]\) (cancel the relevant unit), and must match \([c]\). Canceling that class proves \(ABq\equiv\pm1\bmod p\) and \(\{[a],[b]\}=\{[A],[B]\}\). Since \(ABq\ge12\), its actual equality is \(ABq=mp+\delta\) with \(m\ge1\) and one sign \(\delta=\pm1\). The true linking equation \(qk^2r=\epsilon\bmod p\) now gives the denominator formulas and \([kr]=[b]\). If the two signed small classes coincide, the multiset statement and the two formulas still agree: canceling an actual unit class does not require distinct representatives.

## 2. The exact universal integer restriction leaves only three rows with \(m>1\)

Write \(D=(A-1)(B-1)\). The genuine centered degree bound implies \(D-1<p/q\), hence \(m(D-1)<AB-\delta/q\) by the actual integer equation. Since \(q>1\), this implies \(m(D-1)\le AB\). Also \((m,AB)=1\), since a common divisor would divide \(ABq-mp=\pm1\).

If \(m\ge2\), the bound gives \((A-2)(B-2)\le4\). Thus either \(A=2\) with odd \(B\ge3\), or \((A,B)=(3,4),(3,5)\); indeed if \(A\ge4\) the product is at least \(2\cdot3>4\), and for \(A=3\) the only coprime choices \(4\le B\le6\) are \(4,5\). With \(A=2\), one has \(m\le 2B/(B-2)\). For \(B\ge7\) the only candidate \(m=2\) violates coprimeness with \(AB\). For \(B=5\), only \(m=3\) survives, and for \(B=3\), among \(2\le m\le6\) only \(m=5\) survives. For \((3,4)\), the bound is \(m\le12/5\), whose \(m=2\) is not coprime to \(12\); for \((3,5)\) it is \(m\le15/7\), leaving \(m=2\). The true signed equations for these three cases are respectively \(10q-3p=\delta,\ 6q-5p=\delta,\ 15q-2p=\delta\). Reduction modulo three, five and two respectively gives the displayed integers and parity. This is a necessary classification in the genuinely torus-shaped polynomial branch, not a proof that other allowed local factors have torus shape.