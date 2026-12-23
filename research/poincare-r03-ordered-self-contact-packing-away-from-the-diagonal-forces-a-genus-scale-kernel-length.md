# Ordered self-contact packing forces a genus-dependent common-kernel length

Let \(\Sigma\) carry its actual strongly irreducible integral-homology-sphere Heegaard marking of genus \(g\ge2\), with original disk-set distance at least three and nontrivial common kernel \(K\). For any compatible locally CAT(0) metric on \(\Sigma\),
\[
                 \frac{L_K}{\sigma}\ge \frac{1+\sqrt{8g+5}}{2}.
\]
For the original individual surface-kernel systoles one also has
\[
                 \frac{L_A+L_B}{\sigma}\ge \frac{1+\sqrt{8g-3}}{2}.
\]
These are necessary pointwise metric bounds, and hence also bounds at the same-marked normalized optimum. They do not give a short metric, weak reduction, or closed-manifold recognition.

## 1. All ordered self-contact pairs pack away from the diagonal

By the [marked same-conformal approximation and length continuity theorem](poincare-r03-npc-limit-has-marked-smooth-and-euclidean-cone-approximations-in-one-conformal-class.md), it suffices to use smooth strictly negatively curved metrics on the same marked surface. Let \(\gamma\) be any of the actual shortest nontrivial kernel geodesics under consideration, and write \(\ell\) for its length and \(q\) for the number of unordered distinct parameter pairs with the same image. It is primitive: a proper root of an element in either kernel is still in that kernel by torsion-freeness of its free target, and for the common kernel apply this to both targets. Distinct visits at an actual image point have transverse tangents: equal tangents give a smaller period, and opposite tangents force the geodesic velocity at the reversal midpoint to equal its negative. Thus the actual transverse parameter pairs are finite by compactness and local injectivity. Use true arclength coordinates in \(S^1_\ell=\mathbb R/\ell\mathbb Z\).

Take any two distinct **ordered** self pairs \((s,t)\) and \((u,v)\). Join \(s\) to \(u\) and \(t\) to \(v\) by the shorter chosen circular parameter arcs and project both to \(\Sigma\). They have the same actual start and end points. Their mixed closed path, reversing the second route, is essential. If it were nullhomotopic, the two projected geodesic subarcs would lift to geodesics with the same endpoints and coincide. When both subarcs are nonconstant this contradicts the transverse old tangent lines at the different actual first visits \(s,t\), regardless of their chosen directions. If one subarc is constant, the other is a nonconstant geodesic from a point to itself and cannot be contractible; both could be constant only for identical ordered pairs. This includes comparing opposite orders of one physical contact, and includes different pairs occurring at one multiple point. Therefore the \(2q\) ordered pairs in \(S^1_\ell\times S^1_\ell\) are \(\sigma\)-separated for the sum of the shorter circular distances.

Each ordered pair is itself at distance at least \(\sigma\) from the diagonal of this product: the diagonal distance of \((s,t)\) is precisely the shorter circular distance from \(s\) to \(t\) by the triangle inequality, and either old genuine return between the distinct visits is a noncontractible closed geodesic subarc (otherwise its lift would join a point to itself). Put the product Lebesgue area on this actual parameter torus. The disjoint open \(\sigma/2\) balls about the ordered pairs are injectively projected \(L^1\) diamonds, each of area \(\sigma^2/2\), because the two periods \(\ell\) are at least \(\sigma\). Every diamond lies outside the closed \(\sigma/2\) diagonal band. That band has product area \(\ell\sigma\), by fixing the first coordinate and measuring its second-coordinate interval of circular radius \(\sigma/2\). Hence
\[
                    q\sigma^2 \le \ell^2-\ell\sigma,
        \qquad q\le (\ell/\sigma)(\ell/\sigma-1).
\]

## 2. The real Heegaard filling requirements count enough pairs

For \(\gamma\) realizing \(L_K\), the actual trace fills: as in the [original proper-carrier argument](poincare-r03-five-arc-null-height-contact-budget-forces-an-original-proper-carrier-in-every-genus.md), a true missing essential rim would be disjoint from an actual meridian of each original side, contradicting distance at least three. At a multiple point perturb in its genuine small chart retaining every transverse parameter pair as one ordinary double point, with no additional pair and the same true class (the cited argument applies equally after perturbation). Then the trace is a genuine filling ribbon with \(q\) vertices, and its zero original integral homology gives at least three boundary cycles by the [actual trace height theorem](poincare-r03-null-homologous-trace-height-gives-a-genus-one-carrier-at-four-actual-contacts.md). Thus \(q\ge2g+1\). The preceding packing inequality gives the first asserted bound.

For the second bound, take two actual shortest original \(K_A,K_B\) geodesics \(\alpha,\beta\). If their traces are the same, primitivity makes their classes equal up to reversal, so the class is in \(K\) and the asserted weaker bound on their sum follows. Otherwise their mutual contacts are transverse and finite by the smooth geodesic equation. Record each mutual contact by its two true arclength parameters in \(S^1_{L_A}\times S^1_{L_B}\). For distinct recorded contacts, the two shorter real subarcs again make an essential mixed loop: equal lifted geodesics in the null case would contradict the transverse branches at the first contact, with a zero arc handled as above. Thus the mutual contact count \(q_{AB}\) is at most \(2L_A L_B/\sigma^2\), by the disjoint open \(\sigma/2\) diamonds in the whole product torus, with no diagonal band subtracted.

The original joint trace is connected: disjoint traces would give disjoint actual ribbons on which relative Loop supplies the two opposite original meridians. Its actual ribbon fills by the same argument with any remaining essential rim. At a point with \(j\) true visits from the two curves, its contribution to negative trace Euler characteristic is \(j-1\), at most the \(\binom j2\) counted pairs. With at least one complementary disk, this gives \(q_A+q_B+q_{AB}\ge2g-1\). Combining the two own shifted bounds with the mutual bound yields
\[
                 2g-1 \le (r_A+r_B)(r_A+r_B-1),
                   \qquad r_X=L_X/\sigma.
\]
This proves the second inequality, and same-marked length convergence extends both inequalities to all the stated locally CAT(0) metrics.