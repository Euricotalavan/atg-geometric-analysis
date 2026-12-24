# The actual three-product local Whitehead parent has an exact marked two-cusp exceptional register

Keep the genuine local crossing pair \(J,\gamma\) of the supplied actual three-product opposite branch, **before** the fixed signed unit surgery \(s\in\{-1,1\}\) on \(J\). Keep its signed unknot phase \(k_0\) and the actual trace \(\tau\in\{1,3\}\) from the marked comparator. Put \(\sigma=s(2-\tau)\), a sign. For actual primitive filled slopes \(a\mu_J+b\lambda_J\) and \(p\mu_\gamma+q\lambda_\gamma\), form
\[
 x=\frac{\sigma a}{b},\qquad y=\frac{\sigma p}{q-k_0p}.
\]
Use \(\infty\) for a zero denominator, and use the separate symbol \(\varnothing\) if that actual cusp is left open. Then the genuine local resulting manifold is nonhyperbolic **exactly** when a nonempty coordinate belongs to
\[
 S=\{\infty,0,1,2,3,4\},
\]
or its two nonempty coordinates, as an unordered pair retaining multiplicity, belong to
\[
 \{(-2,-2),\,(-1,-4),\,(-1,-3),\,(-1,-2),\,(-1,-1),
          (4/3,5),\,(3/2,5),\,(5/2,7/2)\}.
\]
This test includes every genuine partial filling, and is in the old local cusp coordinates, not an independently chosen cusp basis.

In particular, on the actual fixed \(J\)-unit line, the trace-three opposite knot exterior has a hyperbolic result at every genuine ring slope except the ten actual slopes
\[
 q-k_0p=0,\quad p=0,\quad
 |q-k_0p|=1,\quad 1\le |p|\le4
\]
(where the last two conditions are taken together). In the trace-one branch every filling on that line is nonhyperbolic. The result does not identify the original-side outside \(Z\), the original actual \(\gamma\)-exterior, or the original meridional group.

## 1. Fix the orientation sign by the actual unit partial, not by an unmarked isometry

The [actual local Whitehead-pair theorem, §§1–3](poincare-r03-the-actual-three-product-local-crossing-pair-has-a-whitehead-link-exterior-with-a-genuine-cusp-shear.md) identifies the genuine local pair, after its actual ring unknot phase \(k_0\), with the ordinary Whitehead link or its mirror as an ambient marked pair in known \(S^3\). Its real oriented canonical knot peripheral pairs are carried, up to common signs at the individual cusps, by the displayed integral inverse shear
\[
 (\mu_J,\lambda_J)\mapsto(\bar\mu_J,\bar\lambda_J),\qquad
 (\mu_\gamma,\lambda_\gamma)\mapsto
 (\bar\mu_\gamma-k_0\bar\lambda_\gamma,\bar\lambda_\gamma).
\]
Use the **second actual link in Figure 2** of [Martelli–Petronio–Roukema, physical p. 5](https://arxiv.org/pdf/1109.0903#page=5) as the comparison Whitehead link, with exterior \(M_2\). These are the ordinary surgery coefficients in the known ambient sphere, not the inherited coordinates on the three-chain link: their actual diagrammatic blow-down from \(M_3(-1,\alpha_2,\alpha_3)\) gives \(M_2(\alpha_2+1,\alpha_3+1)\), as expressly recorded in [§3.4, physical p. 29](https://arxiv.org/pdf/1109.0903#page=29). Compare their standard oriented knot meridian-longitude convention, [physical p. 10](https://arxiv.org/pdf/1109.0903#page=10), and their use of that actual slope convention before the diagrammatic blow-down, [physical pp. 13–14](https://arxiv.org/pdf/1109.0903#page=13). In particular we do not use \((\alpha_2,\alpha_3)\) of the precursor link as the Whitehead basis. Their equation (7) explicitly exchanges the two genuine \(M_2\) components without changing the slope values, so their ordering is immaterial.

For an ambient orientation-preserving marked pair map to this comparison diagram, the two rational coefficients after the displayed physical shear are unchanged. If the actual pair is its mirror, an ambient orientation-reversing marked pair map negates **both** those coefficients. Indeed an orientation reversal changes the sign of the positive-linking meridian relative to the oriented preferred parallel, whereas reorienting the knot reverses both oriented basis elements. This leaves only one common sign \(\sigma_0\) on the two rational coefficients. No independently adjustable signs or longitude shifts remain, because it is an ambient map of actual pairs in the known sphere at phase \(k_0\).

To determine \(\sigma_0\) from the supplied chart, use the genuine partial along its actual \(J\)-unit \(s\), leaving the actual ring open. This is exactly the once-punctured torus bundle exterior of the marked comparator, [§1](poincare-r03-the-actual-three-product-opposite-is-a-marked-reciprocal-trefoil-or-figure-eight-line-with-a-unique-local-unknot-twist.md#1-actual-fibred-exterior-and-the-transported-preferred-slope). The identification of the actual ring on the old local comparison with the opposite knot comes from the true handle and collar comparison there, not just from the closed surgery types. The genuine partial is trefoil for \(\tau=1\) and figure-eight for \(\tau=3\). The former is not hyperbolic and the latter is hyperbolic. In the \(M_2\) convention, [MPR §3.3, physical pp. 25–27](https://arxiv.org/pdf/1109.0903#page=25) identifies \(M_2(-1)\) with the figure-eight exterior and \(+1\) as a genuine exceptional single filling by Theorem 3.1. Therefore \(\sigma_0s=1\) in trace one and \(\sigma_0s=-1\) in trace three. This forces the stated sign \(\sigma=\sigma_0=s(2-\tau)\).

## 2. Expand the actual exceptional list and pull it back by the true slope lattice

In the uncompressed marked convention of [MPR §3.3, physical pp. 25–27](https://arxiv.org/pdf/1109.0903#page=25), the twelve isolated single fillings are the elements of \(S\) on either actual cusp. There are fourteen isolated complete fillings in the same convention. Their unordered list is the eight displayed pairs: the two equal pairs contribute one ordering each and the other six two orderings each. The classification proof shows all of these are exceptional and all other isolated candidates are hyperbolic; the subsequent Thm. 3.1 uses additional partial-fill symmetries to shorten them. We use the initial exact coordinates, not that shortened list. As explained in [MPR physical p. 5](https://arxiv.org/pdf/1109.0903#page=5), for these specific exteriors the presence of an exceptional proper sub-filling also forces exceptionality. This proves exactly the stated disjunction, including the empty-entry cases; it does not assert that this implication holds for arbitrary hyperbolic parents.

Both actual peripheral transports are integral unimodular and the mirror sign is common. Accordingly the test pulls back without losing or adding any actual primitive slopes, in precisely the displayed fractions. Specialize now to the true fixed slope \(s\) on \(J\). In trace one \(x=1\in S\), so all further actual fillings are nonhyperbolic. In trace three \(x=-1\notin S\), so \(y\) must belong to \(S\) or to \(\{-1,-2,-3,-4\}\) from the unordered complete pairs. That is exactly \(\{\infty,0,\pm1,\pm2,\pm3,\pm4\}\); if \(y=\infty\) the primitive class satisfies \(q-k_0p=0\), if \(y=0\) it satisfies \(p=0\), and otherwise the denominator is of absolute value one with \(1\le |p|\le4\). The sign \(\sigma\) has no effect on the last symmetric final list. At an actual reciprocal \(\mu_\gamma+k\lambda_\gamma\) the trace-three exceptionality condition is hence exactly \(k\in\{k_0-1,k_0,k_0+1\}\); of these the middle phase is the genuine known \(S^3\) from the old comparator. This supplies the exact geometric marking of the local line, without any converse from general opposite or original groups to the existence of the chart.
