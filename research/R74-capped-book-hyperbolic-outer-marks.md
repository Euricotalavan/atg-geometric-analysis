# R74: Adding an exact outer diameter to the four inner hyperbolic marks

Fix \(0<a<T\). In the nine-mark hyperbolic cross of [R69](R69-polyhedral-hyperbolic-cross.md), keep the center, all four inner marks, and both outer marks on **one** axis. This seven-mark restriction has an exact spectral realization over every field. We give a capped four-page model over the fields of [R70](R70-four-page-book-spectrum.md), and a Euclidean-core construction over every field. It is a different seven-mark restriction from R55, which retained all four outer marks and just one inner diameter. Here both inner diameters remain intact.

Write \(H(s,t)=\operatorname{arcosh}(\cosh s\cosh t)\), \(L=H(a,a)\), \(J=H(a,T)\), \(U=H(T,T)\), and
\[
 \kappa=\frac{L^2}{2a^2}-1\in(0,1).
\]
In an actual R70 four-page book use two pages for a vertical diameter, and two other pages for a diameter with height speed \(\kappa\) and spine speed \(\sqrt{1-\kappa^2}\), oriented with opposite spine signs. Mixed distances in this core are
\[
 C(s,t)=\sqrt{s^2+t^2+2\kappa st}.
\]
Each diameter is a genuine line within its two unfolded pages. All four inner mixed distances are \(C(a,a)=L\).

## How far to follow the book before leaving it

On each sign of a chosen axis, attach a segment at core radius \(v\), continuing outward to total distance \(T\). Its length is \(T-v\). Point-glue the two segments separately to the genuine book (using a compact R70 book of radius at least \(\sqrt2T\)); [Grenfell's point-gluing theorem 10.1](https://hexagonmath.org/pdf/2612.03435v1#page=21) preserves the existing full prices. The mixed distance from a new outer endpoint to either opposite-axis inner point is
\[
 M(v)=T-v+C(v,a).
\]
For \(v\in[a,T]\), \(M\) is strictly decreasing, because \((v+\kappa a)^2<C(v,a)^2\).

At \(v=a\), \(M(a)=T-a+H(a,a)>H(a,T)\) since \(0<\partial_tH(a,t)<1\) for \(t>0\). At \(v=T\) the other strict inequality holds. Indeed, with \(h(t)=H(a,t)\) put \(F(t)=h(t)^2-a^2-t^2\). Then \(F(0)=0\), and differentiation of \(\cosh h=\cosh a\cosh t\) yields
\[
 F''(t)=2\frac{\sinh^2 a}{\sinh^2 h(t)}
                  \left(h(t)\coth h(t)-1\right)>0.
\]
Thus \(F(T)/T>F(a)/a=2\kappa a\), so \(H(a,T)>C(a,T)\). There is a unique \(v\in(a,T)\) with \(M(v)=J\). The two added outer marks have the exact opposite and same-axis distances, because their paths in the attached segments and the core line just add along the axis. This proves the seven-mark result with one coherent spectral price system.

## A Euclidean-core realization over every field

There is also a construction that does not use the four-page book. Take a Euclidean orthogonal core, with the chosen axis running to radius \(u\ge a\) and the other axis running to radius \(t<a\). Attach independent collinear tails of lengths \(T-u\) to the first axis and \(a-t\) to the second, at each of their two signs. The four inner points on both axes are retained, the second pair on its tails. In the Euclidean-core geometry the mixed deficit, measured from the sum of the two prescribed radial lengths, is
\[
 G(s,b)=s+b-\sqrt{s^2+b^2}
\]
when the two core distances are \(s,b\). The required deficits are \(E(s)=s+a-H(s,a)\) at \(s=a\) and \(s=T\).

First select \(t\in(0,a)\) with \(G(a,t)=E(a)\): the left side increases from 0 and \(0<E(a)<G(a,a)\). To choose \(u\), differentiate:
\[
 E'(s)=\partial_s G(s,b(s)),\qquad
 b(s)=\frac{s\tanh a}{\sinh s}.
\]
The positive function \(b(s)\) strictly decreases. Integrating up to \(a\) shows \(E(a)>G(a,b(a))\), so \(t>b(a)\). For \(s\ge a\) this yields \(b(s)<t\) and \(E'(s)<\partial_sG(s,t)\). Consequently \(G(a,t)=E(a)<E(T)<G(T,t)\). By continuity there is a unique \(u\in(a,T)\) with \(G(u,t)=E(T)\). These two equalities give the two target mixed distances; the axial distances are again retained. Use the genuine Euclidean core and point-glue its four segments by the same theorem. This second seven-mark construction works over every field because the Euclidean price and point-gluing results do.

## A nonconical all-nine approximation with 32 exact wires

Apply the same cap radius \(v\) to **all four** signed rays and attach four disjoint segments of length \(T-v\). Then the 20 axial distances, four inner–inner cross distances, and eight inner–outer cross distances are all exact, in the same priced space. The four remaining outer–outer cross distances are
\[
 P(v)=2(T-v)+C(v,v)=2T-(2-L/a)v .
\]
Unlike the constant-angle model of [R73](R73-centered-cone-minimax.md), this actual spectral space need not scale radially about \(O\).

For \(a=1,T=2\), solving \(M(v)=J\) gives
\[
 q=J-2,\qquad v_J=\frac{1-q^2}{2(q-\kappa)}\approx1.34069585.
\]
The [integer interval check](../experiments/check-r74-capped-book.mjs) certifies
\(0.005673 < P(v_J)-U < 0.005683\); in particular the 32-exact-wire model is not an exact nine-mark solution. This also excludes having one outer mark on each axis **within this capped-book family** at these radii, even if the cap radii for the two axes are chosen independently: each of their outer-to-inner mixed distances separately forces its cap to equal \(v_J\).

If instead the goal is to minimize maximum error inside the common-cap family at these two radii, both \(M(v)\) and \(P(v)\) are strictly decreasing. Let \(v_U\) solve \(P(v_U)=U\). It lies in \((v_J,T)\): the gap above is positive, whereas \(P(T)=2L<U\) by [R73](R73-centered-cone-minimax.md). The unique solution of \(M(v)+P(v)=J+U\) in \((v_J,v_U)\) balances the two opposite-signed residuals and minimizes the maximum error. It retains the 20 axial and four inner–inner distances exactly. Numerically \(v\approx1.3493872\), with maximum error about \(0.00145065\); the implicit balancing equation, not the decimal, specifies the optimum. This is a different restricted optimum from the centered-cone bound, not a minimax theorem for arbitrary spectra. No Lean verification is claimed.

## Allowing inner cross-radii to move slightly gives error below 0.001

Keep the axial distances exact, but replace the four inner mixed lengths \(L\) by \(x=L+e\) by changing the core's coefficient to \(x^2/2-1\). For \(a=1,T=2\), use the equal cap \(v=(4-U-e)/(2-x)\). The signed equal-radius errors are then \(+e\) at both radii. Impose the remaining equation
\[
 2-v+\sqrt{(v-1)^2+vx^2}=J-e .
\]
The [integer bracket check](../experiments/check-r74-submillimeter-cap.mjs) gives opposite signs for the two sides' difference at \(e=0.0009627\) and \(0.0009629\), with \(1<v<2\) and \(0<x^2/2-1<1\) across that interval. Continuity gives a point with maximum error below \(0.001\), in the same genuinely priced geometry. This retains the 20 axial distances exactly. In fact the balanced error is optimal in the **common-cap, variable-inner** family. Let \(y\) be its outer–outer length, and write
\[
 v=\frac{4-y}{2-x},\qquad D=\sqrt{(v-1)^2+vx^2},\qquad F(x,y)=2-v+D .
\]
On the box \(|x-L|,|y-U|\le0.001\), the certified brackets above give \(\sqrt2<x<2\) and \(1<v<2\). For fixed \(x\), \(\partial_vD=(v+\kappa)/D<1\), so \(F_y>0\). Also \(D-v\le x-1\) since it decreases in \(v\) and \(D=x\) at \(v=1\). At fixed \(y\),
\[
 \frac{(2-x)D}{v}F_x = t_0-(D-v)>0,\qquad
 t_0=2x-x^2/2-1,
\]
because \(t_0-(x-1)=x(2-x)/2>0\). Thus for tolerance \(e\le0.001\) the greatest available mixed length is \(F(L+e,U+e)\). It increases strictly with \(e\), while \(J-e\) strictly decreases. The already bracketed balance is their unique intersection. Below it the mixed constraint fails, and at it all three constraints hold. This does not establish optimality among unequal cap radii or arbitrary spectra.

The same lower bound also holds in a slightly larger **centered-cone with independent terminal tails** model at these radii. Allow different cap radii for each ray and a different cone angle for each mixed sign pair. Require all axial distances to be exact and allow each tail to meet the core only at its own cap; the tails of different rays are disjoint. A cap at or below radius \(1\) would make a matching outer–inner wire exactly the corresponding inner–inner wire plus \(1\), forcing maximum error at least \((L+1-J)/2>0.03\). Thus in the only relevant regime \(e<0.001\), each cap is above \(1\). For a mixed pair with cap radii \(v_1,v_2\), coefficient \(\kappa=x^2/2-1\), and outer–outer length \(y\), the formula
\[
 4-v_1-v_2+\sqrt{v_1^2+v_2^2+2\kappa v_1v_2}
\]
is strictly decreasing in either cap. There is therefore an equal cap \(v\) between \(v_1\) and \(v_2\) with that same \(y\). The equal-cap mixed-radius length lies between the two original mixed-radius lengths by monotonicity of \(2-v+C(v,1)\). Balancing this one pair could not increase its maximum error, so the equal-cap lower bound already applies to it. The R70 construction attains that bound for all sign pairs simultaneously. Off-center cone cores and genuinely nonconical cores are not covered.
