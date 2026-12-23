# The two actual coefficient-zero N2 phase knots have exact signed Conway coefficient \(-2r\)

Keep the genuine coefficient-zero both-onto reference and the actual oriented \(S^3\) and link \(U\cup A\cup B\) of the [reference surgery/framing calculation](poincare-r03-native-N2-actual-reference-phase-framings-and-algebraically-split-three-link.md), §2. In its \(U\) meridian/zero-longitude basis orient the actual Dyck slope as
\[
                          \sigma=2m_U+r\,l_U .
\]
Here \(r=\pm1\), by the actual old checkerboard marking proved in [the punctured-Dyck slope computation](poincare-r03-native-eight-hit-N2-punctured-crosscap-three-and-marked-two-slope.md), §§1–2: \(\sigma=\ell+2\varepsilon\lambda\) on the real old cusp, and the two slopes of the standard \(U\)-tube are \(\lambda,\ell\) up to the oriented signs. In particular this is not an assumption about a framing transferred from a different cusp. In the Conway/Casson convention of [the actual state sum](poincare-r03-native-N2-coefficient-zero-actual-casson-polynomial-and-finite-winding.md), set \(Q=c_3(A\cup B)\). Then
\[
                         Q=-2r.
\]
No individual knot genus, no value for \(c_2(A),c_2(B)\), and no identification of an arbitrary original filled manifold follows from this computation.

## 1. A genuine two-boundary Seifert surface in the old solid torus

First work in the unchanged reference \(\sigma\)-cap, before sliding the old core. The actual two phase frontiers are the two boundaries of the annular collar of the genuine median \(c\), with the two real cap pockets fully kept in its interior. This is the annular-frontier description of the [actual symmetric reference](poincare-r03-native-N2-both-onto-matched-reference-turns-have-a-symmetric-original-fill.md), §§1–2: it puts the two boundaries of a single actual neighbourhood of the median and both fixed cap pockets at the real two collar frontiers, without crossing a cap centre. The median runs through \(p,q\), and the actual outside half-core meets this horizontal annulus exactly at those two cap centres, transversely; all of its remaining interior is off the boundary surface. Therefore removing the literal old core tube cuts out its two actual visible cap disks, leaving an embedded four-holed sphere \(G\). The two non-phase rims on the genuine old torus are the two actual meridians of that removed \(\sigma\)-tube, so both are the marked \(\sigma\). The actual surgery knots are the shallow push-offs of the two phase frontiers. Extend \(G\) near its two phase boundaries along their short real collar tracks to these very push-offs, preserving its embedded interior and its two old-cusp rims. The old radial cap and collar isotopes, including the single core relocation followed by the knot-position isotopes if used, carry this entire object and its markings. We may use it in the actual zero reference \(E_0\) without needing to isotope two lobes across each other.

Orient \(G\). In the actual \(H_1(E_0)\), its two phase boundaries are zero and each of the other two has class \(2[m_U]\) up to orientation, with \(m_U\) a true generator. Thus the two \(\sigma\)-rims have opposite orientations in the common old torus. Take one of the actual annuli of that torus between these two circles and attach it to those rims; near the rims smooth the corners and push the interior of the annulus slightly into a collar on the exterior side. This is an embedded orientable surface \(F\). One can choose the cusp collar so the only original \(G\)-portion in it before smoothing is the two radial boundary collars, and the interior of the joining torus annulus is disjoint from them. Its Euler characteristic is \(-2\), and it has just the two actual boundaries \(A,B\), so \(F\) has genus one. It lies entirely in the true \(U\)-exterior, and remains the identical surface after every \(1/w\) surgery on \(U\).

Give the core \(\alpha\) of the added annulus the orientation \(2m_U+r l_U\). Choose the middle subannulus parallel to the true old torus, so its positive normal framing there is a true torus parallel in the actual reference \(S^3\). Then
\[
 \operatorname{lk}(\alpha,U)=2,\qquad
 \operatorname{lk}(\alpha,\alpha^+)=2r,\qquad
 \operatorname{lk}(A,\alpha^+)=0 .
\]
For the middle identity, push the two copies to opposite sides of that torus; the inner curve has winding \(r\) in the actual \(U\)-tube and the outer curve has winding \(2\) in its exterior. The two actual solid-torus cores have positive linking one in the oriented knot basis, so the product is \(2r\). It does not matter on which side of the parallel annulus the positive push is taken. The last identity follows by putting the cusp-parallel curve in the \(U\)-side solid torus and using the already known \(\operatorname{lk}(U,A)=0\).

## 2. The slope twists identify the only undetermined determinant factor

The curve \(\alpha\) is nonseparating on \(F\), since cutting its joining annulus on its middle circle leaves a connected four-holed sphere with collars. Choose an oriented curve \(d\) crossing it once; for example join the two \(\sigma\) rims by a proper arc in \(G\) and close by a spanning arc of the joining annulus. The actual \(A\)-boundary, pushed just into \(F\), and \(\alpha,d\) form an integral \(H_1(F)\) basis: \(A\) is a primitive generator of the boundary radical and the other pair gives a unimodular basis of its rank-two intersection quotient. Use the ordinary Seifert form on this actual \(F\). The self-entry at \(A\) is \(-\operatorname{lk}(A,B)=0\): the inward parallel of \(A\) together with \(B\) bounds the remaining surface, and the inward push is a quarter-turn of the positive normal push in the true boundary collar. Since the boundary class has zero surface intersection with every class, its Seifert pairings are symmetric. The preceding genuine cusp linkings now give the form
\[
 V=\begin{pmatrix}
 0&0&u\\
 0&2r&v\\
 u&v\pm1&z_0
 \end{pmatrix},\quad u,v,z_0\in\mathbb Z .
\]

For curves \(X,Y\) in the old \(U\)-exterior, filling \(m_U+w l_U\) changes their ordinary linking by
\[
        \operatorname{lk}_w(X,Y)=
        \operatorname{lk}(X,Y)- w\,\operatorname{lk}(X,U)\operatorname{lk}(Y,U).
\]
Indeed a bounding chain of \(X\) punctured in the \(U\)-tube has boundary \(X-\operatorname{lk}(X,U)m_U\) on the exterior and the old torus; add the corresponding new meridian disks with boundary \(m_U+w l_U\), and subtract \(w\operatorname{lk}(X,U)\) copies of the old exterior disk for \(l_U\). Intersect with \(Y\). Each operation uses the true marked basis, including its sign. As \(\operatorname{lk}(A,U)=0\), the first row and column of \(V\) do not change. The \(\alpha\) self-entry becomes \(2r-4w\), and \(F\) is still a Seifert surface for the two actual phase components in the resulting standard sphere. Thus
\[
                         \det V_w=(-2r+4w)u^2.
\]
For this fixed connected genus-one, two-boundary surface the coefficient of \(z^3\) in the Conway polynomial equals \(\eta\det V_w\), with a fixed sign \(\eta\in\{1,-1\}\) depending only on conventions: the Seifert determinant formula for \(\nabla\) is \(\det(t V_w-t^{-1}V_w^{\mathsf T})\), with \(z=t-t^{-1}\), up to that fixed convention sign; comparing the highest possible power of \(t\) gives the formula even when the coefficient vanishes. See the Seifert determinant convention in [Masbaum, equation (1)](https://msp.org/gtm/2002/04/gtm-2002-04-013s.pdf#page=3).

On the other hand specialize the actual three-link state sum first by \(1/w\) surgery on \(U\), and then by the two actual remaining \(1/x,1/y\) surgeries. The first step gives a standard sphere. The two ordinary zero framings and the zero linking are unchanged by that step because both phase knots have linking zero with \(U\). The coefficient of \(xy\) in the two-component state sum is exactly \(c_3(A_w\cup B_w)\), including for the induced boundary orientations (the state sum itself is unchanged by component orientation, as the actual signed slopes are unchanged). In the three-component state sum the same coefficient is \(Q+4w\). Therefore for all \(w\in\mathbb Z\)
\[
                          Q+4w=\eta(-2r+4w)u^2 .
\]
Comparison of the \(w\)-coefficients forces \(\eta=+1\) and \(|u|=1\). The constant term is then the asserted \(Q=-2r\). The computation concerns the actual reference pair and its unchanged old cusp; in particular it does not replace any of the physical phase tubes by homologically equal knots.
