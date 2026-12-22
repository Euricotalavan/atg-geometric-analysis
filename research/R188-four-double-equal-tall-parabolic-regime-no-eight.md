# No exact four-double eight-site table in the equal-tall parabolic regime

**Theorem.** Fix \(A<\infty\). There are \(H_A<\infty\) and \(\eta_A>0\) such that no exact eight-mark metric in curvature \(-1\) \(\mathbb H^2\) has a Euclidean-book realization with two distinct sites on each of four open pages, all eight heights in \([H,(1+\eta_A)H]\) for \(H\ge H_A\), and spine-longitude span at most \(A\sqrt H\). Equivalently, there is no such exact sequence with \(H\to\infty\), all heights \(H(1+o(1))\), and bounded translated longitudes divided by \(\sqrt H\). There is **no lower bound on within-page lengths**; even collapse on a much smaller, possibly exponential scale is excluded. This is a noncompact regime restriction, not a solution of unrestricted \(N(4)\), a statement about arbitrary height ratios, or a spectral obstruction.

This uses the entire normalized eight-by-eight Lorentz Gram twice: first its zero same-page blocks at the parabolic limit, then a **relative** row-and-column difference retaining the direction of an arbitrarily coalescent doublet.

## 1. The normalized limit forces every double to collapse longitudinally

Suppose there were such a sequence. Write the physical heights and longitudes as \(h_i=Hy_i\), \(x_i=\sqrt H\,z_i\) after one common spine translation. Thus \(y_i\to1\) and \(z_i\) are bounded. Pass to a subsequence on which every \(z_i\) converges, and write \(z_i^0\) for its limit. The genuine H² cosh Gram has rank at most three. Its diagonal congruence
\[
 G_{ij}=2e^{-h_i-h_j}\cosh d_{ij}
\]
has the same rank. On a cross-page row set \(\delta_{ij}=d_{ij}-(h_i+h_j)\), so
\[
 G_{ij}=e^{\delta_{ij}}+e^{-2(h_i+h_j)-\delta_{ij}},\qquad
 \delta_{ij}=\frac{(z_i-z_j)^2}
 {\sqrt{(y_i+y_j)^2+(z_i-z_j)^2/H}+y_i+y_j}.
 \tag{1}
\]
For a same-page row \(d_{ij}=\sqrt{(h_i-h_j)^2+(x_i-x_j)^2}=o(H)\). Hence the limit \(G^0\) has zero entries on every full two-by-two same-page block, and its cross-page entries are the positive numbers
\[
 g_{ij}=\exp\big((z_i^0-z_j^0)^2/4\big).
 \tag{2}
\]
Rank at most three passes to this finite matrix limit.

Select one label from each page. The corresponding four-by-four normalized limit has zero diagonal. Write \(a,b,c\ge0\) for the three successive gaps in the sorted four longitudes; the gaps themselves need not be ordered by magnitude. For a zero-diagonal symmetric four-by-four matrix, if \(P_1,P_2,P_3\) are the products of opposite offdiagonal entries along the three perfect matchings, its determinant equals
\[
 P_1^2+P_2^2+P_3^2-2(P_1P_2+P_1P_3+P_2P_3).
\]
This is minus the Heron product for lengths \(\sqrt{P_1},\sqrt{P_2},\sqrt{P_3}>0\). Thus rank at most three forces the largest of these lengths to equal the sum of the other two. In sorted order of the longitudes, the three matching sums of squared separations in (2) are
\[
 a^2+c^2,\quad (a+b)^2+(b+c)^2,\quad (a+b+c)^2+b^2
\]
in nondecreasing order. Their successive differences are \(2b(a+b+c)\) and \(2ac\). Taking the square-root matching products and canceling the middle one, the necessary relation is
\[
 e^{ac/4}=1+e^{-b(a+b+c)/4}.
 \tag{3}
\]
It implies \(a,c>0\) even with ties allowed initially. In particular there cannot be three equal selected longitudes; nor can a selected transversal have at most two distinct longitudes, since then at least its smallest or largest two coincide.

Now take both labels p,q of a single page, and any two distinct labels r,s outside it. The four-by-four limit minor has its top-left two-by-two block zero. Its determinant is the square of the determinant of the upper-right block, independent of the bottom-right block. Hence \(g_{pr}g_{qs}=g_{ps}g_{qr}\). Taking logs in (2) gives
\[
 (z_p^0-z_q^0)(z_r^0-z_s^0)=0.
\]
If the page double has different limiting longitudes, all six external longitudes coincide. Choosing a transversal with that page and the other three would then give three equal positions, contradicting (3). Therefore each page's two limiting longitudes coincide. Denote its limiting center longitude by \(Z_i\). At least three of the four \(Z_i\) are distinct, by (3).

## 2. A relative minor estimate, even when the pair width is arbitrarily small

Fix any one page's doublet p,q, let
\[
 v=(y_q-y_p,z_q-z_p),\qquad \ell=|v|>0 .
\]
Distinctness makes \(\ell>0\) at every finite stage, even though \(\ell\to0\). For r,s any two fixed external labels, take the real four-by-four normalized minor on p,q,r,s. Congruence by replacing q with \((q-p)/\ell\) preserves its zero determinant. We show its first two-by-two block is uniformly \(O(e^{-H})\) while all entries remain uniformly bounded, including the entries involving the divided row.

Indeed \(G_{pp}=2e^{-2h_p}=O(e^{-H})\). With \(\Delta h=h_q-h_p\), \(\Delta x=x_q-x_p\) and \(d=d_{pq}\), the original off-diagonal difference is
\[
 G_{pq}-G_{pp}=2e^{-2h_p}\big(e^{-\Delta h}\cosh d-1\big).
\]
Use \(|e^{-\Delta h}\cosh d-1|\le e^{|\Delta h|+d}(|\Delta h|+d)\), from the derivative on the straight interpolation of \((\Delta h,d)\) from zero. Here \(|\Delta h|+d=O(H\ell)=o(H)\), so \(G_{pq}-G_{pp}=O(e^{-H}\ell)\). The double difference is exactly
\[
 G_{qq}+G_{pp}-2G_{pq}
   =4e^{-h_p-h_q}\big(\cosh\Delta h-\cosh d\big).
\]
The function \(w\mapsto\cosh\sqrt w\) on \(w\ge0\) has derivative at most \(\tfrac12 e^{\sqrt w}\). Since \(d^2-(\Delta h)^2=(\Delta x)^2\le H\ell^2\), the double difference is \(O(e^{-H}\ell^2)\). Absorbing fixed powers of H in these estimates is valid because every \(h_i/H\to1\) and same-page physical lengths are \(o(H)\). For the divided cross entries, (1) is a uniformly \(C^1\) function of the bounded coordinates \(y,z\) on a fixed box with y bounded away from zero, so \(G_{qr}-G_{pr}=O(\ell)\); the same holds for s.

Zero the first two-by-two block of the congruent matrix temporarily. Its determinant changes by \(O(e^{-H})\), since all entries are bounded and determinant is a fixed polynomial. The new determinant is the square of the cross-block determinant. Thus
\[
 \left|G_{pr}\frac{G_{qs}-G_{ps}}{\ell}
       -G_{ps}\frac{G_{qr}-G_{pr}}{\ell}\right|
 \ \le C e^{-H/2}.
\]
All cross entries in (1) are uniformly bounded and at least 1. Dividing by \(G_{pr}G_{ps}\) and applying the Lipschitz bound for log on the uniformly bounded positive ratio range yields
\[
 \frac{1}{\ell}
 \left|\log G_{qs}-\log G_{ps}
              -\log G_{qr}+\log G_{pr}\right|
 \ \le C' e^{-H/2}.
 \tag{4}
\]
This remains valid if \(\ell\) is much smaller than any exponential in H: every division by \(\ell\) is compensated by an exact first or second difference.

## 3. Three external centers eliminate the unit pair direction

There is a page whose three external pages have distinct limiting center longitudes. If all four centers are distinct take any page; if exactly three are distinct, use a page at the repeated center. Choose its p,q and take a subsequential unit limit \((\nu_h,\nu_x)\) of \(v/\ell\).

The logarithm of the cross-entry function in (1), as a function of the two normalized mark positions, converges in \(C^1\) on the compact chart to
\[
 (y,z;y',z')\ \longmapsto\ \frac{(z-z')^2}{2(y+y')}.
\]
This follows directly by differentiating its nonvanishing denominator; the complementary exponential and its bounded-coordinate first derivatives tend uniformly to zero. Therefore the divided differences from p to q against an external center \(Z_r\) converge to
\[
 \frac12\nu_x (Z_i-Z_r)-\frac18\nu_h(Z_i-Z_r)^2 .
\]
By (4) this polynomial in \(Z_i-Z_r\) takes the same value at the three distinct external centers. A quadratic constant at three distinct arguments is constant identically, so both \(\nu_h\) and \(\nu_x\) vanish, contradicting the unit norm. This finishes the sequential exclusion.

For the stated uniform form, if no \(H_A,\eta_A\) existed, choose an exact witness successively with \(H\ge n\), height ratio at most \(1+1/n\), and span at most \(A\sqrt H\); this is the forbidden sequence. No explicit threshold is needed or claimed. At the one-transversal limit level (3) also shows that the largest of the six corrections in (1) cannot lie uniformly below \(\log 2\): all square-root matching products are at least 1, and would all be below 2. The main doublet contradiction is stronger and does not impose any small bound on A.
