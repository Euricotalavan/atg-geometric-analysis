# The six actual half-integer icosahedral rows have an exact signed signature register from their p-fold branched covers

## 1. Genuine modular test, not a knot-type inference (R562)

Retain the six actual positive half-integer \(I\)-type rows of the [eight genuine elliptic hyperbolic filling theorem over SU(2)-cyclic](poincare-r03-a-genuine-half-integer-tetrahedral-or-icosahedral-filling-over-su-two-cyclic-has-only-eight-hyperbolic-slope-rows-without-finite-old-group.md). Their actual old oriented \(Y\) is an SU(2)-cyclic integral homology sphere, so its ordinary Casson invariant is zero. Keep the precise \(p\)-fold actual meridional branched cover \(W\) of that knot, and its actual integral homology sphere and oriented Casson values from [the genuine marked abelian-cover transfer theorem](poincare-r03-the-actual-meridional-p-fold-branched-cover-and-the-universal-abelian-reciprocal-cap-share-a-marked-fibre-exterior.md). As each of these six genuine \(p\)'s is prime to six, the [actual signature–Casson congruence theorem](poincare-r03-an-actual-integral-cyclic-branched-cover-of-order-prime-to-six-has-an-exact-signature-casson-congruence.md) applies:
\[
                    \lambda_{\rm C}(W)-\sigma_p(K)/8
                              \in 2p\mathbb Z.               \tag{1}
\]
The congruence includes \(p=77\) without primality, with the actual normalized Casson and Levine–Tristram conventions of those sources.

The genuine normalized Alexander polynomial of the original knot has the actual torus-polynomial assembly \(D(t)=D_{T(A,B)}(t)D_{T(u,v)}(t^B)\) in the exact previous table; all its roots are simple in these six rows, as also checked in the finite replay below. They are all on the unit circle and none is a \(p\)-th root. Write \(a_1,\ldots,a_g\in(0,1/2)\) for the upper-half actual root angles in increasing fractional turn order. The signature is zero sufficiently close to angle zero; the actual Hermitian Seifert form there has leading nondegenerate skew-intersection part with balanced positive and negative spectrum. At each simple root exactly one Hermitian eigenvalue passes through zero (the determinant has simple zero away from angle zero), so the actual signature jumps by \(2e_i\), \(e_i=\pm1\). Complex conjugation makes the signature function symmetric under \(\theta\mapsto1-\theta\); no root is at \(-1\). For odd \(p\) the actual samples on the upper half are \(j/p,\ 1\le j\le(p-1)/2\), and the number above the root \(a_i\) is
\[
        w_i=(p-1)/2-\lfloor pa_i\rfloor\quad\text{(an integer)} .
\]
Summing the true signature over the upper half and then doubling for the lower half yields \(\sigma_p(K)=4\sum_i e_i w_i\). Thus (1) is the exact signed necessary condition
\[
             \sum_i e_i w_i\equiv 2\lambda_{\rm C}(W)\pmod{4p}.
                                                               \tag{2}
\]
No signature signs are inferred from the Alexander polynomial alone.

## 2. Exact finite enumeration of all six signed registers

The immutable independent arithmetic input/replay is [this 55-line exact BigInt program](poincare-r03-actual-icosahedral-p-fold-cover-signature-casson-modular-replay.js). Its exported \(\texttt{run()}\) takes no arguments. The program uses exact fractions and exact sign-count dynamic programming, no numerical evaluation of a complex root or floating-point angle. For the torus-polynomial root set, its binomial formula gives the distinct angles \(a/(AB)\), \(1\le a<AB\), with \(A\nmid a\) and \(B\nmid a\). For the second factor evaluated at \(t^B\), it adds all \(B\) genuine roots of each \(t\)-power, \((c+jd)/(dB)\), \(0\le j<B\), for each reduced angle \(c/d\) of \(D_{T(u,v)}\). It explicitly verifies all \(2g\) roots distinct and nonsampled, then selects \(g\) strictly upper-half roots. It computes the exact signed Casson value from the actual \(p,r,\epsilon\) geometric register and exact polynomial derivatives as in the prior theorem. Dynamic programming starts at the sum zero with count one, and for each true weight \(w_i\) adds each old count to the two sums \(s\pm w_i\). Induction gives exactly the number of sign sequences for each true signed sum; their total is verified to be \(2^g\). Filter by (2) exactly. For \(g\le8\), additionally enumerate every sign sequence and recover its actual ordered pattern, checking its number against the dynamic programming count.

The exact resulting counts of signed sequences and true allowed values of \(\sigma_p/8\) (parentheses denote multiplicities of the candidate sequences for that value) are
\[
\begin{array}{r|r|r|l|r|r}
p &g&\lambda_{\rm C}(W)&\sigma_p/8\text{ values (counts)}
  &\text{pass}&2^g\\\hline
43 &7 &-37& -37\ (2)&2&128\\
53 &8 &-51& -51\ (2),55\ (1)&3&256\\
77 &13&-113&-113\ (6),41\ (88)&94&8192\\
83 &14&-135&-135\ (6),31\ (157)&163&16384\\
103&19&-209&-209\ (7),-3\ (3316),203\ (9)&3332&524288\\
113&21&-259&-259\ (12),-33\ (10338),193\ (359)&10709&2097152 .
\end{array}
\]

In particular the actual highest-constraint two small \(I\)-rows have the following very short ordered signature-jump patterns:
* At \(p=43\), true upper root angles are \(1/22,1/12,3/22,5/22,7/22,9/22,5/12\), with weights \(20,18,16,12,8,4,4\). The actual signs can only be \(\texttt{-----+-}\) or \(\texttt{------+}\): all negative except one of the last two.
* At \(p=53\), true upper root angles are \(1/26,1/12,3/26,5/26,7/26,9/26,5/12,11/26\), with weights \(24,22,20,16,12,8,4,4\). The actual signs can only be \(\texttt{------+-}\), \(\texttt{-------+}\), or \(\texttt{++++++++}\).

The sign convention is that of the genuine oriented Casson/signature formula (1), with each sign indicating the actual change by two at the corresponding upper-half root. Mirroring reverses all these true jump signs, Casson values and the original surgery sign. All enumerated sequences are merely algebraic necessary possibilities; the replay makes no realization claim, no claim these are all possible actual knots, and no exclusion of a row solely by an uncomputed two-loop invariant. In particular no restriction of this form is inferred for the two \(T\)-rows, whose true \(p\)-fold meridional covers have order-four homology instead.
