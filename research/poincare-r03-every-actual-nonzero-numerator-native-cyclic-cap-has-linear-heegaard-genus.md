# Every actual nonzero-numerator native cyclic cap has linear Heegaard genus

Fix either supplied genuine hyperbolic nonfibred native parent \(E=E_j\) of [the ordinary cyclic gradient theorem](poincare-r03-the-actual-ordinary-cyclic-native-exteriors-have-positive-rank-and-heegaard-gradients.md). Write \(E_m\) for its actual ordinary cyclic exterior cover, with true covering marking \((\mu_m,\lambda_m)\mapsto(m\mu,\lambda)\), and \(X_m(p,q)=E_m(p\mu_m+q\lambda_m)\) for the genuine filled manifold for a coprime slope pair.

There is a positive constant \(a_E\) and a cutoff \(m_E\), both depending only on the fixed supplied parent, such that
\[
                 a_E m\ \le\ g(X_m(p,q))\ \le\ 2m+1
                      \qquad(m\ge m_E,\quad p\ne0).
\]
This is uniform over **all** genuine nonzero-numerator slopes, with no congruence in \(m,p,q\). In particular it applies to every sufficiently high full cyclic branched degree and to all reciprocal slopes simultaneously. It is a Heegaard-genus bound, not an all-degrees rank bound; \(\lambda_m\) (numerator zero) is not included.

## 1. The genuine covering horotorus gives absolute length linear in \(m|p|\)

Choose a fixed embedded horocusp in the actual one-cusped hyperbolic \(E\). Its preimage in \(E_m\) is one embedded horocusp: the actual cyclic character is onto on \(\pi_1(\partial E)\) because the true meridian has degree one. If \(u,v\in\mathbb R^2\) are the fixed Euclidean translations for \(\mu,\lambda\), the genuine lifted lattice is spanned by \(mu,v\), with the same Euclidean metric on the universal horosphere. Write \(w=\operatorname{dist}(u,\mathbb R v)>0\). Then at this actual lifted horotorus,
\[
               \ell(p\mu_m+q\lambda_m)=\|mpu+qv\|\ \ge\ m|p|w.
\]
These are ordinary Euclidean lengths on embedded horotori, not area-normalized lengths. The chosen cusp need not be maximal. The genuine exterior rank/Heegaard comparison supplies \(g(E_m)\ge1+cm\) for a fixed \(c>0\).

## 2. A long actual cap either lies on a splitting level or already forces its genus large

Use only part (1) of [Futer–Purcell, *Explicit Dehn filling and Heegaard splittings*, Theorem 1.1, printed p.626, physical p.2](https://archive.intlpress.com/site/pub/files/_fulltext/journals/cag/2013/0021/0003/CAG-2013-0021-0003-a007.pdf#page=2): if the actual slope has ordinary length \(>2\pi(2g-1)\), its genuine cap core is isotopic into the genus-\(g\) Heegaard surface of the filled manifold. The original paper flagged an area-sweepout dependency; §3 below records the modern multiplicity-genus justification for the exact estimate used here in the closed filling case. We do not use its condition on a shortest longitude, or claim that the genus-\(g\) surface itself is an exterior splitting.

The elementary drilling comparison is \(g(X\setminus\operatorname{int}\nu K)\le g+1\) when the actual curve \(K\) is isotopic into a genus-\(g\) level of \(X\). To see this, put \(K\) on the level and pick two distinct points on it. Push the interiors of its two complementary arcs a short way into opposite banks. Each is boundary-parallel there by its actual disk in the level collar. Move the neighborhood of one bridge arc into the opposite bank as a 1-handle attached at its two feet. Its core, closed by the genuine boundary-parallel arc in the receiving bank, is the original \(K\). The bridge disk in the receiving bank has a ball collar meeting its boundary in a disk containing both feet and a thin band between them. This ball together with the transferred 1-handle is a genuine solid torus with core \(K\); it meets the remainder of the receiving bank in a disk. Drilling its core leaves \(T^2\times I\) attached along that disk to the old genus-\(g\) handlebody with one boundary collar ball removed. This is a compression body with negative torus and \(g\) 1-handles; for example choose its old complete disk system away from the single attaching disk and cut to the actual torus collar with a ball collar. The giving bank with its trivial bridge drilled is a genus-\((g+1)\) handlebody, as seen by cutting off the bridge collar ball before adding its single tunnel. Their common positive surface has genus \(g+1\). This uses the original knot isotopy and therefore its actual exterior, not a homotopic replacement.

Set \(g_*=\max(1,g(X_m(p,q)))\), using one ordinary stabilization of an actual genus-zero splitting if needed. If \(\ell(p\mu_m+q\lambda_m)>2\pi(2g_*-1)\), the core theorem and genuine drilling construction give \(1+cm\le g(E_m)\le g_*+1\), thus \(g_*\ge cm\). Otherwise \(g_*\ge\ell(p\mu_m+q\lambda_m)/(4\pi)+1/2\). Consequently
\[
       g_*\ \ge\ \min\left\{cm,\ \frac{m|p|w}{4\pi}+\frac12\right\}.
\]
Take \(a_E=\min\{c,w/(4\pi)\}\) and \(m_E\) large enough that \(a_E m_E>1\). Then \(g_*>1\), so \(g_*=g(X_m(p,q))\), uniformly in every integer \(p\ne0\). Filling the single negative torus in the genuine genus-\(2m+1\) lifted compression body of \(E_m\) turns it into a handlebody with the very same positive boundary. This gives the claimed upper bound, including all the marked reciprocal cases.

## 3. The area-sweepout dependency in the published core theorem

For this use of part (1), the filling is closed. The proof of the quoted core theorem uses Futer–Purcell's Lemma 3.8 only on the compact compression-body pairs of a thin untelescoping (see their printed pp.633–635, 637–644). Each common thin boundary can be taken at its least-area representative, or cut through the one-sided least-area representative when the original surface is the boundary of its twisted neighborhood. The actual oriented boundary in the latter cut is its orientable double cover; that immersion was least area in its homotopy class, so on the cut it is stable as well. The relevant least-area realization and double-cover alternative are [Freedman–Hass–Scott, Theorem 5.1, printed p.626, physical p.18](https://www.math.ucdavis.edu/~hass/Research/Papers/Minimal/FreedmanHassScott82.pdf#page=18), as used in Futer–Purcell Lemma 3.6. All the compact cutting regions inherit the actual negative upper sectional-curvature bound \(\kappa<0\).

For an orientable level of genus \(h\) in any of those compact regions, the needed estimate is a sweepout with maximal area at most \(4\pi(h-1)/|\kappa|+\epsilon\). Here is why the modern relative min-max input gives exactly this estimate without needing to identify an index-one surface isotopic to the level. Each group of negative boundary components is the negative boundary of an actual compression body with that level as its positive boundary. Its total negative Euler characteristic is at most \(2h-2\) by the 1-handle description. Hence by Gauss–Bonnet the area of either union of stable minimal boundary components is at most \(4\pi(h-1)/|\kappa|\). If the sweepout width equals the larger endpoint area, this already gives the bound.

For width above the endpoint areas, use the relative Simon–Smith width realization with stable boundary (the relative construction in [Ketover–Liokumovich–Song, §6.2, Theorem 6.2 and the first paragraph of its proof, physical pp.60–61](https://arxiv.org/pdf/1911.07161#page=60); see also [Colding–Gabai–Ketover, Proposition 4.5, physical p.8](https://web.math.princeton.edu/facultypapers/Gabai/Heegaard.Survey.0.55.pdf#page=8) for actual compression-body pairs). Only the realization and topology bound are needed, not the further conclusion that an interior component must occur. The width realization step is the strictly mean-convex collar version of Simon–Smith applied to the saturated sweepout of the compact pair: the width gap permits the outward strictly mean-convex enlargement and the squeezing comparison described at the start of the cited §6.2 proof. This step does not need a relative level to extend as a strongly irreducible connected splitting of the ambient closed manifold. In the nonstrictly stable case make an arbitrarily small smooth conformal perturbation equal to one with vanishing first derivative on the stable boundary and positive second normal derivative there. The same boundary remains minimal and becomes strictly stable (the second variation gains a positive multiple of the squared normal variation). Use the perturbed upper curvature bound and return to the original metric by uniform metric comparison, with arbitrarily small slack, on each fixed compact pair. Thus the metric of the actual filling solid torus used in the core argument need not be altered.

In detail the width is a sum of multiplicity-weighted areas of embedded minimal components \(S_i\) of orientable genus \(g_i\) or nonorientable crosscap number \(k_i\). The exact [Ketover weighted genus bound, Theorem 1.2, equation (1.8) and Remark 1.4, physical pp.4–5](https://arxiv.org/pdf/1312.2666#page=4) is
\[
      \sum_{\rm or} n_i g_i+\frac12\sum_{\rm nonor} n_i(k_i-1)\ \le\ h,
\]
with even \(n_i\) for nonorientable components. Combined with Gauss–Bonnet and \(K_{S_i}\le\kappa<0\), this bounds the width by
\[
 \frac{4\pi}{|\kappa|}\left(h-\sum_{\rm or}n_i-\frac12\sum_{\rm nonor}n_i\right)
 \ \le\ \frac{4\pi(h-1)}{|\kappa|}.
\]
There is at least one component in the positive-width case. The proof needs arbitrarily small slack only, allowed by the strict slope inequality. The remaining geometric graphic, core isotopy and actual amalgamation are Futer–Purcell's Theorems 4.1 and 1.3 and Lemma 5.1. Thus the exact ordinary-length implication above uses the modern area bound but no recognition or geometrization of an unknown closed source. The positive exterior gradient is used only for the already supplied hyperbolic nonfibred parent.
