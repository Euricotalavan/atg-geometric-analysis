# A general nested sign-switch reduction and the actual balanced three-block shadow

Keep a genuine oriented two-level native shadow on the actual genus-two reciprocal surface, with all the original marked hypotheses of the [six-hit obstruction and floor](poincare-r03-native-normalized-genus-three-six-hit-obstruction-and-eight-hit-floor.md). Suppose its over and under orders are fully nested (the latter exactly the reverse of the former). A local empty move here is a true one-edge disk monogon, or a true two-edge disk bigon with one pure over edge, one pure under edge and opposite crossing signs. We make no assertion that local chart simplification preserves the intersection count of the original \(d\).

## 1. Counting actual bad faces of the nested ribbon

In the nested diagram the joins of the two depth arcs always give two distinct true monogon faces. For each sign switch of consecutive over crossings, the very same two labels are consecutive in reverse on the under-arc, and give a pure opposite-sign bigon between these two natural rails. This latter assertion follows from the actual crossing rotation: at a \(+,-\) pair the forward direction of the over edge meets the negative crossing and turns directly onto the reverse-side under edge, returning to the starting positive crossing and closing the face. At a \(-,+\) pair both darts are reversed. Thus each switch gives its own true bigon face. These monogons and bigons are called bad for the purpose of this count; any one bounding a singleton disk supports the genuine empty move.

Let \(b,c\) be the ribbon's number of rims and the number of actual complementary components. In genus two,
\[
             2=g_{\rm rib}+\sum_B g_B+(b-c).
\]
If there is no empty move, each bad face either belongs to a singleton of positive genus, or belongs to a grouped component of at least two rims. A component with \(d\ge2\) rims costs at least \(d-1\ge d/2\) units in \(\sum_B g_B+b-c\), and has at most \(d\) bad rims. A bad singleton costs at least one (and hence at least half a unit). Thus there are at most four distinct bad faces. Equality forces genus-zero ribbon, two actual annular pairs of bad faces (all four), and every other component a singleton disk. In particular a reduced nested shadow has at most two sign switches.

A true empty R1 is at one of the two depth joins and removes that pair of visits; reconnect the shortened over and under arcs on its tiny replacement segment. A true empty R2 switches out the two crossings in their disjoint pure over and under segments, which remain simple at their two old depths. Either move leaves the smaller surviving sequence nested, and leaves the actual knot and its signed-zero collar conditions unchanged. Iterating gives a true reduced nested ribbon, possibly with fewer crossings than the original shadow. The monochrome and zero-crossing possibilities are excluded by [the general monochrome argument, §2](poincare-r03-native-all-hit-signed-height-walk-and-monochrome-shadow-obstruction.md). This reduces an arbitrary nested shadow to a reduced one- or two-switch diagram; the one-switch analysis is separate.

For two switches mirror the drawing to write \(+^p-^q+^r\) with \(p,q,r\ge1\). In the left-minus-right height convention of [the signed-prefix lemma, §1](poincare-r03-native-all-hit-signed-height-walk-and-monochrome-shadow-obstruction.md), the two join monogon heights are \(0,-p+q-r-1\). The first switch bigon is on the right side of its directed over edge and has height \(-p-1\); the second switch bigon is on the left side of its directed over edge and has height \(-p+q\). The two bigon heights are different and the first is not zero. The four-face equality above requires pairing each bad face with another at the same height. Thus the first bigon pairs with the last monogon, giving \(q=r\); the second must pair with the first, giving \(q=p\). Therefore \(p=q=r\), and there are precisely two actual complementary annuli (each attaches a bigon rim to a join-monogon rim) and singleton disks elsewhere. This describes the actual complement, not just an abstract balanced Gauss tape.

## 2. The actual based word in the balanced three-block case

Let \(n=3p\). Collapse the actual over-edge tree, labeling the remaining \(n+1\) oriented edges \(b_0,\ldots,b_n\) in their old order: \(b_0\) is the over-to-under joining edge and \(b_n\) the under-to-over joining edge. For direct face traversal, at crossing \(i\) use notation \(A_i\) for the forward over edge \(i\to i+1\), and \(B_i=b_{n-1-i}\) for the reverse under edge \(i+1\to i\), taking \(A_{n-1}=B_{n-1}=b_0\) and \(A_{-1}=B_{-1}=b_n\) for the pertinent endpoint germs. The actual positive rotation at \(i\) is
\[
           (A_i\text{ out},\, B_{i-1}\text{ out},\, A_{i-1}\text{ in},\, B_i\text{ in}),
\]
with negative rotation its reverse. To read a face, traverse an edge and take the next germ at arrival; omit only the tree edges \(A_0,\ldots,A_{n-2}\).

For \(p\ge2\) this gives the following complete list on the collapsed tree (cyclic rotation of each rim is immaterial):
- the two join monogons \(b_0,\ b_n^{-1}\) and the two switch bigons \(b_{2p},\ b_p^{-1}\);
- the \(p-1,\ p-2,\ p-1\) consecutive disk identifications within the lists \(b_0,\ldots,b_{p-1}\), \(b_{p+1},\ldots,b_{2p-1}\), \(b_{2p+1},\ldots,b_{3p}\), respectively;
- the two remaining disk faces \(b_{p-1}^{-1}b_pb_{p+1}^{-1}\), \(b_{2p}^{-1}b_{2p-1}b_{2p+1}\).

For clarity, the last two face traversals follow \(b_p\to b_{p+1}^{-1}\to b_{p-1}^{-1}\to b_p\) and \(b_{2p}^{-1}\to b_{2p-1}\to b_{2p+1}\to b_{2p}^{-1}\) after omitting the over tree. Away from either switch, following an under dart through the adjacent over rail gives the opposite dart of the consecutive under edge; those are the indicated consecutive identifications. At \(p=1\) the middle consecutive list is empty and the two remaining disk faces are replaced by their single combined word \(b_0^{-1}b_1b_3b_2^{-1}\), read by the same rotation (the exact three-crossing nested row in the [eight-hit atlas, §3](poincare-r03-native-eight-hit-ribbon-roster-and-winding-four-exclusion.md)).

For \(p\ge2\) write \(x,c,w\) for the common generator of each consecutive list, \(u=b_p,\ v=b_{2p}\); the two disk faces give \(u=xc,\ v=cw\). For \(p=1\) set \(x=b_0,u=b_1,v=b_2,w=b_3\) and use the one disk equation \(xv=uw\). In both cases the actual annuli pair \(v,x\) and \(u^{-1},w^{-1}\) as coherently oriented boundaries, giving \(v=r x^{-1}r^{-1}\), \(w=t u^{-1}t^{-1}\) using their two actual stable stems. The entire genuine surface, obtained by these disk caps and the two annuli, has the marked presentation
\[
                         \langle x,u,r,t\mid [x,r]=[u,t]\rangle .
\]
The old projected knot follows the under edges in the actual written order after the over tree, so
\[
            J=x^p u (x^{-1}u)^p w^{p+1}, \qquad w=t u^{-1}t^{-1}.
\]
Indeed for \(p\ge2\) its old cyclic edge sum reads \(x^p u c^{p-1}v w^p\); for \(p=1\) the same asserted expression follows from \(xv=uw\). Orienting the ambient surface or knot oppositely changes only the coherent orientation convention. This does not identify the knot exterior, produce a simple shadow, or exclude either remaining marked filling.