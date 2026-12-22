# R163: rational mixed-slope dominance screens and the exact omission-order test

This is a screen for the common **ideal** spine normalization \(y_i=e^{x_i}\) in the upper half-plane. It applies to positive-depth off-spine labels in distinct Euclidean book pages. On each double page one may preselect a distinguished mark \(D_i\) and its mate \(L_i\). No within-page wire is used. For the mask theorem, the selected mark must have the strict comparison against all involved opposite-page marks at which its two feeds are retained. The theorem does not assert that arbitrary placements have such a selection, or that passing the screen realizes any metric.

## 1. Direct rational comparison of an anti-comparable pair

For a given external \(P=(x_P,h_P)\), set \(d=x-x_P\), \(s=h+h_P>0\), and
\[
 G_s(d)=\cosh\sqrt{d^2+s^2}-\cosh d,\qquad
 T((x,h),P)=\sqrt{2e^{x+x_P}G_s(d)}.
\]
The ideal formula for a retained cross-page wire is the actual horizontal distance \(|v-v_P|=T((x,h),P)\). Put \(\varphi(R)=\sinh R/R\) with \(\varphi(0)=1\) and \(g(R)=\coth R-1/R\) for \(R>0\). Then
\[
 G_s(d)=\int_0^s r\,\varphi(\sqrt{d^2+r^2})\,dr
       =s^2\int_0^1 u\,\varphi(\sqrt{d^2+s^2u^2})\,du .
\]
The function \(g\) is positive and \(g(R)<1\) for \(R>0\): positivity follows from \(R\cosh R>\sinh R\), and the upper bound follows from \(e^{2R}-1>2R\). In particular \(|d|g(R)/R<1\) for \(R=\sqrt{d^2+r^2}\) and \(r>0\); differentiating the positive integrand in the first integral gives \(0<\partial_x\log T<1\).

The stronger elementary inequality \(g(R)/R<1/3\) follows by expanding
\[
 (1+R^2/3)\sinh R-R\cosh R
 =\sum_{n\ge2}\frac{4n(n-1)R^{2n+1}}{3(2n+1)!}>0.
\]
Using weighted logarithmic derivatives in the two integrals respectively therefore gives
\[
 \frac12-\frac{(x_P-x)_+}{6}\le\partial_x\log T
       \le\frac12+\frac{(x-x_P)_+}{6},\qquad
 \frac1s<\partial_h\log T<\frac1s+\frac{s}{6}.
\]
Indeed the extra derivative in \(h\) after the factor \(s^2\) is the positive weighted mean of \(s u^2g(R)/R\), multiplied by \(1/2\) for \(\log T\). The inequalities involving \(x\) need not be strict at \(x=x_P\). All differentiation is of smooth positive integrals in the asserted domain.

Take an anti-comparable pair \(H=(x_H,h_H)\), \(L=(x_L,h_L)\) with \(\Delta=x_L-x_H>0\), \(h_H>h_L>0\). Set \(s_H=h_H+h_P\) and \(s_L=h_L+h_P\). From increasing height at one longitude and then translating at fixed height, the following are sufficient **separately**:
- **Higher/leftward \(H\) wins.** Define \(u=(h_H-h_L)/s_H\). If
\[
 u+u^2/2 \ \ge\ 
 X^+(P):=\min\!\left(\Delta,\ \frac{\Delta}{2}+
       \frac{(x_L-x_P)_+^2-(x_H-x_P)_+^2}{12}\right),
\]
then \(T(H,P)>T(L,P)\). The height gain is strictly above
\(\log(s_H/s_L)=-\log(1-u)\ge u+u^2/2\), while \(X^+(P)\) is an upper bound on the longitudinal cost.
- **Lower/rightward \(L\) wins.** If
\[
 X^-(P):=\max\!\left(0,\ \frac{\Delta}{2}-
       \frac{(x_P-x_H)_+^2-(x_P-x_L)_+^2}{12}\right)
 \ \ge\ \frac{h_H-h_L}{s_L}+\frac{s_H^2-s_L^2}{12},
\]
then \(T(L,P)>T(H,P)\). The longitudinal gain is at least \(X^-(P)\); the height loss is strictly below
\(\log(s_H/s_L)+(s_H^2-s_L^2)/12\), and \(\log(s_H/s_L)\le(h_H-h_L)/s_L\).

Here \(w_+=\max(w,0)\). All displayed checks are rational for rational inputs, and are pointwise in \(P\). For a whole page choose the **same** winning label for every external \(P\) where the comparison is needed. Coordinate-comparable pairs already follow from strict monotonicity in both variables and can be combined with these tests.

In particular the original short criterion is valid: if every \(h_P\le M\), then \((h_H+M)/(h_L+M)\ge e^\Delta\) is sufficient for \(H\) to dominate all such \(P\), and its rational sufficient form is \((h_H-h_L)/(h_H+M)\ge\Delta\). The strict conclusion is valid at equality, since the height gain is strictly greater than the log ratio (also the unrestricted longitudinal cost is strictly less than \(\Delta\)). The new test can be strictly stronger; for example \(H=(0,2), L=(.4,1)\), all external \(x_P\ge.4,\ h_P\le2\), give \(X^+(P)\le.2\) and \(u\ge.25\). The old uniform exponential criterion fails at \(M=2\), since \(e^{.4}>1+.4>4/3\).

## 2. Exact decision for the induced halfline constraints

Let the selected \(D_i,L_i\), on \(k\) distinct double pages, have \(T(D_i,P)>T(L_i,P)\) whenever \(P\) lies in another page and the two matching wires are retained. The retained-wire identities force \(v_{D_i}\ne v_{L_i}\) as soon as one such comparison exists. We discuss orientations for unequal horizontal mates, as is automatic in the one-cross-omission three-double application. Set
\[
 \varepsilon_i=\operatorname{sign}(v_{D_i}-v_{L_i}),\qquad
 m_i=(v_{D_i}+v_{L_i})/2.
\]
Every available comparison at \(P\) says precisely \(\varepsilon_i(v_P-m_i)<0\). Dominant orientations are not given by their book longitudes.

For a proposed orientation assignment, on each orientation class the following combinatorial test is necessary and sufficient **for these isolated halfline constraints**, even if no distances are realizable:

1. For every pair \(i,j\) of the same sign, at least one outward order must be allowed. In the order in which \(D_i\) is farther outward than \(D_j\), a necessary omission is one of \(D_iD_j,\ D_iL_j\); in the reverse order it is one of \(D_iD_j,\ D_jL_i\). In particular a missing \(L_iL_j\) by itself allows neither order.
2. Any direction of order forced by these allowed options must have no directed cycle, separately on each sign class. An omitted \(D_iD_j\) allows either order; with that row present, a single mixed omission forces its dominant endpoint to be farther outward.

To see necessity, if \(\varepsilon_i=\varepsilon_j=\varepsilon\) and \(\varepsilon v_{D_i}\ge\varepsilon v_{D_j}\), then \(\varepsilon(v_{D_i}-m_j)>0\), in contradiction with the \(j\)-comparison at \(D_i\) if both its wires are kept. A tie can be ordered either way only if both orders are allowed; our argument at equality itself demands each of the two corresponding comparisons be broken. Thus strict forced orders cannot cycle. In an actual geometric fit a retained \(D_iD_j\) independently prevents equal horizontal coordinates because the cross-page \(T\) is positive.

Conversely, order both classes outerward using a topological sort, with ranks \(r_i\ge1\) increasing toward the exterior, and assign \(v_{D_i}=\varepsilon_i4^{r_i}\). Put all \(v_{L_i}\) at distinct locations in \((-1/4,1/4)\). Then any opposite-sign dominant, any nondominant, and any same-sign nearer dominant is strictly on the correct side of \(m_i\). A same-sign farther dominant is on the wrong side but its two entries cannot both be retained, by the allowed order. Any extra comparison points not themselves among these double pages can also lie in the central interval for this **abstract** consistency exercise. This supplies sufficiency of the ordering check alone; it cannot be used to conclude that the exact cross-distance equations hold.

## 3. Omission budget consequences

For signs occurring \(k_+\) and \(k_-\) times, the required omissions across double pages number at least
\[
 \binom{k_+}{2}+\binom{k_-}{2}\ge
 \binom{\lfloor k/2\rfloor}{2}+\binom{\lceil k/2\rceil}{2}.
\]
Each offending pair occupies a distinct edge block. At the level of halfline constraints this bound is sharp, e.g. omit exactly the dominant–dominant rows in the same-sign blocks and use the construction above. No sharp metric realization is implied.

For three double pages with zero cross omissions the three orientations are impossible. With exactly one admissible cross omission, exactly two share a sign and must be the two pages of the omitted row. That row must touch a dominant endpoint, and when it touches exactly one, that endpoint is farther outward. Applied to the R161 cross slate \(\{26,57\}\) with pages \(A=(1,7),B=(2,6),C=(3,5)\), the missing within-page edge \(26\) is irrelevant here. Pages \(A,C\) must share orientation, \(B\) must have the opposite orientation, and at least one of \(5,7\) must be selected as dominant. If only one is selected, it must be farther outward than the other page's dominant. For four selected double pages with at most two cross omissions, only a \(2+2\) orientation split survives; each same-side page pair needs one of the omissions in the just specified positions.

These are **ideal** tests. A finite right-distant transfer needs a certified comparison margin; one route uses compactness on bounded classes, and a separate route can quantify the finite normalization error. Do not merely substitute a finite spine coordinate into the ideal equations. No claim of global exclusion or finite continuation is made.


## 4. Ideal one-cross omission: forced sign and exact horizontal deficit

In the three-double, one-cross-omission setting assume the strict target comparison \(T(D_i,P)>T(L_i,P)\) is known from the book data even at the omitted comparison. The two same-sign pages are \(i,j\). Let \(D_i\) be their farther outward dominant (break a tie in either direction), and write \(\ell_j=|v_{D_j}-v_{L_j}|>0\). Set \(T_0=T(D_i,D_j)\) and \(T_1=T(D_i,L_j)\). The target comparison at \(P=D_i\) on page \(j\) gives \(T_0>T_1\).

- For a mixed omission the nearer mate is the omitted nondominant endpoint, so the omitted row is \(D_iL_j\), while \(D_iD_j\) is retained. The actual omitted horizontal distance is \(T_0+\ell_j\), **longer** than its required \(T_1\).
- If the dominant–dominant row is omitted, \(D_iL_j\) is retained, and actual horizontal distance on \(D_iD_j\) is \(T_1-\ell_j\), **shorter** than its required \(T_0\).

Indeed along the shared outward orientation the order is \(L_j,D_j,D_i\), with equality permitted only in the last step. In each case the absolute horizontal discrepancy is exactly \(T_0-T_1+\ell_j>0\). These give the same longer/shorter signs of the hyperbolic distances, since with fixed positive \(y_i,y_j\) the upper-half-plane distance is strictly increasing in the absolute horizontal difference. This is a statement about the sign in the convention actual hyperbolic minus required book, not book minus hyperbolic.

## 5. A separate **finite** angular theorem with one cross omission

This section does not use \(y_i=e^{x_i}\), absolute horizontal coordinates, or the ideal longitudinal inequalities. Take a literal **finite** spine label \(S\) and three doubled pages \(i=1,2,3\), with both \(S\)-feeds on each page exact. Among the twelve cross-page rows leave at most one unprescribed. For each pair select \(D_i,L_i\). Let the *target angle* of \(M,P\) mean the hyperbolic comparison angle at \(S\) from the literal book \(SM,SP,MP\) lengths, as in R162. Assume each page has strictly larger target angle at \(D_i\) than at \(L_i\) against every exterior mark among the other two doubles, including at the potentially omitted comparison. The conclusion also applies without that last comparison for the mask/normal-order assertions only. The finite radial criterion of R162 is one sufficient way to certify these hypotheses: require strictness for every tested external \(P\), not merely for one per page here.

Write \(u_M\) for the actual direction at the matched \(S\) and \(n_i=u_{D_i}-u_{L_i}\). Whenever both feeds to \(P\) are kept, the target strict comparison gives
\[
 n_i\cdot u_P<0 .
\]
By choosing any fully fed other page for each \(i\), a strict comparison exists, so \(n_i\ne0\). In particular \(n_i\cdot u_{L_i}<0<n_i\cdot u_{D_i}\). If one cross row is unprescribed it lies between two pages, leaving a third page \(k\) untouched. For every \(i\) we have \(n_i\cdot u_{L_k}<0\): its own-mate comparison is strict when \(i=k\), and both actual cross feeds are retained otherwise. Thus all three normals lie in one open halfplane (no hemisphere constraint on the actual \(u_M\) was assumed). If there are no omissions take any \(k\).

In that halfplane, some middle normal \(n_i\) is a nonnegative combination of the two outside normals, allowing ties in angular directions. If both outside-normal comparisons against \(u_{D_i}\) were available, their dot products would both be negative, contradicting \(n_i\cdot u_{D_i}>0\). Therefore at least one outside comparison at \(D_i\) must be broken by the omitted row. This is impossible if no row is omitted or if the missing row is low–low. If the omitted row is a mixed \(D_iL_j\), it breaks a comparison against an outside dominant **only** for the normal \(n_j\) tested at \(D_i\); it also breaks the comparison by \(n_i\) at \(L_j\), but that point is not a dominant. Hence \(n_i\) is the middle normal. In the mixed case all three rays of normals are in fact distinct: for each pair of pages at least one of the cross comparisons at the other's dominant is available. If their normals were positive scalar multiples, such a comparison would contradict the strictly positive dot product of that dominant with its own normal. Thus in the mixed case \(n_i\) is strictly between the other two rays.

If the missing row is \(D_iD_j\), either corresponding normal could be middle, and their rays may tie. Choose a middle one \(n_i\) by relabeling the two involved pages if necessary; the untouched page's normal cannot be middle since neither outside comparison to its dominant is broken. In both the mixed and dominant–dominant cases, for the chosen middle \(i\) write \(n_i=A n_j+B n_k\), \(A,B\ge0\). The intact comparison \(n_k\cdot u_{D_i}<0\) and the positive value \(n_i\cdot u_{D_i}>0\) imply \(A>0\) and \(n_j\cdot u_{D_i}>0\). This also covers the tied-normal dominant–dominant case. Hence the **actual** angle from \(D_i\) to \(D_j\) at \(S\) is strictly smaller than the actual angle from \(D_i\) to \(L_j\). The book target order is strictly the reverse by the stated target dominance on page \(j\) at \(D_i\). For the mixed omission \(D_iL_j\), the actual \(D_iD_j\) angle equals its target, and the omitted mixed angle, and thus its hyperbolic distance, are **too long**. For the dominant–dominant omission the mixed angle \(D_iL_j\) is retained, so the omitted dominant–dominant angle and distance are **too short**. Each sign transfer uses strict increase of the hyperbolic opposite length in its included angle with that same pair's already fixed positive \(S\)-radii.

This is an actual finite one-spine restriction for the indicated angular-dominance subclass and mask. It does not imply feasibility of the surviving configurations, any capacity value, or applicability without dominance.