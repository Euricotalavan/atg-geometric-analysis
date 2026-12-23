# A four-fault kernel lift cannot bound a genus-one side

Use the actual unit-square diagram and intrinsic four-fault criterion of [the folded cubical carrier](poincare-r03-global-folded-square-carrier-common-kernel-geodesics-have-four-defects.md), §§1–2. Let $K$ be the actual joint kernel, $\Sigma_K$ the corresponding surface cover, and $\psi:\Sigma_K\to T_A\times T_B$ the genuine lift of the marked cubical map. A nontrivial four-fault intrinsic closed geodesic lifts to an embedded curve in $\Sigma_K$. If that lift separates off a compact side, the side has genus at least two. Its genus also has an exact signed-square area budget.

## 1. Embeddedness and the intrinsic Gauss–Bonnet test

The image of a four-fault lift is the boundary of a genuine product rectangle $\mathcal R=I_A\times I_B$, with the two intervals geodesic intervals in the actual factor trees. The four nonconstant sides traverse its boundary exactly once, so this image is embedded. Consequently the source lift itself is embedded, including at its four actual fault vertices. In particular if the lift bounds a compact side $\Omega$ in $\Sigma_K$, its closure is an actual one-boundary surface with no pinches, tiled by the actual source squares with the lift on its edge boundary.

Suppose $\Omega$ has genus one. The source-side angle at any boundary vertex is at least $\pi$ because the rim is intrinsically geodesic. At a fault its two pure directions are of opposite colours and their own link edge is missing. The actual route on either side of the boundary germ in the alternating link then has odd length at least three, so its source-side angle is at least $3\pi/2$. All interior source vertices have angle at least $2\pi$. Cone-surface Gauss–Bonnet therefore gives
\[
  2\pi\chi(\Omega)
      =\sum_{\mathrm{int}}(2\pi-\theta_v)
         +\sum_{\partial}(\pi-\theta_v)
      \ \le\ 4(-\pi/2)=-2\pi.
\]
Here $\chi(\Omega)=-1$, so equality holds: each fault has source-side angle $3\pi/2$, every other boundary angle is $\pi$, and every interior angle is $2\pi$.

## 2. The cap has genuinely complementary link angles

Glue a copy of the real product rectangle to $\Omega$ along the boundary isometry, and use $\psi$ on $\Omega$ and the actual product map on the cap. This gives a continuous cubical map of a closed flat torus into $T_A\times T_B$. We check it is locally isometric, not just topologically link-injective.

At each fault the link on the $\Omega$ side consists of three actual edges of the alternating link, between the two pure boundary directions. The cap contributes their missing fourth edge, which is absent from the entire original link at that vertex. The images of these three edges form a path with distinct vertices, so the resulting four-cycle embeds in the target link. It is the **full** bipartite graph on its two directions of each colour. Between any two points of this four-cycle, a target shortcut leaving it must traverse at least two full link edges; such a shortcut cannot shorten a link distance below $\pi$, and the four-cycle's own distances are at most $\pi$. Hence the angle metrics agree. This is the requisite metric-link, not merely combinatorial, assertion.

Along a pure $A$ side of the rectangle, the target $B$ coordinate is fixed. At each intermediate source boundary vertex the inside half-link of angle $\pi$ consists of two edges joined at one genuine transverse $B$ direction. Thus the $B$ page of the source square is propagated, with exactly the same directed $B$ germ, from one side segment to the next. At the initial fault that germ is different from the cap germ by the complementary four-cycle just checked. The cap's transverse $B$ direction is constant along its pure $A$ side as well. Thus no fold can occur anywhere on that boundary side; the argument for a pure $B$ side is identical. At each intermediate boundary vertex the two distinct transverse directions, together with the two different geodesic directions along the side, again give the full four-cycle and the metric check above. At an interior regular source vertex the original valence-four embedded link is already full, and source edge germs do not fold. Interior cap charts are actual product charts. This proves the claimed local isometry everywhere.

A nonconstant closed geodesic on the resulting flat torus would map to a nonconstant closed local geodesic in the CAT(0) product of trees, impossible. This contradicts genus one. Genus zero is excluded because the original common-kernel class is nontrivial.

If the whole product map is onto, as it is for the original simply connected splitting, $\Sigma_K$ has one end by its proper cocompact deck action of $F_A\times F_B$: it is quasi-isometric to the product of the two trees, which has one end. For the latter assertion the complement of any sufficiently large product of finite balls is connected, by holding one coordinate outside its ball while moving the other. Thus in the onto case a separating four-fault lift necessarily has a compact side, and this side must have genus at least two. This concerns supplied four-fault geodesics, not the straightening of an arbitrary boundary of a compact genus-one subsurface.

## 3. The actual signed square budget

For any compact side $\Omega$ of genus $h$, let the two product side lengths be $k,\ell$ in unit edges. Give the target squares the product cell orientations. The actual finite oriented cellular fundamental chain of $\Omega$ pushes to the oriented rectangle chain, with the orientation chosen by the common boundary. Indeed the pushed boundary is exactly its boundary chain; the product of trees is contractible and has no 3-cells, so its cellular 2-boundary map is injective on finite chains.

For each target square let its source multiplicities in $\Omega$ of positive and negative sign be $n_+,n_-$. Their difference is the prescribed signed coefficient of the rectangle, zero off the rectangle and of absolute value one on it. Count $C=\sum\min(n_+,n_-)$, the genuine number of extra canceling pairs at the same target square. Then the number of true source squares is $k\ell+2C$. The boundary edge count is exactly $2(k+\ell)$ because the boundary isometry is the literal lifted product rectangle. Counting square edges and using the two Euler characteristics gives
\[
                      V_\Omega=V_{\mathcal R}+2C-2h .
\]
Every target vertex of the rectangle has a real preimage vertex in $\Omega$: choose an incident target square of the rectangle, which has at least one true source square, and take the appropriate corner. Thus $V_\Omega\ge V_{\mathcal R}$ and $C\ge h$.

For example if all actual crossings of each fixed pair of meridian labels have the same product-orientation sign, every lift preserves that sign for its target square type and therefore $C=0$. There is then no compact side at all for a four-fault lift. Without that sign condition the area bound does not exclude compact sides of genus at least two; the genus-one obstruction is the separate flat-cap argument.

## 4. All four addressed corners require an extra actual interior vertex

In the compact-side case of §3, fix one addressed corner of the target rectangle. The unique rectangle cell incident to that corner has nonzero coefficient in the pushed chain, so some actual square of $\Omega$ maps to that cell. Its corresponding corner cannot be the unique boundary preimage of the addressed vertex: the link edge of precisely that target corner square is missing from the **entire** original source link at the fault. Thus this true square supplies a separate interior vertex of $\Omega$ over that target corner. All four target corners are distinct, while the other target rectangle vertices each still have at least one actual preimage. Therefore $V_\Omega\ge V_{\mathcal R}+4$ and the same exact Euler identity improves the bound to $C\ge h+2$, or at least $k\ell+2h+4$ true source squares.

The additional vertices and extra signed pairs are forced only when there is an actual compact side. This does not itself rule out a genus-one side with enough cancellations; §2 excludes that case separately.
