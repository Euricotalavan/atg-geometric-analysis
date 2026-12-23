# An actual seam-phase budget gives an explicit uniform marked systolic ratio gap

Keep the actual original strongly irreducible integral-homology-sphere Heegaard splitting of genus \(g\ge2\), with its nontrivial common kernel \(K\), and write \(r=L_K/\sigma\) for a smooth NPC metric on its marked surface. If \(r\le135/52\), the original disk-set distance is at most two. If \(g\ge4\), the same conclusion follows from \(r\le126/41\). In particular for original distance at least three the optimized ratio \(I\) satisfies
\[
          I\ \ge\ 135/52\ >\ 5/2,\qquad
          I\ \ge\ 126/41\ >\ 3 \quad (g\ge4).
\]
These uniform quantitative gaps do not force the tested metric hypotheses, give no conclusion that \(I\) strictly exceeds the new endpoints, and do not identify a disjoint opposite meridian pair.

## 1. Choose actual arc seams by their parameter phases

Let \(c\) be an actual projected shortest nontrivial \(K\)-geodesic, with constant speed on the parameter circle \(\mathbb R/\mathbb Z\). It is primitive, since any proper root would still be in both kernels by torsion-freeness. Distinct visits to the same physical point are pairwise transverse in a smooth metric: equal tangent gives the same smaller-period geodesic, and opposite tangent would identify the geodesic with its reversal and give zero velocity at the midpoint between the visits. Compactness and local injectivity make the actual set of transverse parameter pairs finite. Let \(q\) count its unordered pairs, including every pair at a multiple point. Each directed positive-return subarc at such a contact is essential: a contractible one would lift as a nonconstant geodesic from a point to itself. Its true transverse corner upon closure can be shortened, so its old length is **strictly** greater than \(\sigma\). Thus the shorter circular gap between any contact parameters is \(>1/r\).

Take \(n=5\) or \(6\), write \(h=1/n\), and put \(q_0=(n+1)(n-2)/2\). We show that the genuine \(n\)-arc contact restrictions remain valid whenever
\[
                           r\le\frac{n}{\,2-2/(3q_0)\,}.
\]
This range lies strictly below \((n+1)/2\). First use \(n+1\) equal actual intervals with seams off all contacts. Each is shorter than \(\sigma/2\), there is no contact between adjacent intervals by the preceding strict return bound, and any two intervals have at most one mutual contact. For the last assertion, two distinct contacts would give two intervening subarcs forming a loop shorter than \(\sigma\), hence nullhomotopic; the true geodesic subarcs would then coincide in the universal cover, contrary to transverse contact. Thus \(q\le q_0\). This counts all parameter pairs at multiple points. In particular there are at most \(2q\) distinct contact parameters.

For \(r>n/2\), put \(D=2h-1/r>0\) and \(\delta=D/4\). Phases of the \(n\) equally spaced seams form the actual circle \(\mathbb R/h\mathbb Z\). First forbid the closed \(\delta\)-neighborhoods of the real contact parameters' residues on this phase circle. They occupy total measure at most \(4q\delta=qD\). For a contact whose shorter gap is at least \(2h\), its two visits cannot lie in adjacent seam intervals with seams off contacts. The other possible contacts have shorter gaps \(\gamma\in(h,2h)\), because \(\gamma>1/r>h\) in the asserted range. The other directed gap is greater than \(2h\), since \(n\ge5\). For such a pair, the phase making **these two actual visits** lie in adjacent intervals forms a single interval of length \(2h-\gamma\) on the phase circle, with endpoints at their residues. Indeed, starting at the first visit in the shorter orientation, its own within-interval position must be \(<2h-\gamma\) for the second to land in the very next interval. Its remaining forbidden measure after the two endpoint neighborhoods have been removed is at most \(\max(0,2h-\gamma-2\delta)<D/2\). The strict inequality uses \(\gamma>1/r\).

If \(q>0\), the union of these forbidden sets has measure strictly less than
\[
                        \tfrac32 qD\le \tfrac32 q_0D\le h .
\]
If \(q=0\), no constraint on phase is needed. Choose a surviving phase. Each interval is embedded (a self-contact would have gap at most \(h<1/r\)), and adjacent intervals have no mutual contact. For two contacts between any pair of intervals, the two intervening subarcs together would have length at most
\[
                     2L_K(h-2\delta)= L_K/r=\sigma
\]
by the two endpoint margins in each interval. If contractible, their lifted segments coincide, impossible at a transverse contact. If essential, their true transverse corner can be strictly shortened, again impossible even at equality. Thus each nonadjacent interval pair meets at most once. For \(r\le n/2\), choose any phase avoiding contacts: the gap bound already rules out same or adjacent intervals, and the same two-subarc argument works with \(2L_Kh\le\sigma\). This proves the extended actual \(n\)-arc budget.

## 2. The old marked ribbon exclusions now apply on the larger interval

For \(n=5\), there are only five nonadjacent pairs. If the trace fills, its actual integral null-homology heights after contact perturbation give at least three true ribbon boundaries; thus \(q\ge 2g+1\), by [the actual height and ribbon argument](poincare-r03-five-arc-null-height-contact-budget-forces-an-original-proper-carrier-in-every-genus.md), §1. The only possible filling branch is \(g=2,q=5\). All five nonadjacent pairs must occur, and a true triple is impossible because the nonadjacent pair graph for the five intervals is a 5-cycle. These are exactly the hypotheses of the [actual five-crossing genus-two pentagon theorem](poincare-r03-five-crossing-nullhomologous-genus-two-filling-traces-are-two-actual-complementary-pentagons.md): the two extreme face cycles give the true inequality \(r>10/3\). This contradicts the new \(n=5\) threshold \(135/52\).

For \(n=6\) and \(g\ge4\), the budget is nine pairs; the same height bound leaves only \(g=4,q=9\) and three ribbon boundaries. All nine possible nonadjacent pairs occur, and genuine multiple contacts can be perturbed while retaining the named interval phases of every pair. The [exact six-arc ribbon calculation](poincare-r03-six-arc-systolic-contact-budget-forces-proper-original-carrier-in-genus-at-least-four.md), §§1–2, uses only these actual interval incidences and the three-height condition after establishing the budget. Its rotation and boundary calculation excludes this remaining filling branch. Thus the \(n=6\) threshold \(126/41\) also excludes filling.

In each case a genuine regular ribbon of the nontrivial common-kernel loop, after capping its actual exterior disks, is a proper essential subsurface. Relative Loop in each original handlebody gives an actual meridian inside it; an essential rim is disjoint from both, proving distance at most two. Taking infima over smooth NPC metrics for distance at least three gives the asserted lower bounds, which apply to the actual cone optimum by the [same-marked-domain approximation theorem](poincare-r03-npc-limit-has-marked-smooth-and-euclidean-cone-approximations-in-one-conformal-class.md).