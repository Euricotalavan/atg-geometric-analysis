# An actual nonflat larger lens port between five and six times the other order has the marked trefoil register

Supply an actual rank-minimal preferred integer surgery \(Y_{\epsilon pq}(K)=L_p\#N_q\) on a genuine knot in a framed-rank-one integral homology sphere, where \(\epsilon=\pm1\), \(q>1\), \((p,q)=1\), and \(5q<p<6q\). The larger genuine lens \(L_p\) is given with its actual projected surgery inverse core \(\pm k\) in a true oriented unknot reference \(S^3_{p/r}(U)\); \(N_q\) is a genuine rank-minimal rational homology sphere of homology order \(q\), possibly including order-one factors. Suppose the actual larger lens port is nonflat. Then necessarily
\[
  p=6q-1,\qquad P(x)=x+x^{-1}-1,\qquad
       \{[k],[kr]\}=\{[2],[3]\}\pmod p ,
\]
where \([v]\) means the unit class up to sign and \(P\) is the genuine normalized local Alexander factor. The actual oriented denominators are \(r=\epsilon\,3/2\) or \(\epsilon\,2/3\pmod p\), according as \(k=\pm2\) or \(k=\pm3\). The genuine full Alexander polynomial is recovered from this exact \(P\) and the possible odd endpoint in the actual normalized-local theorem. This is a necessary marked classification in this interval; it asserts neither general occurrence nor topology of \(N_q\).

## 1. The entire unbounded part reduces to six cyclotomic possibilities

In the [actual normalized local-factor theorem](poincare-r03-an-actual-two-summand-rank-one-surgery-has-a-normalized-local-alexander-factor-and-one-possible-endpoint.md), the genuine \(P\) is reciprocal and has alternating nonzero coefficients beginning and ending with \(+1\). Its support radius is at most \(\lfloor\lceil p/q\rceil/2\rfloor=3\). Its nonflatness means \(P\ne1\). An odd number of nonzero coefficients is necessary for augmentation one, so symmetry forces the center exponent \(0\) to occur. Therefore the actual polynomial is determined by one of the seven nonempty choices of positive exponents in \(\{1,2,3\}\).

For \(p>126\), the [actual marked-lens large-order cyclotomic theorem](poincare-r03-an-actual-marked-larger-lens-port-forces-cyclotomic-local-alexander-factors-when-its-order-is-large-enough.md) applies, since \(p>36\cdot3+18\). For the positive subset \(\{1,3\}\), the candidate is \(x^3-x+1-x^{-1}+x^{-3}\): in \(z=x+x^{-1}\) it is \(z^3-4z+1\), which has a real root less than \(-2\) because it equals \(1\) at \(-2\) and tends to \(-\infty\) on the left. This gives a real \(x\)-root off the unit circle, which the genuine cyclotomicity forbids. The other six candidates are
\[
\begin{array}{c|l}
\{1\},\{2\},\{3\}& x^{-s}\Phi_6(x^s),\quad s=1,2,3,\\
\{1,2\}&x^{-2}\Phi_{10}(x),\\
\{2,3\}&x^{-3}\Phi_6(x)\Phi_{12}(x)=T_{3,4,\mathrm{sym}}(x),\\
\{1,2,3\}&x^{-3}\Phi_{14}(x).
\end{array}
\]
These equalities follow by expansion with the leading sign fixed; in particular \(T_{3,4,\mathrm{sym}}\) has centered support \(0,\pm2,\pm3\).

Use \(x=t^q\) in the actual pure \(p\)-characters. Their genuine modulus quotient is
\[
                  \left|\frac{(1-x^c)(1-x)}
                                  {(1-x^a)(1-x^b)}\right|,
                \qquad
          a=k,\quad b=(qk)^{-1},\quad c=q^{-1}=ab\bmod p .
\tag{1}
\]
These are actual signed linking and torsion marks as in [the single-port exact phase theorem](poincare-r03-one-actual-marked-larger-lens-port-fixes-the-entire-signed-local-alexander-register.md#1-build-an-integral-unit-with-the-true-pure-character-magnitude). For any \(l>1\) dividing \(p\), the product of (1) over the primitive \(l\)-th roots is one, since each exponent is a unit and permutes these roots. Pointwise it is one at primitive orders \(2,3,4\) when present, since all unit exponents there have the same absolute factor.

Suppose first \(s=2\). The candidate has modulus two at order three and modulus three at order four; hence \(3\nmid p,\ 4\nmid p\). Take \(d_0\) to be the largest odd divisor of \(p\), so \(d_0\ge p/2>27\) and \((d_0,6)=1\). For \(s=3\), the value at order two has modulus three, and at each primitive ninth root the value has modulus two. Thus \(2\nmid p,\ 9\nmid p\) (the latter by the genuine primitive-nine product test). Remove a possible single factor \(3\) from \(p\) to take \(d_0\ge p/3>27\) coprime to six. For either \(s\), at every nontrivial \(d_0\)-th root all factors in
\[
              |P(x)|=\left|\frac{(1-x^{6s})(1-x^s)}
                                     {(1-x^{2s})(1-x^{3s})}\right|
\]
are nonzero units in the character calculation. Cross-multiply with (1), square, and apply the [all-roots Franz lemma, Lück Lemma 2.39](https://www.math.uni-bonn.de/people/lueck/data/ictp.pdf#page=53) to the symmetric exponent difference of sum zero. This gives the signed-class multiset equality
\[
                       \{[c],[1],[2s],[3s]\}
                            =\{[a],[b],[6s],[s]\}\pmod{d_0}.
\]
Both \([s]\) and \([6s]\) on the right differ from each of \([1],[2s],[3s]\) on the left, and are distinct from each other: the largest possible sum of the corresponding positive exponents is \(9s\le27<d_0\). Both would have to occupy the one \([c]\) slot. This contradiction rules out \(s=2,3\).

## 2. The remaining genuine packets and the bounded exact replay

For \(x^{-1}\Phi_6(x)\), the order-two and order-three point tests give \((p,6)=1\). For \(x^{-2}\Phi_{10}\) and \(x^{-3}\Phi_{14}\), order two is excluded by the modulus five and seven, respectively. Primes five and seven respectively are excluded by the genuine primitive-prime product: \(\Phi_{2\ell}(x)=(1+x^\ell)/(1+x)\) for \(\ell=5,7\), so the product at primitive \(\ell\)-th roots is \(2^{\ell-1}\), since \(\prod_{\zeta\ne1,\zeta^\ell=1}(1+\zeta)=1\). Finally for \(T_{3,4,\mathrm{sym}}=x^{-3}\Phi_6\Phi_{12}\), the moduli at primitive orders two and three are \(3,4\) respectively. Thus \(p\) is coprime to the relevant \(A B\) for each of these four candidates, which are \(T_{A,B,\mathrm{sym}}\) for \((A,B)=(2,3),(2,5),(2,7),(3,4)\).

For a genuine candidate of this form, compare its ordinary binomial quotient with (1). Cancel the common \(|1-x|\), square, and apply the same all-root Franz lemma modulo \(p\), now to the exact symmetric exponent difference of three unit classes on each side. It gives
\[
                           \{[c],[A],[B]\}
                                =\{[a],[b],[A B]\}.
\]
As \(p>126\), the class \([A B]\) is distinct from \([A],[B]\), so \(A B q\equiv\pm1\bmod p\) and \(\{[a],[b]\}=\{[A],[B]\}\). The possible \(A B\)'s are \(6,10,14,12\). The actual strict inequalities \(5q<p<6q\) rule out \(10q\equiv\pm1\): \(p+1<10q<2p-1\). They rule out \(14q\) and \(12q\) as well: each lies strictly between \(2p+1\) and \(3p-1\). For \(6q\), since \(p<6q<2p-1\), the only possibility is the actual \(6q=p+1\). Then \(\{[a],[b]\}=\{[2],[3]\}\), with \(a=k\) as in (1). The genuine signed linking equation \(qk^2r=\epsilon\bmod p\) and \(q^{-1}=6\) give the stated named denominators and classes (also \([kr]\) is the other class).

For the exact finite remainder \(p\le126\), the [standalone replay](poincare-r03-actual-five-to-six-lens-ratio-short-signed-port-replay.js) consists solely of integral cyclic coefficient arithmetic. It lists every coprime actual order pair in the strict interval, and every unit \(k\) up to sign. For each it applies the explicit actual rectangle phase formula and even half-turn parity from the [single-port proof, §2](poincare-r03-one-actual-marked-larger-lens-port-fixes-the-entire-signed-local-alexander-register.md#2-the-true-signed-residue-is-recovered-without-a-phase-choice), before testing the exact centered radius and definition of normalized alternation. No character approximation or hypothesized geometry enters the program. There are exactly \(160\) order pairs and \(4,700\) marked signed-unit tests. The complete nonflat necessary list is the \(40\) rows at \(q=2,\dots,21\) with \(p=6q-1\), \(k=2,3\) up to sign, and exponent list \((-1,0,1)\). These have the same signed linking denominators as above. The unbounded part was proved without this computation; neither part concludes arbitrary topological occurrence.