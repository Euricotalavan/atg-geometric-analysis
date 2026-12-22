# A four-double book cannot realize H² with a simultaneous two-page-swap involution

**Theorem.** Consider eight distinct marks, exactly two in each of four open pages of a Euclidean book. Suppose an actual isometric involution of that book preserves their roster and interchanges the four occupied pages in two disjoint transpositions. Then the full eight-point table cannot be exact in curvature-\(-1\) H². The book involution may preserve or reverse spine longitude. This excludes only the named symmetric architecture, not arbitrary finite four-double layouts or all involutions.

The book involution preserves height and acts on all longitudes by an isometry of the real line. A longitude-preserving involution is the identity on the line; otherwise translate the origin so it is \(x\mapsto-x\). An exact H² realization would convert the roster involution into an actual plane isometry. Indeed the roster cannot be collinear: a geodesic of the book meets at most two open pages, so its extreme points could not contain the whole collinear roster. Three noncollinear hyperboloid vectors form a Lorentz basis; matching their pair distances gives the unique true Lorentz isometry, and the distances to them determine every other marked vector. The induced isometry squares to the identity and is nontrivial. It has a fixed point (midpoint of a swapped pair) and hence is either a half-turn or a reflection in a true geodesic line.

## 1. The longitude-reversing book involution

In one pair of pages take representatives with book coordinates \((x_i,h_i)\) in the same page, \(i=1,2\), and their mates \((-x_i,h_i)\) in the other. Set \(r_i=\sqrt{x_i^2+h_i^2}>0\). The distance of each mark to its own mate is \(2r_i\). The squared distances from the first representative to the second and to the latter's mate sum exactly to \(2(r_1^2+r_2^2)\), by the ordinary Euclidean sum/difference identity in their book unfolding.

For a target half-turn the two representatives are at respective radii \(r_1,r_2\) from its center. If they are not collinear with it, strict hyperbolic hinge comparison makes both distances larger than their Euclidean analogues for the respective true angles \(\theta,\pi-\theta\); the squared sum would then be strictly larger than \(2(r_1^2+r_2^2)\). Thus they lie on one true diameter. For a target line reflection the representatives have absolute Fermi offsets \(r_1,r_2\). If their feet on the reflection axis differ, the actual same- and opposite-sign distances are strictly larger than \(|r_1-r_2|\) and \(r_1+r_2\), respectively, from
\[
 \cosh d_\pm=\cosh r_1\cosh r_2\cosh(\Delta)
                    \mp\sinh r_1\sinh r_2 ,
\]
where \(\Delta\) is the foot separation. Again the squared sum is too large. Therefore the two representatives have the same foot and lie on one true perpendicular. In both target cases they are on the **same** side of the center or foot: otherwise their actual same-page distance is \(r_1+r_2\), and equality in the Euclidean triangle inequality for the two book vectors would make their positive-height vectors antiparallel. Thus their actual same-page distance is \(|r_1-r_2|\), which forces the book vectors to be positive multiples. The radii are distinct by distinctness of the labels. The same analysis applies to the other pair of pages.

For the first group's chosen page write its two representatives as \(r(k_A,m_A)\) with \(m_A>0\) and \(k_A^2+m_A^2=1\). For the other group use \(s(k_B,m_B)\), \(m_B>0\). Fix one allowed \(s>0\). For each of the two different \(r>0\), the two squared cross distances from the first chosen page to the second chosen page's representative and its mate are respectively
\[
 d_\pm(r,s)^2=r^2+s^2+2rs(m_A m_B\mp k_Ak_B). \tag{1}
\]

**Half-turn case.** If the two target radii are collinear, their hyperbolic squared sum for these two rows is \(2(r^2+s^2)\), less than (1). Otherwise, for either fixed signed second representative let \(D(r)\) be its hyperbolic distance to the first target ray. The hyperbolic cosine law gives \(D''=(1-D'^2)\coth D\) and \(1-D'^2>0\) along this noncollinear ray. Thus \(g(r)=D(r)^2-r^2-s^2\) has \(g(0)=0\) and \(g''(r)=2(1-D'^2)(D\coth D-1)>0\). Consequently \(g(r)/r\) is strictly increasing at positive r. Formula (1) would make it equal at the two distinct radii, a contradiction.

**Reflection case.** If the two target perpendicular lines share the same foot on the axis, the target squared sum is again too small. Otherwise let \(\Delta>0\) be their axial foot separation, take the same fixed \(s>0\), and put
\[
 C=\cosh s\cosh\Delta,\quad S=\sinh s,\quad
 A=\sqrt{C^2-S^2}>1,\quad \eta=\operatorname{artanh}(S/C)>0 .
\]
Up to one overall sign depending on the relative sides of the two chosen pages, the true difference of the two target squared rows is \(D_*(r)=F(r+\eta)-F(r-\eta)\), where \(F(x)=\operatorname{arcosh}(A\cosh x)^2\). Its ratio \(D_*(r)/r\) is strictly decreasing on \(r>0\), as in the [audited strict Fermi difference proof](R137-mirror-swapped-double-pages-no-go.md), and the short verification is as follows. With \(R=\operatorname{arcosh}(A\cosh x)>0\),
\[
  F''(x)=2+2(A^2-1)\frac{R\cosh R-\sinh R}{\sinh^3 R}.
\]
The fraction strictly decreases with R because its derivative has the sign of \(3\sinh R\cosh R-R(3+2\sinh^2R)<0\); the derivative of the negative of this numerator is \(4\sinh R(R\cosh R-\sinh R)>0\). Hence \(F''\) is even and strictly decreases with \(|x|\). For \(r>0\), \(|r+\eta|>|r-\eta|\), so \(D_*''(r)<0\). Since \(D_*(0)=0\), its divided ratio strictly decreases. Either overall sign therefore makes the true ratio nonconstant in the two available radii, whereas (1) requires the constant \(4s k_Ak_B\). This is impossible.

## 2. The longitude-preserving book involution

A moved mark from one page pair has equal native distances to any representative and its mate in the other page pair, since those two have the same physical longitude and height. An induced target reflection therefore puts the first mark on its fixed perpendicular bisector (the target reflection axis), a contradiction to its being moved.

For an induced target half-turn the same equality puts the radial direction of every representative in the first group perpendicular to every radial direction of representatives in the other group. Thus the two representatives of each group lie on one true diameter. Their radii are their book heights, since each mate distance is twice the height. Two representatives on opposite sides would have distance \(|h_1-h_2|\) to each other's mate, less than the required cross-page distance at least \(h_1+h_2\). Thus they are on the same ray. Their same-page pure distance \(|h_1-h_2|\) forces equal native longitudes within the chosen page, and the involution keeps those longitudes in its partner page. The roster uses at most two literal longitudes, impossible by the [exact station theorem](R191-two-longitude-four-double-exact-no-eight.md). This proves the stated symmetry exclusion.


## 3. Upgrade: no nontrivial ambient marked book symmetry at all

The two-swap result extends to any nontrivial ambient book isometry of an exact four-double H² roster, where the isometry must act nontrivially on its actual marked labels. It is enough to complete the involutions, then check order three. Throughout, real ambient isometries preserve the branching spine and the native page heights and have a common real-line isometry on the spine.

### A signed four-station contradiction

Suppose four fixed labels lie on a genuine target geodesic, with signed coordinates \(t\) giving exactly two \(t>0\) and two \(t<0\). A moved double has two distinct positive radii \(r_1<r_2\) on the same target perpendicular to this geodesic, both on the same side, whose foot has coordinate \(\gamma\). Suppose its prescribed squared book rows to these four fixed stations have form
\[
         r^2+t^2+A+Bt+2m r|t|,\qquad m>0 .
 \tag{2}
\]
This is impossible. Put \(s=|t-\gamma|\), \(D(r,s)=\operatorname{arcosh}(\cosh r\cosh s)\), \(f_r(s)=D(r,s)^2-r^2-s^2\), and
\[
       K(s)=\frac{f_{r_2}(s)-f_{r_1}(s)}{r_2-r_1},\qquad
       V(s)=f_{r_1}(s)-r_1K(s).
\]
Comparing the two exact rows (2) shows
\[
             K(|t-\gamma|)=2m|t|,\qquad
             V(|t-\gamma|)=A-\gamma^2+(B+2\gamma)t .
 \tag{3}
\]
The first function is strictly increasing on \(s>0\), whereas the second is strictly decreasing. Indeed, let \(C(y)=y\coth y\). The exact derivative is \(f_r'(s)=2(\tanh s\,C(D(r,s))-s)\); since \(C\) and \(D(\cdot,s)\) strictly increase in positive r, this makes \(K'(s)>0\). Also \(C\) is strictly increasing and strictly convex on positive y, as \(C''(y)=2\operatorname{csch}^2y\,(y\coth y-1)>0\), and \(D(\cdot,s)\) is strictly convex for \(s>0\) by the hyperbolic right-triangle derivative. Therefore the affine secant of \(r\mapsto C(D(r,s))\) between the two positive radii extrapolates strictly below \(C(s)\) at zero. It follows that
\[
 \tfrac12 V'(s)=\tanh s\,
 \frac{r_2 C(D(r_1,s))-r_1 C(D(r_2,s))}{r_2-r_1}-s<0 .
\]
In (3) any station has \(s>0\) because \(K(0)=0\) but \(t\ne0\). Comparing the two positive t's forces the affine slope in the second line of (3) to be negative; comparing the two negative t's forces it positive. Contradiction.

### A single swapped pair of pages

First suppose the book involution **keeps longitude**. All four marks in the other two pages are fixed pointwise. Thus the target involution is reflection in their true common axis. In the swapped double, each representative of height \(r_i=h_i>0\) is paired across the axis with the same book longitude and height. For its two representatives the native opposite-minus-same squared distance is \(4r_1r_2>0\). This forces them onto the same side of the target reflection axis and their feet to coincide: for foot separation \(\Delta\), the positive branch of the target difference is
\[
  (\operatorname{arcosh}(C+S))^2-(\operatorname{arcosh}(C-S))^2,\qquad
       C=\cosh r_1\cosh r_2\cosh\Delta,\quad S=\sinh r_1\sinh r_2.
\]
It equals \(4r_1r_2\) at \(\Delta=0\) and strictly decreases as \(C\) increases, because the derivative of \((\operatorname{arcosh} z)^2\) strictly decreases for \(z\ge1\). Opposite representative signs would instead give negative signed difference. Their common target foot now gives same-page distance \(|r_1-r_2|\), so their native longitudes agree and the radii are distinct. Translate that longitude to zero.

The other two pages unfold to four collinear real points (their exact target table is collinear), with their common line crossing the spine. Measure true arclength t from that crossing; their native coordinates are \(x=x_c+kt\), \(h=m|t|\), \(k^2+m^2=1\), \(m>0\), with two of each sign. Their true H² axis can be parametrized with these same signed coordinates. The book rows to a moved representative at x zero and height r are exactly (2), with \(A=x_c^2\) and \(B=2k x_c\). The signed four-station contradiction applies.

Next suppose the book involution **reverses longitude**. Both fixed pages cannot be spanning: their two symmetric horizontal pairs on opposite sides of the spine give a strict convex unfolded quartet. A fixed page that is not spanning has both distinct sites at x zero, fixed pointwise; hence the target involution must be reflection. If both fixed pages are vertical, their four H² labels are on the target axis with signed coordinates \(t=\pm h\) (two of each sign from the exact collinear book distances). In the swapped group, the squared-sum argument of §1 gives representatives \(r(k,m)\) on the same perpendicular with distinct radii and \(m>0\). The four book rows have form (2) with \(A=B=0\), again impossible.

Finally, if exactly one fixed page spans, its pair is at \((\pm s,h)\) with \(s,h>0\), giving a true target reflection pair of absolute normal height s (this is fixed by its separation \(2s\)). Fix this pair and vary the two distinct radii r of the swapped group at their common target foot. The two book squared cross rows, up to exchanging signs, are
\[
                 r^2+s^2+h^2+2r(mh\mp ks).
\]
If their two perpendicular feet differ, the strict Fermi difference quotient in §1 contradicts their constant difference divided by r. If the feet agree, the target squared sum is \(2(r^2+s^2)\), strictly smaller than the book sum. This completes the one-swap case.

### Completion of the symmetry exclusion

A book involution with **no** swapped pages and nontrivial longitude reversal has at most one spanning page, by the strictly convex unfolded-quartet argument for two such symmetric spans. It has at most two vertical pages at the common fixed station, by the elementary signed vertical-axis obstruction. It therefore cannot carry four occupied doubled pages. An involution fixing both the longitude and all pages fixes all points, so is irrelevant.

Restrict any ambient symmetry to the four occupied pages. Its action on unused pages is irrelevant: an isometry fixing the entire marked roster while permuting only unused pages is not excluded. On this occupied subbook the longitudinal component has order at most two, and the page permutation is in \(S_4\). This finite group acts faithfully on an exact marked roster: if a motion fixes every mark, it fixes every occupied page and all used longitude stations; there are at least two distinct stations by the station theorem, so it fixes the whole spine and then the whole occupied subbook. Thus a nontrivial induced element of even order has a nontrivial involutive power, just excluded. An element of odd order must have order three, cycle three of the pages, and preserve the marked longitudes. It fixes both labels in the fourth page. A nontrivial order-three H² isometry cannot fix two distinct points (an isometry fixing two distinct points is either the identity or their line reflection). This proves that an exact four-double marked H² table has no nontrivial **induced** ambient book isometry preserving its roster. It does not rule out an abstract permutation of a distance table not induced by an ambient book isometry, or a motion acting only on unused pages.