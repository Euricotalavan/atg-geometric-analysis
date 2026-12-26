# Every actual ramified spanning disk in a simple threefold knot cover has at least twice the base knot genus many pseudobranch contacts

**R576 — exact relative Thurston norm obstruction, independent of source recognition and of embedding the projected surface.** Supply a genuine connected simple irregular threefold covering \(p:Q\to S^3\) over an actual knot \(K\) in the independently known sphere. Let \(B,J\) be the true ramified and pseudobranch knots. If \(D\subset Q\) is an actual embedded spanning disk of \(B\), transverse to \(J\) in \(a\) actual interior points, then
\[
                             a\ \ge\ 2g(K).
\]
Here \(g(K)\) is the true ordinary Seifert genus of the base knot. In particular \(a\ge2\), since a connected simple threefold covering over a knot cannot have the unknot as its base. More generally if \(S\) is any actual compact connected oriented embedded Seifert surface for \(B\) of genus \(h\), with \(a\) actual transverse contacts with \(J\), then \(2h+a\ge2g(K)\). The bound is on a genuine spanning surface, not the signed algebraic intersection alone.

For any genuine bridge presentation of the base with at least three bridges and curve-graph disk-set distance \(d_{\mathcal C}\), the disk case satisfies the stronger explicit integral register
\[
                      a\ge 2g(K)\ge d_{\mathcal C}-1.
\]
Consequently for the [actual fixed-ramification normalized high-distance family](poincare-r03-every-actual-normalized-threefold-source-has-ramification-preserving-presentations-of-unbounded-bridge-distance.md), its minimum possible actual ramified disk contact number tends to infinity at least linearly with the iterate, \(a_{\min}(n)\ge n\tau_{\mathcal C}(f)-O(1)\), even though the source, ramified knot, and existence of its spanning disk are genuinely unchanged. No projection of a spanning disk is assumed an embedded surface, no knot-exterior meridional-smallness is inferred, and no converse realization assertion is made.

## 1. The physical punctured spanning surface represents the primitive base class

Orient \(K,B,J\) compatibly using the actual degree-one maps of the ramified and pseudobranch cores onto \(K\). In a genuine sufficiently small tubular neighborhood \(\nu K\) of the base knot the inverse image consists of the actual two tubes \(\nu B,\nu J\), with transverse local degree two at \(B\) and degree one at \(J\). These are ordinary solid-torus neighborhoods with their actual core projections and local cyclic normal-disk charts. The true branch set has no additional preimage: every point of \(K\) has its one double and one ordinary point.

Take the supplied genuine \(S\), with actual transverse interior contacts with \(J\) and boundary \(B\). By a genuine boundary collar straightening of \(S\) in the normal disk tube of \(B\), it meets a sufficiently small \(\nu B\) in a single annular boundary collar (this adjustment is disjoint from \(J\)). At each actual transverse contact with \(J\), for a sufficiently small \(\nu J\), the intersection is one genuine disk crossing the ordinary core once; these can be taken disjoint. By compactness the portions away from these actual collars and contact charts miss still smaller tubes. Shrinking the one common actual base tube \(\nu K\) therefore gives simultaneously these precise intersection models in its two inverse tubes. The corresponding punctured surface \(S^\circ=S-\operatorname{int}(S\cap(\nu B\cup\nu J))\), taking the outside side of the boundary annular collar, has genus \(h\) and \(a+1\) boundary components. It is genuinely mapped by \(p\) as a proper map of pairs
\[
           p|_{S^\circ}:(S^\circ,\partial S^\circ)
                    \longrightarrow (E(K),\partial E(K)),\qquad
              E(K)=S^3-\operatorname{int}\nu K .
\]
In particular its interior misses the base boundary because we cut off the actual full inverse image of the tube. It is immaterial whether portions of this map meet each other in the target exterior.

Compute the integral relative homology class by its real boundary. The outer boundary of \(S^\circ\) is parallel to \(B\) in the genuine boundary collar. Its projection on the base torus has longitudinal coefficient \(+1\) or \(-1\), because after inclusion into the base solid torus it is the class of the degree-one projection \(p|_B:B\to K\), up to the chosen orientation of the surface. The transverse branching order two can affect a meridional coefficient but cannot multiply the longitudinal coefficient. Each of the other \(a\) rim circles bounds the actual small contact disk on \(J\); its true unramified local projection lies in a normal solid-torus patch over a short interval of \(K\), and represents a meridian of the base torus with coefficient \(+1\) or \(-1\), hence longitudinal coefficient zero. These are the actual projected curves, not chosen preferred framing representatives.

Let \(\mu,\lambda\) be the genuine preferred base meridian and longitude. The relative boundary map for the actual exterior of a knot in the known sphere identifies
\[
 H_2(E(K),\partial E(K);\mathbb Z)\ \xrightarrow{\ \partial\ }\ 
       \ker(H_1(\partial E(K);\mathbb Z)\to H_1(E(K);\mathbb Z))
       =\mathbb Z\lambda
\]
isomorphically (ordinary knot exterior homology has \(H_2=0,\ H_1=\mathbb Z\mu\)). The total actual projected boundary is in this kernel, as it is the boundary of the displayed relative surface cycle. Its longitudinal coefficient is exactly \(\pm1\) by the physical calculation. Hence the genuine proper map represents a primitive generator
\[
                         p_*[S^\circ,\partial S^\circ]
                              =\pm z_K
           \quad\text{in }H_2(E(K),\partial E(K);\mathbb Z).
\]

## 2. Singular norm and the actual distance consequence

Apply [Gabai, *Foliations and the topology of 3-manifolds*, Definition 6.16 and Corollary 6.18, printed p.484/physical p.40](https://projecteuclid.org/journals/journal-of-differential-geometry/volume-18/issue-3/Foliations-and-the-topology-of-3-manifolds/10.4310/jdg/1214437784.pdf#page=40). Its singular relative norm is defined by genuine proper maps of compact oriented surfaces representing multiples of the relative class; the theorem identifies it exactly with the ordinary Thurston norm on a compact oriented three-manifold. In particular for the actual proper map in §1,
\[
                            x(z_K)\le x(S^\circ)
                                        =\max\{0,\,2h+a-1\}.
\]
For the nontrivial actual \(K\) the primitive relative exterior Thurston norm is \(x(z_K)=2g(K)-1\). To recall the ordinary surface argument, an embedded minimal-genus Seifert surface gives this upper bound. Conversely take an embedded oriented norm-minimizing representative of the primitive class. Discard closed components (they are null in the actual \(H_2(E(K))\)), and cap any inessential boundary circles using innermost unmarked torus disks pushed off in the boundary collar, without increasing complexity or changing the relative class. Its remaining essential boundary circles are mutually disjoint, hence parallel primitive slopes. Their oriented sum is \(\pm\lambda\), so those slopes are longitudes whose oriented net multiplicity is \(\pm1\). Cancel opposite parallel boundary circles by attaching annuli in successive actual boundary collars, choosing adjacent oppositely oriented circles and matching the surface orientations. This does not increase complexity; closed components formed in this process can again be discarded. We are left with a connected oriented surface with one longitudinal boundary circle, of complexity no greater than the original norm. Attach its actual longitude annulus inside the tube to the true core \(K\). The resulting genuine Seifert surface has genus at least \(g(K)\), proving the lower bound. Thus the claimed equality uses only actual ordinary surface gluing in this known knot exterior.

Since \(K\) is nontrivial by its genuine transitive simple \(S_3\) monodromy, \(2g(K)-1>0\). The displayed norm inequality forces \(2h+a-1\ge2g(K)-1\), giving the first claimed genus-contact bound, including the case \(h=0\). In particular the degenerate \(a=0,1\) actual disk cases are excluded already by this argument.

For the distance consequence use [Bachman–Schleimer, *Distance and bridge position*, Corollary 6.1 and its proof, printed p.233/physical p.14](https://sschleimer.warwick.ac.uk/Maths/2005distance_bridge.pdf#page=14). In their actual arc-and-curve disk-set convention the distance of a knot in bridge position is at most \(2g(K)+1\), by Theorem 5.1 on a genuine essential minimal-genus spanning surface with its one boundary component. To compare to the curve-graph distance actually used in the normalized family, [Ichihara–Ma, *A random link via bridge position is hyperbolic*, §5 immediately before Theorem 5.1, physical p.8](https://arxiv.org/pdf/1605.07267#page=8) gives the exact known-sphere bridge comparison: \(d_{\mathcal C}=d_{\rm BS}\) if \(d_{\rm BS}\ge1\), and \(d_{\mathcal C}\) is zero or one if \(d_{\rm BS}=0\). Hence the genuine \(d_{\mathcal C}\le2g(K)+1\) in either case. The actual disk bound yields \(a\ge d_{\mathcal C}-1\).

In the genuine normalized high-distance construction the actual \(B\) and its disk are preserved under the source comparisons, but \(J\) and the actual base knot vary; for its true bridge distance \(d_{\mathcal C}(n)=n\tau_{\mathcal C}(f)+O(1)\) with positive stable translation length. For each \(n\), every transverse embedded spanning disk of the real ramified knot in that actual cover satisfies the same proved inequality. A disk exists in every row and can be made transverse, so the least contact number is a finite nonnegative integer. Taking its minimum gives the stated unbounded linear lower estimate, without any assumption about how those minimum disks or their intersection points are related between different recipients. \(\square\)