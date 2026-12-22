# Seven spectral marks a fixed distance outside all real-tree × Hilbert products

This is a stronger geometric consequence of the positive-capacity construction, not a claim that arbitrary products are spectral. Work in the same fixed finite-field scope as R135 and the R182 relative coincident-tip selector, or any field where those genuine old-book and selector inputs are already verified.

## Joint selection at height 12

Start in the actual old priced book \(T_3\times_2\mathbb R\), with center \(O\) and three unit transverse tips \(X_1,X_2,X_3\). Let \(V\) be the old axial point of height 12. Write \(M=M_V(\{O,X_1,X_2,X_3\})\) for its controlled-vector capacity. The full-controller binary diagonal witness from the exact axial-extrusion theorem gives
\[
 12\ \ge M\ \ge 12-\frac32(13-\sqrt{145})
       =\frac{3\sqrt{145}-15}{2}
       > 10.5 > 6\sqrt3. \tag{1}
\]
Both strict steps follow by squaring positive numbers (first \(\sqrt{145}>12\)). This is precisely the earlier height-variable formula with \(h=12\) and \(r_i=1\), using widths of actual page parallelograms that here are \(1\times12\) rectangles. Their contained triangles have width \((13+\sqrt{145})/2\). No additional price restrictions are imposed on the old book.

Use the R182 complete-product extraction at \(m=3\), folding all three formal \(Y_j\) at the **same** old site \(V\) and retaining the full old \(S=\{O,X_1,X_2,X_3\}\) shared label. This asks only for the simultaneous product of the three coincident-end mixed wires; no distinct-endpoint row or discontinuous parameter continuation is needed. In the resulting one spectral metric the seven labels have the following 21 distances:
\[
 d(O,X_i)=1,\qquad d(O,Y_j)=12,\qquad
 d(X_i,X_k)=2,\qquad d(X_i,Y_j)=\sqrt{145},\qquad
 d(Y_j,Y_k)=2M\quad (j\ne k).
\]
The class counts are \(3+3+3+9+3=21\). Every distance is exact, with the final class a common spectral value \(2M>21\), not a claim that \(M\) or \(2M\) is determined by the displayed lower bound. Use a single physical scale over the chosen field.

## Clean exact exclusion from \(T\times_2 H\)

Let \(T\) be any real tree and \(H\) any real Hilbert space, with no dimension restriction, and suppose the table embeds in \(T\times_2 H\). Translate the H-coordinate of O to zero; for each \(X_i\) write \(s_i=d_T(o,x_i)\) for its tree depth and \(z_i\in H\) for its Hilbert coordinate. Then \(s_i^2+\|z_i\|^2=1\). The tree triangle inequality gives
\[
 4=d(X_i,X_k)^2\le(s_i+s_k)^2+\|z_i-z_k\|^2
  =4-(s_i-s_k)^2-\|z_i+z_k\|^2 .
\]
Thus all three \(z_i=0\), \(s_i=1\), and the three branches at \(o\) are distinct. For any Y mark \(Y=(y,z)\) of tree depth \(s=d_T(o,y)\), at least one branch \(x_i\) takes its route to y through o. Then
\[
 d(X_i,Y)^2=(1+s)^2+\|z\|^2=145+2s
\]
by the radial 12; the mixed target implies \(s=0\). The three Y coordinates now have norm 12 in the Hilbert factor and pairwise distance \(2M\). But
\[
 \|z_1+z_2+z_3\|^2
 =3\sum_{j=1}^3\|z_j\|^2-\sum_{j<k}\|z_j-z_k\|^2
 =1296-12M^2 <0
\]
by (1), a contradiction.

## Explicit quantitative separation

Even allowing error \(\epsilon=10^{-4}\) **on every table entry** cannot realize it in these products. Here the uppercase \(\rho\) denotes the actual radial distance to O in the proposed approximate placement.

As before, for the X marks the parallelogram identity and \(d_T(x_i,x_k)\le s_i+s_k\) give
\[
 (s_i-s_k)^2+\|z_i+z_k\|^2
 \ \le\ 12\epsilon+3\epsilon^2<.035^2.
\]
The three pair sums imply \(\|z_i\|<.0525\) by the Hilbert norm triangle inequality, and \(s_i>.9985\) by \(\rho_i\ge1-\epsilon\). If \(g=s_1+s_2-d_T(x_1,x_2)\ge0\), the difference between squared unfolded and actual X cross distances is bounded by the same \(12\epsilon+3\epsilon^2\). Thus \(g(s_1+s_2+d_T(x_1,x_2))\le12\epsilon+3\epsilon^2\), which implies \((x_1\mid x_2)_o=g/2<.000301\).

Take any proposed Y mark with H vector z and tree depth s. In a real tree the Gromov product is the common initial length of two segments from the basepoint. At least one \(i\in\{1,2\}\) has \(G=(x_i\mid y)_o<.000301\), by the common-prefix inequality. Expanding \(d_T(x_i,y)=s_i+s-2G\) gives
\[
 2s_i s=d(X_i,Y)^2-\rho_i^2-\rho_Y^2
          +4G(s_i+s-G)+2\langle z_i,z\rangle.
\]
The first three terms in the right-hand side, taken as a group, are at most
\[
 (\sqrt{145}+\epsilon)^2-(1-\epsilon)^2-(12-\epsilon)^2
 < 51\epsilon .
\]
The next term is at most \(4\cdot.000301(13+2\epsilon)\). The last is at most \(.105(12+\epsilon)\) by Cauchy–Schwarz. Divide their sum by \(1.997\), obtaining \(s<2/3\). Hence all Y tree-depths are \(<2/3\). Each Y–Y distance in the combined product is \(>21-\epsilon\) by (1), so its H-component squared is
\[
 \|z_j-z_k\|^2 > (21-\epsilon)^2-(4/3)^2>439.
\]
The sum of the three squared H-component differences is therefore \(>1317\), whereas the same Hilbert identity bounds it by \(3\sum_j\|z_j\|^2\le9(12+\epsilon)^2<1297\). This proves the asserted separation with only rational guard comparisons and \(\sqrt{145}<12.5\). The argument applies equally to complex Hilbert factors equipped with their underlying real norm.

This is an actual seven-site spectral metric that cannot even be approximated within the stated window by **any** real-tree × Hilbert product. It does not assert the existence of a spectral \(T_3\times_2T_3\), nor rule out all product-based constructions with factors other than a single tree and a Hilbert factor.
