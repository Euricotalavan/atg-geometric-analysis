# Actual genus-two normalized rows of cyclic length at most fifteen recognize \(S^3\)

Suppose one genuine meridian of a genus-two Heegaard splitting has length at most fifteen after cyclic tightening in an actual opposite free basis in which its two exponent sums are \((1,0)\). If the given marked splitting map is jointly onto \(F_2\times F_2\), the original closed manifold is \(S^3\). No existence of such a short row is asserted. The proof uses neither the Poincaré theorem nor closed geometrization; the primitive-anchor branch uses the independent knot Property P theorem, and the finite other branches use actual peripheral markings.

## 1. Exact raw words and inverse-port planar rotations

Results for cyclic length at most thirteen, the six-opposite exclusion, the at-most-three diagonal letters gate, and the [at-most-four opposite runs gate](poincare-r03-at-most-four-opposite-runs-native-genus-two-sphere-recognition.md) leave only the counts \((5,10)\) and \((7,8)\), with respectively five and five/six/seven opposite runs. Zero opposite letters is primitive, two are impossible, four and six are covered, and a row with at most three diagonal letters already suffices regardless of the opposite count. Because the exponent sums are \((1,0)\), cyclic lengths are odd; the bound is equivalently at most sixteen.

[The exact raw and ribbon runner](poincare-r03-length-fifteen-native-actual-residual-ribbons-check.mjs) enumerates independent signed compositions of each count into the same number of nonempty runs, with respective signed sums 1 and 0. It obtains 1040, 3610, 4050, 1050 distinct raw words by these four counts after cyclic rotation and whole-word inversion. The actual reciprocal Alexander condition retains 664; genuine cyclic Whitehead length reductions and generator sign choices produce 180 minimum representatives. The code checks each representative against all four separating subsets for every inverse ordered pair, so no length-decreasing Whitehead move remains. In rank two the nontrivial conjugacy-length-changing moves are the elementary Nielsen changes tested. Neither label swapping nor any unverified equivalence between minima is needed: each input moves explicitly to its displayed minimum. [Zieschang's actual geometric realization, as stated in Berge §5](https://www.math.uic.edu/t3m/hg/old/heegaard/Documentation/Heegaard_Documentation.pdf#page=5), enables every such orbit-minimal presentation to be achieved by an actual meridian system with the same actual attaching curve, where the literal geometric count equals that minimum.

The four-vertex Whitehead graph is connected in every minimum (explicitly checked) and has no loop edge because the cyclic word is reduced. Its \(N\) edges, with all matching inverse ports recorded, admit an orientable planar registration exactly when the face permutation \(F=\sigma\alpha\) has \(N-2\) cycles; \(\alpha\) reverses each arc and \(\sigma\) records cyclic rotations at the four spots. To accelerate the exhaustive registration search, build each lowercase spot's cyclic rotation successively, with its upper-case routing forced in inverse order. Each choice prescribes the corresponding two arrows of the partial injective permutation \(\sigma\alpha\). Its components are directed paths (including isolated vertices) and cycles. On a component of \(s\) darts use the lower bound \(\max(s-2,0)\) on the final face excess. Joining two open paths never decreases this sum; closing a path does not change it, and closing a singleton is impossible in the loopless graph. A planar registration has exact excess \(2N-2(N-2)=4\), because faces have length at least two. Conversely final excess at most four implies genus zero by connectedness and Euler characteristic. So the prune reports all and only planar rotations.

Exactly eleven minimum words survive, all from \((7,8)\), each with two true compatible planar rotations which are simultaneous mirrors at every spot.

| Row | Minimum | Resolution |
|---|---|---|
| \(w_1\) | \(\texttt{AAABaBabbbbaBaB}\) | Actual hyperbolic bundle, one Seifert anchor, finite receipts |
| \(w_2\) | \(\texttt{AAABaBabbbaBaB}\) | Nonmonic Alexander, one rational Seifert anchor, finite receipts |
| \(w_3\) | \(\texttt{AABaBAABabbbbaB}\) | Actual primitive anchor at \(\mu\) and Property P |
| \(w_4\) | \(\texttt{AABBAABaB}\) | Actual periodic bundle over \(D^2(2,5)\) |
| \(w_5\) | \(\texttt{AABaBAABabbaB}\) | Actual primitive anchor at \(\mu\) and Property P |
| \(w_6\) | \(\texttt{AABAAbb}\) | Actual trefoil meridional root of order two; no simply connected fill |
| \(w_7\) | \(\texttt{AAABaabbbaaB}\) | Alexander one, adjacent actual Seifert anchors, finite receipts |
| \(w_8\) | \(\texttt{AAABabbaBabbaB}\) | Alexander one, adjacent actual Seifert anchors, finite receipts |
| \(w_9\) | \(\texttt{AABaBAABabbbaB}\) | Alexander one, adjacent actual Seifert anchors, finite receipts |
| \(w_{10}\) | \(\texttt{AABabABaBAbaB}\) | Actual primitive anchor at \(\mu\) and Property P |
| \(w_{11}\) | \(\texttt{AABaBAbabABaB}\) | Actual primitive anchor at \(\mu\) and Property P |

A connected planar ribbon determines its sphere drawing up to homeomorphism after the face disks are capped. Matched occurrences determine each actual spot identification up to isotopy; a simultaneous mirror preserves the unoriented filling conclusion. Each minimum has length above one and primitive abelianization, so its actual curve is nonprimitive and root-free. It is diskbusting in a genus-two handlebody: an essential meridian disjoint from it would put it into a conjugate rank-one free factor, hence make an indivisible element primitive. Thus the actual piece \(W\) produced by attaching its 2-handle is irreducible with incompressible torus boundary ([CGLS, Lemma 2.1.1](https://marc-culler.info/static/home/papers/CyclicSurgery.pdf#page=32)); it is an integral homology solid torus since the row has primitive abelianization. Given one nonseparating disk, choose its second disjoint disk in a true complete system. The second actual disk completes a Dehn filling. Joint onto makes this original filling simply connected, of slope \(\mu+n\lambda\) in any actual basis with \(\chi(\mu)=1,\chi(\lambda)=0\).

## 2. True peripheral and anchor registration

[The peripheral and filling receipt runner](poincare-r03-length-fifteen-native-peripheral-and-fill-check.mjs) takes one displayed orientation of each planar registration. As in the independently checked length-thirteen procedure, number the ends of the cut-ball arcs by \(2i,2i+1\) and let \(\tau\) match opposite-spot occurrences of the same letter. Write \(F(d)\) for the disk face of the \(\sigma\alpha\) orbit containing dart \(d\). Cutting the real surface along the attaching curve, a spot interval from \(d\) to \(\sigma d\) glues to the interval from \(\tau\sigma d\) to \(\tau d\). Its directed dual edge runs from \(F(\sigma d)\) to \(F(\tau d)\), and reads the corresponding lowercase letter when chosen at the lowercase spot. Its reverse reads the inverse. The runner checks that both actual new boundary walks concatenate and read the original word \(w_i\) with the same chosen orientation.

Collapsing a graph spanning tree computes three exact integer cycles. The genus-one, two-boundary cut surface retracts onto this graph. Capping both boundary circles quotients its \(H_1=\mathbb Z^3\) by one primitive class \(v\), verified for both actual walks. Each recorded pair of based words \((\mu,\lambda)\) comes from loops in that graph sharing one actual basepoint. The determinant of \(v\) and their coordinate vectors is \(\pm1\); their true \(\chi\)-values are 1 and 0. Hence they give a genuine peripheral basis after capping; commutativity in \(W\) is topological, not inferred from a finite group evaluation.

Each actual extra attaching curve is the indicated vertex-simple graph circuit in the runner, including a one-edge self-loop whose two interval ends are distinct gates on the same disk. Join those two gates by one embedded arc in each visited disk region. This gives an embedded curve on the true boundary disjoint from the original attaching curve. Its word and exact primitive torus slope are independently checked by signed edge labels and integer determinants.

| Row | Actual anchor slope(s) as signed pairs | Opposite-side word(s) after cyclic/Nielsen simplification |
|---|---|---|
| \(w_1\) | \((-5,2)\) | \(a^4b^5\) |
| \(w_2\) | \((-8,3)\) | \(a^4b^4\) |
| \(w_3\) | \((-1,0)\) | \(AB\) |
| \(w_5\) | \((1,0)\) | \(AB\) |
| \(w_7\) | \((1,0),(1,1)\) | \(a^5b^4,\ a^7b^2\) |
| \(w_8\) | \((1,0),(1,1)\) | \(a^5b^2,\ a^4b^3\) |
| \(w_9\) | \((-1,0),(-1,1)\) | \(A^3B^4,\ A^2B^5\) |
| \(w_{10}\) | \((1,0)\) | \(b\) |
| \(w_{11}\) | \((1,0)\) | \(b\) |

The only nonidentity automorphisms in the power-word anchors are \(b\mapsto a^2b\) for the second \(w_7\) anchor, \(b\mapsto ab\) for the first \(w_8\) anchor, and \(a\mapsto ba\) for the second \(w_9\) anchor. The two-letter word \(AB\) is primitive by a single Nielsen move.

An anchor that is primitive and has \(|\chi|=1\) gives a stronger conclusion. Attach it first, before the original disjoint 2-handle: the genuine primitive curve has a geometric dual disk, so this first attachment is a real solid torus. The subsequent real filling has trivial homology, and a genus-one gluing with this homology is literally \(S^3\). Thus in \(w_3,w_5,w_{10},w_{11}\) the actual \(\mu\) filling is \(S^3\), and \(W\) is the exterior of the core of that filling solid torus in the exhibited \(S^3\). The knot is nontrivial because \(\partial W\) is incompressible. [Kronheimer–Mrowka, Theorem 2 and the discussion on p.297](https://msp.org/gt/2004/8-1/gt-v8-n1-p07-p.pdf#page=2) prove Property P: their \(+1\) result includes \(-1\) by mirroring, and they cite CGLS for the remaining nontrivial slopes. Thus any simply connected filling is the exhibited \(\mu\) filling. A hypothetical simply connected fill was not first identified with \(S^3\).

## 3. Direct bundle and root branches

Use the recorded normalized representative \(\texttt{AAAbabaBBBBabab}\) for \(w_1\). Let \(x_1,\ldots,x_5\) be successive \(b\)-conjugates of \(a\), from minimum to maximum height. Magnus rewriting gives \(x_3^{-3}x_4x_5x_1x_2=1\). The shift on the free rank-four kernel is
\[
 (x_1,x_2,x_3,x_4)\longmapsto (x_2,x_3,x_4,x_4^{-1}x_3^3x_2^{-1}x_1^{-1}).
\]
Both extremes occur once and solve in both directions, justifying elimination of all remaining conjugates without an extra relation. Actual fibering by Stallings uses the primitive character. Its boundary restriction is onto, so the fiber has one boundary and genus two. The characteristic polynomial is \(t^4+t^3-3t^2+t+1\), irreducible modulo 2, with a real root less than \(-1\) by evaluation at \(-1\) and large negative \(t\). Hence not periodic. A reducing multicurve with a nonseparating member gives a nonzero proper invariant isotropic homology subspace. A fixed separating member gives an invariant genus-one subspace, since its one-boundary side is distinguished from the side containing the original boundary. The only separating-only nonfixed case exchanges the two genus-one pieces and hence gives even characteristic polynomial. All three are excluded; the monodromy is pseudo-Anosov and \(W\) has actual cusped hyperbolic interior by Thurston's bundle theorem.

For \(w_4\), normalized representative \(\texttt{AABBAbabababABB}\) gives Magnus relation \(x_3^{-2}x_1^{-1}x_2x_3x_4x_5^{-1}=1\) and kernel shift
\[
 (x_2,x_3,x_4,x_3^{-2}x_1^{-1}x_2x_3x_4).
\]
The runner verifies the tenth power is inner by literal substitution of the supplied conjugator. Its homology polynomial is \(\Phi_{10}(t)\), so the outer order is exactly ten. The actual one-boundary genus-two fiber and cyclic realization give an orientable one-boundary Seifert base of orbifold Euler characteristic \(-3/10\). Thus it is a disk, and the possible cone orders \(2,5,10\) satisfy \(5a+8b+9c=13\), giving exactly orders two and five. In an actual fill, distance zero from the fiber leaves \(C_2*C_5\), distance at least two has a nontrivial triangle quotient, and distance one gives a true two-solid-torus gluing. The simply connected branch is therefore \(S^3\).

For \(w_6\), the group is \(\langle a,b\mid a^{-2}b^{-1}a^{-2}b^2\rangle\). Put \(X=a^2\), \(y=Xb\). The relation is \(y^2=b^3\) and \(X=yb^{-1}\). The trefoil group is an actual subgroup by cyclic amalgam normal form, and \(yb^{-1}\) is its genuine meridian. The [actual torus-knot peripheral root theorem](poincare-r03-nonperipheral-trefoil-root-cannot-be-native-torus-piece.md) for \(k=2\) applies to the supplied boundary-incompressible homology solid torus, without a peripheral mark assumed ahead of that theorem. Its actual outer-slope condition excludes a simply connected filling of a genuine meridional root.

## 4. All remaining integer candidates and exact receipts

The nonprimitive anchors of §2 are truly atoroidal Seifert fillings by the [actual anchor gate](poincare-r03-actual-atoroidal-anchor-fillings-force-finite-homology-slope-gates.md): they are literal disjoint simple anchors, and anchor homology orders \(5,8,1\) as applicable are nonzero and differ from the product of the two powers, so none is a fiber fill of that auxiliary Seifert piece. For \(w_2\), the original normalized representative has Alexander polynomial \(2t^4-t^3-t^2-t+2\) up to sign and Laurent unit. For \(w_7,w_8,w_9\), it is a unit. All four original pieces are non-Seifert by the integral homology solid torus Alexander filter.

For \(w_2\), the single rational anchor \((-8,3)\) has distance at least three from every integral homology slope, so at a hypothetical simply connected fill it triggers the cable theorem if \(W\) is toroidal. If the cable fiber is \((p,q)\) with \(p\ge2\), both distances to it are one. With \(q=pn\pm1\), this gives \(\lvert -8n-3\rvert\le9/2\), hence \(n=0\). If instead \(W\) is hyperbolic, the 6-theorem and common cusp area give \(\lvert -8n-3\rvert\le10\), hence \(-1\le n\le0\). This covers both branches.

For \(w_7,w_8,w_9\), the actual anchor pairs are the adjacent integral slopes \(\{0,1\},\{0,1\},\{0,-1\}\), respectively. A hypothetical simply connected slope outside its pair forces hyperbolicity by the consecutive-anchor result. The two 6-theorem inequalities give respectively \([-9,10],[-9,10],[-10,9]\); their anchor slopes are included. For \(w_1\), hyperbolicity is unconditional by §3 and \(|-5n-2|\le10\) gives \([-2,1]\).

For each residue pair \((r,m)\) below the runner explicitly evaluates \(a,b\) as given permutations or \(2\times2\) determinant-one matrices over \(\mathbb F_{13}\) or \(\mathbb F_{17}\), quotienting by the scalar center in the matrix case. It checks the true relator dies, the generator commutator survives, the **actual** based peripheral words commute, the image of the actual longitude has order exactly \(m\), and the image of the actual \(\mu\lambda^r\) is trivial. Thus for every \(n\equiv r\bmod m\) the actual filling has a nontrivial quotient. No inference from absence of a small finite group is involved.

| Row | All possible \(n\) | Covering pairs \((r,m)\) |
|---|---|---|
| \(w_1\) | \([-2,1]\) | \((0,5),(2,3),(3,5),(1,4)\) |
| \(w_2\) | \([-1,0]\) | \((0,2),(4,5)\) |
| \(w_7\) | \([-9,10]\) | \((0,3),(0,4),(0,5),(0,7),(4,5),(1,7),(2,6),(7,9)\) |
| \(w_8\) | \([-9,10]\) | \((1,3),(1,4),(1,5),(1,7),(2,5),(0,7),(3,9),(5,6)\) |
| \(w_9\) | \([-10,9]\) | \((0,3),(0,4),(0,5),(0,7),(1,5),(6,7),(2,9),(4,6)\) |

The code checks every integer in these intervals. Together with the exact primitive anchor, periodic, and root cases, this proves the stated conditional recognition. In particular there is no claim that every genuine jointly onto genus-two diagram has a row of this budget.
