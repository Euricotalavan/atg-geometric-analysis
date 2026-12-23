# Four genus-four coherent double-self charts have forced anti-three phase

Use the genuine original \((2,5)\) rotated singleton winding-three A chart, with its original full twisted base \(F_0=N_{4,1}\). The two actual bridge crossings are coherent, and the two physical horizontal returns project from \(x:b_2\to a_1,\ y:b_1\to a_2\) on the two true phase pairs \(a_i\to b_i\) of the other annulus. In this note exactly one return has both ordinary projected double points, in alternating visit order \(PQPQ\); the other return is simple and disjoint from it. The four marked ribbon rows below are impossible in the least-genus simply connected original setup. This is a scoped exclusion of actual rows, not an exhaustive classification of two projected doubles.

## 1. Actual ribbon words

Use the positive angular order beginning at \(a_1\). At either projected double the first visit is designated the positive local sheet, and the second the opposite sheet, as required by the actual embedded lifted arc. If the incoming/outgoing germs of the first visit are \(a_-,a_+\) and those of the second \(b_-,b_+\), use rotation \(1=(a_-,b_-,a_+,b_+)\) and \(0=(a_-,b_+,a_+,b_-)\). These are orders in the respective positive local orientations. Across each actual band the parity is the difference of its two sheets. Both \(x,y\) start on the designated initial cuff and end on the other. Follow the usual left-bank to next right-bank rule and opposite banks across a preserving band, equal banks across a twisted band.

Let \(a\) be the true leaf generator, so the one full physical inner cuff wrap reads \(a^3\). Contract the three inner collar intervals not wrapping past \(a_1\), and the first two strands of the affected return (those leading to \(P\), then \(Q\)). In the rows affected on \(y\), the sole \(x\)-strand reads \(b\) and the last three \(y\)-strands read \(c,D,E\). If affected on \(x\), its last three read \(b,c,D\), and the sole \(y\)-strand reads \(E\). These are actual tree comparisons on the native collar graph, with free basis \(a,b,c,D,E\) after the native torus substitution.

In the following table \(j\) is the actual old annulus collar word, and \(r_1,r_2\) the genuine other frontier words. Each of the four rows has precisely the three indicated outer frontiers. The first two columns specify the affected return/vertex rotations and the actual angular order. One can reproduce the words just by the bank rule above; for example in row I the old contour follows \(e_1^+,x^+,e_3^{-},y_4^{-},y_1^{-},y_2^{-},y_3^{-},y_0^{-}\), where \(e_3^{-}\) is the single backwards wrap and \(y_0,y_1\) are the contracted initial two strands.

| row | return; rotations \(P,Q\) | angular order | \(j\) | \(r_1\) | \(r_2\) |
|---|---|---|---|---|---|
| I | \(y;0,1\) | \(a_1,b_1,b_2,a_2\) | \(b a^{-3}E^{-1}c^{-1}D^{-1}\) | \(D\) | \(c^{-1}E b\) |
| II | \(y;1,0\) | \(a_1,a_2,b_2,b_1\) | \(E^{-1}c^{-1}D^{-1}b\) | \(a^3b^{-1}E^{-1}c\) | \(D^{-1}\) |
| III | \(x;0,1\) | \(a_1,a_2,b_2,b_1\) | \(E D^{-1}b^{-1}c^{-1}\) | \(c\) | \(b^{-1}D a^{-3}E\) |
| IV | \(x;1,0\) | \(a_1,b_1,b_2,a_2\) | \(a^3D^{-1}b^{-1}c^{-1}E\) | \(E^{-1}D^{-1}b\) | \(c^{-1}\) |

For an additional check, the first hidden cycles of these rows, in respectively the same edge notation, are
\[
 (y_3^+,y_1^-),\quad (e_3^+,x^-,e_1^-,y_4^-,y_2^+,y_0^-),\quad
 (x_3^+,x_1^-),\quad (e_2^+,y^-,e_0^-,x_4^-,x_2^+,x_0^-).
\]
The other hidden cycles are respectively
\[
 (e_0^+,y_0^+,y_2^-,y_4^+,e_2^-,x^+),\quad
 (y_1^+,y_3^-),\quad
 (e_1^+,x_0^+,x_2^-,x_4^+,e_3^-,y^+),\quad
 (x_1^+,x_3^-).
\]
Thus the table is a direct small list, not a large word test or a guessed phase. For the two actual annular spans in the direction \(a_i\to b_i\), their longitudinal end-wrap difference is zero in I/IV and one in II/III, by same-order disjointness of their lifted endpoints. If the first true transverse exponent is \(u\), with \(3\nmid u\), the real original word \(d\) is \(x a^u y a^{u+v}\) with \(v=0\) in I/IV and \(v=3\) in II/III. No phase is moved through a stalk.

The rotated base is \(N_{3,2}\) of Euler characteristic \(-3\). The thickened inner collar plus the two intervals with two identifications has Euler characteristic \(-4\); the actual old complement is an annulus. The two remaining actual frontier circles must therefore support hidden Euler sum \(1\). They cannot be joined (a two-cuff surface has nonpositive characteristic). They bound one true disk and one true Möbius band. Let \(t\) be the actual latter core, old-odd by the [hidden orientation theorem](poincare-r03-original-orientation-restricts-to-every-hidden-native-base.md). Write \(r_1=t^m,r_2=t^n\) in the actual group, where precisely one of \(m,n\) is zero and the other is \(+2\) or \(-2\), with the genuine stems on the single cuff of each component. The Euler claim here is specifically genus four.

## 2. Old double-cover integer chain calculation

Eliminate the two literal cuffs to obtain the following actual free-basis reductions; \(d\) and \(j\) on the right are now read without the eliminated letters. The orientation character is the original one; \(a\) is even by the odd native leaf argument, and \(t\) is odd as just observed.
\[
\begin{array}{c|l|l|l}
 &\text{eliminate}&d&j\\\hline
 I&D=t^m,\ E=c t^n b^{-1}&b a^u c t^m c t^n b^{-1}a^u&
 b a^{-3}b t^{-n}c^{-2}t^{-m}\\
 II&D=t^{-n},\ c=E b a^{-3}t^m&
 b a^u E b a^{-3} t^{m-n}E a^{u+3}&
 E^{-1} t^{-m}a^3 b^{-1}E^{-1}t^n b\\
 III&c=t^m,\ E=a^3D^{-1}b t^n&
 b t^m D a^{u+3}D^{-1}b t^n a^{u+3}&
 a^3D^{-1}b t^n D^{-1}b^{-1}t^{-m}\\
 IV&c=t^{-n},\ E=D^{-1}b t^{-m}&
 b t^{-n} D a^uD^{-1}b t^{-m}a^u&
 a^3D^{-1}b^{-1}t^n D^{-1}b t^{-m}
\end{array}
\]
Orient the two lifted \(d\)-words by their actual original projection. Their integral one-chains in the graph orientation cover are equal for every actual free marking: they are the two boundary curves of the original orientable horizontal cover, with its induced boundary orientations opposite to one another under the deck. Counting \(d\) now forces the unlisted orientations. In I, the two forward \(c\)-occurrences separated by an even power must use opposite lifted edges, and the two \(a^u\) runs must do likewise; hence \(c,b\) are odd. In II the two forward \(b\)-occurrences and the two forward \(E\)-occurrences force \(b,E\) to have opposite orientation parity. If \(b\) were even the \(a\)-edge counts on the two sheets would be \(2u+3,-3\), forcing \(u=-3\), impossible. Thus \(b\) is odd and \(E\) even. In III/IV the forward \(b\)'s force \(b\) odd; the two \(a\) runs have equal nonzero exponents \(u+3\) or \(u\), so they force \(D\) even. These are actual orientation constraints derived from the real old peripheral, not an arbitrary choice of signs.

Finally, read \(j\) from sheet zero and one. Every even power of the odd generator \(t\) contributes equally on both sheet edges. In I the two \(c^{-1}\)'s contribute equally and the two \(b\)'s use opposite sheet edges. In II the two \(E^{-1}\)'s lie on opposite sheets, and the reversed and forward \(b\)'s cancel on the same edge. In III/IV the two \(D^{-1}\)'s lie on opposite sheets, and the two oppositely directed \(b\)'s cancel on the same edge. Thus in every row the only difference between the two \(j\)-chains is the actual \(\pm3\) run on \(a\): the difference is \(-3 a_0+3 a_1\), where \(a_0,a_1\) are its sheet edges. In particular the two lifted \(j\) homology classes agree modulo three (already before capping old boundary).

The original deck reverses the oriented horizontal surface. Therefore equality of the lifted \(j\)-classes modulo three gives \(\chi\circ\sigma_*=-\chi\bmod3\) for the signed crossing character. Since \(\chi\) is primitive (the actual cut along \(j\) is connected), this gives \(3\mid h\) for the actual joint character index, with anti-eigen sign \(r=-1\) modulo three. The [verified actual odd anti-eigen phase representation](poincare-r03-rotated-order-two-types-three-divisibility-obstruction.md), §5, applies equally to the genuine remaining winding five. Its nontrivial quotient contradicts simple connectivity. This concludes just the four stated interleaved double-self rows, uniformly in their actual allowable phase and in which hidden cuff is the disk.