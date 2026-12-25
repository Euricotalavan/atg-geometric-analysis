# A finite no-two-contact N30 diagram without a connected width-nine short pair has only sixteen signed ten/ten rows

Supply an actual strongly irreducible genus-three complete meridian diagram of an oriented integral homology sphere with finite fundamental group. Suppose it has \(30\) physical contacts and no two-contact entry. Then either there is a genuine connected mixed three-contact pair of widths \(9/9\) or \(9/10\), or the sole mixed short pair is its genuine connected \(10/10\) pair and the whole signed matrix lies in the \(16\) ordered forms below. In the latter case both actual selected width-ten rims have a coherent three-contact retained name (their actual width-nine partner), and the actual \(9/9\) entry is coherent as well. The conclusion is an exact necessary marked-domain reduction, not an exclusion of the connected \(10/10\) case.

## 1. The two width-nine arguments do not need the middle pair

By the [actual unsigned \(L\) shape](poincare-r03-an-actual-strong-genus-three-thirty-contact-diagram-without-a-two-contact-entry-has-a-single-unsigned-shape.md), use actual row and column widths \(11,10,9\) in this order, with geometric matrix
\[
 L=\begin{pmatrix}4&4&3\\4&3&3\\3&3&3\end{pmatrix}.
\]
Write the signed entries in alphabetical row order \((a,b,c,d,e,f,g,h,k)\). The three short positions that have a width-nine end are \(f,h,k\). Suppose none of them is both mixed and connected. If one is mixed, it is therefore disconnected. The [actual short singleton-octagon veto](poincare-r03-a-finite-thirty-contact-diagram-cannot-have-a-disconnected-short-mixed-pair-with-singleton-octagon.md) makes such a pair a genuine singleton bigon with once-holed torus, with the other two genuine cuffs joined by an annulus. On its width-nine end the genuine separating bigon must use exactly four actual retained contacts, alternating between the two retained names with opposite signs in each. This is the same single-bank argument of the [actual two-long-corners theorem, §1](poincare-r03-a-finite-no-two-contact-thirty-diagram-without-a-short-connected-pair-forces-both-nine-eleven-corners.md#1-the-actual-singleton-bigons-force-all-six-triples-mixed): its minimum four comes from the true separating bigon, parity makes its length even, and the other genuine bigon uses at least one of the six retained contacts. Hence both other actual name triples at that width-nine rim are mixed.

Consequently if either \(f\) or \(h\) is mixed then \(k\) is mixed, by using the respective width-nine end. If \(k\) is mixed, this assertion on both width-nine ends makes both \(f,h\) mixed. Thus **any** mixed position in \(\{f,h,k\}\) would force all three mixed and disconnected. In that case each actual width-nine rim has its two genuine short partners as singleton-bigon pairs. The [actual narrow-word calculation, §3](poincare-r03-a-finite-no-two-contact-thirty-diagram-without-a-short-connected-pair-forces-both-nine-eleven-corners.md#3-the-true-narrow-word-gives-two-different-bigon-names-at-the-long-corner) applies separately to these two width-nine rims: its word and signs use just those two singleton tracks on the chosen narrow rim, so do not require a hypothesis on the middle \(10/10\) pair. In the actual \(9/9\) singleton branch its other bigon then has exactly one real retained hit on each end, by the [actual narrow \(9/9\) collar proof, §§1–2](poincare-r03-every-finite-no-two-contact-thirty-diagram-has-a-connected-mixed-pair-of-both-widths-at-most-ten.md#1-the-fallback-short-singleton-has-two-true-once-hit-other-bigons). There the two actual singleton-boundary products supply the same real page, and the genuine opposite-lid distance is odd and at most four: the two once-hit other-bigons give actual page basis slopes and the retained physical block is \(\left(\begin{smallmatrix}4&4\\4&3\end{smallmatrix}\right)\). The [same \(p=1,3\) finite veto, §3](poincare-r03-every-finite-no-two-contact-thirty-diagram-has-a-connected-mixed-pair-of-both-widths-at-most-ten.md#3-apply-only-the-width-independent-geometric-steps-of-the-small-order-veto) applies to those actual slopes. Its closing true branched action uses only the stipulated p=1 cancellation or p=3 exceptional parent with the same actual cap, not the condition that \(e\) be disconnected. This contradicts finite original group.

Therefore \(f,h,k\) are all coherent. The determinant of the genuinely unimodular \(M\) is, modulo three, \(-ceg\). So \(c,e,g\) are all nonzero modulo three, and since their true geometric sizes are three, they are mixed. In particular the \(10/10\) entry \(e\) is mixed. The [finite connected short selector](poincare-r03-every-finite-no-two-contact-thirty-diagram-has-a-connected-mixed-pair-of-both-widths-at-most-ten.md), applied to the same supplied level, now forces \(e\) connected because it is the only mixed short position. This fixes the relevant retained coherence in each bank of a \(10/10\) comparison precisely when neither width-nine short alternative occurs.

## 2. Sixteen exact formal signed rows, with fixed width roles

The five nonzero real entries \(c,e,g,f,h\) form a spanning tree of the row–column incidence graph, so independent orientations of the six actual rims make them positive. This normalization is unique up to simultaneous reversal of all six orientations, which changes no entry. The remaining signed matrix is necessarily
\[
               M=\begin{pmatrix}a&b&1\\d&1&3\\1&3&3\varepsilon\end{pmatrix},
       \quad \varepsilon=\pm1,\qquad a,b,d\in\{-4,-2,0,2,4\}.
\]
Thus
\[
        \det M=3\{a(\varepsilon-3)-b(\varepsilon d-1)+d\}-1.
\]
The term in braces is even, forcing \(\det M=-1\), since this determinant is either \(1\) or \(-1\). Consequently \(2a=b+d-bd\) for \(\varepsilon=+1\), and \(4a=bd+b+d\) for \(\varepsilon=-1\). Check the \(25\) ordered pairs \((b,d)\) in each sign (an \(a\) is then unique). The exact ordered triples \((a,b,d)\) are
\[
\begin{array}{c|l}
\varepsilon & (a,b,d)\\ \hline
+1&
(-2,-4,0),\,(-4,-2,-2),\,(2,-2,2),\,(-2,0,-4),\,(0,0,0),\\
& (2,0,4),\,(2,2,-2),\,(0,2,2),\,(2,4,0),\,(-4,4,4)\\
-1&
(2,-4,-4),\,(-4,-4,4),\,(0,-2,-2),\,(0,0,0),\,(2,2,2),\,(-4,4,-4).
\end{array}
\]
The true widths distinguish the three roles in each bank. No transposition or bank exchange is imposed as a symmetry in this ordered table, and no formal signed row is claimed to be realized. Its only use is to restrict the genuinely remaining \(10/10\) comparison after the alternative with a connected width-nine short end has been ruled out on that same supplied diagram.