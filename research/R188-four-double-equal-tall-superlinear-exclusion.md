# Equal-tall eight-point four-page books: exclusion of the final superlinear branch

**Theorem.** There is no sequence of curvature \(-1\) H² eight-point distance tables realized exactly in a Euclidean book with two marks in each of four open pages, in which all heights above the common spine are \(H(1+o(1))\) and \(H\to\infty\). This does not exclude height-asymmetric escape or bounded-height realizations; it does not settle \(N(4)\).

The audited [bounded-linear exclusion](R188-four-double-equal-tall-bounded-linear-longitude-no-eight.md) handles bounded \(W/H\), where \(W\) is total longitude span. For \(W/H\to\infty\), the audited [separated-cluster reduction](R188-four-double-equal-tall-separated-cluster-elimination.md) leaves exactly one wide page with one mark at each global macro endpoint; two other pages collapse at one endpoint and one at the other. This note excludes that final layout. It will use the relative slope rule from the same reduction: on a local longitude scale \(V\gg H\), if a collapsed page sees an external site at signed normalized gap \(\varepsilon a\ne0\) and another more distant on the same side at distance \(\gg V\), its actual normalized support has limiting slope \(k=-\varepsilon a\), in \((h/H,x/V)\) coordinates. This is the slope whose projection to reflected level sends the center twice the indicated gap.

## 1. A genuine two-sided bracketing obstruction

The following general estimate does not require a double page, equal heights, or four distinct pages. Let two local points \(i,j\) belong to different open pages and have heights in \([cH,CH]\) for fixed \(0<c<C<\infty\), where \(H\to\infty\). Suppose they have two bracketing points \(A,B\) of heights at most \(CH\), one to the left and one to the right. Write \(X=|x_i-x_j|\) and \(U\) for the smaller longitudinal distance of either anchor from the interval of local longitudes. If \(U/(H+X)\to\infty\), the six distances among these four book points cannot all agree with a curvature \(-1\) hyperbolic realization. No particular page assignments are imposed on \(A,B\).

Indeed, set \(\beta=H^2/U=o(H)\). Each book distance between an anchor and either local point is its absolute longitude gap plus \(O(\beta)\), since the square correction is at most \(4C^2H^2\) and the gap is at least \(U\). Write \(L=d(A,B)\); also \(L=x_B-x_A+O(\beta)\). In H² let \(t_i\) be the Fermi foot coordinate of a local point on the oriented complete geodesic from \(A\) to \(B\), with coordinates \(0,L\), and \(r_i\) the signed perpendicular distance. The exact identities are
\[
 \cosh d(A,i)=\cosh r_i\cosh t_i,\qquad
 \cosh d(B,i)=\cosh r_i\cosh(L-t_i).
 \tag{1}
\]
The same holds for \(j\). Both feet lie strictly between 0 and \(L\): if \(t_i\le0\) then \(d(B,i)\ge L\), which contradicts its book upper bound \(x_B-x_i+O(\beta)<L\); similarly for the other end. Subtract the logarithms of (1) and use \(\log\cosh u=u-\log 2+\log(1+e^{-2u})\) for \(u\ge0\). The last term is in \([0,\log2]\). In particular \(t_i=x_i-x_A+O(\beta+1)\), so \(t_i,L-t_i\ge U/2\) eventually. Now the same subtraction improves its error to \(O(\beta+e^{-U})=O(\beta)\) and the sum of (1) in logarithms gives \(0\le \log\cosh r_i=O(\beta)\). Here \(e^{-U}=o(\beta)\) even on unbounded scale ratios, since \(H\ge1\) eventually. All bounds hold uniformly for both local points.

In Fermi coordinates,
\[
 \cosh d_H(i,j)=\cosh r_i\cosh r_j\cosh(t_i-t_j)-\sinh r_i\sinh r_j .
\]
Since \(|\tanh r_i\tanh r_j|=O(\beta)\) (for \(\beta\ge1\) this also follows from the trivial bound 1), this implies
\[
 \cosh d_H(i,j)\le e^{C_1\beta}\cosh(t_i-t_j),
 \qquad |\,|t_i-t_j|-X\,|\le C_2\beta .
 \tag{2}
\]
If \(X\ge1\) and \(\beta\le1/(2C_2+2)\), then \(|t_i-t_j|\ge1/2\); \((\log\cosh)'=\tanh\) is bounded positively there. Inequality (2) gives \(d_H\le X+O(\beta)\), whether or not \(d_H\) exceeds the foot gap. If \(\beta\) is larger, use \(\log\cosh d_H\ge d_H-\log2\) and \(\log\cosh |t_i-t_j|\le |t_i-t_j|\); absorb \(\log2\) in \(O(\beta)\). But the exact different-page book excess is
\[
 d_{\rm book}-X=\frac{(h_i+h_j)^2}{\sqrt{X^2+(h_i+h_j)^2}+X}
 \ge c_1 H^2/(H+X)\gg\beta .
\]
Finally if \(X<1\), (2) gives \(d_H=O(1+\beta)=o(H)\) directly by the same log-cosh bound, whereas \(d_{\rm book}\ge 2cH\). This proves the obstruction.

## 2. One remote feed forbids three distinct mesoscopic longitudinal levels

Let the local longitude chart have scale \(V\gg H\), with one genuine right remote point \(s\) at distance \(T\gg V\) (measured from any bounded local normalized longitude). All heights are \(H(1+o(1))\) and each page contains at most two marks. The normalized limits of local longitudes cannot include three distinct positions.

In fact take three local marks \(i,j,k\) in increasing longitude order with positive limiting normalized gaps. Let \(L_u=d(s,u)=T-x_u+O(H^2/T)\) after translating the local longitude origin in the definition of \(T\). This uses only the hypotenuse correction, even if \(s\) shares a page with one mark. Write \(b=H^2/V=o(V)\). If \(u,v\) are ordered local labels at limiting gap \(a_{uv}>0\), then
\[
 \delta_{uv}:=d(u,v)-(L_u-L_v),\qquad
 \frac{\delta_{uv}}b\ \longrightarrow\
 \begin{cases}2/a_{uv},&\text{different pages},\\0,&\text{same page}.\end{cases}
 \tag{3}
\]
This follows from the exact hypotenuse excess formula, since the far errors \(O(H^2/T)=o(b)\); also \(\delta_{uv}\ge0\) by the triangle inequality.

At the hyperbolic point \(s\), let \(C_{uv}\) be the Euclidean chord between the two unit tangent directions to \(u,v\). The hyperbolic cosine law yields the exact expression
\[
 C_{uv}^2=\frac{2(\cosh d(u,v)-\cosh(L_u-L_v))}
                  {\sinh L_u\sinh L_v}
 =4e^{-2L_v}(e^{\delta_{uv}}-1)\,
 \frac{1-e^{-d(u,v)-(L_u-L_v)}}{(1-e^{-2L_u})(1-e^{-2L_v})}.
 \tag{4}
\]
The last factor tends to 1. Formula (4) is multiplicative, so it is valid even if \(b\) or a nonnegative difference is arbitrarily small, and includes a zero chord.

Among \(ik,jk\) at least one is cross-page, as a page has at most two marks. If both are cross-page, their positive limits in (3) differ since their longitude gaps differ. If one is same-page, their limits again differ. Thus the smaller of \(C_{ik},C_{jk}\) is uniformly bounded below the larger by a fixed ratio strictly less than 1. To see this at all scales of \(b\), for \(0\le u<v\) use \((e^u-1)/(e^v-1)\le u/v\). The larger right chord is positive for large indices. In contrast, \(C_{ij}/\max(C_{ik},C_{jk})\to0\). Indeed its squared exponential prefactor relative to \(C_{\cdot k}\) is \(e^{-2(L_j-L_k)}=\exp(-c_2V+o(V))\) for \(c_2>0\); the remaining exponential ratio is at most \((e^{C_3 b}-1)/(e^{c_3b}-1)=O(e^{C_4 b})\) with positive constants, including \(b\downarrow0\). As \(b=o(V)\), this tends to zero after multiplication by the prefactor. These two facts contradict the ordinary Euclidean chord triangle inequality.

## 3. Exact classification of the repeated endpoint at its own scale

In the surviving global macro layout call the wide page \(A\), its left/right marks \(A_L,A_R\), and call the two full pages near the left endpoint \(B,C\), after longitude reflection if necessary. The fourth page is at the right endpoint. Let \(V\) be the span of the five local marks \(A_L,B_1,B_2,C_1,C_2\). Then \(V=o(W)\) and \(V/H\to\infty\), the latter by Section 4 of the earlier separated reduction (apply it to \(B,C\) using \(A_R\) as remote witness). Normalize local longitudes by \(V\) and extract limits. By Section 2 there are exactly two centers. All normalized heights tend to 1. Two wide pages are forbidden by the unfolded convex-quartet criterion.

If exactly one of \(B,C\) is wide, call its endpoints \(a<b\). The collapsed other page is at \(a\) or \(b\) by the two-center rule. At \(a\), the right mate \(b\) and right remote \(A_R\) force slope \(-(b-a)\) by the relative rule. Thus the collapsed support projects beyond the wide interval at reflected level; the horizontal normalized wide support cannot hit the collapsed mirror either. This contradicts necessary opposite-segment incidence. At \(b\), the collapsed pair together with the wide endpoint at \(b\) provides two different-page local points with separation \(o(V)\), bracketed by the wide left endpoint \(a\) at gap of order \(V\) and \(A_R\) at gap of order \(W\). Section 1 excludes this. These two facts also handle collinear four-label limits, since the necessary incidence is for the actual unfolded geometry before taking limits.

If \(B,C\) both collapse at the same position \(b\), then \(A_L\) is at the other position. If it is to the right, both collapsed supports acquire the same nonzero slope from \(A_L\) and \(A_R\), and cannot hit each other's reflected center. If \(A_L\) is to the left, the two different-page local points near \(b\) are bracketed by \(A_L,A_R\) and violate Section 1. Thus the collapsed positions of \(B,C\) are different, say \(b<c\) after relabeling. The left \(B\) support acquires slope \(-(c-b)\) from \(C\) and the right remote \(A_R\), which cannot hit the reflected \(C\) center. The actual support of \(C\) must therefore hit the actual reflected \(B\) segment for all sufficiently late configurations: incidence in the reverse direction would survive to a forbidden limiting hit. Also \(A_L\) must lie at \(b\): if it were at \(c\), use \(C\) and \(A_L\) as different-page local points there, bracketed by \(B\) and \(A_R\), again contradicting Section 1.

## 4. The remaining interior double violates its own-page distance

The only remaining local chart has \(A_L,B\) at \(b\) and \(C\) at \(c>b\). Translate \(x_{A_L}\) to zero. Each \(C\) endpoint has longitude \((c-b+o(1))V\); their mutual longitude gap \(X>0\) is \(o(V)\). The ray incidence established above forces, on their actual support,
\[
 \left|\frac{\Delta h}{\Delta x}\right|\le C_5 H/V.
 \tag{5}
\]
Indeed the line contains a point on the reflected \(B\) segment at longitude \((o(1))V\) and height \(-H(1+o(1))\); subtract either true \(C\) endpoint at longitude \((c-b+o(1))V\) and height \(H(1+o(1))\). This gives a finite slope \(dh/dx\) and proves \(X>0\) for distinct same-page coordinates. No lower bound on \(X\) is assumed.

Use the genuine hyperbolic Fermi line through the two global wide marks \(A_L,A_R\), with distance \(L\). Both near \(C\) points are at longitudinal gaps comparable to \(V\) from the left and \(\gg V\) from the right. Put \(\beta=H^2/V\). As in Section 1, their foot is inside the anchor interval, and \(\log\cosh|r_i|\) equals half the triangle surplus plus \(O(e^{-c_4V})\). The left-anchor excess over longitude is bounded below by \(c_5\beta\), by the exact cross-page squared hypotenuse, and \(L\) differs from the pure anchor longitude span by \(O(H^2/W)=o(\beta)\), regardless of the anchor within-page subtraction. The right-anchor excess is nonnegative. Consequently for both \(C\) endpoints
\[
 \log\cosh|r_i|\ge c_6\beta>0.
 \tag{6}
\]

The true foot difference is controlled **relatively** even if \(X\) is superexponentially tiny. Along the straight Euclidean coordinate segment between the \(C\) endpoints, define \(t=t(x,h)\) by the exact strictly increasing implicit equation
\[
 \log\cosh t-\log\cosh(L-t)=\log\cosh d_L(x,h)-\log\cosh d_R(x,h),
 \tag{7}
\]
where \(d_L,d_R\) are the two literal cross-page hypotenuses to the fixed anchors. It has an interior solution all along this segment: the right side lies strictly between \(\pm\log\cosh L\) because each \(d_L,d_R\) is less than \(L\) by a gap tending to infinity. The same log-cosh expansion gives \(t,L-t\ge c_7V\) uniformly there. The derivatives of \(d_L,d_R\) give
\[
 \partial_x t=1+O(H^2/V^2),\qquad \partial_h t=O(H/V).
\]
For example the \(x\) derivative is
\[
 \frac{\tanh d_L\,(x-x_{A_L})/d_L-\tanh d_R\,(x-x_{A_R})/d_R}
 {\tanh t+\tanh(L-t)}.
\]
Its numerator is \(2+O(H^2/V^2+e^{-c_8V})\) and its denominator is \(2+O(e^{-c_8V})\). The depth derivative's numerator is \(O(H/V)\). Since \(V\to\infty\) and \(H\ge1\), all exponential errors are absorbed. Integrating on the actual support segment and using (5) gives \(u=|\Delta t|=X(1+O(H^2/V^2))\). The true same-page distance is \(d_B=\sqrt{X^2+(\Delta h)^2}=X(1+O(H^2/V^2))\).

Finally the exact Fermi distance identity, allowing either sign of either depth, gives
\[
 \cosh d_H=\cosh(r_1-r_2)+\cosh r_1\cosh r_2(\cosh u-1)
 \ \Longrightarrow\
 \sinh(d_H/2)\ge\sqrt{\cosh r_1\cosh r_2}\,\sinh(u/2).
\]
The log-sinh derivative on \([u,\infty)\) is at most \(1/(2\tanh(u/2))\). In view of (6), this proves \(d_H-u\ge 2c_6\beta\tanh(u/2)\). Subtracting \(d_B\) then gives
\[
 d_H-d_B\ge c_9\beta\tanh(X/4)-C_6\beta X/V>0
\]
for sufficiently late configurations. For \(0<X\le1\), the first term has a fixed positive coefficient times \(\beta X\); for \(X\ge1\) it is bounded below by a fixed positive coefficient times \(\beta\), while \(X/V\to0\). This contradicts the exact same-page distance. The proof also shows why a very small longitudinal width cannot evade the obstruction.
**Uniform corollary.** There exist \(\eta>0\) and \(H_0<\infty\) such that four-double exact eight-point tables with \(h_{\min}\ge H_0\) and \(h_{\max}\le(1+\eta)h_{\min}\) are impossible regardless of longitude spread. Otherwise select witnesses at \(H\ge n\) and relative difference at most \(1/n\) for every n, contradicting the theorem. No effective numerical threshold is asserted.
