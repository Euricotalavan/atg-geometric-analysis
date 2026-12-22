# Quantitative CAT(0) relays from finitely many short mixed wire tests

This is a finite sufficient criterion for approximate common-price warped chains. It is not a construction of the required mixed spectral wires or of H³.

## 1. A metric lemma with linear accumulation of normalized local defects

In one CAT(0) space take ordered vertices \(p_0,\ldots,p_n\) joined by their actual geodesics, with positive lengths \(\ell_i=d(p_{i-1},p_i)\). Set \(L=\sum\ell_i\). At each internal vertex \(p_i\), take the actual two sites on \([p_i,p_{i-1}]\), \([p_i,p_{i+1}]\) at a common positive distance \(s_i\le\min(\ell_1,\ell_i,\ell_{i+1})\), and suppose their actual mixed distance is at least \(2s_i-e_i\), with \(0\le e_i\le 2s_i\). Define
\[
 E_i=2\sqrt{e_i/s_i}+e_i/s_i,\qquad E=\sum_{i=1}^{n-1}E_i.
\]
If \(E<1\), then
\[
 0\le L-d(p_0,p_n)\le\sum_{i=1}^{n-1}\ell_{i+1}\sum_{j=1}^i E_j\le L E.
\]
The tests are at finite radii; there is no assumed Alexandrov angle lower bound.

**Proof.** Let \(r_i=d(p_0,p_i)\) and \(\kappa_i=(r_{i-1}+\ell_i-r_i)/\ell_i\). We inductively have \(r_i\ge r_{i-1}\) and \(\kappa_i\le\sum_{j<i} E_j\), starting at \(r_1=\ell_1,\kappa_1=0\). At \(p_i\) abbreviate \(s=s_i\), \(e=e_i\), and let \(a,b\) be the tested sites toward \(p_{i-1},p_{i+1}\). The midpoint \(m\) of \([a,b]\) satisfies
\[
 d(p_i,m)^2\le s^2-d(a,b)^2/4\le se
\]
by CAT(0) squared convexity. Take \(c\in[p_i,p_0]\) at distance \(s\), which is possible since \(r_i\ge\ell_1\). The Euclidean comparison angle \(\alpha\) at \(p_i\) of the triangle with other vertices \(p_0,p_{i-1}\) satisfies
\[
 1-\cos\alpha=
 \frac{r_{i-1}^2-(r_i-\ell_i)^2}{2r_i\ell_i}
 =
 \frac{\kappa_i(2r_{i-1}-\kappa_i\ell_i)}{2r_i}\le \kappa_i.
\]
This also holds for \(i=1\), when \(a=c\) and \(\alpha=0\). CAT(0) comparison in this triangle gives \(d(a,c)^2\le2s^2\kappa_i\). Apply squared convexity now to \(c\) and the midpoint of \(a,b\), rearranged:
\[
d(c,b)^2\ge 2d(c,m)^2+d(a,b)^2/2-d(c,a)^2.
\]
Since \(E_i<1\), \(s-\sqrt{se}>0\). Inserting \(d(c,m)\ge s-\sqrt{se}\) and \(d(a,b)\ge2s-e\) gives, even discarding positive terms, \(d(c,b)^2\ge 4s^2-2s^2(\kappa_i+E_i)\). Thus the comparison angle of \(c,p_i,b\) has cosine at most \(-1+\kappa_i+E_i<0\). The full triangle \(p_0,p_i,p_{i+1}\) has no smaller comparison angle at \(p_i\), by the CAT(0) comparison inequality for equal truncated rays. Its third length satisfies
\[
r_{i+1}^2\ge r_i^2+\ell_{i+1}^2+2r_i\ell_{i+1}(1-\kappa_i-E_i)>r_i^2.
\]
Subtract from \((r_i+\ell_{i+1})^2\), and factor the difference using \(r_{i+1}\ge r_i\), to obtain \(\kappa_{i+1}\le\kappa_i+E_i\). The route bound follows by summing the successive endpoint-distance deficits. No lower bound on all side lengths relative to one another is used besides the declared existence of the short tests.

## 2. An exact finite-menu condition in the H³ warped-chain problem

Use the geometric optical candidate from the R182 nonflat epigraph construction: \(B=H^2\), \(Y=B\times\mathbb R\), \(G=1/z\) in upper-half-plane coordinates, and \(g_{H^3}=g_B+G^2d\theta^2\). A target finite menu has finitely many distinct \(\theta\)-stations. For small \(\Delta\), subdivide each positive gap between them into equal gaps lying in \([\Delta/2,\Delta]\), then use the alternating convex epigraph lip at half the relevant angular width over each seam. For every requested cross-page row choose one minimizing candidate optical polygon in those coordinates. The genuine geometric optimization has compact sublevels, and the geometric optical approximation error tends to zero uniformly on the finite menu by the R182 length comparison, independently of pricing. All the chosen contact base coordinates lie in one fixed compact ball once \(\Delta\) is small. Its \(G\) has a positive minimum, so both terminal and interior optical legs have length at least \(c\Delta\), for a positive constant \(c\) depending on the menu. There are \(O(1/\Delta)\) legs, and the sum of their lengths for each chosen minimizer is uniformly bounded. Same-\(\theta\) rows use the exact pure \(B\) geometry.

It is sufficient to find, for each such finite input and refinement, **one fixed-field compatible price** with the following finite roster:

1. Actual terminal labels in their pure pages and every chosen contact labeled once, as an actual common slot of its two incident page placements. The required pure geometries need only be preserved on the finite contact, terminal and probe sites used for the menu.
2. Exact pure-leg lengths and exact positions of actual radius \(s=c'\Delta\) probes on each side of every chosen route junction, with \(0<c'<c\). It suffices to price their three collinear within-leg distances, which force the true position by CAT(0) uniqueness.
3. The \(O(1/\Delta)\) mixed probe chords for each requested row at least \(2s-e(\Delta)\), simultaneously across the menu, with \(e(\Delta)=o(\Delta^3)\). More generally any allocation with the sum \(E=o(1)\) separately for each row suffices.

The true selected distance is at most the optical route by triangle inequality. Section 1 bounds it below by that same route length minus \(o(1)\). Thus fixed-field cofinal compactness would give H³. This criterion does not demand a price for an infinitely large epigraph seam, a relative full-price extension of the previous optical chart, or exact infinitesimal normal opposition, unlike the stronger sufficient R182 interface theorem. It does demand actual finite shared labels and decisive finite mixed lower bounds at all selected contacts under one price. Separate prices for the local chord tests, optimistic spectral rates, or a list of unattached geometric paths do not qualify.
