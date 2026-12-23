# Actual recognition at winding at least fifteen in the native figure-eight branch

Retain the genuine opposite-sign \(0110\) six-hit branch with actual \((r,\nu)=(8,0),a=-1\), original simply connected \(M=E(\mu)\), and actual alternate \(Y=E(\lambda)\) of distance \(q=\Delta(\mu,\lambda)\ge2\). By the [actual hyperbolicity and figure-eight marking theorem](poincare-r03-rank-eight-zero-nu-figure-eight-exterior-hyperbolic-and-winding-bound.md), \(E\) is a one-cusped hyperbolic exterior and \(Y\) is the actual \(\pm1/(4q)\)-surgery on the genuine figure-eight knot in \(S^3\), with \(\operatorname{vol}Y<2.03\). Then \(q\ge15\) implies the actual original \(M\) is \(S^3\). Thus an unrecognized case in this **specified** native branch has \(2\le q\le14\). Neither the pared-guts volume estimate nor general closed recognition is used.

## 1. The stronger waist bound and its genuine exceptions

On the actual maximal cusp of \(E\), put \(m=|\mu|\), \(l=|\ell|\) for the true homological longitude, and \(A\) for the area. As in the [previously audited census and maximal-cusp theorem](poincare-native-hyperbolic-alternate-embedded-rosters-systole-and-volume-recognition.md), §§1,3, the pre-Geometrization [Agol 6-Theorem, Theorem 6.2](https://arxiv.org/pdf/math/9906183#page=10) gives \(m\le6\) (only infinite fundamental group for a longer slope is used), and Cao–Meyerhoff Theorem 5.9 gives \(A\ge67/20\), as cited in [Futer–Kalfagianni–Purcell, Theorem 3.4](https://users.monash.edu/~jpurcell/papers/futer-kalfagianni-purcell.pdf#page=18). These are measurements on the actual flat maximal torus.

By [Adams, *Waist size for cusps in hyperbolic 3-manifolds II*, Theorem 10](https://arxiv.org/pdf/1703.01324#page=9), the only orientable hyperbolic manifolds with maximal cusp waist at most \(2^{1/4}\) are the figure-eight exterior, the \(5_2\) exterior, and the Whitehead-link exterior with one \((2,1)\)-filling (the actual census manifold \(\mathtt{m009}\)); they may be taken with either orientation. Waist is the shortest nontrivial flat translation length on the actual maximal cusp, so outside this list \(l>2^{1/4}>19/16\) (the latter strict inequality is \(19^4<2\cdot16^4\)). The first two exceptions are genuine \(S^3\) knot exteriors. On either of their true \(S^3\) meridian-longitude bases any simply connected filling must have slope \(\pm m_0+n l_0\) by its trivial first homology; if \(n\ne0\), its coefficient has absolute value at most \(1\) and [Kronheimer–Mrowka Theorem 1](https://people.math.harvard.edu/~kronheim/hrpthree.pdf#page=1) gives noncyclic fundamental group. Thus the filling is the actual \(S^3\) meridian, regardless of the orientation of the identification. The third exception has \(H_1=\mathbb Z\oplus\mathbb Z/2\): the Whitehead link components have linking zero, so the \((2,1)\) relation in the rank-two meridian homology is twice the filled meridian, also for the mirror. But an actual knot exterior in the homology sphere \(M\) has infinite cyclic \(H_1\). This excludes it. Thus the waist bound applies unless the original already is genuinely recognized.

## 2. Exact cusp quadratic and volume

Since the true alternate is an integral homology sphere, in the actual \((\mu,\ell)\) basis its slope is \(\pm\mu+q\ell\) up to orientation. On the actual flat torus the parallelogram of \(\mu,\ell\) has area \(A\). For \(A_0=67/20\), the Euclidean dot product therefore gives
\[
        |\lambda|^2
          \ge m^2+q^2l^2-2q\sqrt{m^2l^2-A_0^2}.
\]
For \(q\ge15\) and \(l\ge19/16\), the right side is decreasing in the feasible \(m\le6\) at fixed \(l\): its derivative off the endpoint \(ml=A_0\) is \(2m-2qml^2/\sqrt{m^2l^2-A_0^2}<0\), since \(ql>m\). At \(m=6\) it is increasing in \(l\ge19/16\): the derivative is \(2ql(q-36/\sqrt{36l^2-A_0^2})>0\), using \(\sqrt{36(19/16)^2-A_0^2}>6\). Thus its minimum on these enlarged ranges is at \(m=6\), \(l=19/16\). Since \(\sqrt{36(19/16)^2-A_0^2}<63/10\), for \(q\ge15\) it follows that
\[
  |\lambda|^2>36+\frac{361 q^2}{256}-\frac{63 q}{5}
             \ge 36+\frac{361\cdot225}{256}-189
             =\frac{42057}{256}.
\]
The quadratic is increasing for \(q\ge15\). In particular \(|\lambda|>2\pi\); on a slightly shrunken embedded cusp the same strict inequality holds. Apply [FKP Theorem 1.1](https://users.monash.edu/~jpurcell/papers/futer-kalfagianni-purcell.pdf#page=2) to this slope and pass to the maximal-cusp limit. The filled \(Y\) was **already** shown hyperbolic by the actual figure-eight theorem (no general closed hyperbolicity or Geometrization inference is used); the cited volume comparison itself uses the sectional-curvature construction and Boland–Connell–Souto. With \(\pi<22/7\),
\[
  \operatorname{vol}(E)
  <\frac{2.03}{(1-495616/2060793)^{3/2}}<3.07 .
\]
The final rational inequality is certified by
\[
 307^2(2060793-495616)^3-203^2\,(2060793)^3
       =724822128887645296304>0 .
\]
The already independently audited 14-row small-volume and genuine short-filling recognition of the [census theorem](poincare-native-hyperbolic-alternate-embedded-rosters-systole-and-volume-recognition.md), §3, now gives physical \(S^3\) for the original simply connected filling: the census contains only already-hyperbolic exteriors, the short slopes are geometrically certified or topologically identified by the actual normal-surface/Seifert table, and the longer slopes have infinite group. No conclusion on the small finite range, or on chart availability, follows here.