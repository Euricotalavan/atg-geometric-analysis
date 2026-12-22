# Whole-neighborhood topology of the two residual four-crossing ribbon types

**Status:** independently reviewed actual regional topology and capping proof. These statements alone do not establish that the two words are the only possible geometric words; the finite filtering argument must have its own distinct-visit and tag hypotheses.

The two oriented representatives examined here are
\[
 W_0=(1,-1,3,-3,2,-2,4,-4),\qquad
 W_1=(1,-2,3,-4,2,-1,4,-3).
\]
Number directed edges \(E_1,\ldots,E_8\) by the successive arcs of the indicated circle, with the last returning to the first visit. Use the convention and tags \(g_i=(a,b),(c,d),(a^{-1},d^{-1}),(c^{-1},b^{-1})\) from the [eight-edge support](R192-common-kernel-six-edge-conditional.md). We consider the **disjoint inverse rectangles** here, so \(a,c\) are nonidentity, distinct and not inverses, and the same holds for \(b,d\). These are ribbon-zone statements. They do not assert that either word can be realized by a common-kernel systole, nor do they exclude reducing curves in the rest of the closed surface.

## 1. Two trivial cuffs and the actual capping reduction

Sewing corner sides gives the following directed circuits in label order. An entry with a minus sign means traversal against the oriented edge. Each row's circuits exhaust the 16 sides. The positive-genus data follow from Euler characteristic \(-4\).
| Type | Non-identity-register cuffs | Two identity-register cuffs |
|---|---|---|
| \(W_0\) | \((1),(3),(5),(7)\) | \((-2,-8,-6,-4),\,(-1,2,-3,4,-5,6,-7,8)\) |
| \(W_1\) | \((1,5),(3,7)\) | \((-2,-4,-6,-8),\,(-1,6,-3,8,-5,2,-7,4)\) |

For \(W_0\) the first four are monogons with conjugate labels \(g_1^{-1},g_3^{-1},g_2^{-1},g_4^{-1}\). The two other products are \(g_3^{-1}g_1^{-1}g_4^{-1}g_2^{-1}\) and \(g_1g_3^2g_2^2g_4^2g_1\); each is explicitly trivial factor by factor. For \(W_1\) the first two products are \(g_1^{-1}g_2^{-1}=(a^{-1}c^{-1},b^{-1}d^{-1})\) and \(g_3^{-1}g_4^{-1}=(ac,db)\). The two identity products are \(g_3^{-1}g_2^{-1}g_4^{-1}g_1^{-1}\) and \(g_1g_4g_3g_1g_2g_3g_4g_2\), again literally trivial in each factor. Thus \(W_0\) is genus zero with six boundary circles and \(W_1\) genus one with four boundary circles.

If a trivial-register cuff is essential in \(\Sigma\), it is already a common compression boundary by Dehn's lemma on each side. Otherwise it bounds an actual disk outside the connected neighborhood P. Indeed P contains the essential original immersed loop; it cannot be on the disk side of one of its own boundary circles. The two disks are disjoint since their boundaries are disjoint (if nested, the larger disk would contain interior P adjacent to the smaller cuff). For a measured actual systolic realization with distinct visits the two cuffs are automatically contractible: their graph routes use four distinct original arcs, or all eight once, so lengths are less than or equal to the systolic length. They lift closed because of their identity words, and have transverse corners. If nontrivial, rounding those corners within the homotopy class produces a strictly shorter nontrivial loop in the common cover. Hence their graph loops are trivial there and in \(\Sigma\). The pushed actual cuffs are homotopic to the graph routes. This supplies the actual caps in either case without presuming a wider gluing theorem.

After capping the two disks, write Q for the resulting embedded neighborhood. It is a four-holed sphere for \(W_0\), a torus with two open disks removed for \(W_1\). Every new curve constructed or excluded below lies inside Q.

## 2. \(W_0\): no weak-reduction pairs inside the capped four-holed sphere

Reading the four remaining monogons in the order \(g_1^{-1},g_2^{-1},g_3^{-1},g_4^{-1}\), a loop killed in the first factor must enclose one of the cuff pairs \(\{1,3\},\{2,4\}\). In the second factor the only choices are \(\{1,4\},\{2,3\}\). For noncommuting generators this follows in their intrinsic rank-two abelianization. If a factor pair commutes, use its intrinsic infinite cyclic group: a proper nonempty mask can give cyclic sum zero only by combining a letter with its own inverse, since the two actual nonzero powers are neither equal nor opposite; a three-cuff sum is the negative of its missing nonzero singleton. Thus the same mask condition holds in all the stated disjoint-rectangle cases. Each first-factor pair meets each second-factor pair. For disjoint loops choose their two disjoint exterior sides in the capped sphere as in the [nested-ribbon proof](R195-eight-nested-ribbon-actual-curves.md). No two opposite-factor-killed simple loops essential in \(\Sigma\) can be disjoint inside Q. No proper mask is zero in both factors either. This is a genuine regional obstruction, not only a smoothing obstruction.

## 3. \(W_1\): two explicit pure simple loops with algebraic intersection two

Consider the directed graph circuits
\[
             A=(1,2,3,-6),\qquad B=(1,-4,7,8).
\]
Each visits the four vertices once. Their literal words are \(g_1^{-1}g_4^{-1}=(a^{-1}c,1)\) and
\(g_1^{-1}g_2^{-1}g_4^{-1}g_1=(1,b^{-1}d^{-1}b^2)\), respectively, up to based conjugacy. The only shared edge is \(E_1\). At vertices 1, 2, 3, 4 the counterclockwise orders of outgoing radial darts are
\[
 (1,6,-8,-5),\quad (5,2,-4,-1),\quad
 (3,8,-2,-7),\quad (7,4,-6,-3).
\]
Choose the \(E_1\) lanes in order A then B at vertex 1, hence B then A at vertex 2. In the vertex disks join each loop's own two ends. Their endpoints alternate at vertices 1 and 3 and nowhere else. At each of the two alternations the ordered rays can be read \(A_{\rm out}, B_{\rm out}, A_{\rm in}, B_{\rm in}\), so the crossings have the same positive sign. Chords in each disk and parallel edge lanes give two actual simple closed loops with intersection \(+2\) for these orientations. Thus both are nonseparating, independently of their actual voltage words.

**Commuting upgrade.** If \(\langle a,c\rangle\) is abelian, choose a simple dual to the nonseparating A in P meeting A exactly once, obtained by cutting along A and joining its two new boundary circles by an arc. Their once-punctured torus boundary commutator is killed in the first factor since the entire P image there is abelian, and in the second because A is killed there. The boundary is essential in a closed ambient surface of genus at least two. This gives a common compression boundary. If \(\langle b,d\rangle\) is abelian use B and its dual instead. This positive assertion uses actual P, with no need to cap first, and applies even when one factor remains noncommuting.

## 4. \(W_1\), both factors noncommuting: no weak reduction entirely inside Q

Let \(L_A=\langle a,c\rangle,\ L_B=\langle b,d\rangle\) with both pairs noncommuting. In their intrinsic rank-two abelianizations define the lattice
\[
 \Lambda=\{(x_a,x_c;y_b,y_d)\in\mathbb Z^4:x_a+x_c=y_b+y_d\}.
\]
The map \(H_1(Q;\mathbb Z)\to\Lambda\) is an isomorphism. All edge labels preserve the common total exponent, so the image lies in \(\Lambda\). For each \(i\), follow the original parametrized circle from one visit of vertex i to its other visit, obtaining a genuine loop based there whose transport is \(g_i^{\pm1}\) by telescoping. Their homology images generate all of \(\Lambda\): put \(U=(1,-1;0,0),\ V=(0,0;1,-1),\ Z=(1,0;1,0)\); their four positive tag classes are \(Z,\ Z-U-V,\ -Z+V,\ -Z+U\). Finally \(H_1(Q;\mathbb Z)\) has rank three and no torsion, proving the claim. The remaining boundary classes are up to sign
\[
                  w=(1,1;1,1)=2Z-U-V.
\]
This is the radical of the intersection form. By §3, the absolute intersection of \(U,V\) is 2, because the two displayed simple loops have classes \(-U,V\). The common total exponent vanishes on \(U,V\), is 2 on \(w\), and is 1 on \(Z\).

A nonseparating simple loop killed in one factor has a nonzero homology class on the opposite pure axis \(U\) or \(V\). Therefore two such loops killed in opposite factors have nonzero algebraic intersection and cannot be disjoint.

A separating simple loop killed in either factor must have zero class in \(H_1(Q)\): any separating class is a sum of remaining cuff classes, and the other possibilities \(\pm w\) are mixed. If the loop is essential in the original surface, the zero-class case bounds an embedded once-punctured torus S on the side with no old boundary circles; the other side is a pair of pants. Indeed the zero-class side may contain either none or both old cuffs, and a zero-cuff side of genus zero would be an actual disk. For such S, Mayer–Vietoris for Q as torus-plus-pants gives the direct sum
\[
                        H_1(Q)=H_1(S)\oplus \mathbb Z w.
\]
If \(\partial S\) is killed in the first factor, the two basis-loop images of \(\pi_1(S)\) commute there (their commutator is the boundary). Their abelianized first-factor image has rank at most one, since commuting elements of a free group lie in a cyclic subgroup. Consequently the two-dimensional rational subspace \(H_1(S;\mathbb Q)\) contains the first-factor kernel line spanned by \(V\). If the boundary were also killed in the second factor, the same argument would show that this subspace contains \(U\) as well. Then all \(S\)-classes would have common total exponent zero. The direct sum with \(w\) could only yield even total exponents, contradicting the actual \(Z\) class. Thus there is no essential simple common-kernel loop inside Q.

Suppose instead an opposite-factor compression boundary were disjoint from this separating first-factor boundary. Its curve cannot lie in the complementary pair of pants: every noncontractible simple curve there is parallel to a boundary, and the two original cuffs are mixed while \(\partial S\) is not killed in the second factor. If it lies in S, it cannot be contractible or boundary parallel, so it is nonseparating in S, with nonzero \(H_1(S)\) class on the \(U\) axis because it is killed in the second factor. The same direct-sum parity contradiction follows. Interchange factors to cover the other ordering of the separating curve. This proves the whole-zone obstruction when both factor pairs are noncommuting, after the two valid caps. It leaves curves extending beyond Q and geometric elimination of the cyclic words open.
