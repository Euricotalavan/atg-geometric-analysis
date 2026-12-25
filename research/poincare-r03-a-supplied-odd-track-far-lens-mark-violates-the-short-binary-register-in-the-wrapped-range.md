# A supplied odd-track Far lens mark violates the short binary register in the wrapped range

Supply a genuine integral surgery \(Y_{\pm pQ}(K)=L\#N\) on a knot in an oriented integral homology sphere \(Y\). Here \(p=2m\), \(m\) is even, \(5\le k<m\) is odd, and \((k,p)=1\). Supply the actual lens \(L\) as a \(p/e\) filling of a named known unknot exterior up to orientation, with \(e\equiv k-m\bmod p\), and the genuine projected surgery dual equal to \(\pm(m+1)\) times the named unknot meridian. The actual rational homology sphere \(N\) has integral homology order \(Q\), and **supplied** framed instanton rank \(Q\), with \((Q,p)=1\).

If \(Q\ge p/(k-1)\), then \(\dim_{\mathbb C}I^\#(Y)>1\), hence the original admits a nontrivial irreducible \(SU(2)\) representation. In particular the order hypothesis follows whenever there is a supplied positive short inverse \(q_0<m\) with \(kq_0=a m+\epsilon\), \(a\ge3\) odd and \(\epsilon=\pm1\). This is a necessary obstruction for those actual peripheral marks; it does not assert that any higher-track geometric chart realizes them.

## 1. A single marked Far root

Put \(\gamma=m+1\) and \(\delta=k^{-1}\bmod p\). In the stated ring,
\[
 \gamma^2=1,\qquad e\gamma=k,\qquad k\gamma=e,\qquad e^{-1}=\gamma\delta .
\]
These follow because \(m\) is even and \(k\) odd. The genuine signed self-linking congruence is \(Q\gamma^2e\equiv\pm1\bmod p\) (restrict the self-pairing of \(Q\) times the old meridian to its Far factor), so \(Q\equiv\pm e^{-1}\bmod p\). The [actual pure torsion comparison with arbitrary rank-minimal complementary piece](poincare-r03-the-actual-marked-lens-sum-torsion-bound-only-needs-a-rank-minimal-rational-homology-sphere-on-the-other-side.md) applies with the real marked core. If \(Y\) had framed rank one, the centered integral quotient \(B\) of its actual Alexander polynomial would satisfy
\[
 |B(\zeta)|=
 \left|\frac{(1-\zeta)(1-\zeta^{e^{-1}})}
 {(1-\zeta^\gamma)(1-\zeta^\delta)}\right|
 \qquad(\zeta^p=1,\ \zeta\ne1).
\]
The sign in the linking and the simultaneous orientation reversal of the reference may invert any displayed exponent without changing its absolute factor. In particular this calculation is not invariant under an arbitrary replacement of the actual projected dual by another unit.

Set \(\theta=\pi/p\) and take the genuine primitive character \(\zeta=\exp(2ik\theta)\) of the old meridian. Since \(0<k\theta<\pi/2\), the above four factors are \(2\sin(k\theta),2\cos\theta,2\cos(k\theta),2\sin\theta\) in that order. In particular
\[
                |B(\zeta)|=\frac{\tan(k\theta)}{\tan\theta}>k .
\]
The inequality follows from strict convexity of \(\tan\) on \((0,\pi/2)\) and its value zero at the endpoint \(0\). Thus this actual Far port is not flat.

## 2. The other port gives a uniformly short Far register

The exact [binary port decomposition with two arbitrary rank-minimal summands](poincare-r03-an-actual-rank-one-two-summand-surgery-has-a-pure-acyclic-port-with-marked-lens-torsion.md#1-the-pure-flat-port-does-not-use-a-lens-model) now makes the other binary sequence a step. Indeed the actual alternation and mixed-character zeros are enough for the binary construction, and a step at the Far port would make its absolute pure values one. No lens structure of \(N\) is used. All Far cyclic coefficients of \(B\) have absolute value at most one by the genuine alternating coefficient telescope for \(Q>1\), as in the cited pure torsion comparison. Here \(Q>1\) follows already from \(Q\ge p/(k-1)>2\).

If \(p>Q\), the [binary short-register count](poincare-r03-an-actual-rank-one-two-lens-surgery-has-a-marked-core-port-and-a-short-opposite-coefficient-register.md#3-locality-of-the-nonflat-register), based solely on the binary arrays, bounds the Far support by \(\lceil p/Q\rceil+1\le k\). If \(p\le Q\), let \(J\) be the first one of the other \(Q\)-step. For \(1\le J\le Q-1\), the Far binary entries are forced zero on \(i<p(1-J/Q)\), forced one on \(i\ge p(1-(J-1)/Q)\), by the actual zero-zero and one-one inequalities. The interior differences are supported at no more than two indices since the threshold interval has width \(p/Q\le1\); at most one more comes from the cyclic wrap and augmentation at zero. If the step is constant zero, the Far entries are forced one once \(i\ge p/Q\), so there is at most one interior difference and one wrap. A constant-one step makes all Far entries zero and hence the Far port flat, already excluded. Unit relabeling and multiplication by a monomial preserve support. Thus in the \(p\le Q\) case the Far support is at most three, also at most \(k\). The triangle inequality contradicts \(|B(\zeta)|>k\).

Finally, if the supplied \(q_0=(a m+\epsilon)/k\) exists with \(0<q_0<m\), it is odd and \(e q_0\equiv\epsilon\bmod 2m\). The true linking therefore gives \(Q\equiv\pm q_0\bmod 2m\), so \(Q\ge q_0\). Moreover
\[
 q_0\ge(3m-1)/k\ge 2m/(k-1),
\]
since \(m(k-3)\ge k-1\) for the stated \(m>k\ge5\). This proves the wrapped sufficient condition. The usual integral-homology-sphere implication from nonminimal framed instanton rank gives the nontrivial representation; it is irreducible because \(H_1(Y;\mathbb Z)=0\). No infinitude assertion for arbitrary finite groups is made.
