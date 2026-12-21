# R72: Two angular bands of a surplus-angle cone have an exact spectral model

Let \(\Theta=3\theta\) with \(2\pi/3<\theta<\pi\). In the Euclidean cone on the circle of length \(\Theta\), use directions in the bands
\[
 I_1=\{\delta_1:\ |\delta_1|\le w\},\qquad
 I_3=\{2\theta+\delta_3:\ |\delta_3|\le w\},
\]
and the singleton direction \(\theta\). Include the vertex and every radius up to any fixed \(R>0\) in these directions. For \(w\le(\pi-\theta)/2\) this subset admits compatible spectral prices over every finite prime field. The construction puts the entire subset into **one** genuine three-page book. A larger symmetric width cannot be realized in any finite-page book with a one-dimensional spine. And even at smaller positive width, no positive-length band around the middle direction can be added in that class.

## Exact embedding at the stated width

Use a different page for each of \(I_1,\{\theta\},I_3\). In each page measure the polar coordinate \(\phi\in[0,\pi]\) from the positive spine direction. Retain radii and map the directions to
\[
 \phi_1=\pi-\theta/2-\delta_1,\qquad
 \phi_2=3\theta/2-\pi,\qquad
 \phi_3=\pi-\theta/2+\delta_3.
\]
All three coordinates lie in \((0,\pi)\), including the endpoint width. On the same page the angle is the difference of the polar coordinates in absolute value; on different pages it is
\[
 \min(\phi_i+\phi_j,\ 2\pi-\phi_i-\phi_j).
\]
This follows from unfolding that pair of pages across the spine. Thus the three cross angles, in cyclic order, are \(\theta-\delta_1,\theta+\delta_3,\theta+\delta_1-\delta_3\). They are all at most \(\pi\) at the indicated width, and are the shorter circular arc lengths since \(\Theta/2>\pi\). The equal cosine-law expressions for every two radii now give exact metric preservation. A compact book of scale \(\sqrt2R\) suffices: each point has \(|x|+h\le\sqrt2R\). Inherit the full physical prices on this single subset from [R68](R68-three-page-spectral-realization.md). No agreement between independently chosen price systems is needed.

## Why the width is sharp among finite-page books

The three central rays have common angular distance \(\theta>2\pi/3\). If their apex were off the spine in a book, the configuration at sufficiently small common radius would be Euclidean. Three unit directions with that common angle are impossible in any Hilbert space, since their sum would have squared length \(3+6\cos\theta<0\). The apex of a book realization must therefore lie on its spine.

Suppose the bands are widened to \(w>(\pi-\theta)/2\). Choose one \(\delta_1\) in the widened first band and an open interval of \(\delta_3\)'s in the third band for which
\[
 \pi<\theta+\delta_1-\delta_3<\Theta-\pi.
\]
Such values exist just beyond the two endpoints producing equality at the sharp width. Both circular arcs for each such pair are longer than \(\pi\). The cone metric caps the comparison angle at \(\pi\), so the fixed first direction has an interval of distinct opposite unit points in the third band. A direction at a book-spine point has only finitely many opposites in a finite-page book: for a nonpole it has at most one opposite colatitude on each different page and no opposite in its own, and a pole has only the other pole as its opposite. This rules out wider bands in any such book, not just under the displayed coordinates.

## Why all three central rays cannot be thickened

For \(\theta>2\pi/3\) no central direction is a pole: the other two would have colatitude \(\theta\) measured from that pole, and their mutual angle would be \(0\) in the same page or \(2\pi-2\theta<\theta\) in different pages. Nor can any two central directions lie in the same page, because the three central directions would then lie in the union of two pages, which unfolds to a plane. Thus the three centers must occupy distinct open pages.

If all three have genuine bands around them, any sufficiently small angular interval stays on that direction's page by continuity. Its isometric colatitude must have the form \(\phi_i(\delta)=\phi_i(0)+s_i\delta\) with \(s_i=\pm1\). Since the central pair angles are strictly below \(\pi\), for each pair the same one of the two formulas \(\phi_i+\phi_j\) and \(2\pi-\phi_i-\phi_j\) is selected throughout sufficiently small neighborhoods. Its two slopes are therefore a common sign times \(s_i,s_j\). But the cone cross angle near each cyclic pair is \(\theta+\delta_j-\delta_i\), with opposite slopes. This would require \(s_i=-s_j\) for each edge of a triangle, which is impossible. The proof also works with a nonzero **one-sided** interval at each center.

## A wider shifted choice and the role of clipped pairs

The symmetric statement does not optimize all placements of bands. Set \(e=\Theta-2\pi\in(0,\pi)\). Keep the singleton at direction \(0\), and take the two one-sided bands at \(\pi-u\) and \(\pi+e+v\), with \(0\le u\le w_1\), \(0\le v\le w_2\) and \(w_1+w_2\le\pi-e\). Use three book colatitudes \(e/2,\pi-e/2-u,\pi-e/2-v\) on distinct pages. The two angles to the singleton are \(\pi-u\) and \(\pi-v\) (both via the positive pole); the two-band angle is \(e+u+v\) (via the negative pole), and agrees with the cone. A total width \(\pi-e=3\pi-\Theta\) is attained for this shifted family, compared with \(2(\pi-\theta)\) for the original symmetric family.

Also, three bands are possible if inter-band angles are clipped. Put \(\eta=e/16\), take two intervals \([-3\eta,-\eta]\), \([\eta,3\eta]\) about direction \(0\), and a third \([\Theta/2-\eta,\Theta/2+\eta]\). Any angle crossing from the first cluster to the last interval has circular length at least \(\Theta/2-4\eta>\pi\), so every such distance is the sum of the two radii. Put the first cluster into a Euclidean sector of width \(6\eta\), and the last band into a separate Euclidean sector of width \(2\eta\); glue the two sectors at the vertex using [Grenfell's point-gluing theorem, 10.1](https://hexagonmath.org/pdf/2612.03435v1#page=21). This gives a genuine spectrum on those three bands, but they do not form the all-short cyclic configuration above.

These restrictions are on finite-page book models. The compatible prices on the partial cone do not give a price system on the full cone, nor a spectral obstruction to one. In particular the omitted directions include paths that would close a surplus-angle link.
