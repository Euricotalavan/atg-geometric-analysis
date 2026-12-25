# A genuine knot of alternating Alexander degree at most five in any Casson-zero integral homology sphere has an exact compact-representation slope screen

Supply an actual oriented integral homology sphere \(Y\) with \(\lambda(Y)=0\), and an actual knot \(K\subset Y\) whose symmetrically normalized Alexander polynomial has positive degree \(d\le5\) and nonzero coefficients alternating between \(+1\) and \(-1\). Give its true positive surgery ratio \(r=n/q\) in its actual preferred marking, in lowest terms, with \(5\le r<11\). Put \(b=\gcd(n,2)\), \(N=n/b\), and assume \(\Delta_K\) is nonzero at every \(N\)th root (in particular for every prime-power numerator).

Then this actual filling has an irreducible \(SU(2)\) representation except possibly in the following necessary sectors:
\[
\begin{array}{c|c|c}
\Delta_K(t) & n\text{ odd} & n\text{ even}\\\hline
t+t^{-1}-1 & |n-6q|=1 & (n,q)=(6,1)\\
t^2+t^{-2}-t-t^{-1}+1 & |n-10q|=1 & (n,q)=(10,1).
\end{array}
\]
There is no converse for an arbitrary ambient \(Y\) or an arbitrary actual knot with one of these Alexander polynomials. Neither the Seifert genus of \(K\) nor a top-two consecutive term condition is assumed. In particular the result does not identify the ambient as \(S^3\) when its Casson invariant vanishes. It is an actual slope test wherever the stated alternating polynomial is supplied.

## 1. Degree controls the signature envelope even when genus is larger

The [odd direct test](poincare-r03-an-actual-odd-cyclically-finite-knot-filling-has-a-direct-casson-representation-obstruction-without-an-integral-cover.md) and [even direct test, §1](poincare-r03-an-actual-even-numerator-sphere-knot-surgery-from-five-to-eleven-has-only-two-su2-abelian-fibre-exceptions.md#1-the-direct-downstairs-su2-zero-test-without-dividing-by-a-sign-action) apply to the actual knot in this ambient, independent of any rank-one assumption. Thus if all actual representations are abelian, the true signed count gives
\[
          0=\frac b8\sum_{m=0}^{N-1}\sigma_K(e^{2\pi i m/N})+qD,
                         \qquad D=\frac12\Delta_K''(1).
                                                                  \tag{1}
\]
Here \(D>0\): if the positive degrees of the alternating normalized polynomial are \(d=d_1>d_2>\cdots>d_s>0\), then \(D=d_1^2-d_2^2+\cdots+(-1)^{s-1}d_s^2\), a sum of positive paired differences and possibly the last positive square. The leading sign is positive since the symmetric alternating sequence has odd length and sums to \(1\).

For any actual Seifert matrix, of whatever genus, the actual Hermitian signature is zero for small positive angle: the first-order term is \(i\) times the nondegenerate real skew intersection form. Away from roots it is locally constant. At a unit root of multiplicity \(m\) the nullity \(k\) of the Hermitian matrix is at most \(m\). Indeed in an analytic frame with an invertible block at the root, the Schur complement of that block is a \(k\times k\) matrix whose entries all vanish at the actual root. Its determinant vanishes to order at least \(k\). The full determinant differs locally from the Alexander polynomial on the circle by a nonvanishing factor (as in the genuine Seifert-matrix identity), and the angle parametrization has nonzero derivative there. The jump in signature has magnitude at most \(2k\), since only the \(k\) zero eigenvalues can change sign. In the simple-root case the jump is actually \(+2\) or \(-2\): the single vanishing eigenvalue changes sign because the real determinant has a simple zero and the nonzero eigenvalues retain their signs. This latter assertion does not assign the direction of the jump from the Alexander polynomial alone.

The degree-\(2d\) ordinary polynomial \(t^d\Delta_K(t)\) has no roots at \(1\) or \(-1\) (the latter value is odd), and the nonreal roots come in conjugate pairs. Hence there are at most \(d\) roots in the open upper half of the unit circle counted with multiplicity. Thus \(|\sigma_K|\le2d\), no matter how large a true Seifert surface one used. If an actual stronger bound \(M\) on the upper-half total multiplicity is available, the same argument gives \(|\sigma_K|\le2M\). Consequently the absolute signature term of (1) is at most \(M(n-b)/4\). For simple upper-half roots of angles \(u_i\in(0,1/2)\) the sharper envelope is
\[
       \frac b4\sum_i\bigl(N-1-2\lfloor Nu_i\rfloor\bigr)
       \le\frac n4\sum_i(1-2u_i)+\frac{b\,\#\{i\}}4 .            \tag{2}
\]
The \(N\) actual sample angles avoid all these roots. The count \(N-1-2\lfloor Nu_i\rfloor\) includes conjugate samples and counts the midpoint once when \(N\) is even. This supplies exactly the same arithmetic bounds as in the sphere shape proofs without requiring an actual genus bound. It also gives the separate general sufficient condition \(qD>M(n-b)/4\) for every positive Alexander degree in Casson-zero ambient.

## 2. Exclude all degrees three to five and the sparse degree-two case

When the degree is \(3,4,5\) and degrees \(d,d-1\) are both present, the actual polynomial is one of those in the [odd arithmetic table](poincare-r03-actual-odd-prime-power-sphere-surgeries-below-eleven-are-su2-abelian-only-at-trefoil-or-cinquefoil-lens-slopes.md) and its [lower-interval predecessor](poincare-r03-actual-odd-prime-power-sphere-surgeries-from-five-to-nine-are-su2-abelian-only-at-trefoil-lens-slopes.md). Use their root counts and angles with (2); the coarse envelopes now follow from degree, not their actual genus. The strict comparison with \(qD\) for odd \(n\) follows directly by substituting \(n\le11q-1\) in those literal arithmetic bounds. For even \(n\) and odd \(q\ge3\) the same substitution gives the seven angle comparisons and the coarse comparisons stated in [the even proof, §2](poincare-r03-an-actual-even-numerator-sphere-knot-surgery-from-five-to-eleven-has-only-two-su2-abelian-fibre-exceptions.md#2-the-actual-even-slopes-in-the-known-sphere). If \(q=1\) the even possibilities \(n=6,8,10\) are the only ones. At \(n=10\) use the explicit even five-sample calculation, which treated degrees \(3,4,5\) separately by the exact root data. At \(n=6,8\) the degree bound \(d(n-2)/4\) is already strictly below the respective minima \(5,7,9\) of \(D\) for degrees \(3,4,5\). Thus none of these genuine polynomials allows (1).

If \(d\ge4\) and \(d-1\) is missing then \(D\ge d^2-(d-2)^2=4d-4\). This follows by grouping the remaining square differences in pairs, or when only the leading positive degree is present directly from \(d^2\). The coarse upper bound \(dn/4\) is strictly less than \(qD\), since \(n<11q\) and \(11d/4<4d-4\) for \(d\ge4\). This argument even applies without the degree-five ceiling to a genuine alternating polynomial with this leading gap.

If \(d=3\) and degree \(2\) is missing, the positive support is \(\{3\}\) or \(\{3,1\}\). The first gives \(D=9\), and \(3n/4<9q\). The second gives \(D=8\), and its Laurent polynomial is \(X^3-4X+1\) in \(X=t+t^{-1}\). Its value at \(-2\) is \(1\), so it has a real root strictly below \(-2\) since its leading degree is odd. Thus there are at most two upper-half unit roots counted with multiplicity, corresponding to real roots in \((-2,2)\), and \(S\le n/2<8q\). If \(d=2\) and degree \(1\) is missing, the polynomial is \(t^2+t^{-2}-1=t^{-2}\Phi_{12}(t)\). It has \(D=4\) and two simple upper angles \(1/12,5/12\); (2) gives \(S\le n/4+1<4q\) by \(n\le11q-1\). This leaves only the two displayed normalized polynomials.

## 3. Exact even and odd slope addresses for the two remaining actual polynomials

For \(\Delta=t+t^{-1}-1\) the single upper angle is \(1/6\), with jump of magnitude two and \(D=1\). Thus \(S=\frac b4(N-1-2\lfloor N/6\rfloor)\) must equal \(q\), with the actual jump having the cancelling sign. If \(n\) is odd, write \(n=6k+r_0\), \(r_0=1,3,5\). The equation is \(q=k+(r_0-1)/4\), giving precisely \(n=6q\pm1\). If \(n\) is even, write \(N=6k+r_0\), \(0\le r_0\le5\). The equation is \(q=2k+(r_0-1)/2\). The only integral odd \(q\) possibility is \(r_0=3\), giving \(n=6q\) and hence \((n,q)=(6,1)\) by the actual slope primitivity.

For \(\Delta=t^2+t^{-2}-t-t^{-1}+1\) the two simple angles are \(1/10,3/10\) and \(D=3\). Both jumps have magnitude two. If they have opposite signs, the absolute signature term is
\[
 \frac b2\bigl(\lfloor3N/10\rfloor-\lfloor N/10\rfloor\bigr)
                        \le n/10+b/2<3q,
\]
so cannot cancel the actual surgery term. If they have the same sign, \(S= \frac b2(N-1-\lfloor N/10\rfloor-\lfloor3N/10\rfloor)\). The vanishing also requires them to be negative in the convention of (1). For odd \(n=10k+r_0\), residues \(r_0=1,3,5,7,9\) give respectively
\[
                   S-3k=0,\ 1,\ 3/2,\ 2,\ 3 .
\]
Only residues \(1,9\) permit \(S=3q\), giving \(n=10q\pm1\). For even \(n\), put \(N=10k+r_0\), \(0\le r_0\le9\). Then
\[
              S-6k=r_0-1-\lfloor3r_0/10\rfloor
                       \in(-1,0,1,2,2,3,4,4,5,6)
\]
in that ordered residue list. Only residue \(5\) permits \(S=3q\) with odd \(q\), yielding \(n=10q\) and thus \((n,q)=(10,1)\). No conclusion about existence at any of these marked sectors is inferred from the vanishing equation.
