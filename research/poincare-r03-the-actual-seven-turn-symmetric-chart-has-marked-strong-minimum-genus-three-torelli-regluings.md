# The actual seven-turn symmetric chart has marked strong minimum-genus-three Torelli regluings

There exist actual integral homology spheres with a minimum genus-three strongly irreducible Heegaard level preserved by an orientation-reversing involution free on the level and having exactly two isolated fixed points in one bank. The examples below are **not** \(SU(2)\)-cyclic or simply connected. They are actual Torelli regluings of the \(k=7\) member of the second six-turn family. All sufficiently large twisting exponents in \(30\mathbb Z\) work; no distinctness of closed manifolds as the exponent varies is asserted.

## 1. Two genuine simple curves in the marked quotient

Start with the [actual second six-turn construction](poincare-r03-the-actual-second-six-turn-family-realizes-homology-spheres-with-dense-compact-images-and-explicit-native-exteriors.md) at \(k=7\), in its specific printed sphere rotation and marked one-sided circuit. By the [actual finite rank count](poincare-r03-two-actual-six-turn-symmetric-homology-sphere-families-have-genuine-minimum-genus-three-levels.md), its original admits exactly \(3,841\) maps to \(A_5\), of which \(3,840\) are epimorphisms. Its supplied level \(F=A\cap B\) has genus three, and the actual involution \(\tau|_F\) gives the orientation cover of the genuinely marked quotient boundary.

In the [standalone physical replay](poincare-r03-actual-seven-turn-diskbusting-bounding-pair-and-strong-regluing-replay.js) retain **all four** rim lifts on each bank before discarding a tree co-core. On the quotient sphere use the two true parallel tracks along the old one-sided circuit, giving its genuine Möbius-boundary rim next to the actual even rim. As in the [two-bank scar construction](poincare-r03-the-actual-last-seventeen-letter-residue-stabilizes-the-genuine-two-bank-diagram.md), opposite tabs across a reversing scar keep the order in the paired interval; the planar chord orders are inverse at its two ends. Take the orientation double using two sheet copies, reversing the angular rotations on the second sheet; crossing an odd scar exchanges sheets. The four resulting \(B\)-curves are the two lifts of the actual even rim and the two lifts of the actual Möbius-boundary rim. These are the actual four co-core rims of the reconstructed opposite bank, not abstract curves chosen to represent its relators. Capping the cuts on either bank gives two actual spheres; the replay checks each sphere's real rotation, including the connected components and face counts.

More explicitly write \(R\) for the next dart around an \(A\)-scar, \(E\) for the involution joining the two ends of each actual \(B\)-segment in that cut, and \(J\) for the matching dart at the same crossing on the paired \(A\)-scar. Let \(f(i)\) be the face containing a dart \(i\) in the \(RE\) face cycles. The \(B\)-side with dart \(i\) joins faces \(f(i),f(Ei)\) in the dual. The \(A\)-side from \(i\) to \(Ri\) joins \(f(Ei),f(EJRi)\): the actual opposite interval runs from \(JRi\) to \(Ji\). In the role-swapped cut the \(B\)-side at \(i\) is the interval from \(JEi\) to \(i\); the replay explicitly checks that rotated adjacency. Write \(t\) for exchange of the two sheet dart lists. Since it reverses face orientation, the true face involution sends \(f(i)\) to \(f(Et i)\). Its induced directed dual-side actions are \(i\mapsto tRi\) for an \(A\)-side and \(i\mapsto Et i\) for a \(B\)-side. The 124 actual faces give 62 free face pairs.

A dual step is marked by `(s,i)`, with \(s=0,1\) indicating respectively an actual \(A\)- or \(B\)-side. The replay supplies the following two literal walks:

| Curve | Actual directed sides in order |
|---|---|
| \(c_0\) | `(0,88) (0,218) (1,17) (0,30) (0,160) (0,34) (0,164) (1,26) (1,14) (0,96) (1,225) (0,214)` |
| \(s_0\) | `(1,87) (1,75) (0,75) (0,201) (1,59) (1,47) (1,35) (1,23) (1,110) (0,104) (0,229) (1,103)` |

In each row the actual side endpoints match, twelve different face **orbits** occur, and the walk closes on its starting **sheet**. Joining its entrance and exit feet by a genuine chord in each visited disk makes an embedded quotient curve with two disjoint actual lifts, the displayed walk and its deck image. This is not mere closure of a group word. Even if two different walks share a side, choose different crossing points on it, with the same choice viewed in reverse in the neighboring face. All curves keep the prescribed genuine physical side intervals.

Each bank has a genuine two-vertex cut graph from its two balls and four handles. Collapse one actual edge between those vertices; the three remaining edges are a free basis \(p,q,r\). Distinguish the two copies of the letters (one basis on each bank). The signed reads in those bases are:

| Actual curve | First-bank read | Second-bank read |
|---|---|---|
| \(c_0\) | `rPRqpQ` | `QP` |
| \(\tau c_0\) | `QPqRpr` | `PQ` |
| \(s_0\) | `q` | `PPPPPPR` |
| \(\tau s_0\) | `Rp` | `QQQQQQr` |

Uppercase signifies inverse. The first two rows have the same exponent vectors \((0,0,0)\) and \((-1,-1,0)\). Since \(Q\) is an integral homology sphere, the genuine map \(H_1(F)\to H_1(A)\oplus H_1(B)\) is an isomorphism; their integral level classes agree. They are nonparallel: the cyclically reduced first-bank reads are not conjugate up to inversion. The last two rows are essential, since their first-bank reads are nontrivial.

## 2. Actual twist and both diskbusting certificates

Choose signed twists with the convention that a positive chord intersection inserts one forward copy of the twist curve. Apply the actual map \(T_{s_0}^{2}T_{\tau s_0}^{-2}\) to the first pair. It commutes literally with \(\tau\) with disjoint exchanged collars, so the new curves are again actual disjoint nonparallel deck mates \(c,d=\tau c\) with the same integral homology. This preliminary twist is only used to choose curves on the old level; no change to the ambient filling is made at this step.

Here is the complete signed insertion check. In each face put its successive \(B,A\) sides in boundary order; within a shared side put the two feet in the order determined by the smaller directed side dart versus its reverse, so the other face sees the reverse order. The replay doubles this into distinct integer positions (it uses \(3\) times the local side position plus \(0\) or \(1\)). Two oriented chords meet precisely when their endpoints interleave. The sign is positive if the twist chord's entering endpoint occurs between the entering and leaving endpoints of the seed in the oriented cyclic boundary order; reversing the ambient choice reverses all twist signs together. There are precisely two intersections: face 0 gives seed endpoints \((3,9)\), \(s_0\) endpoints \((12,7)\), hence sign \(-1\); face 83 gives seed endpoints \((4,10)\), \(\tau s_0\) endpoints \((7,0)\), hence sign \(+1\). The other joint faces do not interleave. The second twisting exponent is negative, so both insertions are the inverse squared cyclic twist read **starting at that face**. Arcs joining the crossing to the face access point lie in that same actual disk, so introduce no free-group letter. Concatenating the actual pieces gives the cyclically reduced words
\[
   w_A=\mathtt{QQrPRqrPrQ},
   \qquad w_B=\mathtt{rpppppprppppppqqqqqqRqqqqqqRQP}.
\]
In the first word the partial conjugation \(q\mapsto r q r^{-1}\) fixing \(p,r\) gives `QQPqPrrQ` after reduction. This is an automorphism of the free group, not an assertion that an abstract word substitution realizes the surface curve.

The graph with an edge for \(a,b^{-1}\) at each consecutive cyclic letter pair \(a,b\) has the spanning cycle `p q r R P Q p` for `QQPqPrrQ` and `p R Q q r P p` for \(w_B\), checked literally in the replay. Both graphs are connected and remain connected after deletion of any vertex. The [general Whitehead cut-vertex criterion, Dicks §5.2](https://arxiv.org/pdf/1704.05338#page=6) therefore forbids placing either conjugacy class in a proper free factor of its respective rank-three free group. If an actual essential meridian disk misses \(c\), cutting the bank on that disk puts the curve in a proper free factor: a nonseparating disk leaves a rank-two handlebody, and a separating disk leaves it on one of the two smaller handlebody sides. Thus these are actual diskbusting certificates on both banks, not merely nonprimitivity.

## 3. Actual strong and minimum levels

Apply the [equivariant diskbusting bounding-pair theorem](poincare-r03-an-actual-equivariant-diskbusting-bounding-pair-gives-strong-genus-three-torelli-regluings.md) to this exact pair \(c,d\). The two original banks and involutions glue along an actual equivariant Torelli power. For sufficiently large \(|n|\) the given level is strongly irreducible by the annular disk-projection separation. For all \(n\) divisible by thirty the known \(3,841\) maps to \(A_5\), including the genuinely noncyclic epimorphisms, are preserved under this regluing since \(A_5\) has exponent thirty. This is more than the \(3,600\) maps from a two-generator free group, so the actual genus-three levels are minimum. The projective \(A_5\subset SO(3)\) epimorphisms lift to noncyclic \(SU(2)\) images by the [integral-homology-sphere central-lift argument](poincare-r03-the-actual-twenty-one-contact-scar-residues-have-noncyclic-su2-images-and-infinite-original-groups.md). Their original groups are not trivial. No forcing result for arbitrary strongly irreducible levels, no construction of a simply connected survivor, and no new characterization of \(S^3\) follows.

~~~js
const m = {exports: {}};
Function("module", raw)(m);
text(m.exports.run());
~~~
