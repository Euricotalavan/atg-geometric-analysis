# Opposite double-self with two hidden cuffs: an exact rank obstruction

Use the genuine rotated singleton winding-three A chart with the original full twisted base \(F_0=N_{\nu,1}\), \(\nu\ge4\). Assume original \(d\) crosses the rotated bridge twice with **opposite** signs. One of the two projected returns has two ordinary self-crossings in visit order \(PQPQ\), and the other return is simple and disjoint from it. The marked three-outer-frontier charts below are impossible, whether the two genuine hidden cuffs lie on **separate** one-cuff bases or **one joined** two-cuff base. In genus four separateness is automatic (one true disk and one true Möbius band). No conclusion about other projected graphs is inferred.

## 1. The marked bank tables

Use the annular phase labels \(0=a_1,1=a_2,2=b_1,3=b_2\), with origin \(a_1\). The actual directions are \(x:b_1\to b_2\) and \(y:a_2\to a_1\). Both are orientation-preserving returns, with \(x\) on its original starting cuff lift zero and \(y\) on the other lift. At a projected double, the actual first visit is the designated positive local sheet, and its second visit is on the opposite sheet. For their incoming/outgoing germs use rotation \(1=(a_-,b_-,a_+,b_+)\) and \(0=(a_-,b_+,a_+,b_-)\), as in the [four-chart anti-three bank convention](poincare-r03-genus-four-coherent-double-self-three-frontier-anti-three.md). Both vertices have the same rotation \(s=0\) or \(s=1\) in the rows considered here. Thus along the five affected edges the sheet-change bits are \((0,0,1,0,1)\) when \(x\) is affected, and \((1,0,1,0,0)\) when \(y\) is affected. Use the ordinary left-bank to next right-bank rule and opposite banks for preserving bands, equal for twisted bands.

Contract the three collar edges not wrapping past \(a_1\), and then the initial two strands of the affected return, which form the tree from the collar to the two genuine projected vertices. The remaining ordinary projected edge symbols in return order are \(b,c,D,E\); the complete collar wrap is \(a^3\) with \(a\) the genuine native leaf generator. The true opposite-sign annular comparison gives
\[
                d=x a^u y a^{-u-\Delta},
\]
where \(\Delta=0\) when \(b_1\) precedes \(b_2\) in the actual angular chart and \(3\) otherwise. Indeed \(x\) heads to the reverse of the second true annular span, and \(y\) heads to the first forward one. The second forward span's endpoint wrap is respectively equal or one higher in actual disjoint matching. Thus the sum of the two signed passes in \(d\) is exactly \(-\Delta\).

### The self-crossed return is \(y\) (visit list \(\varnothing;PQPQ\))

Here \(x=b,\ y=T E,\ T=cD\). For \(s=0\) put \(U=Dc^{-1},V=Dc\); for \(s=1\), \(U=c^{-1}D^{-1},V=cD^{-1}\). The table displays which actual outer cuff is the old \(j\), and the two exact genuine hidden peripheral words. The last column drops both genuine hidden cuff factors after their literal elimination below; cyclic conjugates are not needed in the table.

| order | \(j\) | two genuine hidden cuffs | visible \(d\) after deleting their two factors |
|---|---|---|---|
| \(0123\) | \(a^3 E^{-1}V b\) | \(UE,\ b^{-1}\) | \(a^u T U^{-1} a^{-u}\) |
| \(0132\) | \(UE\) | \(a^3 E^{-1}V b^{-1},\ b\) | \(a^u T V a^{-u}\) |
| \(0132\) | \(b\) | \(UE,\ a^3 E^{-1}V b^{-1}\) | \(a^3 U V a^u T U^{-1} a^{-u-3}\) |
| \(0231\) | \(a^3 E^{-1}V\) | \(UEb,\ b^{-1}\) | \(a^u T U^{-1} a^{-u}\) |
| \(0231\) | \(b^{-1}\) | \(UEb,\ a^3 E^{-1}V\) | \(a^{-3} V^{-1} U^{-1} a^u T V a^{3-u}\) |
| \(0321\) | \(UEb^{-1}\) | \(a^3 E^{-1}V,\ b\) | \(a^u T V a^{-u}\) |

For example at order \(0123,s=0\) the old and the two hidden bank walks respectively are \(e_3^+,y_4^-,y_1^-,y_3^+,y_2^+,y_0^-,e_1^+,x_0^+\); \(e_0^+,y_0^+,y_3^+,y_1^-,y_2^-,y_4^+\); and \(e_2^+,x_0^-\). Only \(e_3^+\) contributes the real cuff power. This illustrates the signed word convention used for all rows.

### The self-crossed return is \(x\) (visit list \(PQPQ;\varnothing\))

Here \(x=TD,\ y=E,\ T=bc\). For \(s=0\) put \(U=bc^{-1},V=b^{-1}c^{-1}\); for \(s=1\), \(U=cb,V=cb^{-1}\).

| order | \(j\) | two genuine hidden cuffs | visible \(d\) after deleting their two factors |
|---|---|---|---|
| \(0123\) | \(a^3 E^{-1}V D\) | \(D^{-1}U,\ E\) | \(TU\) |
| \(0132\) | \(VD\) | \(a^3 E^{-1}D^{-1}U,\ E\) | \(TU\) |
| \(0132\) | \(E\) | \(a^3 E^{-1}D^{-1}U,\ VD\) | \(TV^{-1} a^u VU a^{-u}\) |
| \(0231\) | \(D^{-1}U\) | \(EVD,\ a^3 E^{-1}\) | \(TV^{-1}\) |
| \(0231\) | \(a^3 E^{-1}\) | \(D^{-1}U,\ EVD\) | \(TU a^u U^{-1}V^{-1}a^{-u}\) |
| \(0321\) | \(E D^{-1}U\) | \(VD,\ a^3 E^{-1}\) | \(TV^{-1}\) |

For example at \(0123,s=0\) the old and two hidden walks are \(e_3^+,y_0^-,e_1^+,x_0^+,x_2^-,x_3^-,x_1^+,x_4^+\); \(e_2^+,x_4^-,x_2^+,x_1^+,x_3^-,x_0^-\); \(e_0^+,y_0^+\). The tables specify 24 marked cases counting the two rotations separately. They do not suppose that an arbitrary formally labelled graph occurs as an actual projection.

## 2. Separate genuine hidden bases force the visible rank defect

Let the two actual cuff words around the true hidden surfaces be \(R_1,R_2\), with matched orientations. Because the bases are separate and each has one cuff, their free bases attach by eliminating the two displayed central cuff words independently; there is no new comparison stable letter. In the first table solve for \(b,E\) in terms of \(a,c,D,R_1,R_2\). In the second solve for \(D,E\) in terms of \(a,b,c,R_1,R_2\). This is elimination of actual primitive central coordinates, not an assertion that \(R_i\) commute. The last columns record the literal deletion of whole \(R_i\) factors in those genuine expressions; equivalently carry out the same two generator eliminations setting the relevant cuff words to \(1\). For example for the third row of the first table, \(E=U^{-1}R_1\) and \(b=R_2^{-1}a^3R_1^{-1}UV\); deleting the actual peripheries yields exactly \(E=U^{-1}, b=a^3UV\).

Apply the [original old-cuff quadratic rank diagnostic](poincare-r03-original-cuff-quadratic-marking-obstruction-and-deck-recovery.md) to the actual original free basis just obtained. The two \(R_i\) are genuine one-cuff boundaries with even linear part. Their degree-two contributions are pure hidden blocks even when they occur between visible factors. Thus the visible tensor must have full rank **three**. This fails in every row. In the first table, the first, second, fourth and sixth visible words are just conjugates of words carried by \(c,D\). For row three conjugate off the two end powers of \(a\); the result is \(UV\cdot a^u(TU^{-1})a^{-u}\). Row five similarly becomes \(V^{-1}U^{-1}\cdot a^u(TV)a^{-u}\). All four indicated two-letter factors are formally even in \(c,D\), since \(T,U,V\) each contain each of the two letters exactly once up to signs. Their degree-two tensors are unchanged by conjugation by \(a^u\) and are supported on the two visible directions \(c,D\). In the second table the identical argument uses \(b,c\), with the two factorizations explicitly displayed in rows three and five. Hence the rank is at most two instead of three. No \(a\)-power was commuted in the actual free group; only whole even factors are central in the degree-two truncation.

When \(\nu=4\), the actual visible collar graph has Euler characteristic \(-4\), the true old complementary annulus has zero characteristic, and the rotated base \(N_{3,2}\) has characteristic \(-3\). The actual remaining two contours thus support total hidden characteristic one. A joined two-cuff surface cannot have positive characteristic, so these are indeed separate (one disk and one Möbius band). For a joined hidden surface in larger genus use the following additional argument.

## 3. The same rank contradiction for one genuinely joined two-cuff hidden base

Now let the actual two remaining frontier circles both belong to one genuine two-cuff base \(H\). Use its actual free basis consisting of one primitive peripheral \(p\) and its \(\nu-5\) internal generators: its Euler characteristic is \(5-\nu\), hence its rank is \(\nu-4\). In the true graph of groups choose one joining annulus as the tree edge and keep one genuine stable comparison \(t\) for the other. The same literal eliminations of the two central cuff variables give a free basis consisting of the visible three letters, this basis of \(H\), and \(t\). The inputs to these eliminations are now the two whole actual cuff words, one conjugated by the real comparison; the displayed tables still compute the part obtained by deleting those inputs. This does not treat their two orientations as independently commuting.

In degree one both genuine hidden cuffs have image in precisely the same one-dimensional span \(\langle p\rangle\). Modulo the ideal generated by \(p\) in the truncated Magnus ring, the first cuff is \(1\), and the second is \(1+Q_H\), supported wholly on the \(\nu-5\) internal hidden letters by the true two-cuff surface relation. Any true conjugating comparison or stem leaves these projected degree-two contributions unchanged (their projected degree-one part is now zero). Consequently the image of the whole actual \(Q(d)\) in the tensor square of the quotient by \(p\) is the sum of a visible tensor of rank at most two from the same last-column words, and an internal hidden tensor of rank at most \(\nu-5\). In particular no \(t\)-coordinate occurs in this projected tensor. Restoring the \(p\)-row and \(p\)-column can increase matrix rank by at most two. Thus \(Q(d)\) has rank at most \(2+(\nu-5)+2=\nu-1\), contrary to the actual original peripheral. This handles the joined case with the true comparison retained; it is not its removal in the original free group.