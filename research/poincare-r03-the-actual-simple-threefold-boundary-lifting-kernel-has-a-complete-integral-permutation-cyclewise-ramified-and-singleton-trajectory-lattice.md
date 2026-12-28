# The actual simple threefold boundary lifting kernel has a complete integral permutation-cyclewise ramified and singleton trajectory lattice

**R676 — exact image, including pure individual trajectories.** Supply the genuine connected simple threefold branched cover \(p:F_g\to S^2\) of a closed oriented genus-\(g\) surface, \(g\ge1\), with its actual \(n=2g+4\) distinct lower branch values labelled by \(I=\{1,\ldots,n\}\), and the respective actual inverse ramified marks \(R_i\) and singleton marks \(J_i\). Let \(H=H_1(F_g;\mathbb Z)\). Consider the genuine orientation-preserving compatible pairs \((\phi,h)\), meaning \(ph=\phi p\), for which \(h\) is isotopic to identity as an ordinary unmarked surface map. Retain an actual such ordinary isotopy \(h_t\), \(h_0=1,h_1=h\); choose it as part of the data if \(g=1\). The true lower permutation \(\sigma\in S_I\) is also the permutation of each of the two actual mark types. For every actual cycle \(C\) of \(\sigma\), let \(r_C,j_C\in H\) denote the horizontal trajectory classes of their actual connected time-positive cycle tracks in the actual product mapping torus defined by \(h_t\). Equivalently, concatenate the actual paths \(h_t(R_i)\) over the members of \(C\) in permutation order, and similarly for \(J_i\). Put \(T=\sum_C r_C\).

Then the exact joint image of the actual lifted kernel in permutation-cyclewise integral trajectory classes is
\[
\boxed{\quad
\sigma\in S_I\ \text{arbitrary},\qquad
r_C\in H\ \text{arbitrary subject to }T\in2H,\qquad
j_C=|C|\,T/2-2r_C\quad\text{for every }C .
\quad}
\tag{1}
\]
Every tuple in (1) is attained by a genuine compatible map and actual ordinary isotopy. For \(g\ge2\) these classes are independent of the choice of ordinary identity isotopy. In particular in the **pure** kernel, every individual tuple \((r_i)_{i\in I}\) with even total \(T=\sum_i r_i\) occurs with exactly
\[
j_i=T/2-2r_i
\tag{2}
\]
and no other individual tuple is possible. This strengthens the prior selective sublattice from total divisible by four to the entire even-total lattice, and identifies the previously only partially constrained individual singleton response. This is a statement about actual integral trajectories and permutations; it does not classify full nonabelian braids, isotopy rel marks, bank extensions, or the actual ramified disk condition.

We use three exact actual predecessors, all independent of any Poincaré input: the integral Euler/Thom mapping torus theorem @07:58:52.124224Z, sharp total lattice and independent endpoint permutations @08:04:05.430785Z, and selective pure four-mark sublattice @08:07:31.021479Z. The latter two are constructive for every actual supplied \(p\), by genuinely transporting the standard local disk/annulus configurations via its actual covering equivalence. We do not assume that arbitrary saturated vectors are yet realizable.

## 1. The true weighted pullback of each single lower cycle

Form the actual mapping tori \(E_h,E_\phi\) with convention \((x,1)\sim(h(x),0)\) and the genuine simple threefold fiberwise map \(P:E_h\to E_\phi\). The base is an actual oriented sphere bundle over the positive time circle, fiberwise a product because ordinary orientation-preserving sphere maps are isotopic to identity. Thus \(H^2(E_\phi;\mathbb Z)=\mathbb Z\alpha\), with \(\alpha\) evaluating \(+1\) on the oriented sphere fiber. Its actual branch braid consists of one embedded connected oriented track \(\mathcal B_C\) for each permutation cycle \(C\). It meets each oriented time fiber positively at exactly \(|C|\) distinct actual lower marks. Consequently its actual integral Poincaré dual is
\[
\beta_C=|C|\alpha.
\]
The full preimage of this particular braid component is exactly two connected embedded marked components \(\mathcal R_C,\mathcal J_C\): the ramified and singleton tracks of that same cycle, because the local branching index is intrinsic and preserved and the actual subtype endpoint permutation agrees with \(\sigma\). Their respective integral Poincaré duals in \(E_h\) are \(\rho_C,\iota_C\). Apply the genuine local oriented Thom pullback along **this** lower normal tube, rather than along the union of all tubes: at each actual ramified inverse normal disk the local map degree is two, at each actual singleton disk it is one, with positive signs. Excision in the two disjoint actual inverse tubes proves precisely
\[
2\rho_C+\iota_C=P^*\beta_C=|C|P^*\alpha.
\tag{3}
\]
The proof is the same actual local normal degree calculation as @07:58:52.124224Z §3; here the inverse components and labels are kept individually. If required use the precise compatible smooth replacements of that note, or directly the oriented topological Thom classes of the genuine simple local charts. No branching is asserted along a formal auxiliary track.

Use the actual product trivialization \([x,t]\mapsto(h_t(x),t)\) from the supplied ordinary isotopy, with the same positive orientation as the prior Euler theorem. The horizontal duality projection \(H^2(F_g\times S^1;\mathbb Z)\to H\) means Poincaré duality followed by projection to the actual horizontal \(H_1(F_g)\) summand. Under it \(\rho_C,\iota_C\) become exactly \(r_C,j_C\): their genuine mapping torus track through \((R_i,t)\), for example, becomes the path \((h_t(R_i),t)\) in these coordinates and joins the next actual label in its cycle at the time seam. The time degrees of both are \(|C|\). Let \(x\in H\) be the horizontal projection of \(P^*\alpha\). Equation (3) gives
\[
2r_C+j_C=|C|x
\tag{4}
\]
for each genuine cycle, with the same \(x\), not merely equality of totals.

The integral vertical Euler formula of @07:58:52.124224Z states that the total ramified class \(\rho=\sum_C\rho_C\) satisfies \(\rho=2P^*\alpha-e(V_h)\). In the chosen actual product, the oriented vertical tangent bundle is pulled back from \(TF_g\), so its Euler class has zero horizontal projection. Therefore \(T=2x\) exactly. Substitution into (4) proves all necessary conditions in (1). This derivation requires no division in a finite quotient; \(H\) is free abelian so \(T/2\) is a unique integral class whenever \(T\in2H\).

## 2. Genuine concatenation of ordinary identity isotopies

We give the addition and permutation guard explicitly to avoid treating individual paths for a nonpure pair as closed loops. For a compatible lift \(h\) with its actual ordinary identity isotopy, write \(\gamma_i(h)\) for the time-positive path \(h_t(R_i)\) from \(R_i\) to \(R_{\sigma_h(i)}\); define its corresponding actual singleton path similarly. If \(k\) is another compatible kernel lift with supplied isotopy, an actual ordinary identity isotopy to \(h\circ k\) is obtained by first running \(k_t\), then \(h_t\circ k\), reparametrizing the two time halves. Thus the trajectory for input label \(i\) is the literal concatenation
\[
\gamma_i(k)\ *\ \gamma_{\sigma_k(i)}(h).
\tag{5}
\]
Here both paths have the indicated genuine matching endpoints, and the lower map of \(h\circ k\) is the composition of the compatible lower maps, so this is still an actual kernel pair. The actual singleton paths obey exactly the same rule. Time-dependent ordinary isotopies are not assumed compatible at all intervening times; only the endpoint pair must commute with \(p\), as in the preceding kernel theorems.

When \(h,k\) are both pure, all their indicated paths are loops and (5) shows addition of their separate integral horizontal classes for every true label. Inversion is obtained by a reversed path isotopy, giving the negative pure tuple. When \(k\) is pure and \(h\) has permutation \(\sigma\), let \(C\) be any cycle of \(\sigma\). Summing the actual paths (5) in that cycle produces a genuine closed one-chain, and the difference from the old \(h\)-cycle chain is exactly the sum of the closed \(k\)-paths indexed by \(i\in C\). Thus
\[
 r_C(h\circ k)=r_C(h)+\sum_{i\in C}r_i(k),\qquad
 j_C(h\circ k)=j_C(h)+\sum_{i\in C}j_i(k).
\tag{6}
\]
This statement is about actual cycle loops, even if the individual \(\gamma_i(h)\) are not closed. It is independent of the choice of starting label in a cycle. It also proves total additivity for this composition.

For genus at least two, comparing two ordinary identity isotopies with the same endpoint gives a loop in the ordinary homeomorphism group. Evaluation at a true mark gives a surface loop commuting with every surface fundamental group element by the literal homotopy square for evaluation along another path. The genus-\(\ge2\) surface group has trivial center. Hence every individual difference evaluation loop is null, and the resulting integral cycle classes are independent of isotopy (also verified for total in @07:58:52.124224Z §4). For genus one the comparison loops need not be trivial. The constructions below concatenate the specified ordinary isotopies, as in (5), and every attained tuple is understood with that genuine choice. Necessity in §1 applies to each choice separately.

## 3. Exact pure image: fill the parity gap in the selective lattice

Supply any desired individual ramified tuple \(a_i\in H\), with \(T=\sum_i a_i\in2H\). The sharp total lattice theorem @08:04:05.430785Z says that for the same actual supplied \(p\), using its genuine kernel generators, both the endpoint permutation and the entire total trajectory class \((2x,2gx)\) may be prescribed independently for every integral \(x\in H\). Apply it to identity permutation and \(x=T/2\). This gives an actual pure compatible pair \(k_0\) and genuine ordinary identity isotopy with ramified total exactly \(T\). Denote its resulting actual individual ramified trajectory tuple by \(b_i\). We do not need to calculate these \(b_i\) or prescribe them in this first step. Their integral sum is the chosen \(T\), and §1 computes the actual singleton responses \(T/2-2b_i\).

Now the actual differences \(d_i=a_i-b_i\in H\) have sum zero. In particular their sum belongs to \(4H\). The actual selective pure theorem @08:07:31.021479Z gives a genuine pure compatible pair \(k_1\) on this **same** supplied cover, with its actual ordinary identity isotopy, whose individual ramified tuple is exactly \((d_i)\) and whose singleton tuple is exactly \((-2d_i)\). That predecessor realizes this by genuine conjugated four-mark annular pulses and their integral products; it is not an assumption that an arbitrary pure surface braid lifts.

Compose \(k_0\circ k_1\) and use the actual concatenated isotopy of §2. The actual pure individual ramified paths now have classes \(b_i+d_i=a_i\); the singleton classes are \(T/2-2b_i-2d_i=T/2-2a_i\). This proves sufficiency of (2) for every even-total tuple. Together with §1 it gives the exact pure lattice on the same cover. The one extra degree of freedom needed beyond the four-divisible construction is supplied by the true independent total/permutation theorem, not by a formal division of an individual point-push.

## 4. Every supplied permutation and every allowed cycle tuple

Now let \(\sigma\) be any actual prescribed permutation of the labelled lower marks, and prescribe any cycle tuple \(a_C\in H\) with \(T=\sum_C a_C\in2H\). The sharp actual joint theorem again gives a genuine compatible kernel pair \(h_0\) having exactly permutation \(\sigma\) and total ramified class zero in its supplied ordinary isotopy. Denote its actual ramified cycle classes by \(b_C\); they sum to zero. By §1 the actual singleton cycle classes of that same map are \(-2b_C\). No claim of zero *each cycle* is used.

For each genuine cycle \(C\) select one actual label \(i_C\in C\). Define an individual pure ramified assignment \(d_{i_C}=a_C-b_C\), with \(d_i=0\) at all other labels. Its global total is \(T\). By §3 there exists a genuine pure kernel pair \(k\) on this same cover with these actual individual ramified classes and singleton classes \(T/2-2d_i\). Now use \(h_0\circ k\) and the true concatenated isotopy, whose genuine endpoint permutation is \(\sigma\). Formula (6) gives its ramified cycle class
\[
b_C+\sum_{i\in C}d_i=a_C
\]
and singleton cycle class
\[
-2b_C+\sum_{i\in C}(T/2-2d_i)
=|C|T/2-2a_C .
\]
This is precisely the prescribed allowed tuple (1). All constructions act by actual compatible maps on the supplied \(p\); no change to the abstract sheet roster or arbitrary nonliftable isotopy is inserted. The classification includes the identity permutation case and the one-cycle case; when there is one cycle its singleton class reduces to \(gT\) of the earlier total theorem.

The marked cyclewise constraint is stronger than the summed relation alone. For example even if the total classes both vanish, each individual cycle must still satisfy \(j_C=-2r_C\), and in a pure compatible kernel arbitrary independent ramified and singleton tuples are excluded even when their global sum passes the Euler test. Conversely there is no further *integral homology* obstruction for these permutation-cyclewise data. This does not say that a prescribed genuine word, point-push, framing, or ambient knot can be realized by these maps, or that an arbitrary source can be recognized. QED.
