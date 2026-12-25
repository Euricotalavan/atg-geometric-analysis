# An actual square-minus-one core mark on an unknot lens port leaves only two order-five rank-one rows

Use the actual oriented surgery \(Y_{\epsilon pQ}(K)=L\#N\) and actual named Far lens as in the [square-one marked theorem](poincare-r03-an-actual-square-one-noncore-mark-on-an-unknot-lens-port-forces-the-order-eight-casson-exception.md): \(Y\) is an integral homology sphere, \(\epsilon=\pm1\), \(L\) is supplied by the actual \(p/r\) known-unknot marking with \(r\equiv\pm1\bmod p\), and the actual surgery-dual projection is \(\pm k\) in its named meridional generator. The actual rational homology sphere \(N\) has order \(Q\) and **supplied** framed instanton rank \(Q\), with \((p,Q)=1\). Assume now \(k^2\equiv-1\bmod p\) and \(k\not\equiv\pm1\bmod p\).

If the actual \(Y\) has framed rank one, then \(p=5\) and \(Q\in\{1,4\}\). The possible actual Alexander polynomials and signed Casson corrections are determined below. The \(Q=4\) row, when the true \(N\) is a lens, forces \(\lambda(Y)=-\epsilon\), hence a nontrivial \(SU(2)\) image even for an original of framed rank one. These are necessary alternatives, not occurrence or recognition assertions for the actual knot or an unknown complementary summand.

## 1. Exact negative reference phase and the only remaining orders

Assume rank one. Take the positive shorter representative \(\ell\) of \(k\) up to sign, so \(1<\ell<p/2\). The actual linking relation \(Qk^2r=\epsilon\bmod p\) gives \(Q\equiv\pm1\bmod p\). Since \(k^{-1}=-k\bmod p\), the [rank-minimal complementary summand torsion formula](poincare-r03-the-actual-marked-lens-sum-torsion-bound-only-needs-a-rank-minimal-rational-homology-sphere-on-the-other-side.md) gives the centered quotient \(B\) with true absolute pure values \(|1-\zeta|^2/|1-\zeta^\ell|^2\). In the integral cyclic ring put
\[
 P(t)=-G_\ell(t^\ell)G_\ell(t^{-\ell})
                     +\frac{\ell^2+1}{p}\sum_{i=0}^{p-1}t^i ,
                \qquad G_\ell(x)=1+x+\cdots+x^{\ell-1}.
\]
Its augmentation is one. At every nontrivial root its value is **negative** with magnitude \(|B(\zeta)|\), since \(\zeta^{\ell^2}=\zeta^{-1}\). The Fourier determinant is \((-1)^{p-1}\); the product of the magnitudes is one since \(\ell\) permutes the nontrivial roots. Thus \(P\) has an integral inverse. The magnitude of \(BP^{-1}\) is one at all roots including \(1\), so integral Parseval and augmentation give a positive monomial. The actual cyclic coefficients of \(B\) are therefore a rotation of those of \(P\), without an arbitrary overall sign. Also \(P(t)=P(t^{-1})\).

Only equal indices contribute to cyclic residue zero in the product, giving \(|P_0|=\ell-(\ell^2+1)/p>\ell/2-1/p\). For \(\ell=2,3,4\) the conditions \(p\mid\ell^2+1\), \(p>2\ell\) give \(p=5,10,17\), respectively, with \(|P_0|=1,2,3\). For \(\ell\ge5\) the displayed bound is greater than two. When \(Q>1\), cyclic coefficients of \(B\) have magnitude at most one by the actual alternating telescope. When \(Q=1\), \(B=D\) has alternating coefficients and span at most \(p+1<2p\); every cyclic coefficient has magnitude at most two. Thus only \(p=5\), and \(p=10\) with \(Q=1\), remain.

For \(p=10,Q=1,\ell=3\), the exact vector of \(P\) is \((-2,1,1,-1,0,1,0,-1,1,1)\). Since \(D\) is symmetric and \(P\) an invertible symmetric phase, an allowed shift has \(2a=0\bmod10\), so zero or five. The true degree is at most five, and the residue-five coefficient must be even because it collects only the equal endpoint coefficients. The unshifted coefficient there is one, so the shift is five. Then the actual coefficients in degrees three and four are both \(+1\), violating alternation. This excludes \(p=10\).

## 2. The two possible order-five rows, with actual signed Casson corrections

For \(p=5\) the exact cyclic vector of \(P\) is \((-1,1,0,0,1)\). If \(Q>1\), the Far port is not flat: at \(\zeta=\exp(4\pi i/5)\) its magnitude is \(\sin^2(2\pi/5)/\sin^2(\pi/5)>1\). Thus the other sequence \(S\) in the [actual arbitrary rank-minimal two-summand binary argument](poincare-r03-an-actual-rank-one-two-summand-surgery-has-a-pure-acyclic-port-with-marked-lens-torsion.md#1-the-pure-flat-port-does-not-use-a-lens-model) is a step, while the Far sequence \(R\) cannot be nondecreasing. For \(1\le J<Q\), where \(J\) is the first one of \(S\), the zero-zero and one-one inequalities leave \(R_i\) unforced only in the half-open interval
\[
                         [\,5(1-J/Q),\,5(1-(J-1)/Q)\,).
\]
If \(Q\ge6\) it has at most one integer position, so there is no possible decrease of \(R\): before the interval it is all zero, after it all one. In a constant-zero step, \(R_i=1\) for \(i\ge5/Q\), leaving at most the initial position unforced for \(Q\ge6\); a constant-one step forces all \(R_i=0\). These are again nondecreasing. Since the true \(Q\equiv\pm1\bmod5\), only \(Q=4\) remains when \(Q>1\).

At \(Q=4\), the three nonconstant-step intervals are \([15/4,5),[5/2,15/4),[5/4,5/2)\), each containing only one integer. The only possible nondecreasing failure is therefore for constant \(S=0\). Then \(R_2=R_3=R_4=1\), so it must have \(R=(1,0,1,1,1)\). In the actual CRT array \(x=i/5,y=j/4\), the integer indices are \(i=4n\bmod5,\ j=n\bmod4\). Its cumulative coefficients \(A_n=R_i-\lfloor i/5+j/4\rfloor\), in order \(0\le n<20\), are
\[
   (1,0,0,0,0,1,0,0,1,0,1,0,1,1,0,1,1,1,1,0).
\]
Hence the actual centered \(D\) is \(t^{-10}((1-t)\sum A_nt^n+t^{20})\). Exact multiplication gives
\[
        D(t)=t^{-6}\frac{(1-t^{20})(1-t)}{(1-t^5)(1-t^4)}
                      (t^4+t^{-4}-1), \qquad D''(1)/2=31 .
\]
The derivative also follows directly from the positive-degree coefficients \(-1,+1,-1,+1,-1,+1\) in degrees \(1,2,4,5,9,10\). The actual signed Far reference for this row is \(r=\epsilon\bmod5\), since \(Qk^2=4(-1)=1\bmod5\). By the true [Casson–Walker formulas](https://www.its.caltech.edu/~yini/Published/Cosmetic.pdf#page=9) of Ni–Wu, Propositions 3.1 and 3.3, the lens terms for \(L(5,\epsilon)\) and \(L(20,\epsilon)\) are \(-\epsilon/10\) and \(-57\epsilon/80\). The surgery correction is \(31\epsilon/20\). Thus
\[
                    \lambda(Y)=\lambda(N)-15\epsilon/16 .
\]
If \(N\) is additionally a genuine lens, the actual signed projected self-pairing on its order-four factor gives its oriented denominator \(\epsilon\bmod4\): every generator has square-one coordinate and \(5\equiv1\bmod4\). Then \(\lambda(N)=-\epsilon/16\), giving the asserted \(\lambda(Y)=-\epsilon\).

For \(p=5,Q=1\), symmetry and the unit force no cyclic shift, since \(p\) is odd. In the true degree window \([-3,3]\), write \(D=a_0+\sum_{i=1}^3 a_i(t^i+t^{-i})\). The actual cyclic vector gives \(a_0=-1,\ a_1=1,\ a_2+a_3=0\); alternation leaves exactly
\[
 D=-1+(t+t^{-1}) \quad\text{or}\quad
 D=-1+(t+t^{-1})-(t^2+t^{-2})+(t^3+t^{-3}).
\]
Their \(D''(1)/2\) values are \(1,6\). Now \(r=-\epsilon\bmod5\), so the true Far term is that of coefficient \(-\epsilon5\), not \(\epsilon5\). The oriented lens-term difference is \(\epsilon/5\) by \(s(1,5)=1/5\). Accordingly \(\lambda(Y)-\lambda(N)=\epsilon(1-D''(1)/2)/5\), giving respectively \(0,-\epsilon\). These offsets do not identify an unknown complementary sum factor.
