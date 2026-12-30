# The actual nine-bridge annular cap bank has torsion-free homology and an index-five outer seam register

This is a genuine exact marked bank computation in the remaining b=9,X=4,d=6,p=q=4 hypothetical minimum. In contrast with b8, the corresponding actual annular cap bank P has torsion-free H₁ of rank two. Nevertheless its two real outer seam classes span an index-five subgroup of H₁(P), and after filling both real outer seams the first homology is cyclic of order five. After adjoining the through-torus product the actual outer seams of W become divisible by five. This is an exact result, not a b9 recognition; the b8 local torsion obstruction alone does not carry over.

Use the actual b9 Gauss/route theorem: the unique up-to-reversal actual eight-inactive connector, and three through tips in one actual inactive-only face of the planar graph (merged face index4 = [7,8,22]). Thus the actual W=P∪_C V, V the genuine once-holed torus product (three physical through strings), P the double inverse of the annular product E minus int U with eight real cap-ball attachments. It has genuine genus-two boundary and is an actual submanifold of the simply connected source. Its annular lower base contains nine physical successive long-connector tips. We use precisely the already audited physical puncture-spine/cap meridian method of the b8 torsion proof, with the new actual planar rotation.

## 1. Exact physical spine replay

Choose the first actual connector word and rotation from the preceding b9 register; its reflection/direction-reversal makes isomorphic unoriented bank and marking calculation. Delete the two terminal active shadows and merge the adjacent faces as previously. The actual inactive graph has sixteen ordinary crossings (four by four opposite inactive pairs) and nine physical tip vertices. Its edge subarcs number forty (each of eight inactive shadows has four ordinary points giving five edges). Its connected planar graph has seventeen real complementary regions, precisely the previously printed merged roster; region0 outer, region4 contains the actual U hole. The fifteen other regions are real disk faces. None has physical off-graph tips.

Expand each actual tip to its positively oriented little puncture circle and retain its marked one or two incident stem ports exactly as in the b8 proof. At each port the actual outgoing cyclic order is stem, positive next circle arc, reversed previous circle arc. There are now 32 vertices, 56 edges and 26 boundary walk faces, seventeen old planar regions plus nine true tip circles. This is a real deformation spine of the punctured regular neighborhood of the actual inactive graph. Attaching the fifteen actual disk faces and the actual inner/outer collars reconstructs precisely the punctured lower annulus. The seven two-port initial circle arcs and the greedily chosen shadow stem edges form the actual base access tree; collapse this tree. The remaining free generators consist of sixteen ordinary graph cycle generators (numbered 2,..,17 in the literal replay) and the nine true puncture meridians numbered18,..,26. The genuine ordered cap words in the access-collapsed graph are
$$1,\quad [2],\quad [3],\quad [4,5],\quad [6,7],\quad [8,9,10],\quad [11,12,13],\quad [14,15,16,17].$$
As in b8 the eight genuine cap relations are exactly conjugate identifications of adjacent physical tip meridians via those actual shadow words. Eliminate them successively along the true connector, leaving only the initial order-two meridian Y (label1). Attach the actual fifteen ordinary-face relators, not the two outer/hole boundary marks.

Frozen independent replays:
- [poincare-r03-r785-seat4-b9-annular-cap-orbifold-A.js](../experiments/poincare-r03-r785-seat4-b9-annular-cap-orbifold-A.js)
- [poincare-r03-r785-seat4-b9-annular-cap-orbifold-B.js](../experiments/poincare-r03-r785-seat4-b9-annular-cap-orbifold-B.js)
- [poincare-r03-r785-seat4-b9-annular-cap-orbifold-raw.json](../experiments/poincare-r03-r785-seat4-b9-annular-cap-orbifold-raw.json).
Inputs [poincare-r03-r785-seat4-eight-inactive-connector-gauss-raw.json](../experiments/poincare-r03-r785-seat4-eight-inactive-connector-gauss-raw.json) and [poincare-r03-r785-seat4-eight-inactive-three-through-route-raw.json](../experiments/poincare-r03-r785-seat4-eight-inactive-three-through-route-raw.json). Invoke Function("raw","routes",source)(JSON.parse(GaussRaw),JSON.parse(RouteRaw)), compare literal JSON.stringify. Both independent expanded-spine algorithms as in b8 give the same actual face words and cap transport words, then perform elementary Tietze substitutions: for a relation containing a particular non-Y generator precisely once with either sign, solve that equation for that generator (cyclically put it first and invert the remaining word if its exponent is +1), substitute in all actual remaining face and peripheral words and delete the redundant relation. The algorithm chooses shortest available such relation, ties by greater generator label; all steps are recorded verbatim in the raw. This is an elementary exact change of presentation, not a recognition routine. The last remaining generators are Y(label1),a(label2),c(label4), and the only ordinary-face relation left is the displayed 19-letter reduced word below. The true marked outer and inner hole words are preserved by all substitutions, recorded literally in the raw. The author A and B outputs agree byte for byte.

## 2. Actual orbifold group and physical sign

Write d=a^{-1}Y a. The remaining actual orbifold presentation may be expressed compactly as
$$
G=\langle Y,a,c\mid Y^2=1,\quad a^{-2}(c^{-1}d c a)^2 c^{-1}dY=1\rangle.
$$
In literal letter notation the second relation is
$$a^{-2}c^{-1}a^{-1}Ya c a c^{-1}a^{-1}Ya c a c^{-1}a^{-1}YaY=1.$$
The true outer annular peripheral loop is ca^{-1}; the true inner hole loop (up to its chosen orientation and conjugacy) is
$$a^{-1}Ya c^{-1}a^{-1}Ya c a^{-1}c^{-1}a^{-1}Ya c a^{-1}c^{-1}a^{-1}Ya c a^3Y.$$
Use the genuine sign character of the actual double cover: Y is odd, the true outer annulus loop is even (twelve original physical E tips), and the inner loop odd (three U tips). The outer mark forces sign(c)=sign(a). The actual face relator has even Y count, even a count and odd c count, so sign(c)=0 and sign(a)=0. Thus unlike b8, these two remaining infinite generators are both even; the inner word above indeed has odd Y count, consistent with the actual mark.

Before the remaining face relation, the index-two sign kernel of C₂(Y)*F(a,c) is freely generated by
$$a, c, A=YaY, C'=YcY.$$
This follows by ordinary Schreier rewriting with cosets 1,Y, with the Y² relation killing the Y return generator. The actual π1(P) is its quotient by the even face relation and its conjugate by Y, as usual. The first abelianized relator vector in order a,c,A,C' is
$$(-2,-1,2,0),$$
and the mate is
$$(2,0,-2,-1).$$
For a reproducible direct check, the first rewritten signed word using labels 1,2,3,4 for a,c,A,C' is
$$-1,-1,-2,-1,3,4,3,-4,-3,1,2,1,-2,-1,3.$$
The other is obtained by swapping 1↔3 and 2↔4. Consequently
$$H_1(P;\mathbb Z)\cong \mathbb Z a\oplus\mathbb Z A,\qquad c=2(A-a),\quad C'=2(a-A).$$
Thus the genuine b8 torsion contradiction is NOT available in this case.

## 3. Actual external seam and annular transfer marks

The true two outer seam classes c_1,c_2 in the upper P boundary are the degree-one lifts of the same outer word ca^{-1} and its Y conjugate (their original seam collars are physically those two disjoint lifted boundary components). In the above integral a,A basis these two classes are
$$c_1=-3a+2A,\qquad c_2=2a-3A.$$
The sign or exchange can be altered by compatible chosen orientations, without changing their generated sublattice. Each individually is primitive in H₁(P), and their combined actual subgroup has index |9−4|=5. Their true single or double 2-handle attachments to P are ordinary handle operations killing exactly their respective actual boundary classes in first homology, so each single cap has H₁≅Z and both together have H₁≅Z/5. This is NOT a claim that either is a known solid torus or that both together form a ball.

The actual joining annulus core C is the connected degree-two lift of the marked inner peripheral word above, so represents its square. Reidemeister–Schreier rewriting of this square has abelian vector (1,0,1,0) in order a,c,A,C', hence gives a+A in H₁(P). For a check the inner word itself has odd sign, and its first lifted half rewrites to
$$-1,3,-4,-3,1,2,-1,-2,-1,3,4,-3,-4,-3,1,2,1,1,1$$
with a final sheet change, so concatenate this with its Y-swapped word and abelianize. Thus in the genuine W=P∪_C V, the other actual interface core is the once-holed torus product boundary commutator and has zero abelianization. Ordinary MV on the real annular joining gives
$$H_1(W;\mathbb Z)\cong (\mathbb Z a\oplus\mathbb Z A)/\langle a+A\rangle\oplus H_1(V)\cong \mathbb Z^3.$$
In these actual marks the two outer seam classes become −5a and +5a, respectively, in the indicated primitive generator a of the P/C summand. In particular the actual W homological outer seam class is divisible by five, whereas its same physical seam on M is primitive (actual S_{1,2} product). This is a genuine marked constraint. It does not by itself contradict the actual Mayer–Vietoris isomorphism for the full IHS because the two-bank vector may still be primitive. A later actual slope or bridge geometry argument is needed to exploit it.

This computation preserves all the real marked cap and peripheral data, but intentionally does not infer P or W homeotype from torsion-free abelianization, nor assert b9 exclusion. Dependencies: actual b9 Gauss/route proof [poincare-r03-seat4-R785-the-actual-nine-bridge-eight-inactive-connector-has-one-necessary-rotation-up-to-reversal-and-a-common-through-tip-face.md](poincare-r03-seat4-R785-the-actual-nine-bridge-eight-inactive-connector-has-one-necessary-rotation-up-to-reversal-and-a-common-through-tip-face.md), exact actual b8 punctured spine/cap kernel theorem [poincare-r03-seat4-R785-the-actual-eight-bridge-annular-cap-bank-has-a-three-torsion-first-homology-obstruction.md](poincare-r03-seat4-R785-the-actual-eight-bridge-annular-cap-bank-has-a-three-torsion-first-homology-obstruction.md), actual through V product geometry and true common interface. Independent WHOLE with all fresh inputs and A/B requested. No public writes.
