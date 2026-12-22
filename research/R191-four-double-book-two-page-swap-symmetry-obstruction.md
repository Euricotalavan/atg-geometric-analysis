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
