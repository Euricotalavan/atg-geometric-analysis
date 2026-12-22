# An open family of unscaled six-site H³ tables through one exact axis

Use the actual fixed-field R188 book-product partition criterion as in [the all-five balanced-axis theorem](R190-all-unscaled-five-site-h3-tables-by-a-balanced-axis.md). Fix a genuine complete geodesic \(L\) in curvature \(-1\) H³. Let four off-axis marks have arbitrary actual feet \(z_i\in\mathbb R\) and strictly positive finite transverse radii \(r_i\), with normal directions in their common Euclidean normal plane
\[
                   \omega,\quad \eta,\quad -\omega,\quad -\eta ,
              \qquad \eta\ne\omega,\ -\omega .
\]
Then \(L\) and all four marks have one exact compatible price at their original scale. Moreover every fixed such tuple of feet and positive radii has an **open neighborhood in all its Fermi parameters**, with no antipodal constraint in that neighborhood, where the same conclusion holds (price selected for each tuple). Taking any two distinct on-axis marks gives a genuinely open set of six-site configurations in H³ to which the theorem applies. This is not a universal six-site or common old-price theorem.

## 1. A concrete subpolytope and the four normal rows

For a pair \(ij\), write \(v_{ij}=(1-\langle\omega_i,\omega_j\rangle)/2\) and \(W_{ij}\) for the normalized book separation coordinate from the cited criterion. The true Fermi radii and feet give \(A_{ij}\ge1\), \(B_{ij}=2\sinh r_i\sinh r_j>0\), and
\[
 W_{ij}=\frac{F(A_{ij}+B_{ij}v_{ij})-F(A_{ij})}
                {F(A_{ij}+B_{ij})-F(A_{ij})},\qquad
 F(u)=(\operatorname{arcosh}u)^2.
\]
The strictly decreasing positive derivative \(2\int_0^\infty (u+\cosh v)^{-1}dv\) gives \(W_{ij}\ge v_{ij}\), with strict inequality whenever \(0<v_{ij}<1\). Put \(q_{ij}=1-W_{ij}\), the desired **together** probabilities. The two diagonal pairs \(13,24\) are antipodal, so their \(q\)'s are zero. On the four remaining cyclic edges \(12,23,34,41\), at each vertex the two original \(v\)'s are complementary (the two neighbors are antipodes). Since \(\omega\ne\pm\eta\), both incident \(v\)'s there belong to \((0,1)\). Hence every cyclic adjacent-edge sum of \(q\)'s is **strictly below** one, with no restriction on the feet or radii other than positive finite radii.

For any four nonnegative cyclic capacities \(q_1,q_2,q_3,q_4\), define \(M=\max(q_1,q_3)+\max(q_2,q_4)\). This equals one of the four adjacent-edge sums. If \(M\le1\), realize precisely these values as the pairing probabilities of a random matching: devote mass \(\max(q_1,q_3)\) to the first pair of opposite edges, take both edges on its submass \(\min(q_1,q_3)\), the larger edge alone on the remaining mass, and do the same separately for the second opposite pair. Assign all leftover mass to the empty matching. Each realization partitions the labels into its disjoint merged pairs and the remaining singletons. Thus \(W=1-q\) is literally a convex combination of separation coordinates of true partitions. The R188 criterion prices every desired wire jointly by one finite product of genuine scaled hyperbolic books, with the entire actual \(L\) exact.

## 2. Open perturbations and six-site meaning

The strict margin \(1-M>0\) and every \(q_{ij}\) depend continuously on the Fermi parameters: \(F\) is analytic at 1 and its displayed denominator is positive for all positive radii. The diagonal deficits, initially zero, become nonnegative under any perturbation and \(S=q_{13}+q_{24}\) remains small. Shrink the neighborhood so that \(S+M<1\), using the same cycle indexing, with no antipodal constraint. Use separate mass \(q_{13}\), \(q_{24}\) for the two singleton pair-merging partitions; these have precisely their indicated together coordinate equal to one. In the remaining mass \(1-S\), use the cyclic matching construction with normalized deficits \(q_e/(1-S)\), whose sum of opposite maxima is \(M/(1-S)<1\). Every coordinate of \(q\), including both formerly zero coordinates, now has the right together probability. The resulting product realizes the exact ambient metrics of the perturbed sites; all factors use their actual new \(z_i,r_i\) and weights summing to one, never a change at the target curvature scale.

Finally take two specified distinct original endpoints on \(L\). When all six points move slightly, choose their new actual complete geodesic through the corresponding two moved endpoints. Geodesic span, Fermi feet, strictly positive remaining radii and the normal inner products vary continuously: the Lorentz two-plane through two distinct future unit points has index one and varies continuously, its orthogonal spacelike plane determines the common normal projection, and normal directions are their normalized nonzero projected components. Hence an open neighborhood of the six labeled original sites is covered by the same strict \(S+M<1\) test. Only the existence of one price per complete tuple and complete chosen line is asserted, not a single simultaneously prescribed price for the whole perturbation family.


**Review status.** Independent analytic proof passed on all Fermi data, strict slack, the exact matching construction and movement of the selected axis; not Lean-formalized.
