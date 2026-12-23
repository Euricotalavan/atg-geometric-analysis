# Exactly six conjugate squares are needed to merge old faces in an actual strong genus-two rational homology sphere

There is an actual genus-two, strongly irreducible 3D Heegaard diagram whose immersed face-dual graph has no one-edge loops and literal native completion of every readable three-step square, but in which exactly six conjugate square additions are necessary and sufficient to merge two distinct **old** faces. The closed manifold has first homology \(\mathbb Z/4\) and nonabelian fundamental group \(\operatorname{Dic}_3\) of order twelve; it is **not** an integral homology sphere and the joint splitting map is not onto. Six additions merge faces by a literal folded calculation below; the [relative phase-cover lower certificate](poincare-r03-actual-six-birth-global-minimum-by-phase-cover-relative-homology.md) handles all arbitrary stems. The signed root quota still stays fourteen under arbitrary additions in this fixed marking (§5). This concerns actual old-face identifications in Stallings folding, not a geometric generic homotopy.

## 1. Literal planar ribbon and two complete disk systems

In an oriented sphere embed tetrahedral \(K_4\) with positive rotations
\[
(1,2,3),\quad (0,3,2),\quad (0,1,3),\quad (0,2,1)
\]
at vertices \(0,1,2,3\), respectively. Replace each edge \(ij\) by a thin parallel bundle with multiplicities \(m_{01}=m_{23}=1,\ m_{02}=m_{13}=2,\ m_{03}=m_{12}=4\). In each vertex rotation the copies of a given bundle are consecutive and their numbers increase; copies connect in reverse local order at the opposite vertex. Remove four tiny open disks about the vertices. These are actual scars of a genus-two complete A-disk system: glue \(0\) to \(1\), \(2\) to \(3\), with orientation-reversing port matchings \(k\mapsto1-k\) and \(k\mapsto2-k\) modulo seven, respectively, using the displayed rotation starts separately at each scar. The tagged directions across these glued cuffs from the even scar are \(a,c\) respectively. The parallel arc ends pair across the seams without intersections between B strands, producing actual disjoint embedded B circles. Each seam crossing is transverse after small local smoothing.

For exact reproduction, enumerate ports \(0,\ldots,27\) in the successive four rotations (seven entries in each). Let \(\sigma\) rotate in each scar, \(\tau\) reverse each physical B arc, and \(m\) match glued scar ports. The B circuits traverse \(m\tau\) on oriented B-arc darts. The two chosen forward cycles start at the least unused port after both orientations of a previous B circle are removed. Their positive words in the A-handlebody duals are \(\mathtt{AcaccacA},\ \mathtt{cacACA}\), with upper case inverse. In particular their signed A-cuff intersection matrix, with B rows, is \(\bigl(\begin{smallmatrix}0&4\\-1&1\end{smallmatrix}\bigr)\). This proves the two B homology classes are independent. Two disjoint curves with independent classes have connected cut complement: a component of a disconnected cut surface has an oriented boundary giving a nonzero relation on the curves which have one cuff there and the other elsewhere. The cut surface therefore has genus zero and four cuffs, so the true B curves extend to a complete disk system of an actual opposite handlebody. Both physical systems are complete, and there are fourteen ordinary crossings. The planar parallel ribbon cuts the sphere into disks, as can also be checked by its twelve face cycles after vertex disks are removed. All complement faces on the glued surface are disks, with no bigon since each planar face has at least two arc edges and as many scar-gap edges.

## 2. Exact finite group and actual strong irreducibility

Van Kampen gives the two relators in §1. Write \(x=a,y=c\). The second relator says \(yxy=xyx\), and the first after cycling is \(x^{-2}(yxy)^2\). Let \(t=xy,\ s=xyx\); the braid relation gives \(s^2=t^3\) and \(x=t^{-1}s\). Thus the first relation gives \(x^2=s^2\) and implies \(sts^{-1}=t^{-1}\). Hence \(t^6=1\), by conjugating \(t^3=s^2\), and all elements have form \(t^k\) or \(t^ks\), \(0\le k<6\). The twelve distinct unit quaternions \(t=\exp(i\pi/3),s=j\) and these products realize the original presentation (use \(x=t^{-1}s,y=x^{-1}t\); the formulas for \(s=xyx\), \(s^2=t^3\) and the braid then hold). Thus the fundamental group is exactly \(\operatorname{Dic}_3\), not merely a quotient. Its abelianization is \(\mathbb Z/4\), also immediate from the signed matrix in §1.

There is no actual common reducing disk boundary. Indeed, a nonseparating common boundary makes an embedded sphere intersected once by a closed loop in the Heegaard surface, impossible in a rational homology sphere. A separating common boundary cuts both actual genus-two handlebodies into solid tori. Capping the associated sphere gives a connected sum of two genus-one splittings. Its fundamental group would be the free product of two cyclic groups, which can never be finite noncyclic. This excludes common disks, without a recognition theorem for either summand. Haken's lemma then also gives irreducibility of the actual ambient manifold. Finally [Casson–Gordon, *Reducing Heegaard splittings*](https://doi.org/10.1016/0166-8641(87)90092-7) shows that a weakly reducible such splitting would reduce, since the finite fundamental group admits no closed positive-genus incompressible surface. Thus the actual splitting is strong. No assertion that this particular physical diagram is globally or one-slot minimizing is needed.

## 3. Registered native three-step test and actual old-face merger

The companion exact replay [JS](poincare-r03-actual-strong-rational-genus-two-square-birth-old-face-merger-check.js) reconstructs everything from §1. Use the face cycles of \(\sigma\tau\) ordered by the least traversed port and number them from zero. Let \(f(d)\) be the face of dart \(d\). With the port rotations as written, the gap after port \(d\) is incident to \(f(\tau d)\), while the gap before it is incident to \(f(d)\). Thus an A edge crosses from \(f(\tau d)\) to \(f(md)\) for each even scar port \(d\), with direction \(a\) or \(c\); each B dart crosses its own arc from \(f(d)\) to \(f(\tau d)\) with its oriented B-curve sign. Denote the two signed B directions by \(b,d\), and use upper case for inverses. At the actual gluing of port \(e\) in an even scar and \(me\) in its opposite scar, the four sectors are—in order—
\[
f(\tau e),\ f(me),\ f(\tau me),\ f(e).
\]
The boundary follows the old A edge at the gap after \(e\), the B edge at \(me\), the reverse A edge at the gap before \(e\), then the opposite B edge at \(e\); the two actual B dart signs are opposite. This registers each actual square rim, including possible repeated sectors, with its physical germ and not just an abstract cyclic word.

The replay verifies 12 vertices, no one-edge loops, a folded signed graph, and precisely 112 oriented readable three-step square starts. Every such start is on the corresponding literal native rim, with its closing fourth edge; the 14 crossings contribute eight starts each. In the same literal graph the tape
\[
w=\mathtt{DBBacbbdCA}=[\,\mathtt{DBB},\,\mathtt{ac}\,]
\]
goes through physical faces
\[
10,\ 9,\ 8,\ 3,\ 11,\ 0,\ 1,\ 2,\ 3,\ 8,\ 6.
\]
It freely vanishes in both factors. From base face 10, it is not in the old based punctured subgroup: determinism of the immersed graph would force the old endpoint to be 10 rather than 6. Yet writing the commutator as a \(3\times2\) product grid expresses it as six explicit conjugate unit square words, with \((\mathrm{stem},\mathrm{rim})\) pairs
\[
(\mathtt{DB},\mathtt{BabA}),\
(\mathtt{D},\mathtt{BabA}),\
(1,\mathtt{DadA}),\
(\mathtt{aDB},\mathtt{BcbC}),\
(\mathtt{aD},\mathtt{BcbC}),\
(\mathtt{a},\mathtt{DcdC}).
\]
Adjoining these six at face 10 makes the tape read closed, so folding identifies the two original faces. The replay also checks all 64 subsets of this particular roster: none of its proper subsets merges those endpoints. The purely graph part §§1–3 of the [two-birth theorem](poincare-r03-one-and-two-square-births-preserve-native-rim-quotas.md) already excludes all rosters of size at most two by the local chart gates. The independently checked [relative phase-cover certificate](poincare-r03-actual-six-birth-global-minimum-by-phase-cover-relative-homology.md) proves the stronger sharp minimum six over all arbitrary stems, signs, colors, and distinct old face pairs. No integral signed-degree conclusion from the two-birth theorem is used. This is an actual three-dimensional strong locality control, distinct from the eight-sheet physical surface-cover control, and remains outside the desired strong \(\Phi\)-onto case.


## 4. This six-roster merger changes faces but not the signed root quota

Complete the finite folded six-roster graph with one cap for each cyclic unit square, with arbitrary phases and both signs recognized as the same cell. The exact graph-and-cap replay gives \(V=12,\ E=34,\ F_2=20\). The old face pairs \((6,10)\) and \((5,11)\) are identified, and no other original pair is. Orient the final caps by a positive A generator followed by a positive B generator in its commutator rim. The orientation cycle from the original surface has coefficients
\[
(1,1,-1,1,0,1,1,0,-1,0,-1,1,-1,0,-1,1,0,1,0,1).
\]
The replay orders caps by final vertex, then positive A, then positive B letter, and verifies zero cellular boundary. Its four color sums in order \(ab,ad,cb,cd\) are \((0,-1,4,1)\). In particular all fourteen old physical caps remain distinct even though old face vertices merge.

This concrete finite complex has \(H_1\cong\mathbb Z^4\). The actual old surface group surjects on its fundamental group, since before capping the graph group is generated by the old images and the six new loops, and capping kills the latter. The factorization of the original \(\Phi_{\rm ab}\) through this quotient makes the surjection on \(H_1\) injective: \(\Phi_{\rm ab}\) has nonzero determinant by the rational homology sphere condition. Since the completion is connected and two-dimensional, \(b_2=12-34+20-1+4=1\). The color map is nonzero on the exhibited orientation cycle, so its restriction to \(H_2\) is injective. Consequently a marked map with the same \(\Phi\) whose transverse punctured subgroup lies in the six-roster carrier must use at least fourteen total roots. Indeed it lifts, fills actual degree-one cap rims, has these same four color sums, and therefore represents the same integral cellular 2-cycle (there are no cellular 3-boundaries); each root contributes one signed local copy. This is a concrete application of the general cap-lattice test, not a claim of an old-graph retraction after these six additions.

## 5. In fact arbitrary births do not lower the fixed-marking root quota here

Let \(X=R_A\times R_B\) be the genuine product of the two marked roses, and \(D=\pi_1(M)=\operatorname{Dic}_3\). The image of \(\Phi\) is the subgroup \(\{(A,B):r(A)=s(B)\}\), where \(r:F_A\to D,\ s:F_B\to D\) are the actual inclusions followed by van Kampen quotient. Indeed the ambient amalgam is the common Goursat quotient: \(\alpha(\ker\beta)\) and \(\beta(\ker\alpha)\) are exactly the two normal kernels of the maps to the amalgam, and the joint image is their fiber product. Thus its pointed cover of \(X\) has twelve vertices, indexed by the genuine left-coset invariant \(r(A)^{-1}s(B)\in D\). This cover is aspherical (its universal cover is the product of the two trees).

The exact group arithmetic in the replay uses \(t^k s^\epsilon\) numbered \(k+6\epsilon\); multiplying with \(t^\ell s^\delta\) gives exponent \(k+(-1)^\epsilon\ell+3\epsilon\delta\) modulo six and second coordinate \(\epsilon+\delta\) modulo two. From \((r(a),r(A),r(c),r(C))=(11,8,7,10)\), an A edge \(x\) multiplies the carried phase on the left by \(r(x)^{-1}\). All old faces have A-only paths to the base (they are the physical graph in the connected B-cut sphere with four disks removed), so this determines the actual phases uniquely. The B edges multiply on the right by their actual \(s\)-images. The replay verifies, in face order 0 through 11, the exact phases
\[
(0,11,3,1,9,7,2,8,6,4,2,7)
\]
and the compatible \(s\)-images \((b,B,d,D)=(11,8,4,2)\) in this numbering. Here the use of the same letter \(s\) for the order-four element in §2 and the B quotient map is purely notational.

At an old ordinary crossing, recover its true positive-A-positive-B cap phase from the associated square tape; if the B letter in the rim specified in §3 is negative, cycle the reverse orientation to this positive phase, assigning sign minus. The fourteen triples of (phase, A color, B color) are all distinct; the replay prints all fourteen signed triples. There are still exactly the two old face collisions above, but **no two old native caps identify even in the full index-twelve product cover**. This verifies more than the six-roster rank-one computation. Every transverse map of the same closed oriented surface inducing the same **based marked** \(\Phi\) lifts to this same cover, and the two chosen lifts are homotopic there since it is aspherical and their induced fundamental group maps agree. Their integral 2-cycles therefore agree literally, so every one of the fourteen old lifted cap signs still needs a root. This argument allows arbitrary birth rosters or arbitrary maps with that fixed marking, irrespective of their punctured subgroups. It does not allow changing the free-generator markings or conclude anything about the absence of geometric disk-exchange sequences in this manifold.