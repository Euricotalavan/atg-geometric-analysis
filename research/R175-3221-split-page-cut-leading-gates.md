# R175: split-page cuts at small scale, with \(3+2+2+1\) gates

**Setup.** Normalize physical lengths by \(\varepsilon\to0\), using the same longitudinal/positive-height spine coordinates \((x,h)\) in each literal-book page. The formulas are polynomial in bounded normalized coordinates, so no nondegenerate limiting direction is required for their necessity. In a four-by-four cut whose 16 cross distances all match H², the cross matrix \(M_{ij}=\cosh(\varepsilon d_{ij})\) has determinant zero by Lorentz rank at most three. Distances on the right here are normalized exact book distances. The cut may split physical pages, in which case the first nontrivial determinant coefficient can occur at order six instead of eight.

## General order-six coefficient

Remove positive row and column factors \(\exp[\varepsilon^2(x_i^2+h_i^2)/2]\); this gives
\[
 K_{ij}=1+\varepsilon^2 B_{ij}+O(\varepsilon^4),\qquad
 B_{ij}=-x_i x_j+h_i h_j
       -2\sum_{\text{split page }k} h_i^{(k)} h_j^{(k)},\qquad
 h_i^{(k)}=h_i\,\mathbf 1_{\text{page }k}.
\]
This is simply the difference between \((h_i+h_j)^2\) for mixed pages and \((h_i-h_j)^2\) for one page. Subtract a chosen first row and then a chosen first column, or take the Schur complement of their common corner. Then the order-six coefficient is the determinant of the \(3\)-by-\(3\) double-difference matrix
\[
 \widetilde B_{ij}= B_{ij}-B_{i0}-B_{0j}+B_{00},\qquad i,j=1,2,3.
 \tag{1}
\]
The normalized determinant is \(\varepsilon^6\det\widetilde B+O(\varepsilon^8)\), uniformly on bounded positions. One can equivalently take a Cauchy–Binet sum of \(4\)-by-\(4\) feature minors using the left/right columns \(1,x,h,h^{(k)}\) and respective scalar weights \(1,-\varepsilon^2,\varepsilon^2,-2\varepsilon^2\). In particular with exactly one split physical page \(k\),
\[
 [\varepsilon^6]\det M
   =2\det[1,x,h,h^{(k)}]_{\rm left}
     \det[1,x,h,h^{(k)}]_{\rm right}.
 \tag{2}
\]
Indeed the order-six determinant of the four-column factorization is exact for the truncated \(K\); by (1), input \(O(\varepsilon^4)\) errors cannot affect this coefficient. Restoring removed scales also preserves it. All of these statements apply to moving shapes by taking the limiting coefficient, including cases where the coefficient vanishes.

## Consequences for one omitted triple wire in \(3+2+2+1\)

Let \(p,q,T\) be the triple, \(p\!-\!q\) the unique omission, B and C the double pages, and S the singleton. First put the full triple and one B mark in the left bank, and other B mark plus C and S in the right bank. It splits only B and retains all sixteen cross wires. Expanding (2) on the \(h^{(B)}\) columns gives, up to orientation, a nonzero height product times the raw affine triple areas of \(\{p,q,T\}\) and \(\{C_1,C_2,S\}\). Interchange B and C. Thus with strictly positive limiting B/C depths and a noncollinear raw limiting triple, both raw exterior double support lines must pass through S, provided each has two distinct limiting raw marks. More generally the polynomial product vanishes regardless of height/rank/label collapse, and positivity/distinction are needed only to deduce the incidence.

Another fully retained cut places \(p,q,B_1,B_2\) on the left, and \(T,C_1,C_2,S\) on the right. It splits only the triple, and the right cofactor of (2) reduces to \(h_T\) times the raw affine area of \(C_1,C_2,S\), up to orientation. The left determinant is, up to sign, the projective common-spine-foot test for the raw support lines of \(p,q\) and B. To verify this, change columns from \((1,x,h,h^{(T)})\) to \((1,x,h^{(T)},h^{(B)})\). Subtract each first page-row from its mate. For two nonhorizontal lines the determinant, up to sign, is
\[
 \Delta h_{pq}\,\Delta h_B
 \left[
 x_p-h_p\frac{\Delta x_{pq}}{\Delta h_{pq}}-
 \left(x_{B_1}-h_{B_1}\frac{\Delta x_B}{\Delta h_B}\right)
 \right].
\]
If exactly one line is horizontal with distinct marks and nonzero height, its determinant is nonzero by the un-divided expression; if both are horizontal it vanishes. For positive \(h_T\) and distinct positive-depth left marks, either \(C_1,C_2,S\) is collinear or the two support lines meet the spine at the same foot, with both horizontal treated as meeting it at infinity. Interchanging B and C gives the symmetric alternative.

## A further triple-split matrix when both raw double supports contain S

Assume the noncollinear raw triple and positive-depth guards just described, so both supports contain S. Translate horizontally to \(S=(0,H)\), and suppose both support lines are nonvertical. Write the B marks as \((b_i,H+m_B b_i)\) and C marks as \((c_j,H+m_C c_j)\), with nonzero distinct \(b_1,b_2\) and \(c_1,c_2\). These nonzero-coordinate assumptions are only for the quotients in this paragraph, not for the general polynomial order-six gate (1).

For a raw displacement \(X=(x,y)\), define
\[
 L_T^\pm(X)=-x_T x+(\pm h_T-H)y,\qquad
 L_B(X)=-x+m_B y,\qquad L_C(X)=-x+m_C y.
\]
Set, for \(R=p,q\),
\[
 \rho_R=(L_T^-(R-S)-2Hh_T,\ L_B(R-S),\ L_C(R-S)).
\]
Put \(k_B=h_{B_1}h_{B_2}\), \(k_C=h_{C_1}h_{C_2}\), and
\[
 \begin{aligned}
 \beta&=(L_T^+(1,m_B),\ L_B(1,m_B)-2k_B/(b_1 b_2),\ L_C(1,m_B)),\\
 \gamma&=(L_T^+(1,m_C),\ L_B(1,m_C),\ L_C(1,m_C)-2k_C/(c_1 c_2)).
 \end{aligned}
\]
Then all four determinants
\[
 \det(\rho_q-\rho_p,\ b_i\beta-\rho_p,\ c_j\gamma-\rho_p)=0
 \qquad (i,j=1,2)
 \tag{3}
\]
are necessary. Indeed take the exact cut \(\{p,q,B_i,C_j\}\mid\{T,S,B_{\bar i},C_{\bar j}\}\). Subtract the S column from the three other columns of \(B_{ij}\) in (1), and divide the \(B_{\bar i}\) and \(C_{\bar j}\) columns by \(b_{\bar i}\) and \(c_{\bar j}\). We may subtract from every resulting row the same virtual raw S row (no within-page correction): double differences ignore a common row vector. On row p or q the sole within-page correction is to the T column and equals \(-2 h_Rh_T\), giving \(\rho_R\). On row B the correction is only in the B column and equals \(-2h_{B_i}h_{B_{\bar i}}/b_{\bar i}=-2b_i k_B/(b_1b_2)\), giving \(b_i\beta\); C is identical. This proves (3) by the order-six cut. Expanding as an affine-bilinear polynomial of \(b_i,c_j\), the constant term is zero and all three other coefficients must vanish. Consequently if \(\rho_q-\rho_p\ne0\),
\[
 \operatorname{rank}[\rho_q-\rho_p,\ \rho_p,\ \beta,\ \gamma]\le2:
\]
in the quotient by the first vector, the last three projected vectors have every pair determinant zero. If \(\rho_q-\rho_p=0\), (3) remains necessary but this last rank reformulation need not hold. For distinct B/C slopes and distinct raw p,q, the two last coordinates of \(\rho_q-\rho_p\) already ensure it is nonzero.

These are exact necessary conditions at the shrinking normalized limit. They do not assert any sufficiency or rule out all normalized shapes on the surviving incidence sets. They supplement (not replace) the order-eight obstruction from the whole-page balanced cut.


## Generic and fixed-dilation consequences for the triple omission schedule

Choose once the cut “full triple plus one B mark” against “other B mark plus C and S.” Every possible single omission inside the triple leaves this same cut fully retained. Its order-six coefficient is, up to sign, \(2h_{B_1}h_{B_2}\) times the raw affine areas of the triple and of \((C_1,C_2,S)\). This is a nonzero polynomial, hence its complement is open dense on the raw open-page chart (also on a dilation-fixed normalization using homogeneity). A convergent shrinking sequence limiting there cannot realize any 27-wire triple omission.

For a fixed normalized shape with that coefficient nonzero, the exact cut determinant is a nonzero even exponential polynomial in physical dilation \(r\) with at most \(4!\,2^4=384\) frequencies. The same exponential Rolle proof as in the whole-page cut note bounds the number of real zeros with multiplicity by 383. This determinant has order exactly six at 0, giving at most \(\lfloor(383-6)/2\rfloor=188\) positive exceptional dilations, simultaneously for all possible sole omissions inside the triple. These remain necessary cut zeros, not realizations. At any prescribed positive dilation the exact determinant is also a nonzero real-analytic function on the full raw chart (dilate a shape with nonzero order-six coefficient further toward 0 inside the coordinate chart), so this one-cut test excludes an open dense set at that fixed physical scale too.
