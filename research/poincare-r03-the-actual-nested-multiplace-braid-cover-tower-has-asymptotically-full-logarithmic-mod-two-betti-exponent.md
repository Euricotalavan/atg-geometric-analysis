# The actual nested multiplace braid-cover tower has asymptotically full logarithmic mod-two Betti exponent

**R627 — elementary fixed-modulus prime sieve strengthens the genuine five-sixths estimate.** Retain the precise fixed actual \(q\), invariant trace field \(k\), cofinite good places and actual nested paired ordinary residue covers of [the genuine five-sixths multiplace theorem](poincare-r03-the-actual-nested-multiplace-braid-cap-covers-have-five-sixths-mod-two-homology-growth-and-logarithmic-lower-systole-in-volume.md) (R627 exact 07:57:28.533364Z). Thus \(D_R=|H_R|\) is the actual common ordinary covering degree over \(X_q,Q_q\), and \(M_R\) is the actual projective order of the true singleton branch knot in this finite product, i.e. the least common multiple of its actual individual projective residue orders. The actual branch count is \(B_R=D_R/M_R\), and the genuine Smith estimate is \(b_1(\widetilde X_R;\mathbb F_2)+1\ge B_R\). Then
\[
                      \log M_R=o(R),\qquad
                      \frac{\log B_R}{\log D_R}\longrightarrow1
\]
and in particular the genuine upper ordinary covers of this one fixed hyperbolic integral homology sphere satisfy the exact growth exponent
\[
            \boxed{\quad
              \lim_{R\to\infty}
              \frac{\log(1+b_1(\widetilde X_R;\mathbb F_2))}
                   {\log(\operatorname{Vol}(\widetilde X_R)/
                                             \operatorname{Vol}(X_q))}=1 .
                       \quad}
\tag{1}
\]
Here all sufficiently large \(R\) are used, with the one fixed cofinite set of places. The actual lower logarithmic systole estimate in volume remains valid from that theorem. Although the logarithmic exponent is one, this is **not** a claim of a positive normalized mod-two homology gradient: the marked branch contribution itself satisfies \(B_R/D_R=1/M_R\to0\), since the genuine infinite-order branch word has unbounded residue order by the earlier separation theorem. No assumption about the generalized Riemann hypothesis, an upper-bound sieve with variable modulus, or an arithmetic hyperbolic lattice is needed.

## 1. A rational-prime least-common-multiple estimate with only fixed moduli

For ordinary rational primes define
\[
       L(R)=\operatorname{lcm}\{\,p-1,p+1:
                                          p\le R,\ p\ \text{rational prime}\,\}.
\]
We prove \(\log L(R)=o(R)\), with a simple fixed-modulus argument. Each integer in this lcm is at most \(R+1\). For each rational prime \(u\) appearing in the lcm write \(e_u=v_u(L(R))\), so \(u^{e_u}\le R+1\). The contribution of its prime powers beyond the first is bounded in total by
\[
 \sum_{u^{2}\le R+1}(e_u-1)\log u
           \le \#\{u\le\sqrt{R+1}:u\ {\rm prime}\}\log(R+1)
           =O(\sqrt R\log R)=o(R).
\tag{2}
\]
This is simply a bound on the largest exponent for each distinct prime, not a sum over all the integers \(p\pm1\).

Fix any \(0<\eta<1\). First-power prime contributions for \(u\le\eta R\) are at most \(\vartheta(\eta R)=(\eta+o(1))R\) by the ordinary prime number theorem, where \(\vartheta(x)=\sum_{u\le x,u\ {\rm prime}}\log u\). If instead \(u>\eta R\) divides the lcm, some actual rational prime \(p\le R\) satisfies
\[
                             p=a u+\delta,\qquad
                   \delta\in\{-1,1\},\qquad 1\le a\le 2/\eta
\tag{3}
\]
for all sufficiently large \(R\). Here \(a\) is an integer because \(u\) divides one of \(p-1,p+1\); the number of possible \(a,\delta\) is *fixed* once \(\eta\) is fixed. It remains to show that for any one fixed positive integer \(a\) and fixed sign \(\delta\), the rational primes \(u\le R+1\) for which \(au+\delta\) is also a rational prime are \(o(R/\log R)\) in number. No restriction to \(u>\eta R\) is needed for this upper bound.

Choose a finite set \(S\) of ordinary rational primes \(l\ge3\) not dividing \(a\), and fix this set before sending \(R\) to infinity. Excluding finitely many values \(u\) for which \(u=l\) or \(au+\delta=l\) for \(l\in S\), any such pair of primes has
\[
              u\not\equiv0,-\delta a^{-1}\pmod l\quad (l\in S).
\]
In the \(l-1\) invertible residue classes modulo \(l\) there are exactly \(l-2\) allowed classes. The Chinese remainder theorem gives that among the invertible classes of the fixed modulus \(P_S=\prod_{l\in S}l\), the fraction of permitted classes is
\[
                        \prod_{l\in S}\left(1-\frac1{l-1}\right).
\]
For this fixed modulus the ordinary prime number theorem in arithmetic progressions gives each such invertible residue class asymptotic count \(\operatorname{Li}(R)/\varphi(P_S)\). One may use the primary unconditional Lagarias–Odlyzko theorem already cited in the five-sixths note, [Theorem 1.3, equation (1.7)](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf#page=5), applied to the *fixed* cyclotomic field \(\mathbb Q(\zeta_{P_S})/\mathbb Q\): each invertible rational residue corresponds to its singleton Frobenius class; the possible exceptional real zero in a fixed field has exponent strictly below one. Thus the limit superior of our permitted prime count divided by \(R/\log R\) is at most the above product. Now let \(S\) exhaust the primes of size at least three not dividing \(a\). By divergence of the sum of reciprocal primes (also an immediate consequence of the prime number theorem and partial summation), the product tends to zero, since its logarithm is at most \(-\sum_{l\in S}(l-1)^{-1}\). The desired prime count is therefore \(o(R/\log R)\). The order of these arguments is fixed \(a,\delta\), then fixed \(S\) in the \(R\)-limit, and only afterwards enlarging \(S\); no prime-distribution uniformity in a varying modulus was used.

For the fixed \(\eta\), there are only finitely many choices in (3). Hence the sum of \(\log u\) over distinct larger prime divisors \(u>\eta R\) is \(o(R/\log R)\cdot\log(R+1)=o(R)\). Combining this with (2) and the contribution of the smaller first-power primes proves
\[
                    \limsup_{R\to\infty}\frac{\log L(R)}{R}\le\eta.
\]
Letting \(\eta\) decrease to zero proves the claimed rational-prime least-common-multiple estimate. Repeated appearances of a prime in multiple integers or multiple pairs have only overcounted an upper bound, never been counted as independent contributions to the lcm.

## 2. Apply to the actual residue norms in the fixed trace field

In the actual five-sixths tower every retained residue characteristic is odd and the actual singleton branch holonomy has distinct eigenvalues in its good matrix reductions. The actual projective order at each place divides \((s_v-1)/2\) or \((s_v+1)/2\), as proved there. Separate the actual degree-one residue places, with \(s_v=p\) a rational prime at most \(R\), from the others, with \(s_v=p^f\le R\) and residue degree \(f\ge2\). The least common multiple of the degree-one orders divides the rational-prime \(L(R)\) of §1, since either sign's half divides \(p\pm1\). This remains true when several actual distinct ideals of \(k\) have the same rational residue characteristic or norm: repeated prime values cannot enlarge this bound.

For every place of degree at least two, its rational prime lies below \(\sqrt R\), and at most \([k:\mathbb Q]\) actual places can lie over each rational prime. Thus there are at most \([k:\mathbb Q]\sqrt R\) such places, irrespective of good-place exclusions. Their order least common multiple is at most the product of those actual orders, each of which is at most \(R+1\). Its logarithm is at most \([k:\mathbb Q]\sqrt R\log(R+1)=o(R)\). Combining both parts of the *same* actual finite-product tuple therefore gives
\[
                       \log M_R\le\log L(R)+o(R)=o(R).
\]
No distribution of degree-one prime ideals among rational primes was needed for this bound. It is only an upper bound on the genuine actual holonomy tuple's order, using every place of the declared good set.

The established fixed-field prime ideal theorem estimate gives \(\log D_R=(3+o(1))R\). Consequently \(\log B_R/\log D_R=1-\log M_R/\log D_R\to1\). The actual Smith lower bound yields \(\log(1+b_1(\widetilde X_R;\mathbb F_2))\ge\log B_R\). Conversely choose any finite CW decomposition of the fixed compact actual \(X_q\). Its actual ordinary degree-\(D_R\) cover has its genuine lifted finite cell structure with exactly \(D_R\) lifts of each cell. Therefore \(b_1(\widetilde X_R;\mathbb F_2)\) is at most the original number of 1-cells times \(D_R\). This gives the reverse upper logarithmic exponent at most one. Since the actual hyperbolic volumes are precisely multiplied by \(D_R\), (1) follows. The previously established true infinite order of \(J_q\) and cofinite separation of each fixed finite set of its powers imply \(M_R\to\infty\), proving the final distinction between logarithmic exponent and normalized gradient. No equality of closed covers or recognition of the original source follows. \(\square\)
