# The actual same-corner three-track inside attaching rim is primitive and its drilled side is a handlebody

**R556 — actual same-corner wall-end chart only.** Supply the [genuine even same-corner three-track inside drilling](poincare-r03-the-actual-same-corner-three-track-inside-arc-has-a-marked-wall-end-drilling-register.md), with \(j=2m\), \(m\ge4\) even, in its true two-hit mixed-end position. The actual attaching rim \(b'\) is geometrically primitive on the genuine drilled upper genus-three handlebody. The actual drilled inside \(S_\alpha\) is therefore a genus-two handlebody. This does not identify its two chosen meridian rims relative to any outside symmetry, make the actual outside a handlebody, or identify the original \(Y\).

## 1. The pairs of the actual successor order

Keep the actual physical register \(a\) at \(E_0,E_{m+1},\ldots,E_{2m-1}\), \(d\) at \(E_1,\ldots,E_{m-3}\), and \(b\) at \(E_{m-2},E_{m-1},E_m\), with the marked successor \(i\mapsto i+3-m\bmod 2m\). The successor is a \(2m\)-cycle in this genuine coherent row, so \((m,3)=1\). The true half-step through successive pairs adds \(6\bmod 2m\). Beginning at the actual \(E_0\), pair the even address \(2r\) with its following odd address \(2r+3-m\bmod2m\), then increment \(r\) by \(3\bmod m\). The first letter of a pair comes from the indicated actual even track; the second is from the actual following odd track, not an independent sorting.

For \(m=6H+2\), \(H\ge1\), their exact intervals in the ordinary range \(0\le r<m\) are
\[
\begin{array}{c|ccccccc}
r&0&1,\ldots,3H-1&3H,3H+1&3H+2,\ldots,6H-1&6H&6H+1\\ \hline
\text{pair}&aa&da&bd&ad&ab&aa .
\end{array}
\]
Indeed for \(r\le3H-1\) the second index is negative before reduction and becomes \(m+3+2r>m\); from \(r=3H\) it runs in unit odd order from \(1\) up to the last \(d\), then \(m-1,m+1\). The first even address gives the stated \(b\)'s at \(r=3H,3H+1\). The three residue runs \(r\bmod3\) occur in order \(0,1,2\), including their actual wraps, because \(m\equiv2\bmod3\). The actual word is therefore
\[
 aa(da)^{H-1}bd(ad)^{H-1}ab\ 
     (da)^Hbd(ad)^{H-1}aa\ 
     (da)^H(ad)^H .
\tag{1}
\]

For \(m=6H+4\), \(H\ge1\), the corresponding exact intervals are
\[
\begin{array}{c|ccccccc}
r&0&1,\ldots,3H&3H+1,3H+2&3H+3,\ldots,6H+1&6H+2&6H+3\\ \hline
\text{pair}&aa&da&bd&ad&ab&aa .
\end{array}
\]
Here the second index is negative before reduction through \(r=3H\), after which it again begins at \(1\) and ends at \(m-1,m+1\), and the even \(b\)-indices are \(r=3H+1,3H+2\). The actual runs are \(0,2,1\) since \(m\equiv1\bmod3\), giving the actual word
\[
 aa(da)^H(ad)^H aa\
      (da)^Hbd(ad)^{H-1}ab\
      (da)^Hbd(ad)^H .
\tag{2}
\]
No subtraction of contacts or change of sign is made in either read. For \(m=4\) the actual order is \(0,7,6,5,4,3,2,1\), hence the word is \(a^4b^3d\).

## 2. Genuine geometric handle cancellation for this simple rim

For both nonsmall ranges set \(x=da,\ A=ax^H,\ B=bx^H\), another actual free basis: invert by \(a=Ax^{-H},\ b=Bx^{-H},\ d=xa^{-1}\). Since \(ad=axa^{-1}\), the product \(bd(ad)^k\) is \(b x^{k+1}a^{-1}\). Substituting in (1) and cyclically removing the initial \(a\) to the end (where it cancels the last \(a^{-1}\)) gives
\[
                                 A x^{-1}B^3A^2 .
\]
The identical identities in (2) give instead
\[
                                 A^3B^3x .
\]
Each has precisely one occurrence of \(x\) with exponent \(\pm1\), all other letters in \(\langle A,B\rangle\), so each is primitive (replace that free generator by the displayed word, leaving the others). In the small \(m=4\) row \(a^4b^3d\) is primitive by the same single-letter criterion using \(d\). The true \(b'\) is a simple embedded boundary rim in the actual drilled handlebody, so the algebraic primitive criterion for a simple rim gives a **genuine proper disk meeting it once**; see [Cho–Koda–Lee, Lemma 3.1, physical p. 4, citing Gordon's primitive-curve theorem](https://top.jbnu.ac.kr/CrossEditor/binary/files/000007/primitive_revision.pdf#page=4). The true attachment cancels the 1-handle transverse to this disk, leaving the asserted actual genus-two handlebody. The cancellation asserts a marked topological side type, not a new identification of its meridian systems with curves on the outside.
