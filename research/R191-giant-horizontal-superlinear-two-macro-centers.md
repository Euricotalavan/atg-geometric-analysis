# A horizontal giant and superlinear spread: an exact two-center macro gate

**Setting.** A sequence of exact curvature-\(-1\) H² tables in Euclidean books has a giant point \(G=(X,H)\) and a fixed finite family of points in pages different from G's page, heights \(cm\le h_i\le Cm\), with \(m\to\infty\), \(H/m\to\infty\). This family need not be paired. Translate its minimum longitude to 0, and write \(W>0\) for its longitude span, assuming \(W/m\to\infty\).

**Theorem.** If \(H/W\to0\) and \(X/W\) stays bounded, all subsequential limits of the normalized exterior longitudes \(x_i/W\) have exactly two distinct centers, 0 and 1. More generally, there cannot be three distinct longitude centers on one physical side of G if three such sites have magnitudes \(u_i=|x_i-X|\), ordered with \(u=\min u_i\gtrsim W\), and
\[
 H/u\to0,\qquad HW/(m u)\to\infty.
\]
Here distinct centers mean longitude gaps at least a fixed positive multiple of \(W\) for the specified sites along the subsequence. This general version allows \(X/W\) unbounded. Both conclusions are necessary macro geometry only; no exclusion of the remaining two-center arrangements or of all four-double tables is claimed.

## 1. Exact chord and radial correction facts

Let \(u_i=|x_i-X|\), \(L_i=\sqrt{u_i^2+(H+h_i)^2}\), and \(f_i=L_i-u_i\). For any pair whose longitude gap is \(\gtrsim W\), irrespective of whether their pages are identical, its book distance satisfies
\[
 d_{ij}=|x_i-x_j|+O(m^2/W).
 \tag{1}
\]
This uses height sum or difference of absolute size at most \(2Cm\). The chord \(C_{ij}\) between actual unit hyperbolic tangents at G satisfies
\[
 C_{ij}^2=\frac{2(\cosh d_{ij}-\cosh (L_i-L_j))}{\sinh L_i\sinh L_j}.
 \tag{2}
\]
In particular \(C_{ij}^2\le O(e^{d_{ij}-L_i-L_j})\), uniformly since \(L_i\ge H\to\infty\).

If \(L_i>L_r\) put \(\Delta_i=d_{ri}-(L_i-L_r)\ge0\) by the triangle inequality. An identity that keeps possible near-subtraction in (2) is
\[
 C_{ri}^2=
 4e^{-2L_r}(e^{\Delta_i}-1)
 \frac{1-e^{-(d_{ri}+L_i-L_r)}}{(1-e^{-2L_i})(1-e^{-2L_r})}.
 \tag{3}
\]
When \(d_{ri}\), \(L_i-L_r\) and \(L_r\) have a uniform positive lower bound times \(W\), the fraction is \(1+O(e^{-\gamma W})\), even if \(\Delta_i=0\). Use instead the direct form of (2) if \(d_{ij}-|L_i-L_j|\ge q>0\):
\[
 2\log C_{ij}=\log 4+d_{ij}-L_i-L_j
          +O(e^{-q}+e^{-2\min(L_i,L_j)}),
 \tag{4}
\]
uniform as \(q\to\infty\). These identities only use the H² tangent geometry at G and its triangle inequality.

On an interval \([u,u+W]\) with \(u\gtrsim W\), \(H/u\to0\), let \(f_H(v)=\sqrt{v^2+H^2}-v\). Differentiating gives
\[
 -f_H'(v)
 =\frac{H^2}{\sqrt{v^2+H^2}(\sqrt{v^2+H^2}+v)}
 =\frac{H^2}{2v^2}(1+o(1))
 \tag{5}
\]
uniformly. Replacing H by \(H+h_i\) at \(v=u_i\) perturbs \(f_H\) by \(O(Hm/u)\) by the height derivative. Under \(HW/(m u)\to\infty\), this is \(o(P)\) for \(P=H^2W/u^2\), as is \(O(m^2/W)\). For two \(u_i,u_j\) separated by \(\gtrsim W\) in this interval, (5) thus gives \(f_i-f_j\) with the sign of \(u_j-u_i\) and magnitude \(\asymp P\). Moreover \(P\gg m^2/W\), hence \(P\gg1/W\). This way of comparing the radial defects is uniform even when \(u/W\) diverges or \(P\) tends to zero.

## 2. Three same-side stations

Let \(r,i,j\) be such a triple ordered by increasing \(u\) in the general version of the theorem. Their horizontal gaps are the differences of their \(u\)'s. Thus \(L_i-L_r,L_j-L_r\gtrsim W\) and, by (1) and (5),
\[
 \Delta_i=f_r-f_i+O(m^2/W)\asymp P,\qquad
 \Delta_j-\Delta_i=f_i-f_j+O(m^2/W)\asymp P.
\]
Both are positive. The farther-farther chord has \(C_{ij}^2\le O(e^{-2u_i+O(m^2/W)})\) from (2), since \(f_i,f_j\ge0\). In contrast (3) gives \(C_{ri}^2\ge c_1 e^{-2L_r}\Delta_i\), and \(L_r=u_r+o(W)\) is not needed here if \(u\gg W\): compare directly \(u_i-L_r=(u_i-u_r)-f_r\). If \(f_r\) itself is not \(o(W)\), the previous crude upper bound is inadequate. Retain the radial factors in it:
\[
 \frac{C_{ij}^2}{C_{ri}^2}\ \le\
 O\!\left(\frac{\exp[-2(u_i-u_r)+2f_r-f_i-f_j+O(m^2/W)]}{\Delta_i}\right).
\]
Each radial difference \(f_r-f_i\) and \(f_r-f_j\) is \(O(P)=o(W)\) by \(H/u\to0\) and (5). Thus the ratio is exponentially small in W. The chord triangle inequality now forces \(C_{rj}/C_{ri}=1+O(e^{-\gamma W})\). Formula (3) gives \(|\log(e^{\Delta_i}-1)-\log(e^{\Delta_j}-1)|=O(e^{-\gamma' W})\). Its scalar derivative is \(e^t/(e^t-1)>1\) for \(t>0\), so this contradicts \(\Delta_j-\Delta_i\asymp P\gg1/W\). This proves the general same-side version.

## 3. Bounded normalized giant longitude and \(H=o(W)\)

Suppose three distinct limiting exterior centers are present, and pass to \(X/W\to\xi\). Call a site far if its limiting center differs from \(\xi\); then \(u_i\asymp W\) and \(f_i=H^2/(2u_i)(1+o(1))\). For a far site on each side of G their mutual distance has longitude term \(u_i+u_j\), and their numerator gap in (4) is \(\gtrsim W\), because \(d_{ij}-|L_i-L_j|=2\min(u_i,u_j)+o(W)\). Three far stations on one side already contradict §2.

If two far distinct stations \(i,j\) are on one side and \(r\) is far on the opposite side, then \(C_{ij}^2\le e^{-c_2 W}\) but \(C_{ri}^2=\exp[-O(H^2/W)-O(1)]\) up to bounded factors by (4). Since \(H=o(W)\), the chord triangle requires the two opposite-side log chords to agree at exponential precision. Their difference in (4) is \(f_j-f_i+O(m^2/W)+O(e^{-\gamma W})\), nonzero of order \(H^2/W\) by (5), contradiction.

It remains to check a three-center triple with one site \(r\) at center \(\xi\), meaning \(u_r=o(W)\), and far \(i,j\). Here \(L_r=o(W)\), \(L_r\asymp u_r+H\), and
\[
 f_r=\frac{(H+h_r)^2}{L_r+u_r}\asymp \frac{H^2}{u_r+H}
 \gg H^2/W.
 \tag{6}
\]

* If i and j lie on the **same** side of G, their distances from r have longitude gaps \(u_i+\varepsilon u_r,u_j+\varepsilon u_r\) with the same \(\varepsilon\in\{-1,+1\}\) (it may vary with n). Thus (1) gives \(\Delta_i=f_r+(1+\varepsilon)u_r-f_i+O(m^2/W)\), and \(\Delta_j\) similarly. Both are positive by (6) and have difference of magnitude \(\asymp H^2/W\). Formula (3) has relative error \(O(e^{-\gamma L_r}+e^{-\gamma W})\), not necessarily exponential in W; its **entire factor** \((1-e^{-2L_r})^{-1}\) is identical in the two rows and cancels in the log difference, leaving \(O(e^{-\gamma' W})\) because \(d_{ri},L_i-L_r,L_i\gtrsim W\), similarly for j. The far same-side chord \(C_{ij}\) is exponentially small compared with \(C_{ri}\), since by (3) \(2\log C_{ri}\ge-2L_r+\log(c_3 f_r)= -o(W)\) as a lower bound (\(f_r\gtrsim1/W\)). Thus (3) and the chord triangle again require the \(\Delta\)'s to agree exponentially, impossible.
* If i and j lie on **opposite** sides, choose i on r's actual physical side, allowing either if \(r\) is at the giant longitude. The same-side upper from (2) gives
\[
 C_{ri}^2\le O(\exp[-L_r-u_r+O(m^2/W)]).
\]
The far opposite pair satisfies \(C_{ij}^2\ge\exp[-O(H^2/W)-O(1)]\) from (4); hence \(C_{ri}/C_{ij}=O(e^{-\gamma(u_r+H)})\) since \(H^2/W=o(H)\). The chord triangle forces two opposite-side log chords \(\log C_{ij},\log C_{rj}\) to agree to that precision. Formula (4) applies to \(r,j\) with \(q\gtrsim u_r+H\): \(L_j\gg L_r\), and \(d_{rj}-(L_j-L_r)=u_r+L_r-f_j+O(m^2/W)\gtrsim u_r+H\). Consequently the difference \(2\log C_{rj}-2\log C_{ij}\) is \(-f_r+f_i+O(m^2/W)+O(e^{-\gamma'(u_r+H)})\). Its magnitude is \(\asymp f_r\) by (6), dominant even over this exponential error, since \(f_r\gtrsim 1/(u_r+H)\). Contradiction.

There are always extremal normalized centers 0 and 1. The exclusions show no third is possible. Nothing here assumes how many endpoint labels occupy either remaining center, whether pages span both centers, or how fast labels in a single center approach one another.