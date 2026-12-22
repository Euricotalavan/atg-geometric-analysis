# Logarithmic finite tests for the full four-focus cross

Fix one field \(k\) in the scope of compatible priced CAT(0) enlargement and the fixed-field limits of R157b. Put
\[
h(a,t)=\operatorname{arcosh}(\cosh a\cosh t),\qquad a>0.
\]
This note concerns a **fixed finite signed X list** (in particular \(a=1,2,3,4\)) and the whole Y line. It is a quantitative test, not a construction of the as-yet missing finite witnesses. No common optical chart or matching full prices between different tests are required; within each test the witness is joint.

## 1. Statement and input

Fix \(a_{\min}>0\), a finite set of nonzero signed X labels with magnitudes \(\ge a_{\min}\), and \(B_0\ge0\). For \(n\ge3\) set
\[
 t_i=B_0+\log\frac{n}{n-i}\quad(0\le i\le n-1),\qquad B=t_{n-1}=B_0+\log n,\qquad
 C=\max\{e^2\coth a_{\min},8\}.
\]
For the current X list one can take \(C=12\).

Suppose **one** fixed-field, one-physical-scale priced witness has exact X-axis distances (including to O), exact Y-axis distances on the signed grid with endpoints \(\pm B\) and O, and mixed errors at most \(\epsilon\) on all the X-by-signed-grid pairs. Assume also that the core \(|t|\le B_0\) has the prescribed mixed distances in that same witness if \(B_0>0\); without this premise the conclusions below cover \(B_0\le |t|\) only. If a finite witness has exact axis distances, its complete priced CAT(0) enlargement puts all Y grid labels at their true arclength on the one geodesic between the endpoints. Exact consecutive axial distances together with the exact endpoint distance are sufficient: the ordered concatenation saturates the triangle inequality. X-axis labels are retained, not moved.

Then the whole requested cross has a **single** priced approximate realization (with exact same-axis distances), with absolute mixed error at most
\[
 \boxed{7\epsilon+\frac{9C e^{-2B_0}}{n^2}.}
\]
The new tail feeds beyond \(B\) require **no** intermediate or late optical owner. If one only needs convergence on bounded menus, the interpolation part through \(B\) alone suffices, without any point gluing.

## 2. Convex guard interpolation on a nonuniform grid

Fix one row and one sign of Y; \(f(t)=d(X_a,Y_{\pm t})\) is convex on the genuine geodesic. The comparator satisfies
\[
 h_{tt}=\frac{\cosh h\,\sinh^2a}{\sinh^3h}\ge0,\qquad h_{tt}(a,t)\le C e^{-2t}\quad(t\ge0).
\]
Indeed \(\cosh h/\sinh^3h\) decreases in \(h\), so on \(0\le t\le1\) use \(h_{tt}\le\coth a\). For \(t\ge1\), use \(\sinh h\ge \cosh a\,\sinh t\) to obtain
\[
 h_{tt}\le \tanh^2a\,\frac{\cosh t}{\sinh^3t}
 =4\tanh^2a\, e^{-2t}\frac{1+e^{-2t}}{(1-e^{-2t})^3}
 <8 e^{-2t};
\]
the last bound follows from \(e^2>7\).

On a cell of length \(d\) with curvature bound \(K\), its chord gives \(f-h\le\epsilon+Kd^2/8\). If there is an exterior guard of length \(\ell\) immediately next to the cell, convexity gives a lower bound by extrapolating that guard secant into the cell. Node error grows by a factor at most \(1+2d/\ell\). On the combined guard and cell, a bound \(K\) on \(h_{tt}\) makes the comparator's extrapolation error at most \(K(d^2+d\ell)/2\): compare its endpoint derivative to the adjacent guard secant by integrating \(h_{tt}\), with discrepancy \(\le K\ell/2\), then integrate the derivative over distance at most \(d\). This argument works both forwards from a left guard and backwards from a right guard.

Label a cell by \(k=n-i\) for \(2\le k\le n\), so \(d=\log(k/(k-1))\). For \(k<n\) use the immediately preceding guard \(\ell=\log((k+1)/k)\). Then
\[
 d\le\frac1{k-1},\qquad \ell\le d,\qquad
 d/\ell\le\frac{k+1}{k-1}\le3,\qquad
 K\le C e^{-2B_0}\frac{(k+1)^2}{n^2}.
\]
Consequently the lower deficit is at most \(7\epsilon+9C e^{-2B_0}/n^2\). In the first cell \(k=n\) use the next guard (there is one since \(n\ge3\)). Then \(d/\ell\le1\) and
\[
 \frac{d^2+d\ell}{2}\le
 \tfrac12\left(\frac1{(n-1)^2}+\frac1{(n-1)(n-2)}\right)
 \le \frac{27}{8n^2}.
\]
Here \(K\le C e^{-2B_0}\). For the chord it is enough to use \(K\le C e^{-2B_0}k^2/n^2\) on each cell. The advertised estimate follows on both signs.

## 3. Full-price point tails, with no comparison of distinct old characters

A Euclidean half-line is a real tree, and admits a compatible priced system over \(k\) by [Grenfell, Thm. 1.1, pp. 1–2](https://hexagonmath.org/pdf/2612.03435v1#page=1). Attach copies of that system at \(Y_{-B}\) and \(Y_B\) of the single enlarged witness, using the full-price [Point gluing theorem, Grenfell Thm. 10.1, p. 21](https://hexagonmath.org/pdf/2612.03435v1#page=21), twice. The theorem assumes one common field and actual complete compatible finite-placement prices on each side in physical units; no agreement on a segment or unrelated old sites is assumed. The two copies of each point root represent the same metric site after transport. The theorem is about full price systems, not just binary or diagonal prices: on each finite joint list Thm. 9.2 provides an order-preserving unital semiring homomorphism for the original tensor restriction preorder, direct sum and tensor product, hence the zero, unit, additivity, multiplicativity and restriction laws. It is not the unchecked geometric average on all tensors. Old-side tensors qualify regardless of their internal structure by §9.3 (trivial opposite side gives rank one across the partition). Their complementary projections are supported at a single site and cost zero for nonzero tensors, so their physical prices are unchanged at the new physical scale; the zero tensor is handled by spectral value zero. Mixed wires qualify as shared labels and have the sum of the two actual distances to the common root. Theorem 10.1 imposes all finite inclusion and grouping/repetition conditions together by finite intersection, so both iterations preserve every full compact price actually supplied by that witness. No formula for arbitrary mixed tensor prices is needed here.

At \(t\ge B\), the new mixed distance is \(f(B)+(t-B)\). With \(c=\log\cosh a\), \(u=e^{-2t}\), the exact hyperbolic residual is
\[
 q_a(t)=h(a,t)-t-c=\log\left(\frac{1+u+\sqrt{(1+u)^2-4u\,\operatorname{sech}^2a}}2\right).
\]
It is positive, nonincreasing since \(h_t<1\), and at most \(\log(1+u)\le u\) since the square root lies between \(1-u\) and \(1+u\). Thus the new signed tail error is at most
\[
 \epsilon+q_a(B)\le \epsilon+e^{-2B_0}/n^2 .
\]
Both rays lie on the same isometric signed Y line since crossing from one new ray to the other passes through both cap endpoints in the wedge metric. The assumed X metric is unchanged.

There is also an immediate approximation inside an **already joint two-zone** witness, without replacing or modifying its archived eventual prices. In its complete priced geodesic enlargement the exact signed Y marks from both unbounded tails and the central core lie on a single line: each finite ordered set saturates the corresponding arclength equalities, and the intervals between growing opposite endpoints agree on their common subintervals by uniqueness. Along either resulting ray \(f(t)-t\) is nonincreasing (triangle inequality). Since it agrees with \(c+q_a(t)\) arbitrarily far and at the positive core endpoint \(B_0\), throughout its omitted intermediate interval both the true witness row and the target, minus \(t\), lie in \([c,c+q_a(B_0)]\). Hence its intermediate error is at most \(\log(1+e^{-2B_0})\), retaining all original prices in the enlargement. For \(B_0=.60\) this is \(<.264\); this is a coarse uniform approximation and does not prove exactness at any omitted phase.

## 4. What independently reselected finite witnesses would establish

With \(B_0=0\), the exact fixed-list signed cross exists if and only if there is one joint witness of the stated finite-grid kind for an unbounded sequence of \(n\) with \(\epsilon_n\to0\). Necessity is just restriction. For sufficiency, the uniform estimates give approximations to each fixed finite menu by one same-field host at one physical scale, and R157b / [EGT §2.3, p. 10](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=10) gives the compatible limit. The compact part alone also suffices for this exact limit since \(B\to\infty\). For a preassigned old compact character to survive, one must impose the separate relative finite price tests of R157b in the same witnesses; reselecting metric witnesses does not preserve an arbitrary prior character. An exact compact core with a positive \(B_0\) can instead be used with the shifted grid above, if that core and the new grid genuinely coexist.

This equivalence is for a finite X list, not a dense X continuum. To reach a full X rail requires cofinal jointly realized X meshes with axial control as a separate condition. The constant \(C\) depends on the smallest tested positive X magnitude; it is not uniform as that magnitude tends to zero. Even then one can choose \(n\) large relative to that actual \(C\) for each finite simultaneous menu, but none of these arguments produces such witnesses or makes separately optimized rows compatible.
