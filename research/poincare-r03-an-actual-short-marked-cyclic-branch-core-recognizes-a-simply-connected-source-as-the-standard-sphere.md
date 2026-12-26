# An actual short marked cyclic branch core recognizes a simply connected source as the standard sphere

**R569 — conditional recognition from a genuine geometric branch core, not generic recognition.** Let \(Y\) be an actual closed oriented simply connected 3-manifold and \(K\subset Y\) an actual knot with complete finite-volume hyperbolic exterior \(X\). Let \(W_m\) be the actual full \(m\)-fold cyclic branched cover, \(m\ge2\). Suppose this actual \(W_m\) is hyperbolic and its **marked branch core** is isotopic to an embedded geodesic \(c_m\) of length \(\ell_m\). If \(Y\) is not the standard sphere, then
\[
        \ell_m>
         \min\left\{0.0996,\ 
                 \frac{2\pi}{\,m(900/131)+16.17\,}\right\}.
\]
In particular, in any actual degree \(2\le m\le6\), a certified \(\ell_m\le0.0996\) forces the actual \(Y\) to be the standard sphere. The bound is on the marked core, not on an unlabelled shortest geodesic. For the actual genus-\(\ge3\) pared separating levels with both individual distance-three guards, the needed geometric core exists in every degree \(m\ge2\) by [the actual integer-order marked cone theorem](poincare-r03-every-actual-nonzero-numerator-cone-filling-of-a-pared-separating-level-has-a-geometric-marked-core-above-order-one.md). This supplies the geometric hypothesis in that chart; it does not supply a short core there.

## Proof

Suppose the actual \(Y\) is not standard. Because its group is trivial, it is both an integral homology sphere with only cyclic \(SU(2)\) images and a finite-group actual meridional cap. The [genuine normalized-meridian theorem](poincare-r03-every-genuine-hyperbolic-knot-in-a-nonstandard-simply-connected-source-has-a-uniformly-short-normalized-meridian.md) therefore gives \(L_X(\mu)^2<900/131\). That theorem applies the actual genus-two Birman–Hilden and Kronheimer–Mrowka recognition in the low-cusp case, and Gabai–Haraway–Meyerhoff–Thurston–Yarmola plus the six-theorem in the remaining case. It does not recognize a general simply connected cap.

Drilling \(c_m\) from the actual hyperbolic \(W_m\) gives, with its true attached meridian, the ordinary connected \(m\)-fold exterior \(X_m\). Indeed \(c_m\) is isotopic to the actual branch cap core, and deleting that core removes exactly the actual meridional cap; the meridian of the drilled component is \(\mu_m\) mapping to \(m\mu\). The genuine complete finite-volume metric on this drilled exterior is the pullback of \(X\) by Mostow–Prasad. There is one cusp, and its true torus has area \(m\) times the original on the lifted horotorus, while its actual slope \(\mu_m\) is \(m\) times the original translation. Thus the normalized squared length of the actual drilling meridian is
\[
                  L_m^2=m L_X(\mu)^2<m(900/131).
\]

If \(\ell_m>0.0996\), the asserted inequality holds immediately. Otherwise [Futer–Purcell–Schleimer, Corollary 6.13(2), physical p. 35](https://arxiv.org/pdf/1907.13502#page=35) applies to this actual single closed embedded geodesic in the complete finite-volume \(W_m\): its individual length is at most \(0.0996\), so the required total length bound \(0.1396\) is automatic. Their lower, not upper, core estimate gives
\[
       \ell_m>\frac{2\pi}{L_m^2+16.17}
                  >\frac{2\pi}{m(900/131)+16.17}.
\]
The two alternatives prove the bound, including the equality case at the cutoff. For \(2\le m\le6\), the second expression is already strictly above \(0.0996\), since \(0.0996(6\cdot900/131+16.17)<2\cdot3.14<2\pi\). This proves the scoped recognition statement by contradiction. ∎