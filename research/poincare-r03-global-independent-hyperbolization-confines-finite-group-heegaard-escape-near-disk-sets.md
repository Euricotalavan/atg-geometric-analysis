# Independent hyperbolization bounds place finite-group Heegaard escape near an original disk set

Fix \(g\ge2\). Let \(M=H_-\cup_\Sigma H_+\) be a genuine closed oriented Heegaard splitting, \(\Sigma\) of genus \(g\), whose final fundamental group is finite (in particular, possibly trivial). Let \(\mathcal D_\pm\) be its two actual disk sets in the common curve graph. There is a genus-dependent threshold \(R_{\rm HJ}(g)\), not supplied effectively by the cited theorem, such that
\[
                  d_{\mathcal C}(\mathcal D_-,\mathcal D_+)<R_{\rm HJ}(g).
\]
For every actual essential simple \(\gamma\subset\Sigma\) such that \((H_-,\gamma)\) and \((H_+,\gamma)\) are both pared acylindrical, there are also the uniform inequalities
\[
 S_\gamma(\mathcal D_-,\mathcal D_+)<R_{\rm FSV}(g),\qquad
 d_\gamma(\mathcal D_-,\mathcal D_+)<R_{\rm FSV}(g)
\]
in the exact Feller–Sisto–Viaggi conventions below. In particular these inequalities hold for every \(\gamma\) at curve distance at least three from each true disk set. No bound on a geometric opposite-meridian intersection or on \(I_K\) is claimed.

## 1. The independent closed hyperbolization inputs and the genuine marked knot

Use the original statement of [Hamenstädt–Jäckel, *Stability of Einstein metrics and effective hyperbolization in large Hempel distance*, Theorem 5, PDF p. 7](https://arxiv.org/pdf/2206.10438#page=7). It applies to every closed split manifold of fixed genus whose actual Hempel distance is at least \(R_{\rm HJ}(g)\), with no bounded-combinatorics assumption in the final theorem. It constructs a hyperbolic metric without Perelman or Ricci flow. (The sentence immediately following its statement specifically warns that the required Hempel threshold is not effective.) A closed hyperbolic manifold cannot have finite \(\pi_1\): its actual universal cover is \(\mathbb H^3\), which could not be a finite-sheeted cover of a compact manifold. This proves the first bound without a closed sphere-recognition theorem.

For the second, use [Feller–Sisto–Viaggi, *Effective hyperbolization and length bounds for Heegaard splittings*, Theorem 2, author PDF p. 3](https://pagine.dm.unipi.it/~a058753/EffHypLenBnd-FellerSistoViaggi.pdf#page=3). Keep their annular disk-set coefficient \(d_\gamma\) and their nonannular sum
\[
 S_\gamma=1+\sum_{W\in\mathcal Y_\gamma}
                   \bigl[\!\bigl[d_W(\mathcal D_-,\mathcal D_+)\bigr]\!\bigr]_K,\qquad
 \bigl[\!\bigl[x\bigr]\!\bigr]_K=\begin{cases}x&x>K,\\0&x\le K,\end{cases}
\]
where \(\mathcal Y_\gamma\) is the set of their essential nonannular subsurfaces with the actual class of \(\gamma\) on the boundary. These are the source's projection coefficients, not maxima over freely chosen disk representatives in a longer gluing presentation, nor the original Hempel distance. The theorem permits separating or nonseparating \(\gamma\); it requires the two genuine pared pairs. If either coefficient is at least the stated genus-wise \(R_{\rm FSV}\), it constructs a hyperbolic metric on \(M\) itself by Haken hyperbolization of the drilled exterior of the actual knot \(\gamma\), followed by ordinary filling on that actual meridian. It does not appeal to closed geometrization. The same finite-group obstruction therefore excludes either threshold. Although the paper supplies a quantitative coarse geometric length estimate, we do not assign a numerical or a certified computable value to its genus-dependent threshold or coarse constants.

There is also a geometric restriction with an explicit numerical bound once both pared hypotheses hold. By the cited [FSV drilling and filling proof, §§2.1–2.2](https://pagine.dm.unipi.it/~a058753/EffHypLenBnd-FellerSistoViaggi.pdf#page=5), the actual drilled exterior is finite-volume hyperbolic. On its true cusp let \(\mu_\gamma\) be the meridian of the physical drilled knot, i.e. the slope that restores the original \(M\). If its normalized length were at least \(7.823\), the universal filling theorem in that reference would again give hyperbolicity of this actual \(M\). Thus its normalized length is strictly less than \(7.823\). Neither a surface framing nor a preferred longitude is substituted for the restorative meridian.

## 2. A precise remaining near-disk locus

The cited [FSV pared-acylindricity lemma](https://www.cambridge.org/core/journals/compositio-mathematica/article/uniform-models-and-short-curves-for-random-3manifolds/08BED370D27937EADC9B1B5DDA187A2B#secA), Lemma 2.5(ii), applies separately to each actual bank when \(d_{\mathcal C}(\gamma,\mathcal D_\pm)\ge3\). In particular, for a finite-group output, any essential curve with \(d_\gamma\ge R_{\rm FSV}\) or \(S_\gamma\ge R_{\rm FSV}\) must fail pared acylindricity on some bank and be within distance two of at least one true disk set. More explicitly, if one of the source's nonannular summands from a proper \(W\) exceeds both \(K\) and \(R_{\rm FSV}\), then every essential boundary component of \(W\) is within distance two of one of the two actual disk sets (the bank may vary with the component). Indeed that same summand contributes to each associated \(S_\gamma\), so no boundary component can be pared acylindrical on both actual banks. The assertion also includes large annular coefficients without any nonannular summand.

This confines a possible divergent simply connected high-distance sequence to bounded Hempel distance, with all large boundary coefficients certified only near a disk set and failing at least one actual pared hypothesis. It neither controls accumulation of bounded subsurface coefficients over many different domains nor controls large coefficients in the nonpared near-disk region. In particular it offers no implication from bounded Hempel distance to a bound on \(W_A(B)\), on an actual opposite disk intersection, or on the optimized common-kernel ratio.
