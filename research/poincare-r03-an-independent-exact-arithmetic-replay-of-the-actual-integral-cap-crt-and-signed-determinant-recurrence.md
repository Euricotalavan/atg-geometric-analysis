# An independent exact arithmetic replay of the actual integral-cap CRT and signed determinant recurrence

**R584 arithmetic verification only.** This note verifies the elementary number-theoretic steps used in two actual topological theorems, not their geometric hypotheses. The accompanying untouched JavaScript raw replay \`poincare-r03-actual-integral-cap-crt-and-signed-determinant-recurrence-independent-arithmetic-replay.js\` was executed in the available code runtime using exact BigInt integers. **No Lean compilation is claimed.** The general proofs are the short symbolic calculations below; the replay independently enumerates a finite range and checks their predicted cases.

## 1. Actual cap-coordinate arithmetic

Suppose \(n>1\) is odd, \(3\nmid n\), and \(\gcd(c,n)=1\). Given any \(a_0\in\mathbb Z\), the genuine upper Bézout equation and corresponding lower vector in the integral-descent theorem are
\[
 n\alpha+c\beta=1,\qquad
               s=(\alpha+a_0\beta,\,3\beta).
\]
If \((\alpha_0,\beta_0)\) is one solution, all \((\alpha,\beta)=(\alpha_0-tc,\beta_0+tn)\) solve it. Their upper vectors are primitive since any common divisor divides one. The lower vector can have a common prime factor only 3: any prime \(r\ne3\) dividing both its entries divides \(\beta\) and then \(\alpha\). Thus its lower primitivity is equivalent to \(3\nmid\alpha+a_0\beta\) (a stronger condition than simply an upper primitive curve).

Requiring \(\beta\) even gives exactly one \(t\bmod2\) since \(n\) is odd, and then \(\alpha\) is odd by the equation. If \(a_0n-c\not\equiv0\bmod3\), the lower first coordinate excludes exactly one class of \(t\bmod3\). If \(a_0n-c\equiv0\bmod3\), then \(n(\alpha+a_0\beta)\equiv1\bmod3\) so no class is excluded. Chinese remaindering gives respectively two or three eligible classes modulo six. This proves the general arithmetic existence and the exact count in each case, independent of any topology.

The raw replay enumerates odd \(5\le n\le257\) with \(3\nmid n\), all unit residues \(1\le c<n\), and all \(a_0\bmod3\), using a genuine extended-gcd solution each time. It checks every \(t\bmod6\), the upper Bézout equality, actual upper and lower primitivity and parity, and the predicted two-versus-three count. Exact output:
* 30,372 CRT input cases.
* 10,124 zero-coefficient cases, each three witnesses.
* 20,248 nonzero-coefficient cases, each two witnesses.
* 70,868 eligible witnesses, no failures.

This supplies a replay of a finite arithmetic range, not existence of a compatible geometric cap; that separate step is in the actual integral-homology reduction theorem.

## 2. Signed determinant arithmetic

Let \(D,A>0\) be odd integers, and \(p,\varepsilon\in\{\pm1\}\). The actual same-colour determinant formula is \(D'=|3\varepsilon A-2pD|\). If \(D'=A\), then
\[
 2pD=(3\varepsilon-\sigma)A,\qquad \sigma\in\{\pm1\}.
\]
If \(\sigma=\varepsilon\), it gives \(p=\varepsilon,\ D=A\). Otherwise \(p=\varepsilon,\ D=2A\), impossible because \(D,A\) are odd. Conversely \(D=A,\ p=\varepsilon\) gives equality. In the favourable case \(p=\varepsilon\), \(D'=|3A-2D|\); for \(D/3<A<D\) this lies strictly between zero and \(D\) (zero would require \(3A=2D\), impossible by parity). The unfavourable \(p=-\varepsilon\) gives \(3A+2D>D\).

The raw replay checks every odd \(D,A\le255\) and all four signs, without numerical approximations. It confirms all determinant values odd, exactly the equality cases and the strict moderate-band decreases:
* 65,536 sign/order cases.
* 256 equality cases, all exactly \(D=A,\ p=\varepsilon\).
* 10,752 favourable moderate-band strict-decrease checks.
* No unfavourable-sign decreases.

Again this calculation does not construct the actual crossing or choose the actual compatible cap. Those remain separate geometric theorems. \(\square\)
