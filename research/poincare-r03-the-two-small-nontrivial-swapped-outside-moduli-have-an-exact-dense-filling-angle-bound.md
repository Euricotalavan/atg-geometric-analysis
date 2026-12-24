# The two small nontrivial swapped outside moduli have an exact dense filling angle bound

Keep a genuine switched \(P(3,2)\) chart of the original and the genuine preferred basis \((\mu,\lambda)\) of its actual \(\gamma\)-exterior. Suppose \(N=|1-4D|/3\) is \(3\) or \(5\), i.e. \(D=-2\) or \(4\). Every primitive actual slope \(p\mu+q\lambda\) with \(|p|\ge7\) has a dense \(SU(2)\) filled character. More precisely, put \(P=|p|\) and
\[
 L_0=2\arcsin\sqrt{3/8},\qquad
 e(P)=
 \begin{cases}
   \mathbf1_{P\equiv2\bmod4},&P\text{ even},\\[2pt]
   \mathbf1_{3\mid P}+\mathbf1_{5\mid P},&P\text{ odd}.
 \end{cases}
\]
For \(|p|\ge7\) the number of such conjugacy classes is at least
\[
          \max\{1,\lfloor PL_0/(2\pi)\rfloor-e(P)\}.
\]
This leaves \(N=1\) and \(|p|=2,\dots,6\) in the specified small-modulus cases undecided here. There is no assertion about unit numerators or the meridional original.

## 1. Actual quaternion interval and the only finite angles

The [real opposite cap adapter](poincare-r03-the-actual-opposite-zero-supplies-the-inside-sector-and-excludes-its-identity-return.md) supplies an actual odd inside representation with \(a\) a half-turn and \(\kappa=1\), without a parity condition. Use its four genuine inside \(T_*\)-closures and the same actual quaternion frames \(H_i\) as in the [four-closure theorem, §§1–2](poincare-r03-four-actual-inside-closures-give-an-all-nonunit-dense-filling-register-without-alexander-parity.md). For the actual equatorial plane of the sleeve, the four squared projection norms \(p_i^2\) sum to two. Choose one closure with \(p_i\ge1/\sqrt2\) and keep it fixed. Attach the genuine outside order-\(2N\) dihedral character with \(v=0\), actual \(\ell\) a rotation of angle \(\pi-\pi/N\), and same actual sleeve half-turn. This is legitimate for either actual odd \(N\), since \((N-1)/2\) is coprime to \(N\). Along the true bend the scalar center is \(S a_i\) and amplitude \(C p_i\) with \(S=\sin(\pi/(2N))\), \(C=\cos(\pi/(2N))\), \(|a_i|\le1\). Thus the amplitude is at least \(\sqrt{3/8}\) and the center in absolute value is at most \(1/2\). By the actual exterior meridional sign character, reflecting the scalar interval through zero is also permitted while keeping the true binary longitude \(-I\). The two intervals overlap at zero and their union contains \([-\sqrt{3/8},\sqrt{3/8}]\). Hence the available genuine eigenangles contain
\[
        I_0=[\arccos\sqrt{3/8},\,\pi-\arccos\sqrt{3/8}],
\]
of length \(L_0\).

Each preferred-zero bend remains odd. It cannot have finite cyclic or dihedral closure or any proper infinite closure: the axis-normalizer component character factors through the actual \(H_1\), vanishes on the true seam, and would make that odd seam cyclic instead of Klein four. Its full image cannot be \(A_4\), which has no dihedral subgroup of order six or ten (order six would be index two in \(A_4\), whose abelianization is \(C_3\); order ten does not divide twelve). The [genuine three-seam octahedral veto](poincare-r03-the-actual-original-swapped-zero-has-no-octahedral-odd-character.md) rules out \(S_4\). Thus any nondense bend has full \(A_5\) image. Its actual inverse core has projective order \(1,2,3,\) or \(5\). The finite **binary** meridian eigenangles in \(I_0\) therefore are contained in
\[
              \{\pi/3,\ 2\pi/5,\ \pi/2,\ 3\pi/5,\ 2\pi/3\}.
\]
Indeed the sign choices reflect the list across \(\pi/2\), and the only other angles of those possible projective orders would be \(0,\pi,\pi/5,4\pi/5\), all outside \(I_0\); for the fifths this follows from \(\cos(\pi/5)>\sqrt{3/8}\). The displayed finite angle list, rather than a count of parameters of the bend, avoids double counting the two sign choices or assuming that one scalar is attained only once.

## 2. Exact arithmetic of the genuine slope and the small numerators in scope

The lift and slope relation are the same as in the [actual original binary interval proof](poincare-r03-an-actual-core-motion-interval-forces-linearly-many-dense-characters-at-large-numerators.md#2-give-the-genuine-slope-relation-then-count-distinct-meridian-traces). On the true exterior the longitude is \(-I\) by oddness and both signs of the actual meridian scalar are available. With \(p=P>0\) after reversing both signs of the slope if needed, the equation is exactly \(P\alpha+q\pi\in2\pi\mathbb Z\); its true interval count before omissions is at least \(\lfloor PL_0/(2\pi)\rfloor\).

If \(P\) is even, primitivity makes \(q\) odd. Neither of the thirds can pass the equation: it would require \(3\mid P\), in which case \(P/3\) and \(2P/3\) are even. Neither fifth passes for the same reason with \(5\mid P\). The half angle passes only if \(P/2\) is odd. If \(P\) is odd the half angle never occurs. Thirds require \(3\mid P\), with at most one of the two complementary angles satisfying the required parity; fifths require \(5\mid P\), again with at most one. Thus at most the stated \(e(P)\) distinct angles must be discarded. For any retained angle some actual realizing bend is dense, since no finite value realizes that eigenangle; its lift is dense in the binary group and remains so after the true relator is imposed. Distinct angles give distinct traces on the image of the true meridian.

Since \(\sin(\pi/5)=\sqrt{(5-\sqrt5)/8}<\sqrt{3/8}\), \(L_0>2\pi/5\). Thus \(P\ge10\) gives at least \(\lfloor P/5\rfloor-e(P)\ge1\): the only case with \(e(P)=2\) is an odd multiple of fifteen, for which \(P\ge15\). For \(P=7\), use \(\alpha=k\pi/7\) with \(k=3\) or \(4\) of the correct parity; either is in \([\pi/3,2\pi/3]\subset I_0\) and has denominator seven. For \(P=8\), \(q\) is odd and \(k=3\) in \(\alpha=k\pi/8\) works and has denominator eight. For \(P=9\), use \(k=4\) or \(5\) of the correct parity in \(\alpha=k\pi/9\); both have denominator nine. None of these angles can be finite. This proves the claimed \(|p|\ge7\) range independently of any exact finite-candidate census in the originally meridional chart.
