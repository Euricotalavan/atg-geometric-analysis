# Original-group finite witnesses for an infinite high-norm winding-fourteen phase family

Keep the actual opposite-sign \(0110\) six-hit native reciprocal figure-eight branch, with genuine adjacent marked slopes and the actual \(\pi_1(M)\) presentation in [the based finite phase compiler](poincare-r03-native-figure-eight-direct-fundamental-group-finite-phase-compiler.md), §§1–2. Fix its standard integral figure-eight page basis, with matrix \(F=\bigl(\begin{smallmatrix}2&1\\1&1\end{smallmatrix}\bigr)\). For actual winding \(q=14\), the original group is nontrivial whenever the actual primitive unoriented slope is
\[
                    \pm(5-1320j,-2+660j),\qquad j\in\mathbb Z,
\]
in this marking. Thus these genuine marked phases cannot occur under the simply connected premise. Their \(|\det(x,Fx)|\) are unbounded. This is not an all-slope result.

## 1. Exact direct witnesses with \(J\) nontrivial

Use sequential phase letters \(L:(x,t)\mapsto(x,tx)\), \(R:(x,t)\mapsto(tx,t)\), with \(l=L^{-1},r=R^{-1}\). The word \(\omega=llrr\) gives column basis \(x=(5,-2),t=(-2,1)\). The sequential word \(C=(Lr)^3\) preserves the exact peripheral \(v=[t,x^{-1}]\) and has abelianization \(-I\); it changes the oriented first column to its negative. For reversal of this peripheral while preserving the oriented first column use
\[
                 I:(x,t)\mapsto(t x t^{-1},t^{-1}).
\]
Indeed \([t^{-1},(t x t^{-1})^{-1}]=[x^{-1},t]=v^{-1}\) by free multiplication. The four mark representatives are \(\omega,\omega C,\omega I,\omega CI\).

The [literal signed matrix checker](poincare-r03-native-figure-eight-direct-group-winding-fourteen-infinite-phase-coset-check.js) records 32 small exact independent witnesses in \(\mathrm{PSL}_2(\mathbb F_{11})\), for these four phase choices and the eight products of the signs of adjacent twist \(k=\pm14\), binding section \(n=\pm56\), and return orientation \(\tau=\pm1\). Allowing all signs is conservative; no independence of their occurrence in an actual embedding is asserted. Each receipt lists integral representatives of the initial two page images, stable image \(A\), and resulting \(J\), all determinant one modulo 11. The other initial pair is calculated as the image of \(\operatorname{Ad}_{v_0^{-n}}\phi_0^{-\tau}(X,T)\), with \(\phi_0=(TX^2,TX)\), so the two pairs are evaluated under the **same** page representation. On applying the same literal phase moves to both pairs, the checker evaluates
\[
 A x_+ A^{-1}=x,\quad J=A t_+ A^{-1}t^{-1},\quad H=J^k x,\quad
 A=H^2,\quad J=H^2(H v^{-1})^{-2}.
\]
All are actual \(\mathrm{PSL}_2\) identities checked modulo sign; every recorded \(J\) is **nonidentity**. These are intentional original-group witnesses, not an alternate model in which \(J^q\) is assumed scalar. The small checker only verifies the witnesses and their complete 32-row roster and needs no search or numeric approximations.

## 2. Completion independence and the infinite phase family

First fix the oriented first column and the exact peripheral sign. Any two based phase automorphisms with those data differ by a terminal \(L^j\) and simultaneous conjugation by a power of \(v\). Indeed their relative abelianization has first column \((1,0)\) and determinant \(1\), hence is a shear. After this shear is removed, the rank-two Nielsen kernel is inner and preservation of the exact peripheral leaves only its cyclic centralizer. The based companion change \(t\mapsto t x^j\) transforms upper and lower letters by the same update. It preserves \(v\), and preserves \(J\) exactly whenever the first annular relation holds:
\[
 A(t_+x_+^j)A^{-1}(t x^j)^{-1}=A t_+ A^{-1}t^{-1}.
\]
Hence it preserves every witness above, with the same \(A\). A simultaneous \(v\)-power conjugation conjugates both page pairs by the same element (the based return fixes the peripheral), and conjugating \(A\) as well again preserves the equations. Thus the scope is an actual page slope, not only an arbitrarily pinned companion word.

The finite group has order 660, so \(R^{660j}\) is the identity on **every finite evaluated ordered pair**: it replaces \((x,t)\) by \((t^{660j}x,t)\), and \(t^{660j}=1\) in that group, including for the upper pair. Insert this phase move immediately after \(\omega\), before any \(C\) or \(I\). Each of the 32 witnesses remains valid at the new phase. The genuine integral phase automorphism has first column \((5-1320j,-2+660j)\), of determinant one with its second column \((-2,1)\); hence this is always a primitive slope. Its norm is the absolute value of \(31-25(660j)+5(660j)^2\), which is unbounded. Applying \(C\) covers either actual contour orientation, and \(I\) covers either true peripheral orientation without changing the first abelianized class. Equivalently any phase word acting as the identity on finite evaluated pairs can be inserted at the same point; it is not asserted that all large norm slopes lie in such a phase coset.

The proof uses the real phase and meridian registration of the verified native figure-eight branch. It does not give a norm cutoff, does not treat arbitrary high norm slopes, and makes no general closed recognition assertion.
