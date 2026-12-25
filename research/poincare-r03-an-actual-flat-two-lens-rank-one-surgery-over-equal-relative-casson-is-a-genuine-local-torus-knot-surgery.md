# An actual flat two-lens rank-one surgery over equal relative Casson is a genuine local torus-knot surgery

Supply an actual knot \(K\) in an oriented integral homology sphere \(Y\) of framed instanton rank one and an actual preferred integer filling with signed coefficient \(u=\epsilon pq\), \(\epsilon=\pm1\), coprime \(p>q>1\), whose recipient is genuinely
\[
                        Y_{u}(K)=L_p\#L_q\#C'.
\]
Here the two specified factors are genuine lenses of orders \(p,q\) in the actual filling orientation, and \(C'\) is an actual integral homology sphere of supplied framed rank one, possibly a connected sum. Suppose both actual pure lens-character ports are flat in the centered integral quotient \(B=D/T_{p,q,\mathrm{sym}}\) of the actual normalized Alexander polynomial: \(|B(\zeta)|=1\) on all \(p\)-th and all \(q\)-th roots of unity.

Then there is \(\eta=0\) if \(pq\) is even and \(\eta\in\{0,1\}\) if both are odd, with the exact relative equation
\[
                              \lambda(Y)-\lambda(C')=-\epsilon\eta .
\tag{1}
\]
In particular, if the two actual ordinary Casson invariants agree (automatically in this setting over an actual \(SU(2)\)-cyclic \(Y\)), or if \(pq\) is even, the actual knot is a ball-local genuine torus knot of chirality \(\epsilon\), its supplied integer filling is the actual torus framing, and \(Y\cong C'\) oriented. The converse holds for the indicated actual local torus knot and actual surgery, with the two actual lenses and old \(Y\) as complement. No direction asserts topology of an arbitrary unknown Casson-zero ambient. In particular there is no nonlocal actual two-lens rank-minimal surgery with both ports flat over an \(SU(2)\)-cyclic original.

## 1. Pure flatness fixes the actual oriented lens recipients and the full Alexander polynomial up to one endpoint

All actual factors are rank-minimal, so the supplied surgery has actual framed rank \(pq\). Each pure lens-port torsion calculation remains exact with the other lens summed with \(C'\): its genuine complement is a rank-minimal rational homology sphere of homology order the other order, by actual connected-sum rank multiplicativity; the trivial-character summing-block torsion lemma in [the arbitrary actual rank-minimal complement proof](poincare-r03-the-actual-marked-lens-sum-torsion-bound-only-needs-a-rank-minimal-rational-homology-sphere-on-the-other-side.md) applies to precisely that complement, including any old or new order-one factors. In particular the actual mixed-root divisor and centered binary/CRT register apply with the two coprime orders, by taking \(N_p=L_p\), \(N_q=L_q\#C'\) in [the normalized local-factor theorem](poincare-r03-an-actual-two-summand-rank-one-surgery-has-a-normalized-local-alexander-factor-and-one-possible-endpoint.md).

Both pure residues are exactly one, not just modulus one, because they arise from a symmetric integral Laurent polynomial of augmentation one. Finite Fourier Parseval forces precisely one cyclic coefficient of magnitude one in each pure cyclic register; its sign is positive by augmentation, its index fixed by symmetry, and the nonzero half-turn in even order cannot have an odd coefficient by pairing distinct exponents \(n,-n\). Thus both pure registers equal one. The normalized local polynomial \(P\) of that theorem is one, and its integral centered CRT calculation gives in the two parity cases
\[
 D(t)=T_{p,q,\mathrm{sym}}(t)
 \begin{cases}
       1, &pq\text{ even},\\
       1+\eta t^{-(p+q)/2}(t^p-1)(t^q-1), &p,q\text{ odd},
 \end{cases}
\tag{2}
\]
with the nonzero endpoint coefficient \(+1\) fixed by the actual normalized alternating leading sign. This does not infer a geometric satellite factorization.

Fix any true oriented \(S^3_{p/r_p}(U)\) reference for the actual lens \(L_p\) and actual projected inverse surgery core \(\pm k_p\) in its named meridian. The image is a unit by the actual cyclic homology and prime splitting. For every nontrivial \(p\)-th root the genuine pure torsion equality from that marked theorem, with \(|B|=1\), reads
\[
                  |1-\zeta|\,|1-\zeta^q|
                       =|1-\zeta^{k_p^{-1}}|
                         |1-\zeta^{(k_pr_p)^{-1}}|.
\]
Squaring and pairing signed exponent classes, the all-roots Franz lemma ([Luck Lemma 2.39](https://www.math.uni-bonn.de/people/lueck/data/ictp.pdf#page=53)) gives the actual signed unordered classes \(\{[1],[q]\}\) on the right as well. All exponents used are units, their signed multiplicities sum to zero after subtraction, and the equality holds at proper-order as well as primitive roots. In particular either \(k_p=\pm1\) or \(k_pr_p=\pm1\bmod p\). This is the exact pure-flat argument in [the actual signed oriented close two-lens comparison, §1](poincare-r03-an-actual-close-two-lens-rank-one-surgery-with-a-nonflat-port-has-poincare-signed-nonzero-casson.md#1-the-actual-oriented-recipient-matches-the-genuine-cable-control), independent of any order-ratio restriction on the *other* nonflat port in that note. The actual signed linking equation \(qk_p^2r_p=\epsilon\bmod p\) then pins
\[
                     r_p=\epsilon q^{-1}\quad\text{or}\quad
                     r_p=\epsilon q \pmod p .
\]
These are mutually inverse denominators of the same actual oriented lens. This includes order two and coincident unit classes; no arbitrary generator is substituted as a named core. Exchange \(p,q\) to obtain for the actual second lens the two inverse denominator classes \(r_q=\epsilon p^{-1}\) or \(\epsilon p\bmod q\). Swapping the actual two solid-torus roles interchanges these inverse denominators orientation-preservingly, by the actual oriented determinant \(-1\) gluing calculation in that same cited proof.

Now choose the genuine control torus knot of chirality \(\epsilon\) and windings \(p,q\) in the known standard sphere, with its actual torus-framed surgery \(\epsilon pq\). Its true recipient is a genuine pair of lenses of orders \(p,q\) by [Moser Proposition 4, printed p.743](https://msp.org/pjm/1971/38-3/pjm-v38-n3-p17-s.pdf#page=8). Its genuine normalized Alexander polynomial is \(T_{p,q,\mathrm{sym}}\); in particular both real pure quotients are one. Apply the same two pure-flat torsion and linking calculations just proved to this actual control; it has the same two oriented inverse-denominator pairs. Hence its oriented recipient lenses match the supplied two lens factors orientation-preservingly. The additional actual \(C'\) on the supplied side is retained. No equality of actual marked inverse surgery-dual knots is assumed, and no topology is deduced from a group-only order count.

## 2. Relative signed Casson gives the geometric cancellation

Write \(D_*=T_{p,q,\mathrm{sym}}\) for the genuine control polynomial. Equation (2) gives
\[
                           (D''(1)-D_*''(1))/2=\eta pq
\]
because the centered \(T_{p,q,\mathrm{sym}}(1)=1\) and the actual correction product vanishes to order two at \(1\). Use the same signed Casson--Walker normalization on the genuine source and genuine known-sphere control in [Ni--Wu Proposition 3.1, equation (7), physical p.9](https://www.its.caltech.edu/~yini/Published/Cosmetic.pdf#page=9):
\[
    \lambda(Y_{\epsilon pq}(K))=
       \lambda(S^3_{\epsilon pq}(U))+
                  \lambda(Y)+\frac{D''(1)}{2\epsilon pq}.
\]
The true actual lens factors in the two recipients have their oriented Casson--Walker invariants equal by §1; the genuine unused \(C'\) contributes its ordinary Casson invariant by connected-sum additivity. Subtract the genuine control formula with \(\lambda(S^3)=0\). The actual signed integer unknot terms cancel, leaving
\[
                     \lambda(C')=\lambda(Y)+\epsilon\eta ,
\]
which is (1). The computation is valid even if the actual complement has unknown topology, since it is genuine connected-sum data and no numerical genus or recognition has been assumed for \(C'\).

If \(\eta=0\) by even parity or equal relative Casson, the true Alexander polynomial is exactly \(T_{p,q,\mathrm{sym}}\). The [actual saturated integral two-prime theorem, §2](poincare-r03-an-actual-saturated-integral-two-prime-surgery-is-a-genuine-local-torus-knot-cabling-surgery.md#2-actual-rank-minimal-surgery-and-equality-of-alexander-span) now applies to the actual recipient's genuine two nonunit prime factors and any order-one factors. It identifies the old boundary prime geometrically as the known standard-sphere torus knot exterior and the actual coefficient as its torus framing. The genuine retained closed summand is oriented-homeomorphic to \(C'\) by prime uniqueness, since the two actual nonunit lenses cancel exactly and the boundary-prime filled cap contains no additional order-one prime. This is the desired actual relative topological cancellation, not simply constancy of the Casson invariant. The converse comes from the same genuine standard torus framing in a ball of the original, with the unused original as the true closed summand.

Finally if the actual source is \(SU(2)\)-cyclic, it has framed rank one and ordinary Casson zero as in [the actual order-one summand transfer, §1](poincare-r03-the-actual-order-one-summand-transfer-removes-the-unknown-complement-casson-exceptions-in-marked-lens-surgery.md). In every genuine rank-minimal filling, the [actual no-new-nontrivial-group order-one prime theorem, §1](poincare-r03-actual-rank-minimal-surgery-creates-no-nontrivial-group-homology-sphere-factor-and-its-smaller-two-port-factor-group-is-cyclic.md) makes all genuine order-one recipient primes \(SU(2)\)-cyclic: old closed primes embed by actual source free-factor retractions, and newly created ones have trivial fundamental group by actual fibre-cover rank. Thus each has ordinary Casson zero, without any arbitrary closed recognition. Additivity gives \(\lambda(C')=0=\lambda(Y)\), so the geometric equality conclusion above is automatic.