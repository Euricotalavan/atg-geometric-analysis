# Exact hyperbolic quartets matching a Euclidean comparison triangle and one interior point

All distances below are ordinary intrinsic metrics. We use curvature \(-1\). These are finite positive geometric results, not a seven-site or tensor gluing theorem.

## Prescribed Euclidean cevian theorem

Let \(A,B,C\) be any noncollinear hyperbolic triangle and let \(\bar A,\bar B,\bar C\) be its Euclidean comparison triangle. Fix any interior point \(\bar K\) of its side \([\bar A,\bar B]\), let \(K\in[A,B]\) have the corresponding distances to the two endpoints, and prescribe the straight Euclidean segment \([\bar K,\bar C]\). There is a point \(\bar W\) in the open segment \((\bar K,\bar C)\), hence strictly inside the comparison triangle, and a hyperbolic point \(W\) strictly on the opposite side of the complete line \(AB\) from \(C\), such that all six distances of \(A,B,C,W\) and \(\bar A,\bar B,\bar C,\bar W\) agree. Two of the new distances are imposed by intersecting two hyperbolic circles; the last is matched by the intermediate value theorem.

Orient the hyperboloid coordinates with \(A=(1,0,0)\), \(B=(\cosh L,\sinh L,0)\), \(L=d(A,B)>0\), and \(C\) having positive third coordinate. Put \(X_t=(1-t)\bar K+t\bar C\) for \(t\in[0,1]\), \(r_A(t)=|X_t-\bar A|,\ r_B(t)=|X_t-\bar B|\), and
\[
 u(t)=\frac{\cosh L\cosh r_A(t)-\cosh r_B(t)}{\sinh L},\qquad
 W_t=\left(\cosh r_A(t),u(t),-\sqrt{\sinh^2r_A(t)-u(t)^2}\right).
\]
For \(t>0\) the Euclidean triangle with side lengths \(L,r_A,r_B\) is nondegenerate, hence \(|L-r_A|<r_B<L+r_A\). By the identities for \(\cosh(L\pm r_A)\), this is exactly the condition \(|u|<\sinh r_A\). Thus \(W_t\) is a well-defined point with the required two hyperbolic distances and lies strictly on the opposite side. At \(t=0\), the square root vanishes and \(W_0=K\); all formulas are continuous. At \(t=1\), \(W_1\) is the hyperbolic reflection of \(C\) across \(AB\) by the two distances and the sign choice.

Define \(f(t)=d(C,W_t)-|\bar C-X_t|\). Then \(f(1)>0\) since \(W_1\ne C\). At \(t=0\), \(f(0)<0\) by strict comparison on the base side. For completeness, parametrize the complete geodesic \(AB\) by arclength \(x\) with origin at the perpendicular foot of \(C\) and put \(D=d(C,AB)>0\). Its squared distance to \(C\) has \(R(x)=\operatorname{arcosh}(\cosh D\cosh x)\), hence
\[
 (R(x)^2)''=2+2(\cosh^2 D-1)\frac{R\cosh R-\sinh R}{\sinh^3R}>2.
\]
Here \(R\cosh R-\sinh R>0\) because its derivative in \(R>0\) is \(R\sinh R>0\). The corresponding squared Euclidean distance along the comparison base has second derivative \(2\) and the same values at the two endpoints. Thus the difference is strictly convex with zero endpoints and negative at \(K\), giving the desired strict inequality. By continuity a root \(t\in(0,1)\) gives the final distance; take \(\bar W=X_t\), \(W=W_t\). In particular the ray from \(\bar C\) through \(\bar W\) meets the base at the **chosen prescribed point** \(\bar K\). The four hyperbolic marks are distinct and noncollinear, and the Euclidean marks span the plane. Hyperbolic convex position is not claimed for arbitrary \(\bar K\) or triangle; it holds in the symmetric example below.

**Practical one-spine guard.** If a fixed straight book spine crosses the intended cevian at \(t_0\in(0,1)\), and the new fourth mark must lie on the same side as \(\bar C\), the single strict inequality \(f(t_0)<0\) proves an admissible root in \((t_0,1)\). The opposite sign is not by itself an exclusion because multiple roots have not been ruled out. This is a local geometric compatibility gate only; other wires from a previous chart are not automatically preserved.

## Dual prescribed hyperbolic ray theorem

Alternatively, fix any \(K\in(A,B)\) and any hyperbolic geodesic ray \(W(s)\) starting from \(K\) strictly into the side of \(AB\) opposite \(C\). After placing the Euclidean comparison base at \((0,0),(L,0)\), set \(r_A=d(A,W(s)),r_B=d(B,W(s))\) and
\[
 x(s)=\frac{r_A^2-r_B^2+L^2}{2L},\qquad
 y(s)=\sqrt{r_A^2-x(s)^2}>0 \quad(s>0).
\]
The hyperbolic triangle inequalities are strict for \(s>0\), so the positive Euclidean circle intersection exists and is continuous, including \(\bar W(0)=\bar K\). For sufficiently small \(s>0\), it is in the open comparison triangle: near an interior base point the two lateral side inequalities are strict and \(y(s)>0\). For large \(s\) it is outside, since \(r_A(s)\ge s-d(A,K)\) tends to infinity. There is a finite positive first exit (use continuity and the closed complement of the interior, taking the infimum after the initial interval). The comparison mark at the exit lies on \([\bar A,\bar C]\) or \([\bar B,\bar C]\), never on the base because \(y(s)>0\).

The difference \(d(C,W(s))-|\bar C-\bar W(s)|\) is negative at \(s=0\) by the strict comparison just proved. At the first exit it is positive: on \([\bar A,\bar C]\), for instance, Euclidean reverse-triangle equality gives \(|\bar C-\bar W|=d(A,C)-d(A,W)\), while equality on the hyperbolic side would require \(W\in[A,C]\), impossible on the opposite side of \(AB\). The \([\bar B,\bar C]\) case is identical. If the comparison point is \(\bar C\), positivity follows as well. An intermediate root before that exit gives the desired exact comparison quartet with \(W\) on the prescribed hyperbolic ray. The Euclidean and hyperbolic ray control theorems are separate: a chosen Euclidean cevian need not be the image of a chosen hyperbolic ray.

## Symmetric explicit one-parameter equation

Let \(X_\pm\) be the two signed points at distance \(r>0\) on one geodesic through \(O\), and choose \(Y\) at distance \(a>0\) on an orthogonal ray. Let \(W\) be on the opposite orthogonal ray at distance \(b\) to be set. Define
\[
 E_r(s)=\sqrt{\operatorname{arcosh}(\cosh r\cosh s)^2-r^2}.
\]
It is continuous and strictly increasing for \(s\ge0\), with \(E_r(0)=0\). For \(s>0\), \(E_r(s)>s\): apply the second derivative inequality above to \(R(s)^2\) with \(D=r\); at 0 the derivative is 0 and the value is \(r^2\). There is a unique \(b\in(0,a)\) solving
\[
 b+E_r(b)=E_r(a)-a,
\]
since the left side is strictly increasing from zero and already exceeds the positive right side at \(a\). The Euclidean marks \((\pm r,0),(0,E_r(a)),(0,E_r(b))\) then have all six exact distances by the hyperbolic right hinge relation and \(E_r(a)-E_r(b)=a+b\). The hyperbolic quartet is convex (its axis diagonals meet at \(O\)); the Euclidean fourth point lies on the open median of the comparison triangle. For \(r=a=1\), `node experiments/r138-symmetric-quartet-r1-bracket.mjs` checks via outward integer arithmetic that \(0.06333<b<0.06335\). This example is not a fixed-page-swap symmetric book pattern: its comparison and hyperbolic point arrangements differ.

## Sharing only a pair: one positive control, one caution

A concrete positive control is the [R134 six-site four-tower configuration](R134-six-hyperbolic-marks-direct-priced-book.md). In hyperbolic space the stations \(A_a,A_e\) at \(0<a<e\) on a perpendicular geodesic share each quartet with the tower pair \(B_1,B_2\) on one side or \(C_1,C_2\) on the other side of the station geodesic. The common page has fixed stations with opposite horizontal coordinates and positive heights. In its Euclidean unfolding with either tower page the tower pair is \((0,-1),(0,-2)\). The inner tower mark \((0,-1)\) is strictly inside the triangle of the two stations and \((0,-2)\). The position of the other tower side is not inferred from two local fits: it is explicitly reflected by the physical cross-axis, and the four cross tower distances are \(i+j\) both in the hyperbolic plane and in the book because both tower coordinate sets have horizontal coordinate zero. Thus two comparison quartets can share one pair without a third mismatch when cross wires have this separate geometric enforcement.

By contrast, suppose a hyperbolic base-fixing reflection is copied by putting the two private points of a quartet into a new book page at the SAME horizontal coordinates and page heights. If one private hyperbolic point was on each side of the fixed base, reflecting one brings them into the same side and STRICTLY decreases their distance (the hyperbolic Fermi formula changes the sign of the product of signed normal hyperbolic sines). In the book this operation STRICTLY increases their distance by replacing the positive heights' difference by their sum. Thus this naive route cannot preserve the remaining cross wire. This observation does not forbid other charts or a reselected seam.

