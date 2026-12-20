# R55: Exact spectral seven-point restrictions at every radius

The two seven-point realizations of [R51](R51-two-exact-seven-point-restrictions.md) extend to every \(r>0\). Each consists of the center, the four outer marks at radius \(2r\), and the two inner marks on one selected axis at radius \(r\). The two realizations have the same physical full diagonal price \(2h_{22}(r)\). This is an exact constructive result for each restriction, not a joint nine-point realization.

Let \(h(s,t)=\operatorname{arcosh}(\cosh s\cosh t)\) be the hyperbolic distance between marks on perpendicular rays. Let
\[
g(s,b)=s+b-\sqrt{s^2+b^2}
\]
be the corresponding Euclidean distance deficit relative to routing through the center. Fix the outer radius \(T=2r\) and define the hyperbolic deficit \(E(s)=s+T-h(s,T)\). We have \(E(0)=0\) and for \(s>0\),
\[
E'(s)=1-\frac{\sinh s}{\sqrt{\sinh^2s+\tanh^2 T}}
     =\frac{\partial}{\partial s}g(s,b(s)),
\qquad b(s)=\tanh T\,\frac{s}{\sinh s}.
\]
The function \(b(s)\) is strictly decreasing and lies between 0 and \(T\). For fixed positive \(s\), \(g_s(s,b)=1-s/\sqrt{s^2+b^2}\) is strictly increasing in \(b\). Integrating the derivative comparison therefore gives \(0<E(r)<g(r,T)\). There is a unique \(U\in(0,T)\) with \(g(r,U)=E(r)\), since \(g(r,b)\) increases strictly with \(b\).

In fact \(U>b(r)\). Otherwise \(b(s)>U\) for \(0<s<r\) and integrating the strict derivative inequality would give \(E(r)>g(r,U)\). For \(s\ge r\) we then have \(E'(s)<g_s(s,U)\). Since \(E'(s)>0\), this proves
\[
g(r,U)=E(r)<E(T)<g(T,U).
\]
As \(g(s,U)\) is strictly increasing in \(s\), there is a unique \(V\in(r,T)\) with \(g(V,U)=E(T)\).

Build a Euclidean diamond with axial caps \(V,U\). Append a segment of length \(T-V\) to each long-axis tip and one of length \(T-U\) to each other tip. This is a genuine spectral construction by Euclidean realization and [Grenfell's one-point gluing theorem](https://hexagonmath.org/pdf/2612.03435v1#page=21), applied repeatedly. The opposite terminal distances are \(2T\). Each adjacent terminal distance is \(2T-g(V,U)=h(T,T)\). The center is the common midpoint of the axes. The retained radius-\(r\) marks on the long axis lie in the core because \(V>r\), and their mixed distances to the other-axis terminals are \(r+T-g(r,U)=h(r,T)\). All other retained distances follow from the axial positions. The four-outer full diagonal price is half the core perimeter plus the four tail lengths, namely \(2h(T,T)\); adding the retained center and inner marks preserves it because they lie in the convex hull of the four outer marks ([Zhou, Lemma 3.18](https://arxiv.org/html/2611.38525v3)). Swapping axes gives the other seven-label realization.

Equivalently, in normalized units \(J=h(r,2r)/r,\ H=h(2r,2r)/r,\ K=4-H\), the caps are
\[
u=U/r=\frac{1-(J-2)^2}{2(J-2)},\qquad
v=V/r=K+\frac{K^2}{2(u-K)}.
\]
These satisfy \(0<u<2,\ K<u,\ 1<v<2\) without a numerical radius range. The short-axis cap need not be below 1; there are no retained inner marks on that axis.

**Arbitrary inner radius.** The same construction works for any inner radius \(0<a<T\), not only \(a=T/2\). First match \(g(a,U)=E(a)\) with \(0<U<T\). The same derivative comparison gives \(E(a)<E(T)<g(T,U)\), so the long cap \(V\) lies strictly between \(a\) and \(T\). The seven-label construction and its physical scale \(2h(T,T)\) are unchanged.

## Their full overlap prices differ at every radius

The two anchors cannot be glued while retaining their complete overlap price systems. This holds even for arbitrary \(0<a<T\). To see this, first \(U<\tanh T\), by comparing the integral for \(E(a)\) to \(g(a,\tanh T)\). If \(F(T)=2T-h(T,T)\) and \(C=\cosh T\), then
\[
C^2F'(T)=\frac{2}{\sqrt{1+C^{-2}}(\sqrt{1+C^{-2}}+1)}>2-\sqrt2
\]
for \(T>0\). Integration gives \(E(T)=F(T)>(2-\sqrt2)\tanh T>g(U,U)\); since \(E(T)=g(V,U)\), this proves \(V>U\).

Use the same three-wire star as R51, to outer terminals \(X_+,Y_+,Y_-\), with the other's outer slot scalar. The minimizing auxiliary site is in the core (moving in along a tail does not increase the sum) and can be put on the positive horizontal axis by reflection and convexity. For horizontal cap \(A\) and vertical cap \(B\) the distance sum there is \(3T-2B-x+2\sqrt{x^2+B^2}\) for \(0\le x\le A\). In the \(X\)-long chart the optimum is interior and has value \(D_1=3T-(2-\sqrt3)U\). For the axis-swapped chart it is \(D_2=3T-(2-\sqrt3)V<D_1\) if \(V/\sqrt3\le U\). Otherwise the optimum is at the attachment point and \(D_2=3T+U-2E(T)\). In this latter case
\[
 D_1-D_2=2E(T)-(3-\sqrt3)U
        >(3\sqrt3-5)U>0,
\]
using \(E(T)=g(U,V)>g(U,\sqrt3 U)=(\sqrt3-1)U\). By Zhou's graph-location theorem these are the physical assisted prices for the same outer experiment on the two charts, and the common scale is \(2h(T,T)\). Thus the full outer price systems differ at every radius despite their identical shared-label prices on the overlap (the half-perimeter and tail argument of R51 applies unchanged).

Nor can either chosen anchor be completed just by marking the missing two inner points along its own short axis. The inner–inner cross distance here would be \(\sqrt2 a\) when \(U\ge a\), or \(h(a,T)-T+a\) when \(U<a\). Both are strictly smaller than \(h(a,a)\), by the hyperbolic comparison with the Euclidean right-angle distance and the strict triangle inequality along the other ray, respectively. A different spectral anchor is not excluded.

This extends the exact positive local controls to all \(r>0\). In particular, any wire-only additive exclusion at their common scale that omits one entire inner axis still has an exact spectral countercontrol at every radius. It separates these two full overlap price systems without excluding other possible anchors, and does not establish any eight- or nine-point spectrum. The derivative proof was independently checked; this note is not a Lean formalization.
