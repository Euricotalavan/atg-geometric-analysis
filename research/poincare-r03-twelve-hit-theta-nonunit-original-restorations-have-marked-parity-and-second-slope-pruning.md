# Without an original norm-one slope, the theta chart has a smaller genuine second-slope roster

Use the actual twelve-hit theta–theta chart in a simply connected original manifold, with the full marked four-port restoration, and assume **none** of the four specified original slopes has Eisenstein norm one. Apply the [true first-slope normalization](poincare-r03-twelve-hit-theta-exterior-has-three-true-short-restoration-normal-forms.md); using its genuine Eisenstein unit when needed, the first actual port is \(U\) with \(xy^2\) or \(x^3y\). Using the exact [sharp common-systole second-slope rosters](poincare-r03-twelve-hit-theta-hyperbolic-partial-fills-have-sharp-simultaneous-cusp-packing-and-next-slope-rosters.md), one of the three remaining **actual** slopes belongs to the following list, in the true signed bases \((u,-v),(q,-p),(r,s)\). A row \((m,n)\) is taken modulo simultaneous sign; all displayed values already have \(n>0\).

* After \(xy^2\), a genuine additional whole-exterior reflection can be used once, carrying the other specified slopes along. The surviving second-label representatives are
\[
 \begin{array}{c|l}
 V&(-2,1),\ (1,1),\ (-3,2)\\
 W&(-3,1),\ (-2,1),\ (-2,3)\\
 W'&(-4,1),\ (-3,1),\ (2,1).
 \end{array}
\]
* After \(x^3y\), the surviving \(V,W'\) second-label lists each have \(n=1:m\in\{-3,-2,1,2\}\), \(n=2:m\in\{-3,-1,1\}\), and \(n=3:m\in\{-2,-1\}\). For \(W\), the respective rows are \(\{-3,1\}\), \(\{-3,-1,1\}\), and \(\{-1\}\).

These are necessary candidate sets for a second true restoration, not an assertion that each listed branch occurs or that any two-port completion is recognized.

## 1. Actual abelian rows and primitive norms

In the indicated four torus groups, the signed chart words of the [actual theta classification](poincare-r03-genus-two-twelve-hit-separating-filling-pairs-have-two-actual-four-cusp-charts.md), §2, give the following integral homology rows in basis \(x,y,u,v\):
\[
 q=(1,2,2,2),\quad -p=(-1,1,2,0),\quad r=(0,2,2,1),\quad s=(-2,0,1,-1).
\]
There is no other abelian relation in this actual chart until the specified fillings: the true \(b\)-relation has matched exponent sums. After filling the first actual \(xy^2\), eliminate \(x=-2y\). The signed \(W\)-row \(m q-n p\) (using \(q,-p\)) is then \(3n y+2(m+n)u+2m v\). If it vanishes modulo two, the three actual remaining rows cannot span the rank-three group over \(\mathbb F_2\). Hence the true \(W\)-descriptor must have \(n\) odd, whether the next selected port is \(W\) or not. Also \(V,W\) both lie in the plane spanned by \(u,v\) modulo three, so the actual \(W'\)-row must have nonzero \(y\)-coefficient \(2m+4n\), equivalently \(2m+n\ne0\) modulo three. After filling the actual \(x^3y\), eliminate \(y=-3x\); the actual signed \(W\)-row has mod-two class \(m x\), so now \(m\) must be odd. These are necessary because the originally restored manifold has zero first homology.

The [original Eisenstein parabolic markings](poincare-r03-twelve-hit-theta-exterior-has-ten-exact-ideal-tetrahedra-with-marked-peripheral-paths.md), §2, show that the ratio of second to first translation in each of the bases \((u,-v),(q,-p),(r,s)\) has modulus one and real part \(1/2\). Thus the original Eisenstein norm of a primitive vector in these signed bases is exactly \(m^2+n^2+mn\). Dropping every norm-one vector therefore drops, modulo overall sign, precisely \((1,0),(0,1),(-1,1)\). Start with the [exact second-slope roster](poincare-r03-twelve-hit-theta-hyperbolic-partial-fills-have-sharp-simultaneous-cusp-packing-and-next-slope-rosters.md), remove those vectors, and apply the above filters on each appropriately marked port. This gives the stated nine, six, nine vectors after \(x^3y\). The surviving rows after \(xy^2\), prior to reflection, are
\[
\begin{array}{c|ccc}
&n=1&n=2&n=3\\\hline
V&-2,1&-3,-1&-2\\
W&-3,-2,1,2&\varnothing&-2,-1\\
W'&-4,-3,2&-3&-4,-2 .
\end{array}
\]
This is a condition on actual original slopes, not a replacement using their ambient homology classes.

## 2. The genuine reflection and its remaining marked action

The standard complex conjugation is the whole-exterior isometry of the actual \(\Gamma_1((I))\) chart, \(I=2\pi,\ \pi=2+\omega\), verified in the first-slope normalization theorem (the ideal \((\bar\pi)\) is \((\pi)\)). It sends the \(U\)-translation \(1+2\omega\) to its negative, so it extends over the chosen actual unoriented \(xy^2\) filling. Its simultaneous action on the three actual signed bases is
\[
             V:(m,n)\mapsto(n,m),\qquad
             W:(m,n)\mapsto(-m-n,n),\qquad
             W':(m,n)\mapsto(-m,m+n).
\]
At \(V\) use the actual parabolics \(L_I,L_{\omega I}\), together with \(\bar I=-\omega I\), so \(u\mapsto-v\) and \(-v\mapsto u\). At \(W\) the upper normalization \(P_W=L_2\) is real, and the true signed translation pair \((-1-2\omega,1-\omega)\) conjugates to (minus the first, second minus first). At \(W'\) use \(P_{W'}=L_\pi\). The actual element
\[
            G=\begin{pmatrix}1&-1\\I&1-I\end{pmatrix}\in\Gamma_1((I))
\]
sends the first column \((1,\bar\pi)^T\) of \(\overline{P_{W'}}\) to \(\omega(1,\pi)^T\), so \(P_{W'}^{-1}G\overline{P_{W'}}\) multiplies upper translations by \(\omega^2\). Coupled with complex conjugation this sends the true pair \((2,-2\omega)\) to \((-2-2\omega,-2\omega)\), giving the \(W'\) action shown. All four ports are simultaneously moved by this same isometry; the deck alignments do not change their slopes independently. Acting on the above finite rows and renormalizing the overall sign when necessary gives exactly the three stated orbits per port.

For completeness, these are all possibilities from the **whole retained parent** while fixing the selected cusp and first slope. Any orientation-preserving parent isometry fixing the true \(U\) cusp lifts, after an actual deck adjustment, to \(z\mapsto\epsilon z+B\) fixing \(\infty\). It normalizes the actual \(\mathcal O\) horospherical lattice, so \(\epsilon\) is a unit. Conjugating the actual \(L_I\) makes the two lift diagonals \(1\pm (B/\epsilon)I\). To be in \(\Gamma_1((I))\) projectively they must both be \(1\) or both be \(-1\) modulo \(I\). The latter is impossible since \(4\notin(I)\); the former forces \(B/\epsilon\in\mathcal O\). Thus the translation is already deck, and the actual six rotations and their conjugate reflections exhaust the \(U\)-stabilizer. For \(xy^2\) the only such linear choices preserving the slope are \(\pm1\) and their conjugate reflections. For \(x^3y\), an anti-linear choice would identify the distinct conjugate prime ideals of \(3+\omega\) and \(3+\bar\omega\), which is impossible. The remaining rotation \(-1\) acts by simultaneous negation on the signed cusp lattices: at \(V\) this is immediate at real center \(0\), and at \(W,W'\) the alignments \(T_1,L_I\) bring the images of \((1,2)\) and \((1,\pi)\) to their old primitive column lines with scalar \(+1,-1\), respectively. Both therefore give multiplier \(-1\) in the upper normalization. Thus \(-1\) does not reduce the unoriented norm-seven candidate rows. This does not rule out new isometries that arise only after the first restoration, and it makes no further claim about simultaneous closed fillings.