# R43: A single auxiliary star is enough to exceed the routing cap

The complex wedge anchor and fixed integer resource \(T\) are as in [R41](R41-hyperbolic-nine-cross-routing-gap.md). Its core is the Euclidean diamond with vertices at \((\pm t,0),(0,\pm t)\), each with one terminal tail of length \(2-t\), where \(t=(4-H)/(2-\sqrt2)\) and \(H=h_{22}\). The branch terminals are \(X_\pm,Y_\pm\); their normalized spectral point has physical scale \(s=2H\).

R41 used a global network elimination theorem to show that independent routing and copying are strictly suboptimal. This time we restrict the nonrouting part to one arbitrary three-input covector at a single predetermined inner vertex. The rest consists of explicit routes and three ordinary shared-label copies. The improvement still holds.

## A strict three-terminal format advantage

Use the auxiliary vertex at \(x_+\) with one wire to each of \(X_+,Y_+,Y_-\). In the fixed-resource dual of R41 these wires cost \((H-2)+2+2=H+2\) per bit of common budget. For the same fixed outer spectral point, [Zhou, v3, Theorem 3.23](https://arxiv.org/html/2611.38525v3) computes the three-terminal format capacity as the minimum sum of normalized distances to those terminals. The budget at \(X_-\) is zero. Equivalently, the physical capacity is
\[
D=\min_z [d(z,X_+)+d(z,Y_+)+d(z,Y_-)]
  =6-(2-\sqrt3)t.
\]

For the last equality, project off any pendant tail to its attachment point. The sum of distances cannot increase: moving toward the core decreases distances to at least two of the three terminals and increases distance to at most one. The reflection across the horizontal axis preserves the sum, so convexity in the diamond gives a minimizer on that axis (take the midpoint of a minimizer and its reflection). For \(u\in[-t,t]\) the objective is \(3(2-t)+t-u+2\sqrt{u^2+t^2}\); its derivative is negative for \(u\le 0\) and vanishes uniquely at \(u=t/\sqrt3\). This gives \(D\) as claimed. In particular
\[
D-(H+2)=(\sqrt3-\sqrt2)t>0.
\]

By the definition of format capacity as a supremum over finite formats, there is an integer \(N\) and a tensor with three local dimensions at most \(2^N\) whose physical logarithmic price is strictly larger than \(N(H+2)\). Contracting the three direct \(2^N\)-dimensional identity wires against the coefficient array realizes that tensor on the terminal ports. Padding with zeros is allowed, so no extra wire budget is required. This gives existence, not an explicit coefficient array or a bound on the smallest qualifying \(N\).

At the other three inner vertices, copy one shared label of size \(2^N\) along each tripod. Its price is exactly \(N(H+2)\) by the Euclidean core's triangular half-perimeter and addition of the three tails. This uses the same fixed outer spectral point throughout and requires no additional optimized covector.

## Packing into the integer resource

Per copy of \(T\), reserve one bit on each axial tether and each inner--outer mixed edge. At each inner vertex this supplies its three-terminal star budget. All remaining copies are used as follows.

* The four copies of each inner--inner edge route to their adjacent outer terminals via two tethers. There are 16 such adjacent routes, using eight copies per tether.
* One copy of each inner--outer edge routes to adjacent outer terminals via the tether at its inner end. This adds eight adjacent routes and uses two further copies per tether.
* The last two copies of each inner--outer edge pair up at their inner endpoint with the edge from the opposite foreign terminal. This gives eight opposite-terminal routes and uses no tethers.

Each tether uses \(1+8+2=11\) bits and each mixed edge uses all four. For \(T^{\otimes N}\) take the corresponding copies of each lane, keeping the ports of distinct lanes separate. Multiplicativity at the same outer spectral point makes the physical price strictly greater than
\[
N\,[24H+8\cdot4+4(H+2)]=4N(7H+10),
\]
the exact corresponding independent-routing and copy bound. Thus a finite contraction with this explicit allocation exceeds the routing cap. The new restriction is architectural: no coordinated higher-valency mixed covector is necessary. It does not locate the winning star coefficient array or give a spectral realization of the hyperbolic cross. Over \(\mathbb C\), \(N=1\) cannot win: tensors with an invertible first matrix slice and distinct eigenvalues in the relative second slice form a dense open subset of \(2\times2\times2\) format. Simultaneous slice reduction to the identity and a diagonal matrix, then a basis change on the slicing leg, puts each in the two-term diagonal orbit. By closedness of the fixed-format spectral sublevel set ([Zhou, Lemma 3.11](https://arxiv.org/pdf/2611.38525v3#page=54)), every binary three-tensor has price at most that diagonal price, \(H+2\) in the wedge. The winning covector can in fact be required to have only dyadic roots of unity as entries. In the finite format supplied above, the strict price superlevel is nonempty and Zariski open by the same fixed-format closedness lemma, also after padding the fourth leg. Cartesian powers of the infinite set of dyadic roots of unity are Zariski dense: a polynomial vanishing on such a grid is zero, by repeated use of the one-variable root bound. Thus the open set contains one such array, of some finite common root order. This does not specify the order or the array.

The geometric minimization and resource counts have independent checks, not Lean formalization.
