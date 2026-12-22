# A finite nonabelian obstruction on an actual repeatedly coupled planar block

Take the actual disk with \(g\ge3\) ordered holes and the standard paths from its outer basepoint to the holes. Choose the boundary twist \(D_i\) with positive path register \(a_i\) and the adjacent pair twist \(S_i\) with positive register \(a_i a_{i+1}\) at both of its slots, as below. Write \(C=S_1S_2S_1^{-1}S_2^{-1}\), with factors appended on the right in the actual composition convention \(h\mapsto h\circ S_i\). The closed planar open book with monodromy
\[
 h=(D_1\cdots D_g)C^m
\]
has trivial integral first homology for every integer \(m\). Nevertheless its genuine Heegaard epimorphism to \(F_g\times F_g\) is **not** onto whenever \(m\equiv1,4\pmod5\) or \(m\equiv2\pmod4\): the actual closed manifold group surjects onto \(A_5\). This family repeats two intersecting genuine twist supports; it is outside the once-per-edge forest mechanism when repeated. It is not a complete classification of the remaining exponents or of coupled braids.

**Actual marked equations and signs.** With paths \(\gamma_i\) to the fixed inner-boundary points, let \(a_i=\gamma_i\mu_i\gamma_i^{-1}\) for the small circle \(\mu_i\) and set \(z_i(h)=\gamma_i h(\gamma_i)^{-1}\). Then \(h_*(a_i)=a_i^{z_i}=z_i^{-1}a_i z_i\). The chosen twist sign on a single cuff gives \(z_i(D_i)=a_i\); the chosen sign about the disk enclosing adjacent \(i,i+1\) gives the loop \(a_i a_{i+1}\) at both slots, as the two standard arcs cross the same annular twist and the enclosing boundary is read in order. All other paths miss those annuli. This is the [actual adjacent planar twist rule, Kharlampovich–Vdovina §2.1](https://arxiv.org/html/2606.00335v1#S2.SS1). For an appended signed power \(S_i^k\) the exact update is
\[
 z_i,z_{i+1}\ \longmapsto\ z_i\,u^k,\ z_{i+1}\,u^k,\qquad
 u=a_i^{z_i}a_{i+1}^{z_{i+1}},
\]
simultaneously on the two slots. Indeed the path identity is \(z_j(h\circ t)=z_j(h)\,h_*(z_j(t))\). This uses literal registered arcs, not abstract relator operations.

Filling the outer binding of the page mapping torus kills its based time generator. The actual rectangles \(\gamma_i\times I\) then express the based inner time curves as \(z_i(h)\) up to orientation; filling those curves gives
\[
 \pi_1M(P,h)=F(a_1,\ldots,a_g)/\langle\!\langle z_1(h),\ldots,z_g(h)\rangle\!\rangle.
\]
The remaining mapping-torus relations \(h_*(a_i)=a_i\) follow after these relators are killed. In abelianization each signed pair update adds \(k([a_i]+[a_{i+1}])\) to its two slots independently of earlier updates. The commutator therefore has zero effect, even in the displayed tuple, and the diagonal boundary powers give the identity matrix. Thus \(H_1(M;\mathbb Z)=0\) exactly. Full onto for the actual Heegaard maps would force \(\pi_1M=1\), by the true surface pushout.

**Exact finite witnesses.** Write a permutation as its images of \(0,1,2,3,4\), with \(xy\) meaning first \(y\), then \(x\). For the first three native generators choose one of the following fixed rows. For other native generators take the identity. Pass the update above to this finite group, starting at \(z_i=a_i\). The displayed finite orbit is written as triples, ending just before it returns to its start. The identity triple is at exactly the indicated index, starting at index zero.
 
| Generator images and initial triple | Successive further triples in the \(C\)-orbit | Identity index and period |
|---|---|---|
| \(12340,\ 13042,\ 32410\) | \((01234,01234,01234)\), \((40123,20413,43102)\), \((34012,42301,20341)\), \((23401,34120,14023)\) | \(1;\ 5\) |
| \(12340,\ 20413,\ 24103\) | \((23401,42301,13420)\), \((34012,34120,40312)\), \((40123,13042,32041)\), \((01234,01234,01234)\) | \(4;\ 5\) |
| \(02143,\ 10243,\ 32104\) | \((02314,41203,14023)\), \((01234,01234,01234)\), \((01423,30214,24310)\) | \(2;\ 4\) |

All entries are ordinary even permutations. The update preserves the contemporaneous \(u\) for one fixed \(S_i\) (the new product is a conjugate of \(u\) by its own power), so its inverse is the negative power. Thus the periods apply for negative integers as well. The orders \(2,3,5\) in the respective generated subgroups are witnessed by words in the generator labels \(223,23,1;\ 112,12,1;\ 1,12,23\). By Lagrange each subgroup has order divisible by \(30\), and \(A_5\) has no index-two subgroup: its 3-cycles generate, and all would be in the kernel of any map to the group of order two. Hence each actual surviving quotient is onto \(A_5\). The [short exact replay](R278-coupled-planar-commutator-a5-check.js) uses only the three registered tuples, not the discovery search.

**Broader finite-action scope.** Every permutation in \(A_5\) has order dividing \(30\), so every registered power \(S_i^{30j}\) acts identically on **all** finite states, not just the listed orbits. One may replace the two commutator exponents \(1\) by any integers congruent to \(1\) modulo \(30\), and insert at arbitrary positions any finite words in the \(S_i^{30j}\) whose total signed exponent on each pair is zero across all insertions. The same exact \(A_5\) witnesses and the abelianization identity remain, with all adjacent supports available in arbitrary genus. More invariantly, the tuple updates are an invertible action of the actual framed planar mapping class words on the finite set of \((a,z)\) states with fixed \(a\). Equality of that action at a witness suffices for the exact same surviving quotient; requiring zero total winding separately preserves the homology statement. No claim that all genuine simply connected planar open books are geometrically reducible by this finite method.

Replay: `node research/R278-coupled-planar-commutator-a5-check.js`.
