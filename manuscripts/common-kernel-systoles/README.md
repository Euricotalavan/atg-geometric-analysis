# Common-kernel systoles and weak reduction of Heegaard splittings

[Read the paper (PDF)](common-kernel-systoles.pdf) · [LaTeX source](common-kernel-systoles.tex) · [Trace check](check_balanced_seams.py)

**Anonymous manuscript in low-dimensional topology, twelve pages.** Take a shortest noncontractible geodesic in the surface cover corresponding to loops that contract in both handlebodies. Count unordered pairs of distinct parameter values that meet after projection. A triple point counts as three pairs.

## Results and scope

- Theorem 1.1 applies to any closed orientable Heegaard splitting of genus at least two and any hyperbolic metric on its surface. One or two crossing pairs are impossible. Zero pairs give a common disk boundary. At three pairs a small neighborhood of the projection contains a common disk boundary or disjoint disk boundaries on opposite sides. Every strongly irreducible splitting therefore requires at least four pairs.
- Theorem 1.2 proves the converse after varying the metric. Weak reducibility is equivalent to the existence of a metric with a projected systole having at most three pairs. The minimum over metrics and systoles is zero for reducible splittings and three for weakly reducible splittings without a common meridian.
- Corollary 1.3 adds simple connectivity of the three-manifold. Under the crossing bound a reducing sphere gives two capped manifolds with lower-genus splittings. The converse starts from a weak reduction. It does not obtain the crossing bound from simple connectivity alone or give an independent proof of the Poincaré conjecture.
- Theorem 1.4 characterizes distance at most two by the existence of a hyperbolic metric with a nonfilling projection. One can then arrange that every systole projects to a nonfilling curve. At distance at least three every projection has at least $\max\{2g+2,2g+\rho,4\rho\}$ crossing pairs, where $\rho$ is the minimum number of generators of the fundamental group of the three-manifold. In particular a four-pair systole on a strongly irreducible splitting forces distance exactly two.
- Proposition 5.1 classifies the eight nonzero entries possible at four crossing pairs under the signed matrix identities. This matrix classification alone does not give weak reduction at that size. The separate [R198](../../research/R198-genus-two-four-double-crossings-positive-genus-carrier.md) and [R199](../../research/R199-genus-two-eight-support-planar-carrier.md) notes treat the simply connected genus-two case.

## Proof and supporting material

The paper extends the [cover argument](../../research/R192-common-kernel-systole-and-signed-intersections.md) by using the image of the splitting homomorphism as deck group and extending the signed matrix by zero to the full product. This removes simple connectivity from the crossing criterion. Section 3 gives a direct proof using nested circles and a planar theta graph. Figure 1 illustrates both constructions.

Section 4 supplies a converse by shrinking all cuffs of a compatible pants decomposition. The Loop Theorem identifies the common kernel on each relevant pair of pants with its commutator subgroup. Lemma 4.1 compares traces of all cyclically reduced, homologically trivial seam words. In the cusp limit the six-letter words have absolute trace 18 and every longer balanced word has trace at least 19. Monotonicity of the entries gives a lower bound for longer words, and continuity keeps the six-letter traces below 19 for sufficiently short cuffs. Figure 2 draws the geodesic as two triangles joined at their seam midpoints.

Section 6 develops the [carrier argument](../../research/R194-minimal-carriers-and-marked-metric-forcing.md) and [pinching construction](../../research/poincare-r03-actual-minimal-common-kernel-carriers-and-adaptive-pinching.md). Section 7 uses the graph of the signed support to present the fundamental group of the three-manifold. The graph count and the presentation bound reduce the last possible small case to the [matched polygon argument](../../research/R206-all-genus-filling-equality-matched-polygon-chords.md). This removes the surjectivity assumption from the crossing bound at distance at least three.

The optional [trace check](check_balanced_seams.py) enumerates balanced words through length 16 in one starting hexagon. For each word it compares the limiting reflection product with the corresponding two-letter matrix product using integers. The six length-six words have trace 18. There are no length-eight words, and the minimum absolute traces at lengths 10, 12, 14 and 16 are 66, 110, 146 and 366. The proof in Lemma 4.1 treats all lengths. The two triangles joining seam midpoints form one closed geodesic with exactly three transverse crossings.

The [ribbon analysis](../../research/R192-six-edge-analytic-ribbon-proof.md), [signed support classification](../../research/R192-common-kernel-six-edge-conditional.md), and [classical reduction audit](../../research/R192-common-kernel-classical-reduction-audit.md) record the earlier arguments. The proof in the paper is independent of enumeration. An optional [corner-sewing check](../../research/R192-six-edge-corner-sewing.mjs) tests all 120 signed orders in each of two orientation conventions. Each produces 42 planar neighborhoods, 66 of genus one, and 12 of genus two.

## Reproduction

Run these commands in this directory with TeX Live and, for the optional checks, Python 3.9 or later and Node.js. The source includes both figures and the references.

~~~sh
latexmk -pdf -interaction=nonstopmode -halt-on-error common-kernel-systoles.tex
python3 check_balanced_seams.py
node ../../research/R192-six-edge-corner-sewing.mjs
~~~

## Internal review

Independent readings checked the distinction between the image of the splitting map and the full product, the treatment of a projected triple point, the two planar constructions, the uniform trace estimate and the restriction of the Loop Theorem to a pair of pants. Review of Sections 6 and 7 also checked the nonseparating cut, inverse components of the support, the presentation count and the two extreme faces at equality. The converse uses the freedom to vary the metric. The paper makes no converse claim for a prescribed metric. AI assistance included drafting, proof development, diagrams and verification. External review, authorship and priority remain open.
