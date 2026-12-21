# R145e: a two-anchor monotone obstruction, beyond four-tower configurations

This is intrinsic geometry. It neither determines $N(4)$ globally nor excludes arbitrary spectral realizations. It applies to any book folding relative to two same-page anchors, and more generally to the 1-Lipschitz two-anchor setting below.

## Exact two-anchor bound

Let $A,B$ be two distinct marks in $\mathbb H^2$ at distance $2r>0$. Suppose the marked metric admits a map into a Euclidean plane that is 1-Lipschitz and preserves the anchor pair and all marked distances to both anchors exactly. There can be at most **two** other marks equidistant to the two anchors. In particular this holds in any literal Euclidean book of any number of pages, for any two anchors in a common closed page: fold all other pages into the reflected half-plane of the chosen anchor page. Both anchor stars are preserved by the two-page unfolding formula, and folding is 1-Lipschitz since replacing an opposed-page height sum by a height difference never enlarges a distance. The statement includes other equidistant marks in the anchor page itself.

In hyperbolic space the equidistant marks lie on the perpendicular bisector. If a mark lies at signed axial distance $t$ from the base midpoint on that geodesic, its anchor distance is $R(v)=\operatorname{arcosh}(\cosh r\cosh v)$, $v=|t|$. In the Euclidean image it must lie on the Euclidean perpendicular bisector at unsigned radius
$$
 E_r(v)=\sqrt{R(v)^2-r^2}.
$$
For $v>0$, $R(v)>r$, and the hyperbolic cosine law gives $1-R'(v)^2=\sinh^2r/\sinh^2R(v)$. Thus
$$
 (E_r'(v))^2-1
 =\frac{r^2-R(v)^2\sinh^2r/\sinh^2R(v)}{R(v)^2-r^2}>0,
$$
because $x/\sinh x$ strictly decreases on $x>0$. Also $E'_r(v)>0$, so $E'_r(v)>1$ and $E_r(v)>v$, with $E_r(0)=0$.

If two non-midpoint marks occupy opposite Euclidean bisector rays, their image distance $E_r(v)+E_r(w)$ exceeds $v+w$, hence exceeds any of their possible hyperbolic distances. Thus all non-midpoint marks must lie on the same Euclidean ray. If two of them occupy the same signed hyperbolic bisector ray, their images have distance $|E_r(v)-E_r(w)|>|v-w|$, again impossible for a 1-Lipschitz map. Consequently at most one mark can lie on each of the two H rays, so at most two total. If the true midpoint is itself a mark, its Euclidean midpoint image is at distance $E_r(v)>v$ to any other equidistant mark, excluding all others.

## Robust shifted-geodesic and compact consequences

On a bounded altitude range the same bound holds for a common anchor Lorentz ratio sufficiently near 1, not just a common exact distance. Keep $A,B$ at axial Fermi coordinates $-r,r$. The ratio $\cosh d(A,P)/\cosh d(B,P)=\cosh(s+r)/\cosh(s-r)$ fixes a common Fermi foot $s$; this ratio is strictly increasing with $s$, since its log derivative is $\tanh(s+r)-\tanh(s-r)>0$. The prospective sites lie on its perpendicular geodesic with signed altitude $\pm v$. For fixed $V<\infty$ and sufficiently small $|s|$, the unsigned Euclidean transverse coordinate $y_s(v)$ reconstructed from the two anchor distances satisfies $y_s'(v)>1$ on $[0,V]$. At $s=0$ it is $E_r(v)$, whose initial derivative is $\sqrt{r\coth r}>1$ by expansion. For $s$ near zero the Euclidean axial coordinate reconstructed from the difference of squared anchor radii is even analytic in $v$ near zero, and its squared transverse coordinate vanishes at $v=0$ while remaining even analytic, so $y_s(v)^2=v^2 G(s,v)$ with $G(0,0)>0$. Thus $y_s(v)=v\sqrt{G(s,v)}$ is smooth there. Away from zero positivity and smooth derivatives follow by the strict positive Euclidean triangle height at $s=0$ and continuity. The strict derivative gap persists on the whole compact interval. Opposite folded transverse signs would force image distance at least $y_s(v)+y_s(w)>v+w$, and on the same hyperbolic signed ray image distance is at least $|y_s(v)-y_s(w)|>|v-w|$. This proves the same at-most-two bound. There is no conclusion for arbitrary shifted feet or unbounded altitude intervals.

Even when the prospective marks have slightly different Lorentz ratios/feet, there is a qualitative uniform obstruction to three near-equidistant marks at a fixed positive separation. Fix $r$ in a compact interval bounded away from zero, a finite bound on each anchor wire, and a positive lower bound on all three pairwise distances of three prospective marks. For some $\epsilon_0>0$ they cannot all have anchor-distance differences of magnitude at most $\epsilon_0$ under such an anchor-preserving 1-Lipschitz map. Otherwise normalize the anchor coordinates in both H and E, and extract convergent subsequences of the bounded labeled tuples (properness of both spaces). The limit satisfies exact equidistance and preserves the two anchor stars; the pairwise separation keeps the three target marks distinct. This contradicts the exact theorem. In particular the gap is independent of the number of book pages. This compactness proof does not provide a quantitative value for $\epsilon_0$.

## A true local-compatibility false positive and strict incidence perturbation

Let the book base be horizontal at height $h>0$, coordinates $(\pm r,h)$ in one page. Choose any two distinct positive $a_1,a_2$; for each choose the unique $b_j\in(0,a_j)$ solving $E_r(b_j)+b_j=E_r(a_j)-a_j$. This exists by the strict monotonicity of $E_r$ and positivity of $E_r(a_j)-a_j$; $b_j$ is itself strictly increasing in $a_j$ by $E'_r>1$. Choose $h<\min_j E_r(b_j)$. In each of two distinct further pages place the pair at spine coordinate 0 and heights $E_r(a_j)-h,E_r(b_j)-h>0$. Then:

* The base plus either one of the other pairs is **exactly** a hyperbolic four-point metric, over the same hyperbolic base; place that external pair on opposite signed perpendicular rays at radii $a_j,b_j$.
* The four external marks together have an exact collinear metric (unfold their two pages with a common vertical axis), which also separately matches a hyperbolic geodesic.
* Yet the full six is **not** a hyperbolic metric. Four marks are equidistant to the base anchors and the common book folding is anchor-preserving and 1-Lipschitz, contradicting the at-most-two theorem.

The strict two-page incidence conditions alone are weaker still. Move the pair in just the last page at heights $q$ from horizontal coordinate 0 to $x=\epsilon(q-q_0)$, where $q_0$ is strictly between that pair's two heights and $\epsilon\ne0$ is sufficiently small. Its partner vertical line at $x=0$ now meets the moved pair's open segment upon unfolding, rather than sharing a collinear line. Both external lines still meet the horizontal base's open segment after their respective unfoldings: the moved line at opposite height $-h$ has horizontal coordinate $\epsilon(-h-q_0)\in(-r,r)$. Thus all three double-pair incidences are strict. Nonhyperbolic realizability persists for all sufficiently small $\epsilon$, since finite hyperbolic distance matrices are closed in this bounded neighborhood (fix one target and use properness to extract a subsequence if necessary). The separate exact quartet fits are asserted only before this perturbation. A positive-height singleton can be added in an unused fourth page without repairing the nonhyperbolic six, so this also supplies a genuinely strict-incidence geometric $2+2+2+1$ false-positive class. No global capacity improvement is inferred.

The inequalities, the midpoint and shifted-foot limits, and the local-versus-global book examples were independently checked. No conclusion about unrestricted four-page capacity is claimed.
