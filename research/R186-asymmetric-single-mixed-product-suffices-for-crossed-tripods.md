# One long–short mixed product suffices for a crossed-tripod limit

This is a reduction to a single tensor-rate estimate, not a construction of a price satisfying that estimate. All distances and tensor rates below must be evaluated in the same actual compatible price per finite menu, over one fixed field and at one common physical scale. Pure geodesic interpolation can use the primary spectral CAT(0) enlargement, retaining the finite old prices.

Let $O,A_1,A_2,A_3,B_1,B_2,B_3$ be genuine sites with exact pure tripod tables: $d(O,A_i)=a$, $d(A_i,A_k)=2a$ for $i\ne k$, and the corresponding B values $b,2b$, with $a\ge b>0$. Let
\[
 P=\prod_{i,j=1}^3 E_2(A_i,B_j)
\]
be the tensor product of the nine binary mixed wires on separate local registers at their endpoints. By multiplicativity and common normalization its physical log price is the sum $J(P)=\sum_{i,j}d(A_i,B_j)$. Assume only the one upper bound $J(P)\le9a+\eta b$ for some $\eta\ge0$. There is no separate assumed mixed lower bound or per-wire upper selection.

## 1. A summed excess controls each individual mixed distance

Fix $j$. The deviations $x_i=d(A_i,B_j)-a$ satisfy $x_i+x_k\ge0$ for $i\ne k$ by the antipodal A-tip distance $2a$. Hence
\[
 s_j=\sum_i x_i\ \ge\ \max_i|x_i|\ \ge0.
\]
Indeed, if all are nonnegative this is immediate. If one is negative, both others are at least its absolute value, so their sum minus that absolute value dominates each of the three absolutes. There cannot be two negative values. Summing $s_j$ over $j$ gives
\[
 \max_{i,j}|d(A_i,B_j)-a|\le J(P)-9a\le\eta b.
\]
Setting $R=\sqrt{a^2+b^2}$ and $e=\eta b+R-a$, each mixed distance is within $e$ of its crossed-product target $R$, with $R-a=b^2/(R+a)\le b^2/(2a)$.

## 2. Balance by true CAT(0) interpolation at bounded loss

Let $A'_i$ be the point at distance $b$ from $O$ on the same actual old A geodesic, so its arclength fraction is $t=b/a$. Since $O$ lies on the actual opposite-tip geodesic of every pair $A_i,A_k$, the new $A'_i$ still form an exact radius-$b$ tripod at precisely the same $O$. The B tripod is unchanged. Squared CAT(0) convexity at $A'_i$ yields
\[
 d(A'_i,B_j)^2
 \le (1-t)b^2+t(R+e)^2-t(1-t)a^2
 =2b^2+t(2Re+e^2).
\]
Use $O$ as the genuine midpoint of $[A'_i,A'_k]$ for any $k\ne i$. The same midpoint inequality gives
\[
 d(A'_i,B_j)^2+d(A'_k,B_j)^2\ge4b^2.
\]
The upper bound for the second term is therefore a matching lower bound for the first, with the same squared tolerance. Taking square roots and scaling all prices/distances by $1/b$ shows normalized pure wires exact and each normalized mixed distance within
\[
 \frac{t(2Re+e^2)}{\sqrt2\,b^2}
 \ \le\ 2e/b+e^2/(\sqrt2\,ab)
\]
of $\sqrt2$; here $tR\le\sqrt2\,b$. The estimate does not deteriorate as the aspect ratio $a/b$ grows.

Consequently, exact pure tripods and the one-rate upper $J(P)\le9a+o(b)$ at aspect ratios $a/b\to\infty$ give balanced seven-label joint prices converging to the exact crossed seven-table over that fixed field. Fixed-field compactness with one common scaling and the existing six-tip product rigidity then yield the entire crossed-tripod metric. No approximate-antipodality inference at long lengths is used: exact pure lines (or additional uniform midpoint control) are essential in this argument. Conversely the target pure metric itself has $J(P)=9R=9a+O(b^2/a)$.

## 3. A local geometric equivalent sufficient test

In a single already actual compatible CAT(0) ambient, suppose two exact positive-length tripods share $O$. Fix the A radius $a$ and an arclength parametrization $B_j(s)$ of each B arm starting at $O$. The first variation formula gives
\[
 \left.\frac{d}{ds^+} d(A_i,B_j(s))\right|_{s=0}
 =-\cos\angle_O(A_i,B_j).
\]
The signed derivative triples have nonnegative pair sums by the same antipodal A triangle inequality; each triple's sum therefore dominates the absolute value of each of its three entries. Thus a zero **sum** of the nine right derivatives is equivalent to all nine being zero, i.e. all A–B germ angles right. It suffices to prove this one aggregate zero first variation by genuine same-price geometry. Shrinking the B sites to distance $b=s$ then gives $J(P)=9a+o(b)$, so §2 applies with no requirement for initial exact long/short rectangles.

An imbalanced old six-star profile with saturated native scalar capacities does not by itself furnish the aggregate upper. In the whole-small-family point-tail source the old mixed sum is exactly $9(a+b)$, and a new correlated relative product upper must remove its first-order $9b$. The reduction specifies that missing mixed-price input; it is not a way to combine independent rows, independent spectral points, or pure fits alone.
