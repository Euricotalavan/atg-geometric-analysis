# R175. Width and price gates for stitching translated collapsing bands

This note supplies a metric obstruction at the curvature scale and a separate conditional full-price criterion. It does not exclude reselecting one common spectral host. In particular, a full-price selector need not factor its new mixed paths through the seam tested here.

## 1. Actual common rail and separator

Let \(I\) be one actual closed geodesic segment or line in a CAT(0) host, with arclength coordinate \(u\). Let \(x,y\) be two marks supplied by two modules with feet \(U,V\in I\), \(L=|u-v|\), and perpendicular hyperbolic profiles
\[
 d(x,Z)=h(r,|z-u|),\qquad d(y,Z)=h(s,|z-v|)\quad(Z\in I),
 \qquad h(r,t)=\operatorname{acosh}(\cosh r\cosh t).
\]
One signed centered band of R174 gives each such profile on its own rail. The hypothesis here is that the two complete required profiles are present on the **same** rail in the putative host. A capped common rail containing both feet suffices. Let \(K\) be an actual cross-module separator in the sense
\[
 d(x,y)=\inf_{p\in K}\bigl(d(x,p)+d(p,y)\bigr),\qquad
 d(p,I)\le w \quad(p\in K).
 \tag{1}
\]
An actual crossing point of the \(x\)-\(y\) geodesic in the collar suffices instead of (1). One can also use a path length exceeding \(d(x,y)\) by at most \(\varepsilon\), provided there is such a crossing: add \(\varepsilon\) to the distance side of the forthcoming necessary inequalities. Neither metric glue nor spectral glue is assumed to provide (1) automatically.

Use the ordinary Fermi coordinates in the target hyperbolic plane around \(I\). The two distances for transverse tips at their respective heights on the same or opposite sides are
\[
 \cosh D_{\rm same/opp}
   =\cosh r\cosh s\cosh L\mp\sinh r\sinh s.
 \tag{2}
\]
For example, this follows from the hyperboloid parametrization
\((\cosh r\cosh u,\cosh r\sinh u,\pm\sinh r)\).
For any \(p\) in (1), project onto the actual rail, \(q=\pi_I(p)\). By the triangle inequality in the modules,
\[
 d(x,p)+d(p,y)\ge h(r,|q-u|)+h(s,|q-v|)-2w\ge D_{\rm opp}-2w.
 \tag{3}
\]
The second inequality is the triangle inequality via the rail point in the opposite-side hyperbolic model. For the full rail the infimum in that model equals \(D_{\rm opp}\), because the opposite-side hyperbolic chord crosses it. Thus a same-side target incurs the necessary width \(2w\ge D_{\rm opp}-D_{\rm same}\) if exact. For equal feet this means \(w\ge\min(r,s)\); distinct positive fixed \(L\) gives \(D_{\rm opp}-D_{\rm same}=2rs/\sinh L+O_L((r+s)^4)\). A common price on the rail alone does not remove this metric gate.

## 2. A chart-free stronger squared bound

In every CAT(0) space, for four points \(A,B,C,D\), the elementary quadrilateral estimate is
\[
 \big|d(A,D)^2+d(B,C)^2-d(A,C)^2-d(B,D)^2\big|
 \le 2d(A,B)d(C,D).
 \tag{4}
\]
For completeness, the CN midpoint bound on the midpoint of either diagonal, followed by the squared triangle inequality through that midpoint, gives “sum of diagonal squares at most sum of side squares”. Applying this to the two orders gives the weaker right side \(d(A,B)^2+d(C,D)^2\) in (4). Subdivide \(AB,CD\) into \(m,n\) constant-speed equal pieces respectively. The alternating squared expression telescopes over the \(mn\) pairs of subarcs. This gives the bound \((n/m)d(A,B)^2+(m/n)d(C,D)^2\); take ratios \(n/m\to d(C,D)/d(A,B)\). Zero lengths make the alternating expression zero.

Write \(\nu=d(p,q)\). The projection inequality \(d(U,p)^2\ge d(U,q)^2+\nu^2\) follows by applying the squared CAT(0) segment inequality on \([q,U]\), using minimality of \(q\), and sending the fraction from \(q\) down to zero. Apply (4) to \(x,U,p,q\). Since \(d(x,U)=r\),
\[
 d(x,p)^2\ge d(x,q)^2-2r\nu+\nu^2
 \ge |q-u|^2+(r-\nu)^2.
 \tag{5}
\]
For the last inequality \(h(r,t)^2\ge r^2+t^2\): the hyperbolic right triangle obeys the same CAT(0) projection inequality, or one may differentiate the hyperbolic cosine law. The analogous estimate holds for \(y,V\). Use the Euclidean triangle inequality on the two nonnegative vectors with longitudinal coordinates \(|q-u|,|q-v|\) and transverse coordinates \((r-w)_+,(s-w)_+\), then use (1):
\[
 d(x,y)^2\ \ge\ L^2+\big((r-w)_++(s-w)_+\big)^2.
 \tag{6}
\]
Thus a separator on the rail cannot assemble two different positive radii on the same positive axis, with a common foot: the distance is at least \(r+s\), not \(|r-s|\). With a collar, exact target compatibility requires \(w\ge\min(r,s)\), consistent with (3). For noisy local profiles, (5) remains true with the corresponding lower error term in the known squared profile, provided the two actual \(d(x,U)=r,d(y,V)=s\) are kept. Missing more of the rail than its common closed cap cannot be repaired using nonshared representatives.

There is also a simple uniform diagonal-mesh consequence. For equal \(r=s\), two target tips on the same hypercycle have \(D_{\rm same}\le L\cosh r\): the hyperboloid curve at fixed transverse coordinate has speed \(\cosh r\) per unit rail arclength. Thus any assembly within \(\varepsilon\) above that target satisfies
\[
 2(r-w)_+\le
 \sqrt{L^2\sinh^2r+2L\cosh r\,\varepsilon+\varepsilon^2}.
 \tag{6b}
\]
In particular exact adjoining translates require \(w/r\ge1-(L/2)(\sinh r/r)\). As \(r,L\downarrow0\), \(w/r\) must have liminf at least one, also for errors \(\varepsilon=o(r)\) and \(L\varepsilon=o(r^2)\) (which includes \(\varepsilon=o(Lr^2)\)). Thus a finer mesh of nearby feet does not reduce the *relative* collar width needed for such joint approximants. This conclusion does not use the fixed-positive-\(L\) expansion below or interchange its limits.

For actual finite radii the same proof gives the stronger scalar gate
\[
 d(x,y)\ge
 \min_{\substack{0\le \nu\le w\\0\le t\le L}}
 \left(\sqrt{h(r,t)^2-2r\nu+\nu^2}
      +\sqrt{h(s,L-t)^2-2s\nu+\nu^2}\right).
 \tag{6a}
\]
A projection exterior to the two feet only increases one or both longitudinal terms relative to the corresponding endpoint of \([0,L]\); the radicals increase with each longitudinal argument. If \(w\le\min(r,s)\), both terms decrease with \(\nu\) and the minimum can be taken at \(\nu=w\), leaving one scalar variable. These are necessary tests requiring only true metric inputs; passing them supplies no route or price.

## 3. Curvature-scale width for every fixed positive foot gap

Now take equal heights \(r=s\downarrow0\) and a fixed \(L>0\) (or \(L\) tending to this limit; the formulas then use the actual gap in the leading term). Suppose
\[
 d(x,y)\le D_{\rm same}+o(r^2).
 \tag{7}
\]
If (1) uses an infimum, choose \(p\) with routed length at most \(d(x,y)+r^3\). The argument also tolerates a path-passage additive \(o(r^2)\). Expansion of (2), uniformly on fixed compact positive gaps, gives
\[
 D_{\rm same}=L+\tanh(L/2)r^2+O_L(r^4).
 \tag{8}
\]
Along any subsequence with \(w/r\to\kappa<1\), choose a fixed \(\kappa_0\in(\kappa,1)\) bounding \(w/r\). The two \(q\)-to-foot distances \(t_1,t_2\) satisfy \(t_1+t_2\ge L\). By (5) and the bound on routed length, for each of them
\[
 \sqrt{t_i^2+(1-\kappa_0)^2r^2}-t_i\le 2r^2
\]
for small enough \(r\). Multiply by its conjugate. Since \(\sqrt{t_i^2+(1-\kappa_0)^2r^2}+t_i\le2t_i+(1-\kappa_0)r\), both \(t_i\) are bounded away from zero. Also \(t_1+t_2-L\le2r^2\). A projection outside the two feet would have \(t_1+t_2-L=2\min(t_1,t_2)\), so \(q\) lies strictly between the feet eventually. Both \(t_i\) are in a fixed compact subinterval of \((0,L)\).

For \(t\) in that subinterval,
\[
 h(r,t)^2=t^2+t\coth(t)r^2+O_L(r^4).
\]
The stronger first step of (5), with \(\nu/r\le w/r<1\), subtracts at most \((2w/r-(w/r)^2)r^2\). Taking square roots and an accumulation point \(t\in(0,L)\) of \(t_1\) gives the necessary condition
\[
 \tanh(L/2)\ \ge\
 \frac{\coth t+\coth(L-t)}2
 -(\kappa-\kappa^2/2)\left(\frac1t+\frac1{L-t}\right).
 \tag{9}
\]
Consequently the right-hand side minimized over \(0<t<L\) is a scale-sensitive test for any proposed relative collar width \(\kappa\). It diverges at the endpoints for \(\kappa<1\). At \(\kappa=0\), its minimum is \(\coth(L/2)\) by strict convexity of \(\coth\) on positive arguments. The coefficient gap to (8) equals \(2/\sinh L\). In particular no \(o(r)\) collar can capture the second-order same-side curvature data, even though the whole transverse arm collapses.

The functional gate can in fact be optimized exactly. Rewrite (9) as
\[
 2\kappa-\kappa^2\ \ge\ F_L(t):=
 \frac{\coth t+\coth(L-t)-2\tanh(L/2)}{1/t+1/(L-t)}.
\]
With \(a=L/2,\ z=t-a\), addition formulas give
\[
 F_L(a+z)=\frac{\tanh a}{a}\,
       \frac{(a^2-z^2)\cosh^2z}{\sinh^2a-\sinh^2z}
 \ \ge\ F_L(a)=\frac{L}{\sinh L}.
\]
For \(0<|z|<a\) the inequality, after positive cross multiplication, is exactly
\(z^2+(z/\sinh z)^2\le a^2+(a/\sinh a)^2\).
This holds strictly because \(u\coth u\) is strictly increasing for \(u>0\). Thus the explicit necessary width is
\[
 \boxed{\displaystyle
 \liminf_{r\downarrow0}\frac wr\ \ge\
 1-\sqrt{1-\frac L{\sinh L}}\;>0.}
 \tag{10}
\]
If the liminf is at least one there is nothing to prove; otherwise use a subsequence to that liminf in (9). This is the exact optimum of the necessary gate, not an assertion of a geometry attaining equality. It tends to one as \(L\to0^+\), agreeing with the exact coincident-foot obstruction. Equations (7)–(10) remain valid with uniformly \(o(r^2)\) squared errors in the local mixed profiles if the feet, actual radii and common rail remain exact: first retain the lower transverse coefficient \((1-\kappa_0)/\sqrt2\) to force the projection interior, then use the compact positive-gap Taylor expansion.

## 4. What a nonpoint assembly would still require

A metric passage condition can be stated positively, without calling it spectral glue. Suppose the actual metric assembly has the infimum law (1) for every cross-module pair. In a comparison target metric, assign each seam point \(p\) a **single** point \(\bar p\) (same from both pieces), and assign each endpoint its target mark. If both source-to-seam distances differ by at most \(e\) from the corresponding target distances, the triangle inequality gives a mixed lower bound target minus \(2e\). If for every desired pair some \(\bar p\) lies within \(\eta\) of its target geodesic, the upper bound is target plus \(2e+2\eta\). Hence curvature-order accuracy here demands both actual two-sided feed control and sufficiently accurate geodesic passage, not an arbitrary matching of pairwise blocks. A thin rail separator fails (9) independently of whether an algebraic gluing operation is even available.

For pricing, a legitimate but separate sufficient mechanism is the canonical hull on fixed full-price anchors (R164 and [Zhou, Thm. 3.15](https://arxiv.org/pdf/2611.38525v3#page=55)). Register the same finite anchor labels, over the same field and in the same physical units. In the two charts require equality of every anchored tensor price, not just the edge lengths. If each already-witnessed mark belongs to the canonical convex hull of the anchors with its actual identification (for example via specified true segment fractions), then both full prices restrict to the same priced hull, so one price preserves all **witnessed** module rows. Any cross row not witnessed in either chart still needs proof in that hull. This does not assemble outside marks. Equality can be replaced by cofinal matching on every finite list of anchor tensor tests, with bounded full anchor scales and the R164 compactness/uniqueness argument. This only applies to fixed, noncollapsed anchor data in a common unit; rescaling different axes separately is not an allowed replacement.

For collapsing X radii, even absolute price matching can conceal the relevant metric order. Conditionally assume the two full prices agree on their common Y rail. For a fixed tensor whose remaining legs at transverse marks can all be transported to one or more common feet, the transportation estimate bounds the absolute difference between the original prices by the sum of the two transport costs, at most \(2r\sum_i\log_2 q_i\) if every such leg has dimension \(q_i\) and transverse length at most \(r\) in both. Group factors at their feeds rather than contracting them. This yields pointwise agreement of the **collapsed** prices, not agreement of second-order transverse data. Indeed the exact R174 profile already registers
\[
 h(r,t)^2-t^2=(t\coth t)r^2+O(r^4)
\]
uniformly in a bounded cap, with coefficient \(1\) at \(t=0\) by analytic continuation. A Euclidean profile has coefficient \(1\) throughout. With \(t>0\) fixed, a single physical dilation cannot keep both transverse \(r\) and longitudinal \(t\) finite and strictly positive as \(r\downarrow0\). With scale \(1/r\) and longitudinal sampling \(t=O(r)\), the rescaled profile instead tends to the Euclidean one. A limit that detects the displayed quadratic coefficient is not by itself a priced host (and no curvature rescaling of a character is asserted).

For the original perpendicular cross, modules with the same foot and aligned positive X rays must therefore share a seam reaching the smaller radius, or avoid a seam passage interpretation altogether. Translation along the common rail changes the target geometry to distinct-foot Fermi fibers; it cannot extend one fixed X geodesic. Translation along X makes the local perpendicular rails different, so a proof would need actual thicker common anchors or a newly selected joint character carrying mixed profiles. The present results neither rule out such a topology nor construct cofinal growing grids.