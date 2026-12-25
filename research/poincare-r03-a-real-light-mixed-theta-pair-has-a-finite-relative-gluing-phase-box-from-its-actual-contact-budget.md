# A real light mixed theta pair has a finite relative gluing-phase box from its actual contact budget

Keep the two supplied marked local old diagrams of the connected light mixed three-contact theta chart of genus three. The common actual neighbourhood \(N\) of the two selected curves \(a,b\) is \(F_{1,3}\); its true connected outside \(S\) is a pair of pants with three specific cuffs \(c_0,c_1,e\). Fix one compatible match of the physical \(N\)-marks and of the boundary identifications for the two copies of \(S\), so that the two full local diagrams include their labelled proper arc systems on this \(S\), not just the pants subgroup words. Assume the resulting fixed graph \(\Gamma=\mathcal A\cup b\), for one true full old disk system \(\mathcal A\), has only real disk faces, as in the local-width atlas. Let \(B_0\) be the two retained opposite rim curves on a chosen reference gluing; together with the same true \(b\) they give that opposite disk system. Assume each physical cuff is nontrivial in that genuine opposite bank, as in the old based-cuff tests.

Every compatible actual gluing relative to these same boundary marks differs from the chosen reference by some boundary multitwist
\[
                      B(\mathbf n)=T_{c_0}^{n_0}T_{c_1}^{n_1}T_e^{n_e}(B_0)
\]
on the genuine \(S\), read as a multicurve in the closed old level. For a true full diagram of width profile \(9/9\) or \(9/10\) with total contact at most \(29\), there are explicit, finite bounds on all three \(n_i\), given below by curves tested in the **same** physical level. This does not assert that a local pair extends to a full diagram, or that all coordinates in the box pass the actual strong/full-contact tests.

## 1. A genuine test curve sees exactly one twist

Once the common labelled \(N\)-match and the prescribed boundary identifications have been fixed, any two extensions across the same true \(S\) differ by an orientation-preserving self-map of the pair of pants fixing all boundary points. Its relative mapping class is a product of the three boundary twists by [Farb–Margalit, §2.2.2 and Proposition 3.19, physical pp. 67, 102](https://euclid.nmu.edu/~joshthom/teaching/ma589/farbmarg.pdf#page=102): cap the three boundaries by once-marked disks, use the trivial pure group of the three-marked sphere, and remove the puncture isotopy on small disks; its three integer rotations give the possible boundary twists. Conversely each of those twists has support in a collar disjoint from the marked \(N\), so gives a legitimate relative change. This describes the relative phases for the **fixed** boundary match; it does not identify different endpoint correspondences or local charts.

For each actual cuff \(c_i\) (where the third index denotes \(e\)), choose two distinct points there and join them by one embedded essential return arc in the genuine \(S\) and one in the genuine \(N\). Both arcs are chosen off the other cuffs. In the pair of pants the return can separate its two other boundaries; in \(F_{1,3}\) there is likewise a return separating another boundary from the rest. Their union, rounded at the two points, is an actual simple test loop \(\tau_i\). The two arcs are essential relative to their boundary, so neither bounds a bigon with \(c_i\): any disk bigon has interior disjoint from \(c_i\) and would put the corresponding return arc into its chosen shore as a boundary-parallel arc. Thus \(i(\tau_i,c_i)=2\) and \(i(\tau_i,c_j)=0\) for \(j\ne i\).

The cuff also satisfies \(i(c_i,B_0)>0\). Otherwise it has a representative simultaneously disjoint from the genuine complete system \(B_0\cup b\), since \(c_i\) misses \(b\) already and this whole rim system is disjoint. A loop off a complete system is nullhomotopic in the corresponding bank: cutting those real disks leaves an actual ball, and the loop lies on its punctured boundary. This contradicts the hypothesis on the very cuff. The corresponding contact number is unchanged by the boundary multitwists since these preserve all cuff classes.

## 2. A full diagram gives the quantitative phase bound

Draw \(\tau_i\) in general position with the actual \(\Gamma\), away from its vertices, and let \(M_i\) be the maximum number of its arc pieces in any one true disk face. Its intersections with \(\Gamma\) and this finite integer come from this actual fixed local chart. Let \(I_i=i(\tau_i,B_0)\) be the ordinary geometric intersection of the actual test curve and the chosen reference multicurve.

In a supplied full diagram with this fixed first old chart, the number of contacts of the other old **retained** rims with \(\Gamma\) is at most \(20\). Indeed they miss the selected \(b\), and the full \(\mathcal A\)-to-\((b\cup B(\mathbf n))\) budget is at most \(29\), with at least \(9\) already spent on \(\mathcal A\cap b\). This counts actual common contacts of the one full diagram. In particular the \(A_{\rm retained}\)-to-\(B_{\rm retained}\) contacts spend at most \(29-(9+9-3)=14\) in profile \(9/9\) and \(13\) in profile \(9/10\), since the three selected crossings were counted twice in the two widths.

Inside each disk face of \(\Gamma\), the retained multicurve consists of disjoint proper arcs (the rim curves are essential, so none lies entirely in a disk). Likewise \(\tau_i\) has just its proper arcs there. Straighten each family towards the corresponding disjoint disk chords relative to the fixed boundary points, choosing a tiny generic perturbation to separate any chord degeneracies. Separate isotopies within faces for the two families are allowed for bounding their geometric intersection, and glue to their initial connections across the edges. Each pair of these chords meets at most once. Since the number of retained arcs counted over all faces is exactly their number of crossings of \(\Gamma\), we obtain
\[
                         i(\tau_i,B(\mathbf n))\le20M_i .
\]
It is important here that the full diagram supplies these intersections simultaneously with the two parts of \(\Gamma\); no sum of separately minimized representatives is taken as a physical contact bound.

All the twists other than \(T_{c_i}^{n_i}\) can now be moved to the test loop by invariance of geometric intersection and leave its isotopy class fixed. For the remaining single twist use the ordinary [geometric Dehn-twist intersection inequality, Farb–Margalit Proposition 3.4](https://euclid.nmu.edu/~joshthom/teaching/ma589/farbmarg.pdf#page=88), giving
\[
            |n_i|\, i(\tau_i,c_i)\, i(c_i,B_0)-i(\tau_i,B_0)
                    \le i(\tau_i,T_{c_i}^{n_i}B_0).
\]
The inequality extends to this disjoint multicurve by summing the separate lower inequalities over its two components; the geometric intersection of a simple curve with a multicurve is the sum of the individual geometric intersections. Hence every such actual phase lies in the explicit box
\[
             |n_i|\le \left\lfloor
                       \frac{20M_i+I_i}{2\,i(c_i,B_0)}
                     \right\rfloor .
\]
The denominator is strictly positive. The face counts and geometric intersections are effective from a finite marked surface diagram, e.g. by disk straightening and the bigon criterion. Thus for every fixed compatible local match only a finite list of relative phase triples can be physical at the stated budget. Further recognition requires testing the genuine simultaneous disk systems, fixed marks and actual contact constraints of each phase; no full census, preferred coordinates, or forced pair of old boundary stars is inferred.