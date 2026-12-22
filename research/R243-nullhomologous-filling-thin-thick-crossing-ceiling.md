# Thin–thick crossing ceiling for actual null-homologous filling geodesics

**Statement.** Let \(c\) be a primitive, integrally null-homologous filling closed geodesic on a closed oriented hyperbolic surface, with length at most \(U\). Count every unordered pair of distinct projected visits (so an actual \(k\)-fold site contributes \(\binom{k}{2}\)). Then
\[
 N(c)\ \le\ 10e^{U/4}
    +\binom{\lfloor10U\rfloor+1}{2}
    +\binom{\lfloor U/2\rfloor}{2}.                                  \tag{1}
\]
For an onto Heegaard product map at splitting distance at least three, every common-kernel systole satisfies the hypotheses, and \(U\) may be the length of any one actual nontrivial common-kernel trial word. This improves the exponential dependence of the [global injectivity cutoff](R238-exact-joint-systole-and-disk-search-in-one-algebraic-metric.md), from \(O(U^2e^{U/2})\) to \(O(e^{U/4}+U^2)\); one can always take the better bound for a given \(U\). A witnessed opposite-geodesic Fricke score \(J>1\) gives \(U=4\operatorname{arcosh}J\), hence at most \(20J\) in the exponential term. There is no bound here on the best such trial score, no bound for surfaces with cusps, and no claim of the sharp constant. Thick–thin methods and estimates in terms of collar winding have established precedents, e.g. [Basmajian–Parlier–Vo, §§3–4](https://arxiv.org/pdf/2210.12966); the specific improvement uses the two null-homologous through passages in every active collar.

## 1. Actual thick-site count and collar decomposition

For every simple geodesic of length \(0<\ell<1/5\), its usual disjoint embedded open collar has radius \(w=\operatorname{arsinh}(\operatorname{csch}(\ell/2))\). Give it outer radius \(w-1/2\) and inner radius \(w-3/2\). These are positive, in fact \(w>5/2\): \(\sinh(1/10)<10/99\), by bounding the series of \(\cosh t\) by \(1/(1-t^2)\) and integrating, and \(\sinh(5/2)<3^{5/2}/2<8\). Off all open inner collars the injectivity radius is at least \(1/10\). Indeed the ordinary thin-part description on a closed hyperbolic surface gives that each point of smaller injectivity radius lies in the collar of a simple core of length less than \(1/5\), and for a collar point at normal distance \(|r|\) the formula is \(\sinh(\operatorname{inj})=\sinh(\ell/2)\cosh r\) (see [Rupflin–Topping–Zhu, Lemma A.5 and Proposition A.6](https://www.sciencedirect.com/science/article/abs/pii/S0001870813002041)). At \(|r|\ge w-3/2\) this last product is at least \(e^{-3/2}\), since \(\cosh(w-b)\ge e^{-b}\cosh w\) for \(b\ge0\) and \(\sinh(\ell/2)\cosh w\ge1\). This exceeds \(\sinh(1/10)\) by \(\sinh(1/10)<e^{1/10}/10\) and \(e^{8/5}<10\).

Subdivide the primitive period into \(b=\lfloor10U\rfloor+1\) equal geodesic arcs of length \(<1/10\), with endpoints off the finitely many self-intersection visits. An arc has no self-intersection at a thick site: the subloop would have length \(<1/5\) based there, and cannot be contractible because it lifts to a nonconstant geodesic. Two arcs cannot have two different intersections with one at a thick site, since the intervening subarcs would form a loop based there of length \(<1/5\) and hence contractible. The lifted two intervening arcs would then have the same two endpoints; uniqueness would make them overlap. The same distinct pair of short arcs cannot give more than one thick visit pair at the same site either, since each has at most one visit there. Distinct visits on \(c\) cannot have actual open overlap: a deck element registering such overlap preserves the unique lifted complete axis, cannot reverse it (a reversing orientation-preserving hyperbolic-plane isometry would be elliptic of order two), and its stabilizer is cyclic with generator the primitive period of \(c\). This proves the second term of (1), including all visits at sites on inner collar boundaries.

In one outer collar keep just the components of the parametrized period that reach its open inner collar, with their endpoint limits on the outer boundary. They are genuine geodesic arcs: the entire period cannot be in the annulus, as then it is a power of the simple core and not filling. Since the radius gap is one, each kept arc traverses distance at least one in the radial coordinate at both ends, so has length at least two, and there are only finitely many. Their interior parameter intervals are disjoint, also across different collars. The total number \(m\) of kept arcs over all collars is at most \(\lfloor U/2\rfloor\). A core geodesic is intersected positively by filling and evenly by null-homology. Each transverse crossing is in a distinct **full through arc**, meaning one whose two endpoints meet opposite outer boundary circles. To see this, in the lifted collar metric \(dr^2+\cosh^2r\,dx^2\) the geodesic equation is \(r''=\sinh r\cosh r\,(x')^2\). After a crossing into \(r>0\) with \(r'>0\) the radial derivative cannot decrease, so that line continues to the positive boundary; on the backwards ray the negative boundary is reached by the same argument with signs reversed. Tangency at \(r=0\) would mean equality of complete axes, excluded. Thus every active collar has at least two kept full through arcs.

## 2. Actual shift count and use of radial overhead

Fix one active collar and lift every kept arc into the same abstract cyclic cover chart with deck transforms \(x\mapsto x+j\ell\), \(j\in\mathbb Z\). These are genuine geodesic arcs in the full Fermi strip of \(\mathbb H^2\). Put \(X_i=\int |dx|\) over the \(i\)-th arc; its longitudinal range has length at most \(X_i\). If two different arcs have an actual visit pair in this collar, one chosen lift of the first meets an integer shift of the second. Each shift gives at most one pair, by uniqueness between two intersections of geodesic lines; overlapping axes are excluded by primitivity as in §1. Shifts possibly meeting lie in an interval of integers of real length at most \((X_i+X_j)/\ell\), by overlap of projected \(x\)-ranges. There are therefore at most \(1+(X_i+X_j)/\ell\) visit pairs. For two visits of one arc, consider positive shifts of its own chosen lift only, which counts each unordered pair once (lift the two time labels, choose the unique nonzero shift up to inversion). Such shifts are at most \(\lfloor X_i/\ell\rfloor\). This argument only counts necessary lifted incidences and remains valid at a multiple site; every pair of parameters gives its corresponding interval labels and shift. Hence for this collar, with \(m_j\) kept arcs, total lengths \(L_j\), and \(X_j=\sum_iX_i\),
\[
 N_j\ \le\ \binom{m_j}{2}+\frac{m_j X_j}{\ell_j}.                     \tag{2}
\]

Pointwise in the Fermi metric,
\[
 ds\ \ge\ |dx|+\tanh|r|\,|dr|,
\]
by Cauchy–Schwarz using \((\operatorname{sech}r,\tanh|r|)\) as unit coefficients of \((\cosh r|dx|,|dr|)\). Each of two distinguished full through arcs consequently spends at least \(2\log\cosh(w_j-1/2)\) of its length **in excess of** its \(X_i\), by integrating \(\tanh|r|\) from one end to the other. Any other kept arc spends at least one in excess of \(X_i\), irrespective of its endpoint sides: it traverses the radial interval \([w_j-3/2,w_j-1/2]\) twice in \(|r|\), and \(2\tanh(w_j-3/2)>1\). Set
\[
 a_j=4\log\cosh(w_j-1/2),\qquad s_j=L_j-a_j\ge0.
\]
We have \(X_j+(m_j-2)\le s_j\), so separately \(X_j\le s_j\) and \(m_j\le 2+s_j\). Also
\[
  \cosh(w_j-1/2)\ge e^{-1/2}\cosh w_j
     =e^{-1/2}\coth(\ell_j/2)
     \ge \frac{2e^{-1/2}}{\ell_j}.
\]
Thus the second term in (2) is at most
\[
  \frac{e^{1/2}}2\,e^{L_j/4}(2+s_j)s_j e^{-s_j/4}
  \ \le\ (4e^{-1/2}+32e^{-3/2})e^{L_j/4}<10e^{L_j/4}.
\]
The maxima of \(2s e^{-s/4}\) and \(s^2e^{-s/4}\) are \(8/e\) and \(64/e^2\). The last elementary bound follows, for instance, from \(e>27/10\) and \(\sqrt e>8/5\). Each \(e^{L_j/4}\ge\cosh(w_j-1/2)>2\), and for finitely many numbers at least two their sum is no larger than their product (apply \(x+y\le xy\) iteratively; the empty-collar sum is zero). Hence the winding terms sum to at most \(10e^{U/4}\) because \(\sum_j L_j\le U\). The residual binomials sum to at most \(\binom{\lfloor U/2\rfloor}{2}\). Adding §1 proves (1).

The core count and the overhead argument only use filling, primitive period and vanishing integral intersection number with simple curves. They do not depend on finite signed label classifications, perturbation of the geodesic, the normal subgroup's projective currents, or its metric optimization.