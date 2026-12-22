# Symmetric H² quartets and an automorphism obstruction for the two-line book branch

**Local theorem.** Let a noncollinear four-mark H² ambient table have a nontrivial metric automorphism and be exactly realizable by four points in a Euclidean plane. Its nontrivial metric automorphism group must be of order two. Its generator is a genuine reflection fixing exactly two labels and swapping the other two. Along the true hyperbolic fixed geodesic, the fixed labels strictly straddle the perpendicular foot of the swapped labels; in the matching Euclidean chart the corresponding fixed labels lie strictly on the same side of that foot. In particular an H² noncollinear quartet with a free two-pair involution cannot be Euclidean planar. Only necessity is claimed.

## 1. No free two-pair involution: both target and both planar types

Any distance-table automorphism extends to a true H² isometry, because three noncollinear hyperboloid vectors determine a time-oriented Lorentz isometry by their exact Gram. If a planar realization exists it similarly extends to a true Euclidean plane isometry by the matching affine Gram. An involution swapping two pairs is therefore a reflection or half-turn in either geometry. Write the two actual swap distances as \(2h,2k\), \(h,k>0\). In a reflection model these fix the absolute normal offsets of the two pairs as \(h,k\); in a half-turn model they fix the two center radii as \(h,k\). This uses actual displacements of the swapped labels, not a parameter rescaling.

Write \(d_1,d_2\) for the two alternatives between labels of different involution orbits, as an unordered pair. In the H² half-turn model their directions from the center are not collinear (or all four labels would be collinear), so by strict hyperbolic hinge comparison and the strict triangle bounds,
\[
   d_1^2+d_2^2>2(h^2+k^2),\qquad
   |d_1^2-d_2^2|<4hk .
\tag{1}
\]
For a target reflection the two perpendicular feet on the fixed geodesic are distinct (otherwise all points lie on one perpendicular). With their separation \(\Delta>0\), the respective cosh distances are \(C-S,C+S\), where \(C=\cosh h\cosh k\cosh\Delta,\ S=\sinh h\sinh k\). Their distances are strictly greater than \(|h-k|\) and \(h+k\) respectively, giving the sum inequality. Their squared difference is \(F(C+S)-F(C-S)\) for \(F(x)=(\operatorname{arcosh}x)^2\); this is strictly decreasing in C because \(F'\) is strictly decreasing on \([1,\infty)\). At zero foot separation it equals \(4hk\), giving the other inequality. Meanwhile a Euclidean half-turn would make the squared sum exactly \(2(h^2+k^2)\), and a Euclidean reflection would make the absolute squared difference exactly \(4hk\). Either conflicts with (1).

## 2. Other orders and the necessary reflected-foot reversal

The faithful metric automorphism group acts on four labels. An order-four element would square to a free two-pair involution, just excluded. A genuine order-three isometry of H² acts as a rotation about the one fixed marked site, with three other points at common radius r and true mutual distance \(2\operatorname{arsinh}((\sqrt3/2)\sinh r)\). Its planar match would have to be an equilateral triangle of radius r about that fixed center, so have side \(\sqrt3 r\); strict concavity of \(\operatorname{arsinh}\) on the positive axis makes the hyperbolic side strictly larger. Thus only involutions fixing two marks and swapping two can occur. Two distinct such transpositions have a product of order three or are a free double transposition, both excluded. So a nontrivial group has order two. Its geometric isometry is necessarily a reflection, with the two fixed labels on the fixed axis, in both realizations.

Let \(h>0\) be half the true displacement of either swapped label, and let \(s\ge0\) denote the target distance of a fixed anchor to the true perpendicular foot of their reflection pair. Then its actual distance to either off-axis label is
\[
 R(s)=\operatorname{arcosh}(\cosh h\cosh s).
\]
The Euclidean reflection's height is also h, so its corresponding fixed-anchor distance to the Euclidean perpendicular foot is \(g(s)=\sqrt{R(s)^2-h^2}\). For \(s>0\), \(R(s)>h\) and
\[
 R'(s)^2=1-\frac{\sinh^2h}{\sinh^2R(s)},\qquad
 (g'(s))^2=\frac{R(s)^2R'(s)^2}{R(s)^2-h^2}>1,
\]
because \(\sinh R/R>\sinh h/h\) and \(R'>0\). Thus \(g(0)=0\), \(g(s)>s\) for \(s>0\), and every nonzero divided difference of g is strictly greater than one. If the target fixed anchors were on the same side of their foot (including one at the foot), their true distance would be their difference of positive unsigned distances, strictly smaller than **both** Euclidean options (difference or sum of g values). Hence the target anchors strictly straddle. If the Euclidean anchors straddled or one lay at the Euclidean foot, their Euclidean sum would be strictly larger than the true target sum. Therefore they both lie strictly on the same side in the Euclidean chart. This is a necessary orientation and not a claim that every such reversal occurs.

## 3. Consequence for the two-collinear-block branch

For an exact open four-double book H² table with two distinct collinear four-blocks, [intrinsic bilinear reconstruction](R191-two-collinear-four-blocks-intrinsic-bilinear-book-chart.md), §3, already proved that the only possible nontrivial metric automorphism would be an involution exchanging the two blocks (it would exchange the two actual labeled chart assignments). Its unique intrinsic consecutive-pair partition ensures this sends every page pair on one line to a page pair on the other line. The union of such a page and its image is a noncollinear H² quartet, since it has two sites on each of the two distinct lines. Its involution swaps two pairs freely, contradicting §1 after the actual two-page planar unfolding. Thus the intrinsic target metric automorphism group is **trivial** in this branch. The two possible labeled chart realizations in the exceptional bilinear test need not come from a target symmetry; their conditional existence is not contradicted or asserted by this result.


## 4. Complete finite classification of the reflected local quartet

Let a true H² reflection fix two labeled anchors and swap the other two, with \(h>0\) their actual half pair distance. If one fixed anchor is the true foot of the swapped pair, it is collinear with that pair and the other fixed anchor is off that perpendicular line; the strict collinear-triple comparison already rules out a planar fit. The preceding orientation test shows that the only remaining planar possibility has the two true fixed anchors on opposite sides of the foot, at true arclength distances \(t,T>0\) from it. Order them so \(t\le T\). In the planar comparison the two fixed anchors lie on the same side of the planar foot, with respective distances \(g(t),g(T)\) given in §2. Thus \(t=T\) is impossible (the two planar anchors would coincide); for \(t<T\) their true fixed-anchor distance \(t+T\) requires exactly
\[
                    g(T)-T=g(t)+t.
\tag{4}
\]

This gives a complete finite parameter threshold. Let \(w(s)=g(s)-s\). We already proved \(g'(s)>1\) for all \(s>0\), so \(w(0)=0\) and \(w\) is strictly increasing. Since \(R(s)=s+\log\cosh h+O(e^{-2s})\) by the exact cosh formula and \(g(s)-R(s)=-h^2/(R(s)+g(s))\to0\), one has \(w(s)\to\log\cosh h\) as \(s\to\infty\). Its range on positive s is therefore exactly \((0,\log\cosh h)\), not including the upper endpoint. There is a unique \(t_*(h)>0\) with \(g(t_*)+t_*=\log\cosh h\), since \(g(t)+t\) is continuous strictly increasing from zero to infinity. Thus (4) has a unique finite solution T **if and only if** \(0<t<t_*(h)\). That solution automatically satisfies \(T>t\) because its right side exceeds \(w(t)\) by \(2t\). At equality of the threshold there is no finite far anchor.

Conversely, for any such \(h,t,T\) place the actual Euclidean coordinates of the swapped two labels at \((0,\pm h)\), and the two anchors at \((g(t),0),(g(T),0)\). Their within-anchor distance is \(g(T)-g(t)=T+t\) by (4); their four mixed hypotenuses and their swap distance \(2h\) are exact by the definition of g. These four distinct sites form a genuine two-page book placement: use any vertical spine \(x=\xi\) with \(0<\xi<g(t)\), keeping the anchors in one open half-plane and the swapped pair in the other. The actual Euclidean two-page unfold is exactly the coordinate chart just given. The proof classifies the reflected local quartet only, without imposing symmetry on other sites of an extension or claiming a four-double construction.
