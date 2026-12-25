# The other genuine Far character excludes every unwrapped odd-track lens mark of size at least five

Supply the same actual oriented integer surgery \(Y_{\pm pQ}(K)=L\#N\) and actual marked Far lens as in the [wrapped odd-track theorem](poincare-r03-a-supplied-odd-track-far-lens-mark-violates-the-short-binary-register-in-the-wrapped-range.md): \(p=2m\), \(m\) even, \(k\) odd with \(5\le k<m\), \((k,p)=1\), genuine known-unknot denominator \(e=k-m\bmod p\) up to orientation, and actual projected inverse core \(\pm(m+1)\) times its named meridian. The genuine complementary rational homology sphere \(N\) has homology order \(Q\) and supplied framed instanton rank \(Q\), with \((Q,p)=1\). In this note let \(q_0\in(0,m)\) be the positive shortest representative of the two signed inverse residues of \(e\), and assume \(kq_0=m\pm1\).

Then the genuine original has framed instanton rank greater than one. The statement also holds for \(Q=1\), without requiring \(N\) to be a known sphere. In conjunction with the wrapped theorem, **every** supplied actual lens mark of this form with \(5\le k<m\) forces a nontrivial \(SU(2)\) representation of \(Y\). There is no assertion that arbitrary higher-track charts supply these actual marks or that every actual original has infinite group.

## 1. The character is the old meridian's \(kq_0\)-th pure root

Assume rank one. Write \(\theta=\pi/p,\ \gamma=m+1,\ \delta=k^{-1}\bmod p\). The [actual pure torsion and integral rank-minimal complement calculation](poincare-r03-the-actual-marked-lens-sum-torsion-bound-only-needs-a-rank-minimal-rational-homology-sphere-on-the-other-side.md) applies also to \(Q=1\): the true trivial-character complement contributes determinant \(Q\) on its middle handle block. In the old meridian character \(\zeta\), it gives the centered quotient \(B\) and its exact pure magnitude
\[
 |B(\zeta)|=\left|\frac{(1-\zeta)(1-\zeta^{e^{-1}})}
 {(1-\zeta^\gamma)(1-\zeta^\delta)}\right| .
\]
Here \(Q\equiv\pm e^{-1}\bmod p\) from the actual signed linking calculation \(Q\gamma^2e=\pm1\bmod p\), and \(\gamma^2=1,\ e\gamma=k\). Consequently \(Q\ge q_0\). Since \(q_0\) is an odd unit, take the genuine primitive pure root \(\zeta=\exp(2ikq_0\theta)\). Then
\[
    kq_0\equiv m\pm1,\quad
    kq_0 e^{-1}\equiv m+q_0,\quad
    kq_0\gamma\equiv \pm1,\quad kq_0\delta\equiv q_0
                  \pmod {2m},
\]
where the \(m\pm1\) and \(\pm1\) signs agree. Thus the four respective absolute factors are
\[
      2\cos\theta,\quad 2\cos(q_0\theta),\quad
      2\sin\theta,\quad 2\sin(q_0\theta).
\]
In particular
\[
                    |B(\zeta)|=\frac{\cot\theta}{\tan(q_0\theta)}.       \tag{1}
\]
All these angles are strictly between zero and \(\pi/2\). Reference and linking orientation changes affect no absolute factor.

## 2. The nonunit inverse and the order-one comparison

First suppose \(q_0>1\), so \(q_0\ge3,\ Q>1\). Put \(u=q_0\theta\). As \(m\ge kq_0-1\ge5q_0-1\ge14\), one has
\[
    u\le 3\pi/28<\pi/8.
\]
Indeed \(q/(5q-1)\) is decreasing for \(q\ge3\). Convexity of tangent and \(\tan(\pi/8)=\sqrt2-1\) give
\[
        (\pi/u+2)\tan u\ \le\ 10(\sqrt2-1)\ <\ 5.
\]
In contrast \(\cot\theta>5\), using \(\theta\le\pi/28<1/7\), \(\sin\theta\le\theta\), and \(\cos\theta\ge\sqrt3/2>3/4\). Thus (1) is greater than \(p/q_0+2\). This is nonflat, so the other actual binary sequence is a step. The [binary short-register bound](poincare-r03-a-supplied-odd-track-far-lens-mark-violates-the-short-binary-register-in-the-wrapped-range.md#2-the-other-port-gives-a-uniformly-short-far-register) applies before any comparison with \(k\): the support is at most \(\lceil p/Q\rceil+1\le p/q_0+2\) for \(p>Q\), and at most three for \(p\le Q\). Each Far cyclic coefficient has absolute value at most one. This is a contradiction.

If \(q_0=1\), (1) is \(\cot^2(\pi/p)\), with \(p\ge12\). The function \(x\cot x\) decreases strictly on \((0,\pi/2)\), since its derivative has numerator \(\sin x\cos x-x<0\). Hence
\[
       \cot^2(\pi/p)\ \ge\ (p/12)^2\cot^2(\pi/12)
        =(p/12)^2(7+4\sqrt3)>p+1.
\]
For the last inequality, \(7+4\sqrt3>13\) and \((p+1)/p^2\) decreases for \(p>0\). If \(Q>1\), even the unshortened pure norm bound of the actual torsion theorem is \(p-1\); if \(Q=1\), that same theorem gives \(B=D\), with actual alternating Alexander span at most \(p\) and \(|B(\zeta)|\le p+1\). Both contradict (1). The \(Q=1\) step used no recognition of the genuine complementary summand.

Finally the positive shortest signed inverse always has \(0<q_0<m\) because \(e\) is a unit; it is odd. The congruence \(e q_0=\pm1\bmod2m\) gives \(kq_0=a m\pm1\) for an odd integer \(a\ge1\). The case \(a=1\) is proved here; \(a\ge3\) is exactly the wrapped sufficient condition in the preceding theorem. Nonminimal framed rank of the actual integral homology sphere implies a nontrivial \(SU(2)\) representation by the genuine marked torsion theorem's cited Baldwin–Sivek implication.
