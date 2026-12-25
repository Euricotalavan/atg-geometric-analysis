# The exact bounded three-cone phase scan has a signed relative Casson screen

This is a **conditional bounded arithmetic replay**, preserving the actual source/mark hypotheses of the [noncyclic finite low-genus phase theorem](poincare-r03-the-actual-noncyclic-larger-prime-fibre-mark-fixes-the-entire-signed-local-alexander-register.md). It adds the **supplied genuine low-genus splitting of the smaller prime** needed by [the universal signed relative Casson formula](poincare-r03-an-actual-finite-noncyclic-norm-one-larger-prime-has-a-universal-signed-relative-casson-formula.md), and tests the necessary consequences of equality of the two actual integral-homology-sphere Casson invariants (in particular the genuinely \(SU(2)\)-cyclic source case). There is no topological occurrence claim from the surviving arithmetic rows.

For the exact phase scan at \(p\le500\) from [the original bounded register](poincare-r03-an-exact-bounded-three-cone-noncyclic-mark-scan-has-four-common-and-seven-rare-local-polynomial-registers.md), the 499 marks passing the phase support and sign conditions are now split into exactly 237 with zero base relative Casson and 262 with base relative Casson \(-1\), where “base” means the signed integer formula before subtracting the actual possible endpoint \(\eta\). Consequently exactly the former 237 marks pass the necessary zero-relative-Casson arithmetic, each requiring \(\eta=0\). Eight of the nine rare candidate marks survive this additional test. No inference from these finite data to unbounded \(p\) is used.

## 1. Exact signed integer formula and untouched predecessor replay

Put \(\delta=\pm1\) for the actual marked congruence \(h^2\equiv\delta30q\bmod p\). Choose \(\sigma=\pm1\) for \(r_0=(p+5\sigma)/6\in\mathbb Z\) and set \(D_P=P''(1)/2\), an actual integer from reciprocity. The precise formula (1) of the cited universal theorem gives
\[
   \epsilon(\lambda(Y)-\lambda(C'))=c_0-\eta,\qquad
     c_0=\frac{s(q,p)-\delta\sigma s(r_0,p)}2
                                +\frac{\delta\sigma r_0-qD_P}{p}.
\]
The actual normalized-local theorem gives \(\eta\in\{0,1\}\) for odd parity and \(\eta=0\) for even parity. Use the integer Dedekind numerator
\[
 S(a,p)=\sum_{j=1}^{p-1}(2j-p)\big(2(aj\bmod p)-p\big).
\]
The choice of actual residue in \(1,\ldots,p-1\) is unique because \(a\) is a unit; the sawtooth definition of ordinary Dedekind sums gives \(s(a,p)=S(a,p)/(4p^2)\). Thus the exact integer test uses no rational approximation:
\[
               c_0=\frac{S(q,p)-\delta\sigma S(r_0,p)
                          +8p(\delta\sigma r_0-qD_P)}{8p^2}.
\tag{1}
\]
The direct sum of signed coefficient times exponent squared computes \(2D_P\). The raw checks the actual mark congruence, exact reference denominator, even second derivative, exact divisibility in (1), and whether \(c_0=\eta\) for an allowed endpoint. Its test of exact divisibility is an observed finite arithmetic fact, not a theorem for arbitrary marks.

The original exact raw source [phase replay](poincare-r03-actual-noncyclic-three-cone-local-phase-bounded-coefficient-replay.js) is untouched. Feed that literal source string \(\texttt{phaseRaw}\) to the new [standalone signed Casson replay](poincare-r03-actual-three-cone-phase-relative-casson-bounded-replay.js), as follows in ordinary V8:
~~~js
const m={exports:{}};
Function("module",cassonRaw)(m);
m.exports.run(phaseRaw);
~~~
The latter actually runs the unchanged phase source at \(500\), checks the previous examined/accepted counts and exact phase-row fingerprint \(\texttt{f5d7f3c9}\), and tests *every* accepted row in its original order. All new signed arithmetic, including the exact Dedekind sums, is performed using arbitrary precision integers. The entire new tested-row fingerprint is \(\texttt{c17d30dd}\), and the retained-row fingerprint is \(\texttt{7dd88316}\); they are deterministic FNV1a32 replay checks, not certificates of geometric realization.

## 2. Exact bounded outcome

The four common polynomial vectors in the original register give the following partition:
\[
\begin{array}{l|r|r}
 \text{centered local polynomial}&c_0=0&c_0=-1\\\hline
 \Phi_6&132&133\\
 \Phi_{10}&65&66\\
 \Phi_{15}&32&32\\
 x^{-15}\Phi_6\Phi_{10}\Phi_{15}\Phi_{30}^2&0&30
\end{array}
\]
The names in the first three rows mean their reciprocal Laurent normalizations. For the nine other previously listed exact marks, the signed arithmetic is:
\[
\begin{array}{r|r|r|r|r|r}
 p&q&h&\delta&D_P&c_0\\\hline
41&3&19&-1&18&-1\\
43&2&19&+1&19&0\\
53&2&24&-1&25&0\\
67&3&31&+1&19&0\\
77&3&36&-1&25&0\\
77&2&37&+1&57&0\\
83&2&40&-1&67&0\\
103&2&36&+1&105&0\\
113&2&36&-1&129&0
\end{array}
\]
There are exactly 499 integer values and no others beyond \(0,-1\) in this bounded evaluation. The zero condition in (1) after adding the actual endpoint means \(c_0=\eta\); every zero row therefore needs \(\eta=0\), and a \(-1\) row cannot pass. Thus \(132+65+32+8=237\) marks are the exact surviving bounded necessary list. The 262 excluded marks are conditional on the genuine smaller low-genus prime and the actual relative Casson equality hypothesis. This does not assert existence of a genuinely rank-minimal surgery in any one of the eight rare rows, or classification outside the finite \(p\le500\) register.
