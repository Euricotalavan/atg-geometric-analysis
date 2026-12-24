# The actual marked near cable has an honest loop with opposite peripheral-axis monodromies

Keep any of the actual order-\(n\) near cable attachments in a genuine transferred genus-three chart, \(n\ge2\), with the two real torus seams and actual near co-core access of the [marked near cable calculation, §1](poincare-r03-the-actual-arbitrary-order-near-cable-gives-two-far-matching-relators-and-an-exact-fixed-handlebody-power-test.md#1-read-the-old-word-and-eliminate-the-actual-stable-loop). There is one explicit closed loop of honest \(SU(2)\) representations of that actual near block. Both true peripheral pairs stay noncentral, but one axis-orientation cover has trivial monodromy along the loop and the other has nontrivial monodromy. Any closed compatible far-block character lift of this genuine near loop would therefore force a nontrivial honest representation of the actual original by the [true core monodromy criterion](poincare-r03-unequal-actual-peripheral-axis-monodromy-forces-an-honest-original-core-match.md). The assertion here is the near loop only; no such far lift is asserted or derived.

## 1. The genuine port marks and a loop through the central-fibre stratum

In the actual near block \(R_n=H[c_n]\), use exactly the old basis \(b,a\) and the two named port bases from the cited calculation. Its honest group presentation is
\[
 \pi_1(R_n)=\langle b,a\mid[b^n,a]=1\rangle,\qquad
 (f_0,s_0)=(b^n,a),\quad (f_1,s_1)=(b^n,ba^{-1}).
\]
The common fibre has the same actual word in these two bases; the second section is the actual based \(ba^{-1}\), not an arbitrary generator of a boundary group. These are boundary loops based with the real near co-core, even after the allowed physical disk changes in that chart. We will vary the images \(B,A\) of \(b,a\) in the unit quaternions, denoting two perpendicular imaginary axes by \(\mathbf i,\mathbf j\).

Set \(\beta=\pi/n\), \(B_*=e^{\mathbf i\beta}\), and choose \(\alpha_0=\beta/2\) and \(\alpha_1=(\beta+\pi)/2\); thus \(0<\alpha_0<\beta<\alpha_1<\pi\). On the first path, parametrized by \(s\in[0,1]\), keep \(B=B_*\) and choose
\[
 \begin{aligned}
 \alpha(s)&=(1-s)\alpha_0+s\alpha_1,\qquad
 \eta(s)=\varepsilon\sin(\pi s),\quad 0<\varepsilon<\pi/2,\\
 A(s)&=\cos\alpha(s)
       +\bigl(\mathbf i\cos\eta(s)+\mathbf j\sin\eta(s)\bigr)\sin\alpha(s).
 \end{aligned}
\]
Here \(B^n=-I\), so the marked near group relation holds for the whole path. For \(0<s<1\) the \(\mathbf j\)-coordinate of \(A(s)\) is nonzero; at the endpoints \(A(s)=e^{\mathbf i\alpha_0}\) and \(e^{\mathbf i\alpha_1}\), neither equal to \(\pm I\) or \(\pm B_*\). Consequently along the entire path \(A\ne\pm I,\pm B_*\). Its two true sections \(s_0\mapsto A,\ s_1\mapsto B_*A^{-1}\) are thus both noncentral, although the common fibre is central. That statement uses the whole ordered peripheral pair, not just a sign convention for a single trace.

Return from the final point to the initial point on a second path, with parameter \(t\in[0,1]\), by
\[
 A(t)=e^{\mathbf i((1-t)\alpha_1+t\alpha_0)},\qquad
 B(t)=e^{\mathbf i(\beta+\delta\sin(\pi t))},\quad 0<\delta<\pi/n.
\]
These matrices are in the same circle, so they satisfy the actual group relation. For \(0<t<1\), the genuine common fibre \(B(t)^n=e^{\mathbf i(\pi+n\delta\sin(\pi t))}\) is noncentral. Each entire true peripheral pair is therefore noncentral during the return, even at any central value of its section. The endpoint pairs agree with those of the first path in the literal \(b,a\) matrices. This is a closed representation loop in the actual marked near block, and also a closed loop after passing to block characters.

## 2. Exact orientation parities

For the first path use the continuous oriented axes \(\operatorname{Im}(A)/|\operatorname{Im}(A)|\) at \(T_0\) and \(\operatorname{Im}(B_*A^{-1})/|\operatorname{Im}(B_*A^{-1})|\) at \(T_1\), which are defined because those two actual sections never become central. The first starts and ends at \(+\mathbf i\). The second starts at \(+\mathbf i\) since \(\beta-\alpha_0\in(0,\pi)\), and ends at \(-\mathbf i\) since \(\beta-\alpha_1\in(-\pi,0)\). During the return both axis **lines** are the constant line \(\mathbb R\mathbf i\), including at the two endpoints where the noncentral sections still use this line. Continue each lift with its sign at the end of the first path: the first returns with \(+\mathbf i\) while the second returns with \(-\mathbf i\). The axis orientations on representation pairs are exactly the pulled-back orientation choices of the punctured marked torus pillowcase, so this computes their actual sign monodromies on the character loop as well. The central-fibre path and the abelian detour are both used: a path with common fibre globally noncentral could instead orient both lines by that fibre.

Any closed far-block character loop realizing the same two actual peripheral restrictions would make a loop of compatible honest pairs with those unequal monodromies. The true core criterion would then give the asserted nontrivial original representation. In an \(SU(2)\)-cyclic original this particular genuine near loop therefore cannot have such a closed compatible far lift. This does not rule out individual matching boundary restrictions along the loop, a nonclosed lift, or an even iterate lift.