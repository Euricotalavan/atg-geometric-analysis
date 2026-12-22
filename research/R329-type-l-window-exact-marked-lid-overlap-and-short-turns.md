# Exact marked-lid overlap and short-turn lifting for a two-leaf product window

Use an actual two-loop, all-annular-complement [Type L window](R316-product-window-annular-complement-forced-pocket-roster.md). Let \(L\) be the full bottom-lid subgroup, \(K=\pi_1 C\) the actual common surface group, and \(x=x_1\) the registered traverse formed by the genuine old span and the inverse of the first leaf's closing path in \(C\). The same statements hold on capping the old cuffs, then with the capped lid and capped common surface groups.

**Exact overlap.** If both leaf windings \(m_i\ge3\), then
\[
 K\cap xKx^{-1}=L,\quad K\cap x^{-1}Kx=x^{-1}Lx,\quad KxK\ne Kx^{-1}K.
\]
A different common \(C\)-path changes \(x\) by right multiplication by \(K\), leaving the positive overlap and both double cosets unchanged, and conjugating the inverse overlap in the registered way.

**Short turns.** A cyclic side-face word with \(k\ge1\) individual corners \(x^{\pm1}\) and arbitrary alternating \(K\)-coefficients cannot be newly killed by finite leaf winding if \(\min_i m_i>2k\). More generally the required strict bound is the total number of individual corners and displayed \(K\)-segments. Its triviality in the actual side implies triviality in the intermediate HNN extension of \(K\) identifying its two whole lids, so Britton gives an actual opposite-sign pinch with intervening loop in the appropriate literal lid. This includes \(1\le k\le5\) for windings at least 11. Neither assertion gives cancellation of a general lid-labelled digon in the ambient six-valent picture.

## 1. Actual group and literal surface tree

Use the [registered span calculation](R318-aligned-two-leaf-product-windows-projective-obstruction.md). Orient frontier cores so that
\[
 G=L*_{E_1}\langle y_1\rangle*_{E_2}\langle y_2\rangle,\qquad
 E_i=\langle e_i\rangle,\quad e_i=y_i^{m_i},\quad x_i=y_i^{u_i},
 \quad \gcd(u_i,m_i)=1.
\]
These are the actual solid-torus leaves of the amalgam. If \(\eta_i\) is the real \(C\)-path used to form \(x_i\), then \(x_1\eta_1=x_2\eta_2\) is the genuine old span. Hence the actual cyclic bridge connector is \(D=\eta_1\eta_2^{-1}=x_1^{-1}x_2\). The transported top lid is \(\bar L=x_1^{-1}Lx_1\), with \(\bar\ell=x_1^{-1}\ell x_1\). The actual graph of groups of \(C\) has the two lids, first annulus equality \(e_1=\bar e_1\), and second annulus equality \(D e_2D^{-1}=\bar e_2\). After capping this same description follows by killing the old boundary word on the bottom and its marked copy on the top; the frontier boundary groups of the capped lid are still nontrivial.

The Bass–Serre tree of this surface graph of groups embeds equivariantly in that of \(G\), with its two original edge types subdivided at binding midpoints. At a lid vertex the incidences of type \(i\) are \(L/E_i\) or their actual top copies, mapping bijectively to that type in the side tree. At a subdividing binding vertex there are exactly two surface edges, whose images differ by \(u_i\bmod m_i\) in the actual binding cosets. Thus the equivariant map locally does not fold and, being between trees, is an embedding. Its image \(S\) is full at each lid vertex and has precisely two edges at each binding vertex. The \(K\)-action has separate bottom and top lid vertex orbits. Let \(v\) be the bottom \(L\)-vertex.

## 2. Exact star intersection and sign distinction

At each binding incident to \(v\), number the edge toward \(v\) by \(0\) and number the other edges in units of the cyclic generator \(x_i\). The \(S\) pair is \(\{0,-1\}\): the opposite lid vertices are \(x_1^{-1}v\) and \(x_2^{-1}v=D^{-1}x_1^{-1}v\) for the two types. The \(x_1S\) pair at \(v\), where this copy has the top role, is \(\{0,+1\}\): translate its two top-lid connectors, using \(x_1D=x_2\). The same is true in the local coordinates of every \(L\)-translate of either binding incidence, since \(L\) stabilizes both copies. If \(m_i\ge3\), the two pairs meet only at zero. Intersection of subtrees is connected, so \(S\cap x_1S\) is exactly the closed star of \(v\). Any element of \(K\cap x_1Kx_1^{-1}\) preserves that star and fixes its unique center; the center stabilizer in \(G\) is \(L\). The reverse containment holds from the marked top-lid inclusion. Conjugation gives the inverse overlap.

The inverse intersection \(S\cap x_1^{-1}S\) has center \(x_1^{-1}v\), in the top orbit. If \(x_1=kx_1^{-1}k'\) with \(k,k'\in K\), the two centers would be in the same orbit because \(k'S=S\). This proves that the marked double cosets differ. In the old six-valent picture this rules out same-sign digons on this side. Opposite-sign bridges need not centralize the relator: their exact membership in the transported lid is all that follows. At a winding-two leaf the two local pairs coincide, and the asserted star conclusion deliberately excludes that case.

## 3. A quantitative lift to the intermediate HNN extension

Adjoin to \(K\) the HNN letter \(x_1\) identifying its actual top and bottom lids via \(x_1\bar\ell x_1^{-1}=\ell\). Eliminate the top copy from the presentation in §1 and put \(x_2=x_1D\). The two frontier equalities become \([x_i,e_i]=1\), giving exactly
\[
 G_\infty=L*_{E_1}(E_1\times\langle x_1\rangle)
                    *_{E_2}(E_2\times\langle x_2\rangle).
\]
The true \(G\) is the quotient by the binding relations \(x_i^{m_i}=e_i^{u_i}\). In each binding the quotient is infinite cyclic, with the actual basis \(e_i\mapsto y_i^{m_i},\,x_i\mapsto y_i^{u_i}\), by coprimality. The induced map of side trees sends each binding incidence integer coordinate \(j\), measured in \(x_i\)-units, to \(j\bmod m_i\), and is still locally injective at lid vertices because the edge-coset sets there are unchanged. The surface tree embeds in the infinite-side tree by the same local argument as in §1, with every passage through one of its binding vertices changing that integer coordinate by \(+1\) or \(-1\).

Develop a word as a walk in the infinite-side tree starting at \(v\). Replace every \(K\)-coefficient by the translated geodesic from \(v\) to \(kv\) in the embedded surface tree and each individual \(x_1^{\pm1}\) by its translated length-two binding crossing. Every joint is a lid vertex. Each segment is geodesic and visits any fixed binding vertex at most once. At every visit its change from incoming to outgoing integer coordinate is \(\pm1\); the signs are meaningful in one coordinate system at that vertex because any two equivariant transports differ only by a translation, through the abelian binding stabilizer.

Tighten the entire walk in the tree. At a binding vertex of the resulting geodesic, the difference of its two geodesic incidence coordinates is the sum of the differences over all original visits at that vertex: an excursion from the vertex to its next return uses the same edge in both directions, so the intervening coordinates cancel. The two geodesic incidence edges are the first entry and last exit of the walk there, since the two endpoints of the walk lie in different components of the tree minus that vertex. The absolute difference is therefore bounded by the total number of original segments. If strictly less than each \(m_i\), every nonzero difference survives reduction modulo \(m_i\). The tightened geodesic then still does not fold anywhere in the actual side tree. If the tightened geodesic had length zero already in the infinite-side tree, the word is in \(L\), which injects into the true \(G\). Consequently triviality in \(G\) implies triviality in \(G_\infty\) at the claimed threshold. For a cyclic word start with a corner, using conjugacy to combine the first and last \(K\)-coefficients if necessary, giving at most \(2k\) segments. Britton's lemma proves the stated lid pinch.

No step here treats a nontrivial lid word as trivial in the common group or uses an unlicensed simultaneous alignment of the two sides. In particular, creating a digon from a short-face pinch can interact with existing nearby digons; no curvature or ambient cancellation theorem is claimed.
