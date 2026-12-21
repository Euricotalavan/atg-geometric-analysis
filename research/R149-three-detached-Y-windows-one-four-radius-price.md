# R149. Three prescribed detached Y windows with a single four-radius price

**Theorem.** In the same fixed finite-field scope as [R147c](R147c-retuned-four-X-central-interval-and-bilateral-tails.md) and [R148b](R148b-detached-Y-windows-at-one-fifth.md), take the fixed unit of length and the eight X marks \(X_{\pm1},X_{\pm2},X_{\pm3},X_{\pm4}\). There are disjoint positive-length closed intervals around \(1/10,1/5,9/40\), their negatives, a central interval around \(0\), and complete bilateral rays outside a finite cutoff, whose hyperbolic perpendicular-cross metric with those X marks has one compatible physical spectral price. All the exact R148b \(1/5\) local positions, tangents and chosen jets are unchanged. The central interval can be shrunk and the far cutoff delayed. This is a joint selection, not a claim that an arbitrarily preselected full price extends or that the gaps have been filled.

## 1. Reproducible finite shell data

Use R148b's five actual planar controllers with alternating inward sides (above for odd \(K_i\), below for even). At each indicated \(t=t_*\), prescribe the first auxiliary graph \(y=b-mx+c_1x^2/2\). The other entries \(c_2,c_3,c_4\) give the signed second derivatives of the auxiliary quadratics, each through the actual terminal datum of that controller with its actual tangent. The last two entries specify the *local*, post-tape \(K_1\) second derivative at the incident hit of route \(F_3,F_4\) respectively; every other nonterminal local curvature jet is the one already used in the corresponding auxiliary quadratic. All decimals are exact.

| \(t_*\) | \(b\) | \(m\) | \(c_1\) | \(c_2\) | \(c_3\) | \(c_4\) | \(F_3\) jet | \(F_4\) jet |
|---|---|---|---|---|---|---|---|---|
| \(1/10\) | .040065 | .17788025 | .083409 | −.191345 | .491299 | −.036477 | .1072 | .11055 |
| \(1/5\) | .03999 | .17922 | .10397 | −.17946 | .45359 | −.04230 | .093 | .097 |
| \(9/40\) | .04009356 | .1798194 | .10573485 | −.17527266 | .44719275 | −.03148385 | .0915 | .094825 |

Each knot is constructed by the positive quadratic-to-ray intersections, physical reflection, and unsquared terminal ellipse formula of R148b. Nonnegative support is not inferred from the three rows of parameters. Rather the standalone directed Q54 [script](../experiments/check-r149-three-detached-shells-q54.mjs) (`node experiments/check-r149-three-detached-shells-q54.mjs`) constructs every exact contact and verifies the following jointly:

- Four, four, three, two and one shell contacts in the five actual controller charts, independently at each of the three \(t_*\). All forward arms, including true final outgoing arms, exceed \(.00245\), and all inward incidence expressions exceed \(.01013\).
- The \(84\) ordered origin-shell tests \(N_p\cdot(q-p)\) exceed \(.00000565\). The \(96\) ordered tests between distinct contacts within one shell exceed \(3.103\cdot10^{-13}\). The new \(276\) ordered cross-shell tests exceed \(1.77899\cdot10^{-7}\). The latter count is \(3\cdot2(4^2+4^2+3^2+2^2+1^2)\). Each compares actual points and normals in the **same** unfolded physical chart at the controller in question.
- The common signed ordinate is \(>.00239\) and inward \(x\)-component is \(>.00584\). At all twelve terminal germs the contact's abscissa derivative and the correctly signed tangent-angle derivative exceed \(.02328\).

The exact \(t\)-dependent incident ray throughout is \((-H_j'(t),\sqrt{1-H_j'(t)^2})\), with \(H_j(t)=\operatorname{arcosh}(\cosh j\cosh t)\). As in R148b, differentiate the actual adjacent reflected routes. At the terminal with remaining budget \(D\), earlier contact \(Q\), direction \(e\), forward arm \(\rho\), and inward \(N=Q-F_j+De\), put \(L=N\cdot e,\ M=Q'\cdot Je,\ W=M+\rho\omega,\ C=M+D\omega\). The checked derivatives are \(x'=-N_yW/L\) and \(\gamma=LC/|N|^2\), from the stationarity \(D'=-Q'\cdot e\) and tangent normal identity. In particular these are derivatives of the real terminal branch, not the auxiliary shape through its base point.

## 2. A quantitative common geometric tolerance

All stored finite contact positions have Euclidean norm \(<3\); the specified, unscaled inward normals have norm \(<2\). If both \(p,q\) move by at most \(\delta\) in their own common chart and \(N_p\) by at most \(\delta\), the supporting dot changes by at most \(10\delta+2\delta^2\):
\[
 \big| (\widetilde N_p-N_p)\cdot(q-p)
       +\widetilde N_p\cdot((\widetilde q-q)-(\widetilde p-p))\big|
 \le6\delta+2\delta(2+\delta).
\]
Consequently every support between distinct finite germs persists for \(\delta\le 2\cdot10^{-14}\). For the **cross-cluster and origin-cluster** supports alone, \(\delta\le10^{-8}\) suffices. These are tolerances in actual contact coordinates and actual normal data, not numerical radii in \(t\). Bounds for \(t\)-radii would need uniform estimates on the implicit contact branches. Self-support within a single moving germ is not inferred from this positive margin: it follows from its strict convex or concave curvature.

## 3. One family of controllers and one spectral price

All contact germs at a given stage, from different \(t\)-clusters, are pairwise distinct by the strict supporting dots; hence one can realize each nonterminal local jet by its own correctly curved quadratic graph through its exact finite position and tangent. Ray intersection with such a germ is analytic by strict inward incidence. The actual terminal germs, obtained after all earlier real hits, are analytic and strictly bowed on the correct side by the derivative bounds. Shrink about each cluster point so each branch stays on its indicated local graph, and shrink the central R147c interval if necessary. Within each individual graph convexity or concavity gives its own exact supports. Between germs the checked strict bounds and continuity give every required two-way support. There are finitely many simultaneous branches; no single interpolating curve between knots is needed or claimed.

The R147c tails have ordinate tending to zero, abscissa tending to positive infinity, and their tangents tend uniformly to height zero on the bounded central and shell domains. Every compact local germ keeps strict correct height and a strictly rightward inward normal. Therefore all sufficiently late tail tangents support all compact local germs and conversely. Choose the cutoff later if needed so all inherited optical relay parameters remain on the retained earlier tail arcs. The R147c within-tail and axial data are otherwise unchanged.

For any finite sample, at each controller take **one** convex hull of all required actual contacts of all blocks, each already supported against the entire hull. All crossings occur in the original order: the old ray before any verified inward hit lies strictly outside that hit's supporting half-plane. Every adjacent two-arm sum attains its lower at its actual seam because the convex Euclidean broken-length function has gradient a positive inward normal there. Thus the same finite relative multi-slot planar selections as R147c/R148b price all the adjacent mixed wires jointly with the actual registered relay labels. CAT(0) local-to-global applies to the wires overlapping along their positive pure planar arms, so the intended \(H_j(t)\) is exact. The axial labels and their exact guards are included in the same selections. R147c's two signed copies and fixed-field physical-price compactness over cofinal finite samples yield the stated continuum subsets, with the pure X and pure Y lengths exact as well. This uses no spectral price amalgamation of separately solved clusters.
