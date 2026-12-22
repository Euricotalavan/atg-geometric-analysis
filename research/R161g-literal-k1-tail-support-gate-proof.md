# R161g: a scoped first-bank cutoff gate for the literal R160/R147 attachment

Keep the **physical** R160 literal first-bank central contacts through \(t=.2\) and the literal R147c auxiliary half-radius first-bank tail. In this separated frozen first-bank attachment the joint central/tail supporting-line criterion has a unique cutoff in \((5.75,5.8)\). In particular the physical \(F_1\) tail contact at \(t=5.75\) cannot share one supported first controller with the old R160 center endpoint. The directed \(5.8\) result and the monotonic threshold concern \(K_1\) alone. They are not an upper bound on an all-bank tail cutoff, and do not assert any joint price on the missing Y interval.

## Endpoint principle

Use signed height coordinates, so the relevant graph at any bank is convex and its contacts lie above their supporting tangents. Let \(a\) be the rightmost actual central contact for that bank, with ordinate \(f(a)>0\) and slope \(f'(a)<0\). Let \(m>a\) be the leftmost actual retained tail contact, on a genuine convex tail graph \(g\). Both are contact points of required routes; an unused auxiliary mark is not an allowed substitute. The two families support each other exactly when
\[
 A(m)=g(m)-f(a)-f'(a)(m-a)\ge0,\qquad
 B(m)=f(a)-g(m)+g'(m)(m-a)\ge0.
\]
Necessity uses the two actual endpoints. For sufficiency, adding the two inequalities gives \(g'(m)\ge f'(a)\). At every tail abscissa \(x\ge m\), the old rightmost tangent dominates earlier old tangents, and \(g(x)\) stays above the tangent at \(m\), which stays above the old rightmost tangent by the two endpoint comparisons and slope order. At every old abscissa \(x\le a\), the tail tangent at \(m\) dominates all later tail tangents, but is below the old rightmost tangent; that tangent lies below \(f(x)\). This proves both directions for all actual endpoints and all actual supported rays. It does not require filling the empty x-gap.

Here \(B'(m)=(m-a)g''(m)>0\) if the tail is strictly convex; \(A'(m)=g'(m)-f'(a)\) is increasing, and no pair of inequalities can hold before this derivative becomes nonnegative. Provided all later actual rays are advancing on the same known tail graph, the bank's leftmost retained abscissa for cutoff \(T\) is \(\min_j x_{ij}(T)\), over all relevant actual rays. Replacing a true continuation by an asymptotic ordinate is not an exact root test.

## Literal \(K_1\) calculation

The R160 central increasing-\(x\) certificate and the strict monotonicity in \(\tanh j\) of the true first-line intersections show that the rightmost central contact is \(F_4\) at \(t=.2\), with
\[
 a=.198682669099467\ldots,\quad
 f(a)=.006538559173416\ldots,\quad f'(a)=-.157556715655632\ldots .
\]
The outward replay independently regenerates this contact from the literal first cubic and its actual \(F_4\) line, with positive transverse derivative.

For the late \(K_1\) graph use the same auxiliary profile \(p_{1/2}(s)\) as R147c. The exact one-source convex seam theorem gives strictly increasing horizontal abscissa and strictly convex positive \(g\) on \(x\ge0\). For every \(t>0\), at \(p_{1/2,x}(t)<t\) its ordinate is \(\kappa_{1/2}(t)(t-p_{1/2,x}(t))\), strictly below the \(F_j\) incidence line \(\kappa_j(t)(t-x)\) for \(j=1,2,3,4\). At \(x=t\) its positive ordinate is above that line. A strictly convex graph-minus-line residual has exactly one increasing zero between these two points (and a positive derivative there from the secant to the negative point). This is the actual forward inward first contact; its support excludes all earlier points on the oriented incident ray. It lies farther right as \(\kappa_j\) increases, so \(F_1\) is the actual first-bank leftmost contact at every t. Finally the first hit \(x_j(t)\) satisfies
\[
 t-x_j < R_{\rm aux}(t)H'_{\rm aux}(t)
       <\tanh(H_{\rm aux}(t))H'_{\rm aux}(t)=\tanh t
\]
using the exact arm bound in the one-source seam, and hence implicit differentiation yields \(x_j'>0\). These physical tail abscissae tend to infinity.

The directed Q36 checker atg-r161-literal-k1-tail-support-gate-q36.mjs brackets the real \(F_1\) hit and evaluates both supporting directions:
\[
\begin{array}{c|c|c}
 t& A(x_1(t))& B(x_1(t))\\\hline
 5.75 & >.83448 & (-.000180811154585,-.000180811153367)\\
 5.8  & >.84230 & (.000093239559872,.000093239561038)
\end{array}
\]
The normal and incidence are strictly positive in the required orientation. Throughout and after this region \(m\ge x_1(5.75)>5.5298\), which is already far right of the old central tangent's horizontal intercept (<.241), so \(A(m)>0\) by \(g(m)>0\). Monotonicity of \(B\) proves the unique first-bank threshold in the displayed bracket. An elementary floating root estimate near \(5.78276343\) is a diagnostic only; the proof certifies the bracket. If \(T<5.75\), the fixed target tail would still have to retain the failed \(5.75\) guard; if \(T\) is in the bracket but below the unique root, its own left guard fails.

The argument does not constrain retuned central/tail geometries, other prescribed first-bank tails, or abstract metrics without retaining the named physical supports. Later banks need their own honest first hits, supports and simultaneous finite-price selection; neither they nor the all-bank tail cutoff follow from this single-bank threshold.

Replay: `node code/atg-r161-literal-k1-tail-support-gate-q36.mjs`. The exact supporting directions, physical root ordering and cutoff bracket were independently checked.
