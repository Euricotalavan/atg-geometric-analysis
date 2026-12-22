# Absorbing the actual winding-three torus into an old-cuff interval bundle

In the [actual winding-three decomposition](R234-hexagon-conjugacy-actual-exterior-torus-and-two-hit-disk.md), use the [literal old-cuff window](R296-marked-turn-literal-old-annulus-and-root-free-cuff.md) on either exterior handlebody \(H\). Write this actual oriented interval bundle as \(S\to Q\), with horizontal surface \(F_h\subset C\) and the actual old attaching annulus \(A_H\) as the vertical annulus over a boundary component \(B\subset\partial Q\). Each other vertical annulus is an actual proper frontier annulus in \(H\). The other exterior handlebody is \(H'\), and \(A'\) is its original annulus adjoining \(W\). Put
\[
                      X=S\cup_{A_H}W,\qquad R=X\cap H'=F_h\cup_{\partial A'} A'.
\]

Then **the actual opposite face \(R\) is connected and \(\pi_1\)-injective in \(X\)**, for either orientation of the base and regardless of the number of base boundary components. If \(Q\) has at least two boundary components, \(X\) is an actual handlebody of the same genus as \(S\). Other vertical annuli of \(S\) are unchanged in the re-cut. There is no claim that \(R\) compresses or is incompressible in \(H'\), that a least-genus splitting necessarily drops, or that triviality of the original group follows.

## 1. Actual registration and the rank after absorption

Choose points on the two cuffs of the actual \(A_H\), a true fibre \(\rho_H\) of \(A_H\) between them, and any true span \(\rho'\) of \(A'\) joining those same points, both directed from \(p_0\) to \(p_1\). The curves \((d,\tau)\) on the actual \(\partial W\), with \(\tau=\rho'\rho_H^{-1}\) based at \(p_0\), form a torus basis: their two slope generators cross once by unfolding the two annuli. Write the corresponding images in \(\pi_1 W=\langle w\rangle\) as \(d=w^3\) (orient \(w\)) and \(\tau=w^\ell\). Boundary surjectivity gives \(\gcd(\ell,3)=1\); in particular the actual transverse span is not a multiple of \(3\) in \(W\). Put \(L=\pi_1 S=\pi_1Q\). The boundary \(B\) is nontrivial in \(L\), as the actual compact surface \(Q\) has negative Euler characteristic. Hence the actual amalgam is
\[
              \pi_1 X=L*_{d=w^3}\langle w\rangle.
\]
Here associated \(d\) means the true old cuff in \(S\), not a new slope reselected after the re-cut.

If \(Q\) has another boundary, choose a simple proper base arc from \(B\) to that boundary component. Its inverse image is a genuine meridian rectangle in the interval-bundle handlebody \(S\) whose boundary hits \(d\) exactly once. (It is essential already by this algebraic intersection.) Thus \(d\) is geometrically primitive in \(S\). A collar of that dual disk and of the cuff isolates a solid-torus summand of \(S\) having the actual \(A_H\) longitudinal, with the complement attached along one disk. Attaching this summand to the genuine \(W\) along \(A_H\) just extends a boundary collar of \(W\): a solid torus with a specified longitudinal annulus is an annulus times an interval with that annulus as one face. Reattaching the complementary summand at its spot shows \(X\) is the actual same-genus handlebody, not just a manifold with a free fundamental group. With a sole base boundary this conclusion is not asserted.

## 2. Orientable base: two actual sheets and a true amalgam

If \(Q\) is orientable, \(S\) is a product. The surface \(R\) has two copies of \(Q\) joined by the actual annulus \(A'\) at their copies of \(B\). Its group is \(L*_{\langle d\rangle}L\). Under the actual basing via \(\rho'\) the two copies map to \(L\) and \(w^\ell L w^{-\ell}\) in \(\pi_1 X\): basing the top copy instead along \(\rho_H\) identifies it literally with the first by the product, and the difference of spans maps to \(w^\ell\) in \(W\). In the amalgam, the edge subgroup of \(\langle w\rangle\) is \(\langle w^3\rangle\) and \(w^\ell\) is outside it. An alternating reduced word in the two sheet groups, after expanding the conjugated sheet, is therefore reduced in \(L*_{\langle d\rangle}\langle w\rangle\). Indeed every interior \(L\)-letter is outside \(\langle d\rangle\) and the interleaved \(\langle w\rangle\)-letters are \(w^{\pm\ell}\notin\langle w^3\rangle\). A word in just the edge group also remains nontrivial by the ordinary amalgam theorem. This proves injectivity.

## 3. Nonorientable base: two signs plus true boundary pinches

If \(Q\) is nonorientable, \(F_h\) is its connected orientation double cover. Its group, based at \(p_0\), injects as \(L_+=\ker(\epsilon:L\to\mathbf Z/2)\). Take a path \(\eta\) on \(F_h\) from \(p_0\) to \(p_1\). The old genuine span \(\rho_H\) based by \(\eta\) reads \(a=\rho_H\eta^{-1}\in L\) with \(\epsilon(a)=1\), since its projected loop joins the two orientation-sheet lifts of a single point after fibre collapse. In \(L\) it conjugates the based other cuff \(d_-\in L_+\) to \(d\). The surface \(R\), formed by attaching \(A'\) to those two actual cuffs of \(F_h\), has the exact HNN group
\[
             \langle L_+,z\mid z d_- z^{-1}=d\rangle,
             \qquad z=\rho'\eta^{-1}\longmapsto w^\ell a .
\]
Thus the two actual relative spans, not only their homology, determine the map.

Expand a Britton-reduced word using \(z=w^\ell a\) and \(z^{-1}=a^{-1}w^{-\ell}\). Between successive \(w\)-factor letters, if the stable letters have opposite signs the respective \(L\)-element is \(a k a^{-1}\) or \(k\), \(k\in L_+\). It lies in \(\langle d\rangle\) precisely when there was the prohibited pinch \(k\in\langle d_-\rangle\) or \(k\in\langle d\rangle\), respectively. If the signs agree, the respective element is \(a k\) or \(k a^{-1}\), both orientation-odd and hence outside \(\langle d\rangle\). Therefore the word with any stable letters remains reduced in the actual amalgam \(L*_{d=w^3}\langle w\rangle\); the end \(L\)-words can be absorbed but cannot remove the extremal outside-edge \(w\)-letters. A word without stable letters remains nontrivial by the injection of \(L\). This proves the other orientation and does not invoke auxiliary hyperbolicity or a hypothetical nontrivial filling.
