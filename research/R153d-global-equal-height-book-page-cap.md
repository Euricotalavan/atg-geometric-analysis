# R153d: a global page bound in one exact equal-height layer

Consider any finite labeled metric realized both in a literal Euclidean book and in the curvature −1 plane H². Fix h>0. We bound the number of distinct open book pages containing a mark of height exactly h, with no bound on the number available, longitude span or other marks. This neither bounds unrestricted book capacity N(m) nor treats arbitrary varying heights.

Put K=4h+log 2 and choose the explicit positive separation

    L = max { 2K+3, 2h, 3, 4K+2 log(384/h²) }.

Four marks at this common height in four distinct book pages cannot have all three successive longitude gaps at least L. In consequence, pick a strip width δ_0 for which the earlier [narrow-strip cap](R152d-robust-longitude-strip-page-caps.md) is valid, such as δ_0=(1/2)√(h tanh h). The number of distinct open pages represented at exactly h is at most

    12 max{1, ceil(L/δ_0)}.

If h>arccoth 7, the coefficient 12 can be replaced by 9 by taking δ_0 from the certified tall three-page strip gate. Other heights are not counted.

## 1. Polynomial mixed excess in the book

Let the ordered longitude gaps for labels A,B,C,D be a,b,c, each at least L. In the literal book, all these labels are on different pages, so the distance between marks differing by longitude t is f(t)=√(t²+4h²). The mixed four-distance excess is

    E = d(A,C)+d(B,D)−d(A,D)−d(B,C)
      = −∫_0^a ∫_0^c f''(b+u+v) dv du.

Here f''(t)=4h²/(t²+4h²)^(3/2)>0. In the subrectangle 0≤u,v≤L, we have b+u+v≤3b and 2h≤b; therefore f''≥4h²/(10^(3/2)b³)>h²/(8b³). The book excess always satisfies

    |E| > h² L²/(8 b³).

The use of a subrectangle avoids any upper bound or relative ratio on a,c or total longitude span.

## 2. Bound the Fermi altitudes and locate the projections

In an exact H² realization use the line from A to D and signed arclength s, with s_A=0, s_D=d(A,D)=T. Let r_i denote absolute Fermi altitude. For either middle mark i, the triangle excess d(A,i)+d(i,D)−T is at most 4h: in the book f(t)≤t+2h and f(t)≥t. Exact hyperbolic right triangles give cosh d(A,i)=cosh r_i cosh s_i and cosh d(D,i)=cosh r_i cosh(T−s_i). For β_i=log cosh r_i one has d(A,i)≥|s_i|+β_i and d(D,i)≥|T−s_i|+β_i, since cosh(|s|+log C)≤C cosh |s| for C≥1. Thus 2β_i≤4h, and r_i≤2h+log 2 using cosh r_i≥e^{r_i}/2.

Let x_i denote the original longitude and Δ_i=x_i−x_A. For B,C, the distance difference to its foot is at most r_i by the triangle inequality. In particular

    ||s_i|−Δ_i| ≤ K,    ||T−s_i|−(x_D−x_i)| ≤ K,

using f(t)−t∈[0,2h] and K=4h+log 2. This excludes **exterior** projections: if s_i≤0, then |T−s_i|=T+|s_i|, whose lower estimate is (x_D−x_A)+Δ_i−K while its upper estimate is x_D−x_i+K, so Δ_i≤K. But Δ_i≥a≥L>K. Similarly s_i≥T would force x_D−x_i≤K, against c≥L>K. Thus each middle projection is interior and |s_i−Δ_i|≤K. The two endpoints satisfy the same estimate (at D, |T−(x_D−x_A)|≤2h). In each of the four distances appearing in E, the later longitude label has Fermi projection at least b−2K≥3 beyond the earlier one, so the relevant projection orders are unambiguous.

## 3. Exponentially small mixed excess in H²

For any such ordered pair let S=s_j−s_i≥3 and B=β_i+β_j. The exact Fermi distance formula in the hyperboloid reads

    cosh d(i,j)=e^B (cosh S−η),   |η|≤1,

where η is the product of the signed hyperbolic tangents of their altitudes. Set z=cosh d(i,j), z'=cosh(S+B). Both are at least e^(S+B)/4, since cosh S−1≥e^S/4 for S≥3. Moreover

    |z−z'| ≤ e^B + (e^B−e^(-B))e^(−S)/2 ≤ (3/2)e^B.

The derivative of arcosh is at most 2/z on z≥2, so the mean value theorem gives

    |d(i,j)−(S+B)| ≤12e^(−S).

In E the four linear projection differences and the four additive β contributions cancel, leaving |E|≤48 e^(2K−b). To compare this with the book lower bound, b³e^(−b) decreases for b≥3, and L e^(−L/2)<1 for positive L (its maximum is 2/e). The choice L≥4K+2 log(384/h²) therefore gives

    b³ e^(−b) ≤ L³ e^(−L) < h² L² e^(−2K)/384.

Hence |E|<h²L²/(8b³) in H², contradicting the book result. This holds for all b≥L, including arbitrarily wide middle gaps.

## 4. Count represented pages

Choose one arbitrary height-h representative on every page counted. Sort the representatives by longitude and greedily start a half-open interval [x,x+L) at the leftmost still unassigned mark. Its next start is at least L to the right. A fourth start would give four distinct-page representatives with successive gaps at least L, excluded above. Thus at most three intervals of length L suffice. Divide each into max{1,ceil(L/δ_0)} intervals of width at most δ_0 and apply the previous narrow-strip cap (at most four distinct pages at height at least h). In the tall case choose instead a width where that earlier cap is three. The bounds count represented pages, not the number of marks allowed in any one page.
