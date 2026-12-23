# The two actual opposite strip widths are modular first-return times

Take any genuine genus-two separating filling pair whose two halves on the \(a\)-cut have two actual strip types. Use the [actual even-phase chart](poincare-r03-genus-two-separating-filling-pairs-have-even-strips-and-an-exact-phase-test.md), with half-widths \(A,H-A\) and \(B,H-B\) (each multiplied by two for its actual arc count) on \(U,V\), boundary phase \(2k\), and
\[
                         d=2k+1-A-B,\qquad \gcd(d,H)=1.
\]
On cutting the same surface along the actual \(b\), call its even-interval side \(W\) and its odd-interval side \(W'\) in the common \(U\) labeling. Set
\[
 \ell_V\equiv B d^{-1}\pmod H,\qquad \ell_U\equiv A d^{-1}\pmod H,\qquad
 0<\ell_V,\ell_U<H .
\]
Then the actual parallel multiplicities of the \(a\)-arcs on \(W\) are \(2\ell_V,2(H-\ell_V)\), and on \(W'\) they are \(2\ell_U,2(H-\ell_U)\). This is an exact comparison of two real curve systems, not an identification of any retained or filled 3-manifolds.

## 1. The registered actual face walk

On either half the true \(b\)-arc matching on endpoint labels \(j=2i+e\) changes \(e\in\{0,1\}\) and acts on \(i\) by \(P_U\) or \(P_V\) modulo \(2H\). These involutions reverse each of the true parallel blocks into its opposite bank. Write \(I_j\) for the real boundary interval from endpoint \(j\) to \(j+1\) in the half's own orientation. The actual face-boundary walk sends \(I_j\) to \(I_{P_{\rm end}(j+1)}\): it follows the \(b\)-arc from endpoint \(j+1\) to its genuine partner, taking the subsequent real interval with the same face on its side. On the even intervals indexed \(2i\), the induced face permutation is just \(P_U\) or \(P_V\) on \(i\), so all are two-cycles (actual parallelism disks). On the odd intervals indexed \(2i+1\), the face permutation is \(P_U T_1\) or \(P_V T_1\), with \(T_1(i)=i+1\), and has one actual four-sided face and all other faces two-sided. Explicitly on the \(V\) half this central face has its four odd interval indices in
\[
               E_V=\{B-1,H-1,B+H-1,2H-1\}
\]
when written in the \(i\)-index (before doubling and adding one). To verify, these are precisely the ends of the two strip-bank blocks in each half of the cyclic list. The face walk across their incident first or last arc gives one cyclic order on all four; the others are actual paired sides of bigons. Equivalently the formula \(P_V T_1\) reads at these four \(i\)-indices in the order \(B-1\to2H-1\to B+H-1\to H-1\to B-1\). For \(U\) the analogous four indices use \(A\).

On the actual \(W\) side, use the \(V\)-half odd interval labels as the index set: across the actual \(a\)-collar they pair to the \(U\)-half even labels, because the true interval registration in full endpoint notation is \(j\mapsto 2k-j-1\). On the half indices this is \(S=T_{k-1}J\), \(J(i)=-i\). Thus the \(U\) actual two-sided faces connect intervals by the involution \(A_W=S P_U S\) in these \(V\)-odd indices. The \(V\) actual faces connect them by \(B_W=P_VT_1\), its two-sided pairings off the central four-sided face. The actual dual spine of \(W\) is obtained by taking one genuine edge for each interval (from its \(V\)-face to its \(U\)-face). It is the subdivided bouquet of rank two already established by the actual profile argument: a single \(V\) vertex of degree four, the other vertices of degree two. Its two edge circuits count exactly the two real parallel classes of the \(a\)-arcs, with one edge per transverse proper arc. This setup identifies the particular original interval labels with the real central vertex and its four entering or leaving sides.

## 2. First return at the four genuine terminals

Start at one central side \(c\in E_V\); follow its real interval edge to its \(U\) parallelism face, then take the other real interval edge, ending at \(A_W(c)\). This uses **two** actual interval edges. If this is again a central side, stop; otherwise take the other side of its real \(V\) parallelism face, i.e. continue from \(B_W A_W(c)\). The central set is invariant under \(B_W\). Thus the number of two-edge steps until the other central side is reached is the first \(j>0\) such that \((B_W A_W)^j(c)\in E_V\), even though at the last actual step one stops before walking round the central face. The actual circuits are simple subdivided loops of the dual spine and pair the four distinct central sides; no terminal is paired with itself.

Modulo \(H\), \(P_U(i)=A-1-i\) and \(P_V(i)=B-1-i\), as proved for the two-strip chart. Hence
\[
     A_W(i)=2k-A-1-i,\qquad B_W(i)=B-2-i,\qquad
     B_W A_W(i)=i-d \pmod H .
\]
The genuine four central sides are exactly the full preimages of the two residues \(B-1,-1\), and the actual central face walk \(B_W\) exchanges those residues. Starting at a central side over \(B-1\), the first rotation return to their union is its first hit on \(-1\), which occurs after \(\ell_V\) steps (\(\ell_V d=B\) modulo \(H\)); a return to the starting residue itself would take \(H\) steps since \(d\) is a unit. The last real endpoint of the circuit is therefore the other central side over \(B-1\), because the formal last \(B_W\) exchanges the residues. Similarly starting over \(-1\) takes \(H-\ell_V\) steps and returns to the other physical side of that same residue. This proves the exact two actual \(W\) multiplicities. On \(W'\) exchange \(U,V\) in the argument: its genuine central face is the \(U\) one, the same reflection \(S\) is the interval registration, and the same composite rotates by \(-d\). This gives the \(\ell_U\) result.

In particular if \(A=B=1\) and \(d\not\equiv\pm1\pmod H\), then **neither** opposite half has a double strip, unlike the phase-zero equal chart (which has a double strip on all four halves). Thus those particular supplied diagrams cannot be sent to the phase-zero diagram by any surface homeomorphism carrying their pair of circles, even allowing exchange. For example \(H=5,\ A=B=1,\ k=2\) is a genuine connected twenty-hit pair whose two opposite halves have multiplicities \(4,6\), not \(2,8\). The claim is only about the actual pair of curves and their actual complementary arcs: it does not exclude an equivalence of their unmarked drilled exteriors.