# R170. Coherent growing caps and retention of one priced central core

This is an abstract continuation criterion, not an extension of any optical chart. It is useful after the exact \(B_0=.30\) four-focus central result: it identifies what would suffice to extend **that full positive price**, and what weaker data allow a newly chosen central price. Sources are [EGT §§2.2–2.3, pp. 9–10](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=9) for finite transport and completion, [EGT §3.1, p. 14](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=14) for relative full price limits, and [Zhou v3 Theorem 3.15, p. 55](https://arxiv.org/pdf/2611.38525v3#page=55) for canonical complete CAT(0) priced hulls. Pointwise compactness and continuity of physical prices on prescribed fractions are the R164 anchor-fiber results.

## Compact cap tower

Fix a field and physical scale, one terminal \(A>0\) on the X rail, a requested set of X radii \(\mathcal A\subseteq[0,A]\) including \(A\), and a set \(\mathcal T\subseteq[0,\infty)\) of requested Y radii including \(0,B_0\). Let \(\mathcal B\subseteq\mathcal T\cap[B_0,\infty)\) be a cofinal family of actual finite cap radii, including \(B_0\). In the intended cross the mixed target is \(h(a,t)=\operatorname{acosh}(\cosh a\cosh t)\); the argument also applies to any prescribed distance table with the indicated actual two rails.

For \(B\in\mathcal B\), let \(K_B\) be the compact set of full physical characters of the three anchors \(O,F=X_A,G_B=Y_B\) with exact anchor lengths \(A,B,h(A,B)\), for which the true fractions in their canonical priced hull have *all* requested mixed wires in \(\mathcal A\times(\mathcal T\cap[0,B])\). These are closed row equalities in the fixed-wire compact anchor fiber. This definition does not use an ambient full spectrum from some earlier cap. The binary diagonal normalization on each finite anchor register stays bounded away from zero and infinity for that fixed register; it need not have the same numerical value for different supports.

For \(C\le B\) in \(\mathcal B\), restriction to \(O,F,Y_C\), where \(Y_C=(C/B)G_B\) measured along \([O,G_B]\), is a continuous
\[
 \pi_{B,C}:K_B\longrightarrow K_C.
\]
Continuity holds for each full physical tensor price, not only for the three wires. The exact \(F\)–\(Y_C\) row is known on \(K_B\), so the restriction really lies in the specified anchor fiber at \(C\). One need not extend this map to the whole wire-only fiber at \(B\). Fractions along a common actual geodesic are transitive, and canonical priced subhulls are determined by their full anchor prices. Therefore the restrictions compose exactly and the inner rows and prices induce the same fractions, with no renormalization of their physical distances.

Let \(I_B=\pi_{B,B_0}(K_B)\subseteq K_{B_0}\). These sets are compact and decreasing. Then:
1. The exact cross on the whole requested domain exists over the fixed field iff all cofinal \(K_B\) are nonempty.
2. It can retain a preselected full positive central character \(H_0\in K_{B_0}\) iff \(H_0\in\bigcap_{B\in\mathcal B} I_B\). Here “retain the core” includes all full prices on its canonical marked fractions, not arbitrary off-hull auxiliaries, old portals, or a prescribed signed enlargement.
3. If this relative retention fails, there is already one finite cap \(B\) and one finite list of nonzero central anchor tensors that separate \(H_0\) from every extendible central character at that cap by a fixed positive tolerance. More explicitly, one may replace the exact requested mixed rows up to this cap by a finite subset and still obtain infeasibility at some positive tolerance in the same fixed-wire cap fiber.

For sufficiency, take the product of the compact \(K_B\), or their compact fibers \(\pi_{B,B_0}^{-1}(H_0)\) in the relative case. Impose every coherence equality. Each finite set of equalities is witnessed by choosing a largest cap mentioned and restricting its one character to all smaller caps mentioned. Compactness gives a coherent tower. Any fixed finite group of marked fractions and tensor prices is read in one containing cap; every larger reading agrees by canonical hull uniqueness. Thus the support-wise spectral axioms and prescribed distances hold jointly. Equivalently, use the fixed-field finite-menu limit. This works even if there was no original coherent sequence of choices. Necessity follows by restriction of one compatible realization, since the actual cap marks and rail fractions are then present.

For item 3, failure of the intersection means that some \(I_B\) misses \(H_0\). As \(I_B\) is compact in the product of nonzero anchor-price coordinates, its complement contains a finite-coordinate neighborhood of \(H_0\). For the finite mixed row assertion, work in the compact whole fixed-wire fiber at \(B\). There evaluate every old anchor tensor at the true \(O,F,Y_{B_0}\) fractions into the ambient product of physical price coordinates. These coordinate functions are continuous by R164 even before the required smaller cap wires hold; the resulting triple is not asserted to land in \(K_{B_0}\) until all smaller requested rows are restored. If no finite list of rows and no positive tolerance sufficed, all finite closed sets of arbitrarily accurate row/price tests would have a common cluster point. It would lie in \(K_B\) and restrict to \(H_0\), contradiction. If the cap fiber itself is empty, relative and absolute nonexistence there are immediate instead. Outside such a separation theorem nothing here supplies an actual \(I_B\)-gap or a method to compute a spectral assisted value.

The same proof works with cofinal pairs of growing caps on both rails, ordered coordinatewise, and a common fixed finite cap box. Use a cap dominating each finitely many indices in the product argument, and register both inner cap marks at their true fractions. Choosing a new central character is allowed by item 1; preserving the existing one is the strictly stronger relative test of item 2.

## Approximate large caps: bounded local radial error

A useful stability refinement is available when only approximate finite cap data are provided. Suppose an actual priced witness has \(d(O,G)=B+O(e)\), \(d(O,Y_t)\le t+e\), and **also** \(d(G,Y_t)\le B-t+e\), with \(0\le t\le B\), \(0\le e<B\), and \(|d(O,G)-B|\le e\). Compare \(Y_t\) to the true \(u=t/B\) fraction \(Y_*\) of its actual \([O,G]\). The CAT(0) squared-distance inequality gives
\[
 \begin{aligned}
 d(Y_t,Y_*)^2
 &\le(1-u)(t+e)^2+u(B-t+e)^2-u(1-u)(B-e)^2\\
 &=6t(1-t/B)e+[1-u(1-u)]e^2\\
 &\le6te+e^2 .
 \end{aligned}
\]
The last form is local: on a fixed old bounded range \(t\le B_0\) it goes to zero with \(e\) **without** requiring \(Be\to0\) as \(B\to\infty\). A simultaneous move of X-fractions gives the analogous local bound in their arclength. Triangle inequality transports wire errors; EGT (2.2) transports each fixed finite nonzero tensor price by at most the sum of the moved-leg distances weighted by the logarithms of its local dimensions. Group coalescing factors and handle the zero tensor separately as in R164. The bound does not create the second feed to a far cap when it was never witnessed, nor does it put the cap sent to infinity into the pointed limit.

One can weaken the metric test further by using its actual **triangle excess**. Put \(L=d(O,G)\), \(a=d(O,Y)\), and \(E=a+d(Y,G)-L\ge0\), and assume only \(L\ge t\). If \(a\le L\), apply the CAT(0) inequality at the actual arclength \(a\) fraction, substituting \(d(Y,G)=L-a+E\). Cancellation gives
\[
 d(Y,[O,G](a))^2\le (a/L)\,[\,2(L-a)E+E^2\,]\le2aE+E^2.
\]
Shifting to the actual arclength \(t\) costs at most \(|a-t|\). If \(a>L\), then \(d(Y,G)\le E\) and shifting from \(G\) to \(t\) costs at most \(a-t\), so the same final bound \(\sqrt{2aE+E^2}+|a-t|\) holds. This version only requires the true cap to be far enough, small cumulative excess, and a correct local radial length; no target absolute length of the far cap is needed for **local approximate** witnesses. The exact capped fiber criterion above still registers the prescribed actual cap wires when claiming those wires too.

Thus a direct approximate criterion for relative extension uses one fixed-field one-scale witness for each requested growing finite cross menu: it includes the two true cap feeds (within the allowed error) for every listed local mark, and makes the prescribed finite old anchor tensor prices close on that same realization. The radial estimate controls the error of measuring those old tests on the actual fractions. Taking the finite-menu limit retains the exact desired compact positive price. If only an exact positive common limit is wanted, discard the prescribed old price tests. After positive coexistence, the R162b projection and two one-mark copies can supply signs when their hypotheses hold (for the hyperbolic cross, exact Y phases tending to zero provide the projection); that does not by itself retain an arbitrary earlier signed character.

## Why a shared smaller full price is not enough

A genuine three-page Euclidean book contains a priced tripod along three same-longitude rays; this uses R135, with one actual full price throughout the following two witnesses. Let \(S\) be its branch, \(O\) at depth 1 on page one, \(F\) at depth 1 on page two, and set the common initial Y rail to move from \(O\) toward \(S\), for \(0\le t\le .30\). Both witnesses therefore have exactly the same *full* price on this whole initial marked core and \(F\), not merely matching three wires. They each separately extend its Y geodesic beyond \(S\):
- First choose \(Y_{3/2}\) at depth \(1/2\) on page three, giving \(d(F,Y_{3/2})=3/2\).
- Separately choose \(Y_{13/5}\) at depth \(8/5\) on page two, giving \(d(F,Y_{13/5})=3/5\).

The union table with Y distances given by arclength is a metric. In particular between the two added Y marks its length is \(11/10\), lying strictly between the difference \(9/10\) and the sum \(21/10\) of their F distances. For an old station \(0\le t\le .30\), its F distance is \(2-t\); the triangle with \(Y_{13/5}\) has equality \((2-t)+3/5=13/5-t\), and the triangle with \(Y_{3/2}\) holds since \(|(2-t)-3/2|=1/2-t\le3/2-t\le(2-t)+3/2\). All other triangles are on the Y rail. Yet any compatible complete CAT(0) priced realization would make distance from \(F\) along that rail convex, forcing
\[
 d(F,Y_{3/2})\le \left(1-\frac{15}{26}\right)2+\frac{15}{26}\,\frac35
 =\frac{31}{26}<\frac32 .
\]
So even exact equality of *all* prices on a shorter shared core does not amalgamate later points outside its canonical hull. The hypothesis of a jointly admissible growing actual cap cannot be replaced by shared prices only at \(B_0\). This counterexample is to an abstract glue rule, not to the hyperbolic target cross or its R169 optical realization.