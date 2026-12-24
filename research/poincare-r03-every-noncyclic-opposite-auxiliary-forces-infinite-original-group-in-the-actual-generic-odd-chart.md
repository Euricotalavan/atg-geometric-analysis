# Every noncyclic opposite auxiliary forces infinite original group in the actual generic odd chart

Keep an actual generic opposite-lid parent \(P(p,q)\), odd \(p\ge7\), \(2\le q\le p-2\) and \(q,q-1\) units modulo \(p\), and an arbitrary actual integral-homology-sphere cap \(Y=P\cup H\). Let \(X_H\) be its actual opposite auxiliary from the genuine sector filling. **If \(\pi_1(X_H)\) is noncyclic, then \(\pi_1(Y)\) is infinite.** This covers the reducible opposite auxiliary with all prime-factor groups cyclic, including when an actual old sector is an involution. It does not require the old interface to inject, an extending odd action, or any topological identification of a finite original. It leaves cyclic auxiliaries and the nongeneric and small orders open.

## 1. Reduce the missing branch without losing either true sector

The actual four-sector quotient, its old normalization, and the finite homology calculation of the [noncyclic prime-factor test, §1](poincare-r03-an-actual-generic-odd-opposite-lid-cap-with-a-noncyclic-prime-quotient-has-infinite-original-group.md#1-keep-the-actual-four-directed-sectors-and-test-the-genuine-quotient) give an epimorphism
\[
 \pi_1(Y)\ \twoheadrightarrow\
 Q=\big(C_p*B\big)/\langle\!\langle x b x^s d\rangle\!\rangle,
 \qquad s=-q^{-1}\pmod p,\qquad B=\pi_1(X_H).
\]
Here \(b,d\) are the actual two directed opposite cap spans, and they generate the whole \(B\). Its abelianization is finite cyclic, and \(s,1+s\) are units with \(s\ne\pm1\). Use prime decomposition on the actual closed oriented \(X_H\) ([Hatcher, Theorem 1.5, physical PDF p. 8](https://pi.math.cornell.edu/~hatcher/3M/3Mfds.pdf#page=8)). There is no \(S^1\times S^2\) summand since its abelianization is finite. If some prime-factor group is noncyclic, project onto it and apply the cited test with its genuine irreducible prime; this already gives an infinite original. Otherwise all nontrivial factor groups are finite cyclic (discarding factors with trivial group does not require those manifolds to be spheres). If \(B\) is noncyclic, [Grushko's theorem, Lyndon's proof, physical PDF p. 1](https://www.ams.org/proc/1965-016-04/S0002-9939-1965-0178073-2/S0002-9939-1965-0178073-2.pdf#page=1) and two-generation give exactly
\[
                               B=C_m*C_n,\qquad m,n>1 .
\]
Cyclicity of \(B_{\rm ab}\) gives \(\gcd(m,n)=1\). In particular \(B\) is infinite. If neither \(b\) nor \(d\) has order two, the same literal Shwartz–Williams hypotheses checked in §1 of the cited prime-factor test apply to this infinite \(B\) itself and inject \(C_p\) into \(Q\). This uses the group hypotheses of that step, not its later irreducibility hypothesis.

Suppose instead that one actual mark is an involution. If necessary start the sector relation at the other lens letter: cyclic permutation replaces \(x\) by \(x^s\) as generator and \(s\) by \(s^{-1}\), preserving \(1+s\) a unit as well as \(s\ne\pm1\). Thus let \(b\) be the involution. In the following normalization we simultaneously conjugate the whole opposite factor, with both marks carried by that conjugation, or choose a name for a generator of a cyclic factor. There is no independent replacement of either actual sector.

In a free product an involution is conjugate into a factor by the cyclic reduced form. Conjugate \(b\) into \(C_m=\langle a\rangle\) and write \(d=a^i d_0 a^j\), where the reduced \(d_0\) begins and ends in \(C_n\). It is nonempty because \(b,d\) generate both factors. Every nonidentity power of \(d_0\) also begins and ends in \(C_n\): in positive products, either the terminal and initial syllables merge nontrivially, so nothing further cancels across that join, or they are inverse, so peel them as one conjugating syllable and argue by induction on the reduced length. In the latter case the middle starts and ends in the other factor, so its nonidentity powers still join the conjugating syllable without cancellation. Length one is immediate, and negative powers follow by inversion. Thus an alternating product of nontrivial \(C_m\)-letters and nonidentity powers of \(d_0\) has no cancellation at those joins. Since \(\langle C_m,d_0\rangle=B\), a generator of \(C_n\) must be one of these powers: its reduced form consists of just one syllable in \(C_n\), forcing the product to contain one \(d_0\)-block and no \(C_m\)-letters. The factor \(C_n\) is malnormal in the free product by reduced form, so the centralizer of that generator is contained in \(C_n\). As \(d_0\) centralizes its power, \(d_0\) itself lies in \(C_n\) and generates it; write \(d_0=z\).

Conjugating both actual marks by \(a^{-i}\) leaves \(b\) unchanged and makes \(d=zu\) with \(u=a^{i+j}\). If \(u\in\langle b\rangle\), the actual generating pair makes \(B=\langle b,z\rangle\), so \(\langle b\rangle=C_m\). If \(u\notin\langle b\rangle\), every reduced formal word on \(b\) and \(zu\) containing an occurrence of \(zu\) or its inverse retains a nonzero \(C_n\)-syllable after expansion. To check all joins, between equal signs the possible intermediate \(C_m\)-syllables are \(u,ub,u^{-1},bu^{-1}\), none trivial; between opposite signs there must be an intervening \(b\), which gives the \(C_m\)-syllable \(ubu^{-1}=b\) or \(b\). At the first or last syllable multiplying by \(b\) cannot erase a \(C_n\)-syllable. It follows that \(\langle b,zu\rangle\cap C_m=\langle b\rangle\). Since the left group is the whole \(B\), again \(\langle b\rangle=C_m\), impossible in this second case with \(u\) outside it. Hence \(m=2\), \(n\) is odd with \(n\ge3\), and the **actual** pair is simultaneously conjugate either to \(b,z\) or to \(b,bz\) (conjugation by \(b\) exchanges \(b,zb\) with \(b,bz\)).

## 2. Both signed placements retain the original order \(p\) element

For \(d=z\), eliminate \(d\) using the actual sector relation. The quotient becomes
\[
                    \langle x,b\mid x^p=b^2=(x b x^s)^n=1\rangle.
\]
The last word is conjugate to \(x^{1+s}b\). Since \(1+s\) is a unit, this is precisely the triangle presentation on a generator of order \(p\), an involution, and their product of order \(n\). The hyperbolic triangle exists since \(1/p+1/2+1/n<1\) for \(p\ge7,n\ge3\); see [Scott, §1, physical PDF p. 20](https://www.maths.gla.ac.uk/~mpowell/Scott%20-%20Geometries_of_three-manifolds.pdf#page=20). Its rotations give an image where the first generator, hence the actual \(x\), has exact order \(p\).

For \(d=bz\), eliminating \(z\) instead gives exactly
\[
                    \langle x,b\mid x^p=b^2=(x b x^s b)^n=1\rangle.
\]
For the **same** exponent \(s\), put \(\lambda=e^{\pi i/p}\) and take determinant-one matrices
\[
 X=\begin{pmatrix}\lambda&0\\0&\lambda^{-1}\end{pmatrix},\qquad
 B_v=\begin{pmatrix}v&1\\-1-v^2&-v\end{pmatrix}.
\]
They satisfy \(X^p=B_v^2=-I\). Moreover
\[
 \operatorname{tr}(X B_v X^s B_v)
  =v^2(\lambda-\lambda^{-1})(\lambda^s-\lambda^{-s})
                     -(\lambda^{1-s}+\lambda^{s-1}).
\]
Its coefficient of \(v^2\) is nonzero because \(s\) is a unit modulo \(p\). Choose \(v\in\mathbb C\) making this trace \(2\cos(\pi/n)\). The two eigenvalues are distinct and equal to \(e^{\pm\pi i/n}\), so the last actual word has projective order \(n\). These matrices give a genuine projective representation of the displayed quotient, containing the image of \(x\) of exact order \(p\). No discreteness, faithfulness, or order of the whole image is claimed.

In every case a quotient of the actual original group contains an element of order \(p\). If the original group were finite, its integral homology-sphere group would be trivial or binary icosahedral by the [abstract finite-group dichotomy](poincare-r03-the-actual-finite-group-of-an-integral-homology-three-sphere-is-trivial-or-binary-icosahedral.md), not by recognizing the original manifold. No quotient of \(2I\) has an element of odd order \(p\ge7\), since the odd part of the order of a lift must divide the order \(1,3,\) or \(5\) of its image in \(A_5\) (the kernel of \(2I\to A_5\) has order two). This contradicts the exact marked order test and closes the noncyclic branch.
