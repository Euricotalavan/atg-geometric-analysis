# The actual planar lens filling reads its second parameter from the retained successor

Keep the [nonprimitive actual planar layer and its genuine lens filling \(S(f)\)](poincare-r03-a-nonprimitive-actual-planar-coherent-layer-has-a-marked-annular-cut-with-a-genuine-lens-filling.md). Use the real cyclic convention of the [coherent ribbon theorem](poincare-r03-a-genuine-coherent-genus-three-spanning-ribbon-has-only-two-rotation-defects-and-its-planar-singleton-sector-is-an-actual-cable.md): the initial-spot order increases labels in \(\mathbb Z/j\), and following the true \(a\)-rim advances labels by a unit \(r\) modulo \(j\). The first solid torus of the genuine \(f\)-first lens construction is \(U[f]\).

In this very genus-one splitting, orient the genuine meridian \(m=b'\) by the initial-spot order and choose its longitude direction \(\ell\) so \(a\) crosses positively in the longitudinal coordinate. In the corresponding actual basis write \([a]=u[m]+j[\ell]\). Then
\[
                                  u\equiv r\pmod j .
\]
Thus, in the convention that \(L(j,r)\) glues the second genuine meridian to \(r m+j\ell\) on the first, the actual lens space \(S(f)\) has this marked lens parameter. Reversing either of the two curve-coordinate conventions can replace \(r\) by its negative; no independent orientation convention or ordered-solid-torus swap is implicit. This concerns the genuine lens filling of the auxiliary cut, not the original closed manifold.

## 1. The real meridian and the unchanged crossing order

In \(U=(P^+\times I)\cup\{\text{actual }b'\text{-handle}\}\), the original \(b'\)-co-core disk is disjoint from the actual \(f\)-attaching annulus on the vertical interface. It stays proper after attaching \(f\). The actual boundary \(a,b'\) circles miss that annulus and can be left unchanged during the boundary compression; it changes only the surface away from their actual curves and crossing rectangles. After that operation the real \(U[f]\) is a solid torus by the physical radial once-dual cancellation. Its torus boundary has the same \(j\) coherent intersections of \(a,b'\), in the same order along each oriented curve. In particular the rim \(b'\) is essential on this torus (its algebraic intersection with \(a\) is nonzero), so its unchanged genuine disk is a meridian disk in that actual solid torus.

The initial scar order on the precompression ribbon was exactly one of the two oriented boundary orders about the old \(b'\)-annulus, by its real restoring passages. Thus the crossing labels on the new actual \(m\) increase in the same coordinate, and the successor along \(a\) is still \(i\mapsto i+r\). This statement uses the individual intersections, not only their signed total or an unmarked torus homeomorphism.

## 2. The actual spanning-arc register reads the meridional coefficient

Cut the actual torus along \(m\) in the chosen orientations. It becomes a genuine annulus, with the \(j\) directed pieces of \(a\) all spanning from its initial to its terminal end by coherence. Use circle coordinates on its two ends which agree pointwise under the true rejoin along \(m\), increasing in the oriented \(m\) direction. Such coordinates extend to an annulus product chart: start with a chart on one boundary, adjust the other oriented circle chart in its actual collar using an isotopy of circle parametrizations, and use the existing product on the interior. The rejoin gives a genuine longitude \(\ell\) for the resulting torus, traversing its interval direction once. Any other choice of such longitude changes the coefficient \(u\) by a multiple of \(j\).

On the line covering the circular coordinate write the real lifts of the intersection positions as the increasing sequence \((t_i)_{i\in\mathbb Z}\), where \(t_{i+j}=t_i+1\). Lift all the genuine directed spanning pieces to the corresponding strip. Their terminal endpoint correspondence preserves the order strictly: two crossing endpoint orders in a strip would force an intersection of the two actual arcs. It is an increasing bijection between the full indexed endpoint sets, since all \(j\) physical endpoints are used exactly once on each end and every lift is included. Consequently the lift sends the initial endpoint \(t_i\) to the terminal endpoint \(t_{i+u_0}\) for one integer \(u_0\). Reduction modulo \(j\) recovers the true successor, so \(u_0\equiv r\).

The sum over one complete set of physical \(a\)-arcs of their angular displacements is
\[
                  \sum_{i=0}^{j-1}\bigl(t_{i+u_0}-t_i\bigr)=u_0 .
\]
This follows from \(t_{i+j}=t_i+1\), or by varying \(u_0\) by one and telescoping the difference, which is one. The true annular rejoin adds zero angular displacement at each end match, so this sum is the angular degree of the whole actual \(a\)-rim. Its longitudinal degree is \(j\), one per genuine spanning arc. Hence \(u=u_0\) in these coordinates and the required residue follows. Finally changing the marked longitude by an integer meridian multiple extends over the genuine first solid torus by the usual meridian-disk twist; it changes the integer representative of \(u\) but not this lens parameter. No equation from a relator word has been used to identify a slope.
