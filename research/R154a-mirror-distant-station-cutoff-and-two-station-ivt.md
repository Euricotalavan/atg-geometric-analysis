# R154a. Mirror towers: an explicit long-station obstruction and a universal two-station positive control

Use the [R152e design](R152e-two-mirror-tower-26-criterion.md) with mirror radii \(0<r_1<r_2\), common hyperbolic perpendicular foot \(b\), common book spine coordinate \(x\), and physical heights \(r_1,r_2\) in two mirror pages. The remaining two pages are for stations of signs \(t\), with coordinates \((ct,w|t|)\) where \(0<w<1,\ c=\sqrt{1-w^2}\). The following constraints concern two shared stations on the negative branch \(t_i=b-s_i<0\), \(0<s_1<s_2\). They do not assume or claim existence of a third shared station.

## Exact two-station geometry

For each mirror radius \(r\), set
\[
 G_r(s)=d_r(s)^2-r^2-s^2,\quad d_r(s)=\operatorname{acosh}(\cosh r\cosh s),\quad
 a_r=\frac{G_r(s_2)-G_r(s_1)}{2(s_2-s_1)},\quad
 B_r=G_r(s_1)-2a_rs_1 .
\]
The hyperbolic squared wire at the two stations is \(s_i^2+2a_rs_i+B_r+r^2\). Its book analogue is
\[
 (x-c(b-s_i))^2+(r-w(b-s_i))^2
 =(s_i+cx+wr-b)^2+(w x-cr)^2 .
\]
Matching at both distinct stations forces
\[
 a_r=cx+wr-b,\qquad Z_r:=B_r+r^2-a_r^2=(wx-cr)^2.
\]
In particular the two radii must satisfy
\[
 c(r_2-r_1)\ \le\ \sqrt{Z_{r_1}}+\sqrt{Z_{r_2}}. \tag{1}
\]
In fact \(Z_r>0\) for the above hyperbolic secants before gluing as well: it is the squared height in the Euclidean comparison triangle of the strict hyperbolic triangle formed by the two stations and a perpendicular mark. This makes the right side of (1) continuous.

## A uniform, quantitative distant-station exclusion

Fix an upper bound \(R\) for the larger mirror radius and a lower bound \(g>0\) for \(r_2-r_1\). Put \(l_r=\log\cosh r\). The exact distance obeys \(0<d_r(s)-(s+l_r)<e^{-2s}\): the lower bound follows by comparing coshes, and the upper follows from \(\operatorname{acosh}z<\log(2z)\). For \(s\ge1\), from \(d_r'(s)^2=1-\sinh^2r/\sinh^2d_r(s)\) one gets
\[
 0<1-d_r'(s)\le \frac{\sinh^2r}{\sinh^2d_r(s)}<6e^{-2s}.
\]
Indeed \(d_r(s)>s+l_r\), \(\sinh^2r/e^{2l_r}\le1\), and \(e^2>7\) implies \(4/(1-e^{-2})^2<6\).

Write \(G_r(s)=2l_rs+l_r^2-r^2+\delta_r(s)\). Then
\[
 0<\delta_r(s)\le [2(s+r)+1]e^{-2s},\qquad
 0<-\delta_r'(s)\le12(s+r+1)e^{-2s}\quad(s\ge1).
\]
The derivative sign follows also from strict convexity of \(G_r\) and its limiting derivative \(2l_r\); its bound follows from
\(-\delta_r'=2d_r(1-d_r')-2(d_r-s-l_r)\).
If \(q_r=(\delta_r(s_2)-\delta_r(s_1))/(s_2-s_1)<0\), then \(a_r=l_r+q_r/2\) and
\[
 Z_r=\delta_r(s_1)-(s_1+l_r)q_r-q_r^2/4
 \le A(s_1,R)e^{-2s_1},
 \qquad A(s,R)=12(s+R)(s+R+1)+2(s+R)+1.
\]
Since \(w=(a_{r_2}-a_{r_1})/(r_2-r_1)\) and \((l_{r_2}-l_{r_1})/(r_2-r_1)\le\tanh R\),
\[
 w\le \tanh R+6(s_1+R+1)e^{-2s_1}/g.
\]
The two error bounds decrease for \(s_1\ge1\). Consequently any \(S\ge1\) for which
\[
 W=\tanh R+6(S+R+1)e^{-2S}/g<1,\qquad
 4A(S,R)e^{-2S}<g^2(1-W^2)
\]
excludes *two* shared negative stations if the nearer one is already at least \(S\) from the foot, by (1). Such a finite \(S\) exists for every fixed \(R,g\).

For explicit coverage beyond unit mirror radii, take \(R=3,\ g=1/10,\ S=10\). The elementary series bounds \(7<e^2<8\) give \(W<512/513\) because \(\tanh3<511/513\) and \(840/7^{10}<1/513\). Also
\[
 4A(10,3)e^{-20}<8844/7^{10}<\frac{1025}{100\cdot263169}
 =\frac1{100}\left(1-(512/513)^2\right).
\]
These are rational checks. Combined with the R152 order result, this excludes the 26-wire mirror schedule with \(r_2\le3,\ r_2-r_1\ge.1\) when both required same-side negative stations are at least \(10\) from the foot. It does not exclude the remaining bounded location window or nonmirror placements.

## Positive control: two matched negative stations for all mirror radii

In contrast, for every \(r_1<r_2\) and every \(\lambda>1\) there is an exact six-mark realization with two shared negative stations at hyperbolic distances \(s,\lambda s\) from the foot and the two mirror orbits. Choose \(s_1=s,\ s_2=\lambda s\), compute the preceding secants, and put
\[
 w=\frac{a_{r_2}-a_{r_1}}{r_2-r_1},\quad
 b=\frac{B_{r_1}-B_{r_2}}{2w(r_2-r_1)},\quad
 x=\frac{b+a_{r_1}-w r_1}{c}.
\]
Strict convexity of \(K=(G_{r_2}-G_{r_1})/(r_2-r_1)\) with zero at 0 gives \(0<w<(\log\cosh r_2-\log\cosh r_1)/(r_2-r_1)<1\) and \(0<b<s_1\). Thus both stations are in the intended negative page throughout.

Consider the continuous scalar \(\sqrt{Z_{r_1}}+\sqrt{Z_{r_2}}-c(r_2-r_1)\). As \(s\downarrow0\), the secants satisfy \(a_r\to0,\ B_r\to0\) and \(w\to0\), so this scalar tends to \(r_1+r_2-(r_2-r_1)=2r_1>0\). As \(s\to\infty\), \(Z_r\to0\) by the estimates above, while \(c\) is bounded below by a positive constant. A finite root follows by IVT. At the root, elementary elimination of \(B_r=Z_r-r^2+a_r^2\) in the definition of \(b\) gives
\[
 \frac{w x}{c}=\frac{r_1+r_2}{2}+
 \frac{Z_{r_1}-Z_{r_2}}{2c^2(r_2-r_1)}
 =r_1+\frac{\sqrt{Z_{r_1}}}{c}=r_2-\frac{\sqrt{Z_{r_2}}}{c}.
\]
Therefore both exact equations \(Z_r=(wx-cr)^2\) hold, as do the two slope equations by construction. All eight station-to-mirror wires, both mirror orbits' six mutual wires, and the single station-to-station wire are exact in one three-page book. Distinctness is strict and no equality is attained at \(s=0\) or at infinity. This positive six complements the [separate finite six that requires four pages](R153g-same-side-six-minimal-four-pages.md); it is not a 26-wire construction.
