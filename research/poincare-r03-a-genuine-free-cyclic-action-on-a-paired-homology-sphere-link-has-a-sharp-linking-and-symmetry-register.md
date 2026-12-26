# A genuine free cyclic action on a paired homology-sphere link has a sharp linking and symmetry register

**R570 — actual supplied free actions, no symmetry occurrence assertion.** Let \(Q\) be an oriented integral homology sphere and \(L\subset Q\) an actual \(2g\)-component link with genuine pairing \(i\leftrightarrow i'\), linking number of magnitude one within each pair and zero for all other pairs. Assume \(g\ge2\). If a nontrivial orientation-preserving finite cyclic group \(C_d\) acts **freely** on the actual \(Q\) and preserves two distinct components individually, their actual linking number must be coprime to \(d\). In particular they must be a genuine linked pair. More generally any supplied finite orientation-preserving group \(G\) acting freely on this actual \(Q\) and preserving \(L\) as an unlabelled link acts faithfully on the \(2g\) labels, every component stabilizer is cyclic of order dividing \(2(g-1)\), and
\[
                                 |G|\le4g(g-1).
\]
For every odd prime \(p\mid |G|\) one necessarily has \(g\equiv0\) or \(1\pmod p\); in particular \(p\le g\). If the supplied positive exterior isometries admit an actual faithful free extension preserving the genuine paired link, all these conclusions apply to that subgroup of isometries. No assertion that such an extension is free follows from this theorem alone.

## 1. Actual quotient meridian-free linking computation

Let the indicated cyclic subgroup act freely on \(Q\), and let \(Y=Q/C_d\) be its true smooth oriented manifold quotient. There is a genuine ordinary covering of degree \(d\). The covering exact sequence has kernel \(\pi_1Q\), which is perfect since \(Q\) is an actual integral homology sphere. Therefore the abelianization of \(\pi_1Y\) is exactly \(C_d\) (the perfect kernel maps trivially to every abelian quotient). In particular \(Y\) is an actual rational homology sphere.

Suppose it preserves two actual disjoint knots \(K,K'\) individually. Their projected actual knots \(\bar K,\bar K'\) are disjoint embedded knots: each original component is an invariant circle, with the whole finite group acting freely, and its restriction is orientation-preserving on the circle (a circle orientation-reversing homeomorphism has a fixed point). Choose orientations so that the covers of the projected circles are orientation-preserving of degree \(d\). The full preimage of each projected knot is its single original invariant component, so the monodromy of each projected knot loop generates \(C_d\). Hence their genuine homology classes are generators of \(H_1(Y;\mathbb Z)=C_d\).

Take an actual integral 2-chain \(B\) in \(Y\) bounding \(d\bar K\), transverse to \(\bar K'\), which exists by the genuine homology calculation. Transfer the chain through the actual unbranched regular covering to obtain \(\operatorname{tr}B\) with boundary \(dK\). The exact chain intersection is
\[
        (\operatorname{tr}B)\cdot K'=d(B\cdot\bar K'),
\]
because every downstairs intersection has its \(d\) oriented preimages, all on that one genuine invariant \(K'\). Dividing by \(d\) upstairs and by \(d\) for the rational linking downstairs gives
\[
                 \operatorname{lk}_Q(K,K')
                         =d\,\operatorname{lk}_Y(\bar K,\bar K').
\]
This is the actual rational linking number, with its class modulo \(\mathbb Z\) the torsion linking form of the genuine closed oriented \(Y\).

That torsion linking form is nonsingular by ordinary integral Poincaré duality and the coefficient exact sequence. On a genuine cyclic group of order \(d\), its value on a generator with itself is \(u/d\bmod\mathbb Z\), with \(\gcd(u,d)=1\); otherwise the corresponding homomorphism to \(\mathbb Q/\mathbb Z\) would have order less than \(d\). Its value on any two generators is again a residue of order \(d\), because both are unit multiples of that generator. The last actual linking identity thus forces \(\operatorname{lk}_Q(K,K')\) to be prime to \(d\). In the specific paired link a linking number zero is impossible for \(d>1\). This proof neither assumes the actual group of \(Q\) trivial nor uses a lens-space classification of \(Y\).

## 2. Finite group acting freely on the marked link

A group acting on the actual link preserves its pairing, since the genuine nonzero absolute linking values occur only on the paired components. If an element of a supplied finite orientation-preserving freely acting \(G\) fixes some component label, it fixes the label of that component's unique linking partner as well. Every nonidentity element has order \(d>1\), and its generated subgroup also acts freely. By §1 no such element can individually fix components in two different pairs. Thus it fixes either none or the two labels of one pair. In particular the kernel of the action on all labels is trivial since \(g\ge2\).

For a fixed label let \(G_i\) be its stabilizer. Its restriction to the actual invariant circle is faithful (an element acting trivially there would have fixed points) and orientation-preserving (by freeness), so \(G_i\) is cyclic. For example, the orbit of one point on the circle is a cyclically ordered finite set; each element preserves that cyclic order, and the orbit is free, giving an injection into the cyclic rotations of that set. This stabilizer fixes both labels of its one linked pair. No nonidentity element of \(G_i\) can fix any label outside it. Consequently \(G_i\) acts freely on the remaining **finite set of \(2(g-1)\) labels**, by the genuine pairing and §1, so \(|G_i|\mid2(g-1)\). Orbit–stabilizer on any chosen label gives
\[
              |G|=|\operatorname{Orb}(i)|\,|G_i|
                       \le 2g\cdot 2(g-1)=4g(g-1).
\]
If \(p\) is an odd prime divisor of \(|G|\), take an actual element of order \(p\) by Cauchy's theorem. Its permutation on the \(g\) pairs has orbits of length one or \(p\). On any setwise fixed pair it cannot exchange the two labels, because its order is odd. Thus it individually fixes the two labels of each such pair, and by the free-action linking obstruction there is at most one fixed pair. Hence \(g\equiv0\) or \(1\pmod p\), and when \(g\ge2\) this entails \(p\le g\). If an actual extension of an exterior isometry group is supplied as above, the subgroup fixing every component label (in particular any cusp translation kernel with that property) must then be trivial. All conclusions are conditional on genuine freeness of the actual action.