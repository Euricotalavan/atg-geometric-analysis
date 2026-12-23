# Four opposite letters recognize a true twist-knot exterior

Let \(B\) be the actual opposite genus-two handlebody and \(D_1\) a genuine member of the original complete \(A\)-meridian system. Let \(w=\beta(\partial D_1)\) be cyclically reduced in a named basis \(a,b\), with abelianization \((1,0)\). If \(w\) has exactly four \(b^{\pm1}\) letters, with **no bound on its other letters**, then either it is primitive or the actual two-handle attachment \(W=B[\partial D_1]\) is homeomorphic, up to mirror, to a nontrivial twist-knot exterior. This recognizes the actual piece and its actual torus boundary, and not just an isomorphic abstract group. If the original genus-two splitting is jointly onto, its closed manifold is \(S^3\). In particular the native all-offdiagonal square-pair count \(h_{\rm native}\le5\) suffices without a bound on the diagonal word lengths.

## 1. Uniform word classification, using its genuine attachment

Use the Alexander-height computation of the [nine-letter note](poincare-r03-genus-two-nine-letter-native-rows-by-alexander-height.md): the actual attachment is a homology solid torus, and the exponent at each cumulative \(b\)-height gives the coefficient in an integral reciprocal Alexander row with sum one. This is a statement about this actual \(W\), not an imposed algebraic filter on arbitrary words.

There are two, three, or four cyclic \(b\)-runs. Two runs \(b^2,b^{-2}\) are excluded by the true Shalen/BS root extension in the [seven-letter note](poincare-r03-genus-two-native-short-row-destabilization-and-seifert-closure.md). For three runs, rotate and invert \(b\) if needed, obtaining \(b^2 a^p b^{-1}a^q b^{-1}a^r\), all exponents nonzero and \(p+q+r=1\). The three heights \(2,1,0\) give \(p=r,\ q=1-2p\). For four alternating runs, the two height totals sum to one, so reciprocity makes one zero. The Magnus base word \(c^p a^q c^r a^s\) in \(a,c=bab^{-1}\) is cyclically reduced and both generators are infinite by Freiheit; the base embeds in the corresponding HNN extension. The zero height total turns its displayed relation into a nondegenerate unequal-exponent Baumslag–Solitar relation between these actual infinite generators. Shalen again excludes it. This alternating argument is independent of diagonal length.

For four grouped runs, write \(b a^u b a^p b^{-1}a^v b^{-1}a^s\) after rotation/inversion. Reciprocity forces \(s=p\) by the nonzero extreme height coefficients at 0 and 2. Use the literal free Nielsen change \(b\mapsto b a^{-u}\), fixing \(a\). This makes the two first \(b\)-letters combine and changes the other middle \(a\)-block to \(u+v=1-2p\), so the same relation results. Thus every surviving nonprimitive presentation has the cyclic row
\[
                  R_p=b^2a^p b^{-1}a^{1-2p}b^{-1}a^p,\qquad p\ne0,
\]
up to the indicated actual-letter orientations and free relabelings. We only use this transformation on the group of the given actual attachment; we do not assert that its reduced words specify new intersection tapes for the original curves.

## 2. The exact twist presentation for every signed p

In conventional double-twist notation \(J(2p,2)\), the standard two-generator Wirtinger presentation can be written
\[
                 w x w^{-1}=y,\qquad
             w=(yx^{-1})^p(y^{-1}x)^p .
\]
For \(p>0\), this is the even case of the usual \(J(k,2n)\) presentation with \(k=2p,n=1\); see A. T. Tran, *Fibering of double twist knots via the adjoint hyperbolic torsion polynomial*, §3.2, https://www.cambridge.org/core/journals/canadian-mathematical-bulletin/article/fibering-of-double-twist-knots-via-the-adjoint-hyperbolic-torsion-polynomial/76C49A86F5A9181845B8B45BFB501908. For \(p<0\), mirror \(J(-2p,-2)\) gives the same formula: start with exponent \(-1\) on the positive-\((-p)\) word, and invert both Wirtinger generators. This exchanges the two basis blocks, sends that word's inverse to the signed-\(p\) word above, and the conjugacy relation is unchanged after inverting both sides.

In the standard relator \(w x w^{-1} y^{-1}\), substitute \(x\mapsto xy\) and keep \(y\) fixed. The freely reduced result is
\[
                 x^{-p}y^{-1}x^p y x^{1-p}y x^p y^{-1}.
\]
Next substitute \(y\mapsto yx^{p-1}\), \(x\) fixed. This reduces to
\[
                 x^{1-2p}y^{-1}x^p y^2 x^p y^{-1},
\]
a rotation of \(R_p\) with \(a=x,b=y\). Both operations are explicit automorphisms even for negative \(p\). Hence the actual attached group's identification with the twist group is exact. The cases \(p=1,-1\) are the trefoil and figure-eight and have already been recognized geometrically in the seven- and nine-letter notes via their true bundles. For \(|p|>1\), \(J(2p,2)\) is a nontrivial hyperbolic two-bridge twist knot; equivalently it is the customary \(K_{[2p,2]}\) twist diagram up to the harmless mirror conventions. The fact used here concerns the genuine classical reference exterior of that knot, not hyperbolization of an arbitrary closed manifold.

## 3. Upgrade the group isomorphism to the actual exterior

The original normalized nonprimitive curve is diskbusting: if its class lies in a proper free factor of \(F_B=F_2\), it is a power of a primitive, its abelianization makes that power \(\pm1\), and the geometric separability criterion gives the corresponding primitive case already handled. Equivalently a primitive class of abelianization \((1,0)\) is conjugate to \(a\) by rank-two Nielsen. So the original handle-addition lemma (Baker–Luecke Lemma 6.2) gives that the actual compact \(W\) is irreducible and boundary-irreducible with a single torus boundary.

Let \(W_0\) be the compact exterior of the reference hyperbolic twist knot. The group isomorphism sends the injected \(\mathbb Z^2=\pi_1\partial W\) into a conjugate of the **unique full cusp group** of \(W_0\). For a torsion-free discrete finite-volume group of hyperbolic three-space, a rank-two abelian subgroup must consist of parabolics fixing one ideal point (a discrete torsion-free loxodromic centralizer is cyclic), and maximal such parabolic groups are the cusp groups. Finite-volume one-cusp reference geometry is enough; no assumption that the supplied \(W\) was hyperbolic is used.

Realize the group isomorphism as a map \(W\to W_0\), using that the reference exterior is a \(K(\pi,1)\). Restrict it on the true boundary torus: its subgroup now lies in the reference boundary torus, so by the same asphericity it is homotopic there to the map given by the injective rank-two lattice homomorphism, covering the reference torus onto in finite degree. Extend this boundary homotopy over \(W\), producing an actual map of pairs inducing the original group isomorphism up to basepoint path. Now apply Waldhausen, *On irreducible 3-manifolds which are sufficiently large*, Theorem 6.1, https://webhomes.maths.ed.ac.uk/~v1ranick/papers/haken.pdf#page=23. Both manifolds are irreducible and boundary-irreducible; the reference knot exterior is sufficiently large (a minimal genus Seifert surface is incompressible). The alternative of a map into the boundary contradicts the nonabelian, onto fundamental group. Thus the map is homotopic as a map of pairs to a covering. Since the whole group map is onto, the covering has one sheet. This proves the required true homeomorphism including full cusp, rather than simply presuming that the group isomorphism respects primitive peripheral slopes.

For an independent check of the degree issue, the same map of pairs has relative degree \(d\) given by its boundary lattice index with sign. The universal-cover lift is a proper homotopy equivalence (both spaces are aspherical and the finite-base homotopy equivalence and homotopies lift equivariantly), hence induces an isomorphism in compactly supported \(H^2\). Its map on \(H_1(\widetilde W,\partial\widetilde W)\) is onto: these groups are the kernels of the boundary-component augmentation \(H_0(\partial\widetilde W)\to\mathbb Z\) by simple connectivity, and the equivariant boundary-component map is onto. Compact-support Poincaré–Lefschetz duality and cap naturality identify this onto map with \(d\) times an isomorphism on nonzero free abelian groups, forcing \(|d|=1\). This observation also detects the full peripheral before invoking Waldhausen.

## 4. Consequences for the closed original marking

The second actual \(A\)-meridian is the actual Dehn filling slope of this recognized exterior, as in the seven-letter proof. By the classical pre-Perelman two-bridge Property P theorem (Takahashi 1981; primary independent proof in T. Ohtsuki, *Ideal points and incompressible surfaces in two-bridge knot complements*, Corollary 5.3, https://doi.org/10.2969/jmsj/04610051), no nonmeridional filling of a nontrivial two-bridge knot has trivial fundamental group. Joint onto therefore forces the true meridional filling of the recognized exterior, which is literally \(S^3\); the primitive case gives the earlier direct original destabilization. No instanton or known Poincaré theorem is used.

In the exact native square-count formula for the two omitted offdiagonal entries, \(2h_{\rm native}\) is the sum of the two offdiagonal occurrence counts. Each is zero or at least four by Shalen. If \(h_{\rm native}\le5\), either a row is clean, or at least one nonzero row has exactly four offdiagonal appearances. The result applies in all such cases. This is a sufficient condition on actual native words and their true topology, not a claim that an arbitrary jointly onto genus-two marking admits such a chart.