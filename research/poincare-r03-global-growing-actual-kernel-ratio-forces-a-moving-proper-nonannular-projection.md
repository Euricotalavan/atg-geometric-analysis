# Growing actual kernel ratio forces a moving proper nonannular projection

For closed \(\Sigma_g,\ g\ge2\), and actual pants vertices \(P,Q\), set
\[
D=d_{\Sigma_g}(P,Q),\qquad
R=\max_{Y\subsetneq\Sigma_g,\ \xi(Y)>0}d_Y(P,Q).
\]
Here \(Y\) ranges over connected essential subsurface classes, \(\xi(Y)=3g(Y)-3+|\partial Y|\), and a coefficient is the diameter of the union of the two usual nonempty subsurface projections in the curve graph of \(Y\) (including the usual Farey convention at complexity one). In particular these are not annular coefficients. There is a genus-dependent constant \(C_g\) with
\[
                  d_{\mathcal P}(P,Q)\le C_g(1+D)(1+R)^{3g-4}.
\]
Consequently, for any hypothetical sequence of actual simply connected genus-\(g\) original splittings with \(d_{\mathcal C}\ge3\) and \(I_K\to\infty\), **every** pair of actual meridional pants completions of a closest opposite meridian pair has a proper nonannular coefficient tending to infinity, in the sense that one can choose a maximizing domain in each example with those values tending to infinity, uniformly over the choices of completions. The domains can vary and the projections are of the chosen completions, not of the entire disk sets.

## 1. Count all large nested pants domains

[Vokes, Theorem 1.1, physical p. 2 and Example 2.3, physical p. 7](https://arxiv.org/pdf/1711.03080#page=7) gives the hierarchically hyperbolic structure of the pants graph with the exact positive-complexity nonannular domains and the usual subsurface projections (diameter convention in §2.1, physical p. 5). In particular \(R\) is a finite maximum: projection distance is uniformly coarsely Lipschitz in the pants path length on this fixed surface, by the projection axiom, and these diameter values are integers. The whole surface projects to the actual cuffs of the decomposition. A strict nesting chain has at most \(k=\xi(\Sigma_g)=3g-3\) vertices, including its whole-surface root, as in Vokes's finite-complexity check, physical p. 11. Indeed each proper nesting lowers \(\xi\): cut on the distinct essential nonperipheral boundary circles of the smaller domain (ignore parallel copies and collars); at least one cut is made for a proper nesting and the smaller domain is a component up to its annular collars.

For the fixed endpoints \(P,Q\), [Behrstock–Hagen–Sisto II, Definition 1.1(6), physical p. 10](https://arxiv.org/pdf/1509.00632#page=10) gives constants \(\lambda\ge1,E\) such that at a domain \(W\) all properly nested domains with coefficient \(>E\) lie inside at most \(\lceil\lambda(1+d_W(P,Q))\rceil\) named proper subdomains of \(W\), allowing equality with a named child. These covering children need not themselves have large coefficient. Start at \(W=\Sigma_g\) and recurse on **all** the named children, retaining their actual domain marks. Along any branch the nesting is strict. Thus every proper domain of coefficient \(>E\) occurs somewhere in this finite tree: if it has not yet occurred, the large-link covering puts it below one child, and the strict chain cannot continue beyond complexity. Counting occurrences overcounts distinct domains harmlessly. The root has at most \(N_0=\lceil\lambda(1+D)\rceil\) children; every other node has at most \(N=\lceil\lambda(1+R)\rceil\) children. There are at most \(k-1\) nonroot layers, so there are at most \(N_0\sum_{j=0}^{k-2}N^j\) proper domains of coefficient \(>E\).

Choose the fixed threshold in [Vokes, Corollary 1.2, physical pp. 2–3](https://arxiv.org/pdf/1711.03080#page=2), equivalently [BHS II, Theorem 4.5, physical p. 22](https://arxiv.org/pdf/1509.00632#page=22), strictly above \(E\) and at least the threshold required by the distance formula. The sum of all its retained coefficients is at most \(D+R N_0\sum_{j=0}^{k-2}N^j\), since all proper terms are counted, each at most \(R\). Its upper direction with fixed multiplicative and additive constants gives the stated bound, using \(k-1=3g-4\). No effectiveness of the numerical hierarchy constants is needed.

## 2. Apply this to actual closest meridians, keeping the original level

Write \(D_{\mathcal P}\) for the minimum actual meridional pants displacement of the splitting. If the sequence had infinitely many terms with \(D_{\mathcal P}\) below a fixed integer bound, the [effective bounded-pants theorem, §2](poincare-r03-global-bounded-actual-disk-pants-displacement-effectively-bounds-the-simply-connected-kernel-ratio.md) would give a fixed upper bound on \(I_K\) along those terms, using the literal simply connected input and the original \(d_{\mathcal C}\ge3\). Hence \(D_{\mathcal P}\to\infty\).

On each actual original level take meridian rims \(a,b\) realizing the minimum Hempel distance and any actual meridional pants decompositions \(P,Q\) extending them, respectively (extend after the actual disk cut on each side). Every cuff of \(P\) is at distance at most one from \(a\) in the closed curve graph, and likewise for \(Q,b\); hence \(D\le d_{\mathcal C}+2\). The original Hempel distance is bounded in terms of the genus for these finite-group outputs, by the [independent Hamenstädt–Jäckel sieve](poincare-r03-global-independent-hyperbolization-confines-finite-group-heegaard-escape-near-disk-sets.md). Write \(L_g\) for this upper bound. Therefore in every such pair of completions
\[
 D_{\mathcal P}\le d_{\mathcal P}(P,Q)\le C_g(3+L_g)(1+R)^{3g-4}.
\]
This proves the uniform moving-domain conclusion. It gives no claim about one fixed domain, no assertion about projection distance of the disk sets themselves, no genus-only upper bound, and no construction of a simply connected escape sequence.