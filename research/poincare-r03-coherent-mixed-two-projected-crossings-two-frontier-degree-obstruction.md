# Eight coherent mixed two-projected-crossing charts: a strict degree obstruction

Use the genuine rotated singleton winding-three chart of the original full-twisted-A winding-three exterior, with actual original base \(F_0=N_{\nu,1}\), \(\nu\ge4\). Suppose original \(d\) meets the rotated native bridge twice coherently. Its two genuine horizontal returns have exactly two ordinary projected double points: one mutual and one self. This note excludes the following eight marked ribbon rows having one true old outer annulus frontier and one true hidden outer frontier. The proof is uniform in the allowable annular phase and the actual hidden one-cuff base. It is not a classification of the other mixed or two-mutual rows.

## 1. True signed ribbon data

Use the coherent charts of the [one-double screen](poincare-r03-rotated-two-crossings-one-projected-double-point-screen.md): \(x:b_2\to a_1\) and \(y:b_1\to a_2\), both reversing, with real annular spans \(a_i\to b_i\). Number the angular phases \(0=a_1,1=a_2,2=b_1,3=b_2\), with phase origin \(a_1\). Label the projected vertices \(P,Q\) by the following directed visit lists. At either vertex designate the first visit (reading \(x\), then \(y\)) the positive local sheet, the other its opposite. For the two ordered visits' incoming/outgoing germs \(a_-,a_+,b_-,b_+\), local rotations are \(1=(a_-,b_-,a_+,b_+)\) and \(0=(a_-,b_+,a_+,b_-)\). This is the actual sheet convention: both returns start on the same cuff sheet, end on the other, and the embedded true lifts at a projected crossing are on opposite sheets.

Contract the three inner-collar edges that do not wrap across \(a_1\), then the first two available graph strands connecting a new crossing vertex to the already contracted tree (read the strands in \(x\) then \(y\) order; pass through such an order a second time if needed). The other collar edge reads \(a^3\), where \(a\) is the genuine leaf generator. Label the remaining directed projective-graph edges \(b,c,D,E\) in the order of the actual return strands. For rows I--IV this gives \(x=b,y=cDE\); for V--VIII it gives \(x=bc,y=DE\). These give the actual free basis \(a,b,c,D,E\) on the central visible region before attaching its one hidden base.

The following are the exact hidden peripheral words \(r\) and the outer old contour sectors. A sector is numbered by its position in the specified cyclic order; it follows that position's end point. Read the contour by the left bank to the next right bank, crossing an untwisted band to the opposite bank and a twisted band to the same bank. Both listed sectors belong to the same true old contour; the only other outer contour gives \(r\). For example in I the hidden contour follows \(e_0^+,y_3^-,y_0^-,e_2^+,x_0^+,y_1^-,y_2^-,x_1^+\), giving the word in the first row.

| row | visits \((x;y)\) | rotations \((P,Q)\) | phase order | old sectors | \(r\) |
|---|---|---|---|---|---|
| I | \(P;QPQ\) | \(0,0\) | \(0123\) | \(1,3\) | \(E^{-1}c^{-1}D^{-1}b\) |
| II | \(P;QPQ\) | \(0,1\) | \(0321\) | \(0,2\) | \(E a^3 b^{-1}c^{-1}D^{-1}\) |
| III | \(P;QPQ\) | \(1,0\) | \(0123\) | \(1,3\) | \(E^{-1}D c b\) |
| IV | \(P;QPQ\) | \(1,1\) | \(0321\) | \(0,2\) | \(E a^3 b^{-1}D c\) |
| V | \(PQP;Q\) | \(0,0\) | \(0321\) | \(0,2\) | \(D b^{-1} E a^3 c^{-1}\) |
| VI | \(PQP;Q\) | \(0,1\) | \(0321\) | \(0,2\) | \(D b E a^3 c^{-1}\) |
| VII | \(PQP;Q\) | \(1,0\) | \(0123\) | \(1,3\) | \(c E^{-1} b^{-1}D^{-1}\) |
| VIII | \(PQP;Q\) | \(1,1\) | \(0123\) | \(1,3\) | \(c E^{-1} b D^{-1}\) |

There is an actual old annulus \(O\) on \(j\) as usual from original \(d\)-diskbusting: anything more in the old projected complement would give an essential original old return missing the whole \(d\)-trace. Attach this collar on the indicated old contour. Write \(L\) for the actual one-cuff hidden base on \(r\). The thickened inner collar plus two proper intervals with two double identifications has Euler characteristic \(-4\); the actual new two-cuff base has Euler characteristic \(1-\nu\), so \(b_1(L)=\nu-4\), including a disk when \(\nu=4\).

With the actual non-multiple-of-three transverse phase \(u\), the real \(d\)-word is \(x a^u y a^{u+\Delta}\). Here \(\Delta=0\) in order \(0123\), and \(\Delta=3\) in order \(0321\): the two real forward annular spans have equal terminal shift in the first order and a one-wrap difference in the second. No powers are commuted through physical stalks.

## 2. Exact hidden elimination and the three-letter source

Denote the actual based hidden cuff from \(L\) by \(R\), with orientation chosen to match the displayed \(r\). Eliminate exactly one central edge via \(r=R\), using the following actual equations. The eliminated letter occurs only once in \(d\), so the actual resulting \(d\) is the local word below with one \(R\) or \(R^{-1}\) inserted. Precisely, after putting it in the form \(L_0 R^\epsilon L_1\), it is the product of the genuinely conjugated hidden cuff \(L_0 R^\epsilon L_0^{-1}\) and the word \(L_0L_1\). The latter is what is displayed as local word, up to cyclic conjugacy.

| row | exact elimination | local word (after dropping just the single cuff occurrence) |
|---|---|---|
| I | \(E=c^{-1}D^{-1}bR^{-1}\) | \(\beta^2[c,D]\) |
| II | \(E=R D c b a^{-3}\) | \(\beta^2 cD^2c\) |
| III | \(E=D c bR^{-1}\) | \(\beta^2 cD^2c\) |
| IV | \(E=R c^{-1}D^{-1}b a^{-3}\) | \(\beta^2[c,D]\) |
| V | \(E=bD^{-1}R c a^{-3}\) | \(bT D bD^{-1}T\) |
| VI | \(E=b^{-1}D^{-1}R c a^{-3}\) | \(bT D b^{-1}D^{-1}T\) |
| VII | \(c=R D b E\) | \(bD bT D T\) |
| VIII | \(c=R D b^{-1} E\) | \(bD b^{-1}T D T\) |

Here \([c,D]=cDc^{-1}D^{-1}\), \(\beta=b a^u\), \(T=c a^u\) in V/VI, and \(T=E a^u\) in VII/VIII. For instance in II the actual \(d=b a^u c D R D c b a^u\) retains \(R\) between the two \(D\)'s; only its conjugated cuff factor is moved into the independent hidden source, not across a stalk in a word equality.

Every local word has length six in **three assigned symbols**, each symbol occurring twice, with its actual sign. The usual labelled hexagon side pairing gives a connected closed surface with three edges, one face and at least one vertex (the corner links are circles by the pairing). Its mod-two first Betti number is at most three by Euler characteristic. Remove a small open disk from the face interior to obtain the punctured surface with the assigned boundary word and the same first Betti number. Join it by a punctured connected sum to the genuine \(L\), assigning its hidden factor through the real conjugation above and selecting its peripheral direction by \(\epsilon\). This is a compact one-cuff surface source of first Betti number at most \(3+(\nu-4)=\nu-1\), with boundary mapping to the **original literal** \(d\) in the original free group of \(A\).

Cap the source and the original \(F_0\) along the matching \(d\) (use the attaching homotopy of the real words). This has degree one modulo two, as the one added source cap maps with degree one over the original cap; punctured first homology is unchanged by these degree-two or commutator peripheral relations modulo two. Nondegenerate mod-two cup pairings then inject original \(H^1\) of rank \(\nu\) into source \(H^1\) of rank at most \(\nu-1\), a contradiction. This excludes exactly the stated rows without geometric or spectral assumptions on the opposite projection, and without any congruence on \(u\) beyond the true annular relation.