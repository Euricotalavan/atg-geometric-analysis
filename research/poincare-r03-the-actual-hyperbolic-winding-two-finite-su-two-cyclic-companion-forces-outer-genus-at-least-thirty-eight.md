# The actual hyperbolic winding-two finite SU(2)-cyclic companion forces outer genus at least thirty-eight

**R567 — genuine finite cyclic lane, not the earlier noncyclic lane.** Let the actual genus-\(h\) knot \(J\) in a closed oriented SU(2)-cyclic integral homology sphere have genuine hyperbolic exterior and an actual reduced nonintegral finite SU(2)-cyclic surgery \(p/q\), \(q\ge2\). With \(2\le h\le8\), the exact necessary screens below exclude all \(q=5,6\), exclude \(q=4\) for \(h\le7\), and leave the five marked sign rows in §3 at \(h=8,q=4\). The separate \(h=9,q=4\) register has \(m\ge23\) in every survivor.

Consequently an **actual toroidal finite SU(2)-cyclic surgery whose inner companion is hyperbolic**, in the genuine winding-two theorem, forces the actual outer Seifert genus to be at least \(38\). Its only possible marked equality row, after mirroring to positive, is
\[
             h=8,\quad p=91,\quad q_{\rm inner}=4,\quad
             m=23,\quad \eta=-1,\quad
             t^8\Delta_J=\Phi_{10}\Phi_{12}\Phi_{24},
             \qquad \texttt{-------+}.
\]
Here the signs are true upper-half Levine–Tristram half-jumps in increasing angle in the convention below. The actual outer pattern would be the marked winding-two cable of order \(2m+\eta=45\). This is a necessary row, with **no assertion that any such hyperbolic companion or finite filling occurs**. The result does not apply to actual toroidal cables with a Seifert companion.

## 1. True finite surgery, unit resultant, and signed equation

Mirror the actual marked pair so \(p>0\). The [actual denominator-six and strict numerator theorem](poincare-r03-a-genuine-hyperbolic-finite-su-two-cyclic-surgery-has-denominator-at-most-six-and-a-strict-numerator-bound.md) gives \(2\le q\le6\), \(131p<900(2h-1)\). Its actual rank-one and rank-minimal hypotheses give the genuine once-bordered fibre and the true alternating unit Alexander polynomial, including the consecutive top exponents \(h,h-1\), as already used in [the genuine marked resultant screen, §1](poincare-r03-a-genuine-hyperbolic-genus-five-or-six-denominator-four-finite-su-two-cyclic-filling-has-six-exact-signed-resultant-rows.md). In the same true preferred basis the [actual stable pA mark](poincare-r03-a-genuine-hyperbolic-fibre-with-finite-filling-above-the-genus-threshold-has-denominator-at-most-eight.md#1-statement-and-genuine-marked-stable-slope-r566), before its separate cusp argument, is \(m\mu+\lambda\) and
\[
     2h-1\le m\le4h-2,\qquad p=qm+\eta,\quad
     \eta=\pm1,\qquad m=2h-1\ \Longrightarrow\ \eta=1 .
\]
This holds for every actual reduced \(q\ge2\), including even numerators when \(q\) is odd.

The true finite SU(2)-cyclic group is cyclic of order \(p\), by the [finite actual group theorem](poincare-r03-an-actual-finite-three-manifold-group-with-only-cyclic-su-two-images-is-cyclic-without-any-homology-parity-guard.md) and the genuine surgery homology. Thus its full ordinary \(p\)-fold cover is simply connected. On \(X\) this is the true time cover with homological return \(H^p\). Its actual peripheral basis is \((\mu_p,\lambda)=(p\mu,\lambda)\) for the covering map, and its filled meridian is \(\mu_p+q\lambda\). Indeed an actual surgery-core longitude \(x\mu+y\lambda\) satisfies \(py-qx=\pm1\), so \(x\) generates the genuine \(C_p\) and the solid torus has one genuine degree-\(p\) connected lift. The page boundary contributes zero in its first homology and the actual cap kills the primitive time summand, giving
\[
                  \bigl|\operatorname{Res}(t^h\Delta_J,t^p-1)\bigr|
                      =|\det(H^p-I)|=1 .
\]
In particular all \(p\)-th roots are regular sample points; no regularity is inferred merely from the polynomial support. The old Casson invariant is zero because the actual old integral homology sphere is SU(2)-cyclic. The [actual odd/even direct slope equation, §1](poincare-r03-a-genuine-knot-of-alternating-alexander-degree-at-most-five-in-any-casson-zero-integral-homology-sphere-has-an-exact-compact-representation-slope-screen.md#1-degree-controls-the-signature-envelope-even-when-genus-is-larger), before the separate degree ceiling, applies to this actual root-regular and cyclically finite filling. Put \(b=\gcd(p,2)\), \(N=p/b\), and \(D=\Delta_J''(1)/2\). For each upper unit-root angle \(x_i\in(0,1/2)\) the actual half-jump \(e_i\) contributes weight \(C_i=N-1-2\lfloor Nx_i\rfloor\). The true signed condition is
\[
                              \sum_i e_i C_i=-4qD/b .
\]
This uses \(\sum_{\zeta^N=1}\sigma_J(\zeta)=2\sum_i e_i C_i\); it counts the even midpoint exactly once and the signature is zero near the initial angle. At a simple root \(e_i=\pm1\). At a double root the genuine Hermitian nullity is at most two, and the determinant sign is unchanged, so \(e_i\) is one of \(-2,0,2\); representing it by two coincident unit slots is exhaustive for this necessary screen.

## 2. Complete exact replay and genuine separated block signs

The [immutable replay](poincare-r03-actual-low-genus-finite-cyclic-denominators-two-through-six-and-cable-q4-replay.js) is standard exact BigInt JavaScript, with entry \(\mathtt{module.exports.run()}\). It tests all \(2^{h-2}\) true consecutive-top support subsets in each marked \((h,q)\) cell, for \(2\le h\le8,\ 2\le q\le6\), and separately for \(h=9,q=4\). It enumerates all \(m,\eta\) satisfying §1, checks root resonance at every \(p\)-th root by exact division by \(\Phi_d\) for \(d\mid p\), and counts every admissible signed mask in the exact equation at the true \(N=p/b\).

Precisely, with descending positive support \(a_1>\cdots>a_s\) and signs \((-1)^{i-1}\), the Laurent polynomial is
\[
  1-2\sum_i(-1)^{i-1}+\sum_i(-1)^{i-1}(t^{a_i}+t^{-a_i}),
              \qquad D=\sum_i(-1)^{i-1}a_i^2 .
\]
The ordinary Chebyshev recurrence in \(y=t+t^{-1}\) turns its upper roots into the corresponding roots in \((-2,2)\). Integer Sturm endpoint checks, using rational Machin bounds on \(\pi\) and alternating Taylor enclosures for \(2\cos(2\pi j/N)\), give exact root counts in each sampling interval. The candidate intervals are certified root-free by equality of the two endpoint variation counts and explicit nonzero polynomial evaluation. No floating-angle comparisons occur. The final interval near \(1/2\) contributes weight one in the even \(N\) case and zero in the odd \(N\) case, before which the genuine conjugate samples are paired. The only repeated-factor supports in these cells are \(6541,876542,8761\), each with one true double root at \(y=1\), angle \(1/6\). Exact division by \(y-1\) produces the squarefree polynomial in every one of these cases, and the genuine double slot is restored at its true angle. Each candidate signed mask is then checked for the actual unit determinant by integral multiplication by \(t^p-1\) on \(\mathbb Z[t]/(t^h\Delta_J)\), using Bareiss exact divisions.

There are two further **integrally split** half-jump tests, applied only on their literal supports. For \(541\) the actual polynomial is \(\Phi_{12}\Phi_{14}\), and the already proved [actual isolated \(\Phi_{12}\) block theorem](poincare-r03-an-actual-integral-symplectic-phi-twelve-block-forces-opposite-signature-jumps-and-resolves-the-two-short-icosahedral-sign-rows.md) forces opposite jumps at angles \(1/12,5/12\); they are zero-based slots \(1,4\) among the five exact angles. For the \(762\) support, the actual polynomial is \(\Phi_{15}\Phi_{18}\). The replay checks the explicit integer Bézout identity
\[
 (1+t-2t^3-2t^4-t^5)\Phi_{15}
 +(t^2+t^3+t^6+t^7)\Phi_{18}=1 .
\]
Thus its actual \(\Phi_{15}\) invariant lattice is separated integrally and is unimodular for the true symplectic pairing, as in the [prime-ramified block parity theorem](poincare-r03-a-genuine-integral-cyclotomic-symplectic-block-has-a-prime-ramified-signature-parity-without-a-class-number-assumption.md#1-the-genuine-prime-ramified-integral-norm-obstruction-r563). There \(N_{\rm block}=15=3\cdot5\), \(m_{\rm block}=4\), and the product of the actual four \(\Phi_{15}\) half-jumps must be \(+1\). Their zero-based slots are \(1,2,3,6\) in the actual ordered angles of \(\Phi_{15}\Phi_{18}\); the replay verifies these orders and their weight assignments by exact fractions. No integral separation or isolated-block parity is inferred merely from rational coprimality at any other support.

## 3. Exact scope, census of masks, and marked outer-genus consequence

The replay returns \(14{,}068\) root-regular marked tuples and \(121\) root-resonant tuples. At the regular tuples it finds \(190\) masks solving the signed equation, of which \(121\) have the actual unit resultant and \(112\) survive the two genuine block tests. Counts are by marked tuples and sign masks, so for example two permitted degeneracy marks of the same odd \(p\) at \(q=2\) are not falsely identified. The five-column final mask counts by \(q\) are
\[
\begin{array}{c|rrrrr}
h\backslash q&2&3&4&5&6\\ \hline
2&0&0&0&0&0\\
3&0&0&0&0&0\\
4&2&0&0&0&0\\
5&1&0&0&0&0\\
6&12&6&0&0&0\\
7&19&6&0&0&0\\
8&27&16&5&0&0
\end{array}
\]
The isolated \(h=9,q=4\) slab has \(3{,}067\) regular checks, \(5\) resonances, \(24\) signed masks, and \(18\) unit-residual masks. Its least possible \(m\) is \(23\). The five exact \(h=8,q=4\) masks are
\[
\begin{array}{r|r|r|c|c}
p&m&\eta&\text{positive support}&\text{ordered half-jumps}\\\hline
91&23&-1&8731&\texttt{-------+}\\
97&24&+1&8743&\texttt{-----+--}\\
103&26&-1&8765&\texttt{-------+}\\
103&26&-1&8743&\texttt{-----+-+}\\
103&26&-1&8742&\texttt{--------}
\end{array}
\]
Each support denotes the actual alternating Laurent polynomial formula of §2. In the \(91\) row the identity with \(\Phi_{10}\Phi_{12}\Phi_{24}\) is checked by exact polynomial multiplication. The apparent \(h=7,q=4\) unit survivor at \(p=77,m=19,\eta=+1,\ \Phi_{15}\Phi_{18}\), with ordered signs \(\texttt{------+}\), fails because the four real \(\Phi_{15}\) signs have product \(-1\). The \(h=5,q=4\) unit mask \(p=59,m=15,\eta=-1\) fails the isolated \(\Phi_{12}\) test. In particular these are elimination by genuine integral signs, not claims that a permitted complex polynomial determines the return.

By [the actual marked winding-two theorem](poincare-r03-every-genuine-toroidal-finite-su-two-cyclic-surgery-is-an-actual-marked-winding-two-cable-with-one-jsj-torus.md), the true positive hyperbolic inner companion slope is \(p/4\) and the outer cable order is \(2m+\eta\). The actual horizontal fibre genus satisfies
\[
                    g_{\rm outer}=2h+\frac{2m+\eta-1}{2}.
\]
For a genuine hyperbolic companion with \(h=1,q=4\), the same actual rank-minimal fibre has \(\Delta=t+t^{-1}-1\), hence \(D=1\). Its normalized top coefficient is positive, so the genus-one marked stable calculation cited in §1 still applies and gives \(p=4m+\eta\le9\). Here \(p\) is odd, the true signature has absolute value at most two, and the absolute sampled Casson term is at most \((p-1)/4\le2\), which cannot cancel \(qD=4\). Thus \(h=1\) is independently excluded; for \(2\le h\le7\) the exact \(q=4\) slab just proved does so. At \(h=8\) the displayed table gives at least \(38\), with equality only at \(p=91\). At \(h=9\), \(m\ge23\) gives at least \(40\). For \(h\ge10\), already \(m\ge2h-1\) and the strict endpoint sign in §1 give \(g_{\rm outer}\ge4h-1\ge39\). This proves the asserted marked necessary genus and equality constraint, without finite-cyclic-to-lens recognition or any claim that the necessary equality row occurs. ∎