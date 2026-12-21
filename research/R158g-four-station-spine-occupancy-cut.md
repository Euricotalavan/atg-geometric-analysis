# R158g: four hyperbolic stations constrain the spine occupancies of a 26-wire book table

Take eight distinct labelled H² points with four on one geodesic and the remaining four off it. Suppose their distance table matches a literal Euclidean book except for at most two wires. A station is one of the four collinear H² labels, not necessarily a point on the physical book spine. No mirror ansatz, page count, or assigned station pages is imposed. Let \(k\) be the number of bad wires internal to the four stations and let \(s\) be the total number of physical spine labels.

Then \(s\le1\) if \(k\le1\), \(s\le2\) if \(k=2\) and the bad station wires meet, and \(s\le3\) if \(k=2\) and they are disjoint. In particular the four-spine occupancy of R157g is impossible for any four-station H² metric. This does not exclude a four-spine occupancy whose H² labels have no four on a geodesic; if there are five on a geodesic, the stronger R157d theorem already excludes any 26 match.

We use the strict comparison from R157d: three collinear exact axial samples in a common planar unfolding and one fully matched off-axis point cannot occur. In the planar unfolding the squared-feed profile minus station time squared is affine; in H² it is strictly convex at positive Fermi altitude. We also use its intact-triangle propagation: any fully wired off-axis witness forces each exact station triangle to cross the spine, with positive heights on both sides and the witness outside both involved pages and off the spine. Across a shared intact edge, the affine longitude and V-height law \(h(t)=w|t-\tau|\) agree. This remains true if the positive-side page label changes on one side of the crossing. The same comparator for a fully wired witness is then affine on each closed side of \(\tau\), allowing at most two matched station times per closed side.

## At most one bad axial wire

There is a fully fed off-axis witness (at most two bad wires can affect at most two of the four off-axis witnesses). With \(k\le1\) the intact triangles have an edge-connected family covering all four stations. The glued longitude/V law and strict comparison force exactly two stations on each side of the crossing, none on the spine; if a station were at the crossing it would count in both closed-side caps and there would be at most three stations.

If \(k=0\), the four stations form one actual book geodesic crossing two open pages. Any off-axis point on the spine or in one of those two station pages must miss at least two of its four axial feeds: three matched samples would already contradict planar comparison. Hence at most one such outsider can occur, and if one occurs all losses are its axial feeds. In particular \(s\le1\).

If \(k=1\), there are two intact triangles sharing their common good edge. If that edge crosses the spine, its two occupied pages are forced for both triangles. If its ends are on the same side, their station page is fixed, while the two other stations on the other side may be in distinct pages, resulting in the possible \(2+1+1\) station branching. Every off-axis point on the spine or in any occupied station page belongs to one of the two intact triangle closures, so it must miss at least one axial feed. There is at most one remaining bad wire, again giving \(s\le1\).

## Two incident bad axial wires

All off-axis labels now have every axial and mutual feed. The intact triple of the other three stations must cross the spine, so it contains at most one spine label and excludes all off-axis labels from the spine. The fourth station can add at most one further spine label; \(s\le2\).

## Two disjoint bad axial wires

Again all off-axis labels have complete mutual and axial feeds. Suppose there are at least three physical spine labels. If at least three of them are off-axis, their complete good distances place them in exact spine order on an H² geodesic. A tower station not on that line has all three feeds and contradicts planar comparison. If two off-axis spine labels and one station spine label occur, these three likewise form an exact spine/H² triple, and any good axial neighbor of the included station is off that line and has all three feeds. This is again impossible: the line cannot be the station's axial H² line because it contains two off-axis points. Consequently for \(s\ge4\), if an off-axis spine mark exists then there is exactly one and at least three station spine marks. Such a triple of stations contains a good pair (the omitted edges are disjoint). With the off-axis spine mark that pair forms an intact spine/H² triangle, forcing the off-axis mark onto the axial H² line, a contradiction. Thus \(s\ge4\) would put all four stations on the physical spine.

To eliminate that last case, order station times as \(0<u<a<b\), with labels \(1,2,3,4\). Normalize book longitude by translation and orientation as used below. There are three matchings of omitted edges.

1. If \(13,24\) are omitted, the good consecutive path and the good edge \(14\) have equal length. This forces the four book spine locations in affine station order, and any fully wired off-axis point contradicts planar comparison for three stations.
2. If \(12,34\) are omitted, normalize \(x_1=0,x_3=a\), and \(x_4=\pm b\). The choice \(x_4=-b\) is impossible since the two good distances from label 2 sum to \((a-u)+(b-u)<a+b\). With \(x_4=b\), those two exact distances uniquely force \(x_2=u\). Again affine order contradicts three-feed planar comparison.
3. If \(14,23\) are omitted, set \(x_1=0,x_2=u,x_3=\pm a\). For \(x_3=+a\), the two constraints on \(x_4\) give only \(x_4=b\), the same affine impossibility. For \(x_3=-a\), their sets \(\{b,2u-b\}\) and \(\{-b,b-2a\}\) meet only if \(b=u+a\), with \(x_4=u-a\). This last physical arrangement is \((0,u,-a,u-a)\). For a fully fed off-axis point with book longitude \(x_P\) and height \(h_P\), its two successive secant slopes of squared distance in H² station time would be
\[
 \frac{(x_P-u)^2+h_P^2-(x_P^2+h_P^2)}{u}=u-2x_P
\]
on \([0,u]\), and
\[
 \frac{(x_P+a-u)^2+h_P^2-((x_P+a)^2+h_P^2)}{u}=u-2x_P-2a
\]
on \([a,a+u]\). This reverses strict convexity of the H² squared-feed profile, since \(a>0\).

So all four stations cannot lie on the spine in the disjoint-loss case either. The retained possibility \(s=3\) in this case is only a necessary bound, not a witness.
The case split and folded-line exceptional assignment were independently reviewed. No fully matched eight-site table or global 26-wire exclusion is claimed.
