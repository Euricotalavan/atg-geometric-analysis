# R155f: the true R154g owner arc, not its endpoint chord, forces an upstream retune

**Result.** Use the actual [R154g](R154g-shared-owner-horizon-extension.md) full-center and shared-owner atlas, with \([0,.1]\) and \([.1825,.225]\) already compatible in one price. We verify (1) which of the six tested R154d guards this atlas genuinely releases, and (2) an exact local \(Y=.15\) continuation family that realizes \(X_1\) but cannot preserve \(X_2\) without moving specified upstream data. The quantitative obstruction concerns the named physical shortcut and its supporting route, not all possible R154g completions or arbitrary priced spaces. No continuum inside the remaining gap is claimed.

## 1. Real geometric release from the previous atlas

Both compared atlases use the same physical coordinates in the early folded charts. In R154g the actual first-bank contact for the bridge path \(t=.1825\to X_1\) lies below the old R154d \(B_1\) tangent (the old \(.2\to X_1\) contact) by more than \(0.000063832\) in vertical signed height. The new first-bank contact for \(.225\to X_4\) lies below the old rightmost \(.225\) tangent by more than \(0.000123042\). Thus old halfplanes are not removed by permission alone; real exact retained paths of the newer atlas violate them. The old \(A_1\) halfplane and the three tested old second-bank halfplanes A2, B2, and the origin still support the whole new outer arc family: on each correctly signed convex graph, the linear support gap is strictly increasing from its first contact, as proved by the exact signed slope gap, and is already strictly positive there. The retained central geometry was already supported, and sufficiently late tails have positive inward dot products by the old rightward signs. See [guard-release checker](../code/atg-r155-r154g-actual-early-guard-release-q54.mjs).

## 2. A valid small two-control family and an exact \(X_1\) insertion

For each physical bank let \(A_i\) be the actual rightmost central main-ray contact, \(B_i\) the leftmost retained outer contact, and \(E_i\) the intersection of their exact supporting tangent lines. Let \(C_i\) on \([A_i,B_i]\) have abscissa \(E_{i,x}\). The exact checked geometry has each \(E_i\) between the endpoint abscissae and on the right signed side. Since the retained charts have ordered signed slope and mutual support, each point of \(\operatorname{conv}(A_i,B_i,E_i)\) respects the retained guards. Any optional central/tail selection follows the actual R154g gates; far tails use sufficiently late cutoff to support these fixed central additions. Augment the finite retained anchor list by every needed endpoint and the interior owner point below.

In the first controller add \(C_1+\theta(E_1-C_1)\), with \(.8320\le\theta\le .8324\). In the second add the fixed midpoint \(U_2=(A_2+E_2)/2\). Other controllers are unchanged. Consecutive controllers stay on strictly opposite sides, allowing the previously audited separated serial relay selection. Denote the resulting intrinsic distances from \(Y=(.15,0)\) to \(F_j=(-\log\cosh j,0)\) by \(D_j(\theta)\).

The outward Q54 certificate gives \(D_1(.8320)-h_1(.15)>4.2\cdot10^{-8}\) and \(h_1(.15)-D_1(.8324)>3.4\cdot10^{-8}\). The lower bound is a norm dual over the actual full center and outer support arcs; it is not a finite-endpoint lower bound. The upper bound is a real two-handoff path. Hausdorff continuity yields an exact \(X_1\) insertion in this one-parameter family. To combine with the old marks, take any finite needed set of real two-arm witnesses in the adjacent common pure charts and use the audited simultaneous relative selector in the same admitted field, with the inherited common scale. This does not assert arbitrary preservation of an independently preselected price. The source [ellipse and path checker](../code/atg-r155-real-owner-ellipse-retune-tradeoff-q54.mjs) verifies the finite quantitative data.

## 3. The real interior owner gives an unavoidable shortcut in this family

Let \(t_o=.191796875\), and denote its actual first and second handoffs along the retained \(Y_{t_o}\to X_1\) route by \(P,Q\). The exact R154g owner formula gives
\[
 Q\approx(-.06473268717144,-.39403373042260).
\]
The endpoint chord of that owner arc is not a substitute for \(Q\). With \(R_1\) the certified fixed barycenter of the first bridge endpoint and the actual first apex at \(\theta=.8320\), and \(R_3\) the certified fixed barycenter of \(A_3,B_3\), the physical \(X_2\) broken path
\[
 Y\to R_1\to Q\to R_3\to F_2
\]
is strictly shorter than \(h_2(.15)\) by \(m>6.60\cdot10^{-6}\). Its consecutive points lie in the relevant actual common Euclidean chart, so these are valid path segments. The first bank is nested in \(\theta\); the same path remains available for every \(\theta\) in the bracket, and for any later controller enlargement still containing these points. In particular, an apparent \(X_2\) lower bracket obtained by replacing the retained owner arc with its endpoint chord is false for this family.

## 4. Quantitative joint retune if the other shortcut points stay fixed

Let \(Q\) move by \(v\), and \(P\) move by \(w\) if allowed, retaining the actual optical route's old \(Y_{t_o}\to X_1\) length through those two new handoffs. Keep \(R_1,R_3\) available in their respective controllers and hold \(Y,Y_{t_o},F_1,F_2\) fixed. This is an explicit hypothesis on the intended retune. Define the two varying-leg functions
\[
 f(q)=|q-P|+|F_1-q|,\qquad g(q)=|q-R_1|+|R_3-q|.
\]
The fixed old length gives \(f(Q+v)-f(Q)\le2\|w\|\) by applying the triangle inequality to the two lengths that changed because \(P\) moved. Convexity then gives
\[
 \nabla f(Q)\cdot v\le2\|w\|.
\]
If \(w=0\), this says exactly that the retained owner ellipse lies on the inward side of its tangent at \(Q\). Set \(n=\nabla f(Q)/\|\nabla f(Q)\|\) and \(T=Jn\), where \(J\) is the counterclockwise right-angle rotation. The exact replay gives
\[
 \nabla g(Q)\cdot n>1.68087,\qquad
 |\nabla g(Q)\cdot T|<.00088,\qquad
 \frac{2\nabla g(Q)\cdot n}{\|\nabla f(Q)\|}<2.126 .
\]
Thus the normal direction that efficiently cures the shortcut is nearly the very direction the old physical ellipse forbids. For any displacement \(v\), the elementary concavity bound for the square root gives
\[
 g(Q+v)-g(Q)\le\nabla g(Q)\cdot v+
 \tfrac12\bigl(|Q-R_1|^{-1}+|R_3-Q|^{-1}\bigr)\|v\|^2 ,
\]
and the quadratic coefficient is exactly bounded by \(1.81177\) in the runner. Consequently avoiding this explicit shortcut requires
\[
 2.126\|w\|+.00088\|v\|+1.81177\|v\|^2>6.60\cdot10^{-6}.
\]
With \(w=0\), \(\|v\|>.00168\) is necessary. For comparison, a bound using only the two incident leg Lipschitz constants would give merely \(\|v\|>3.30\cdot10^{-6}\). This is not a claim that the threshold motion is sufficient: the other named support guards and many other old wires must still be reselected and checked, and an alternative architecture may remove this particular path.

## 5. The particular current owner guard must itself be released

In the protected-first-feed case \(w=0\), the previous necessary displacement also quantifies violation of the **current** R154g supporting halfplane at \(Q\), not just the releases from the older R154d atlas. In unit-normal coordinates the old current guard is \(n\cdot(q-Q)\ge0\).

For \(\|r\|\le .01\), put \(u=(Q+r-P)/|Q+r-P|\), \(z=(Q+r-F_1)/|Q+r-F_1|\). Both old owner leg lengths stay positive. A unit direction can change by at most \(2\|r\|/(\ell-\|r\|)\) relative to an original leg of length \(\ell\); this follows by adding and subtracting the same normalized vector before applying the triangle inequality. Therefore the exact upper bound on \(|u\cdot z|\) is below \(.331661\), and \(\max(|Q+r-P|,|Q+r-F_1|)\) is bounded above by the larger original leg length plus \(.01\). From the Hessian of a Euclidean norm and the eigenvalues \(1\pm|u\cdot z|\) of \((I-uu^\top)+(I-zz^\top)\) in the plane, obtain the verified uniform bound
\[
 D^2 f(Q+r)\succeq \lambda I,\qquad
 \frac{\lambda}{2\|\nabla f(Q)\|}>.3842.
\]
This is checked in [local Hessian checker](../code/atg-r155-specific-owner-support-mandatory-release-q54.mjs).

If \(\|v\|>.00168\) and \(f(Q+v)=f(Q)\), set \(s=.00168/\|v\|\). Convexity gives \(f(Q+sv)\le f(Q)\). The segment to \(Q+sv\) lies in the small certified ball, so Taylor's integral inequality bounds this value below by \(f(Q)+s\nabla f(Q)\cdot v+\lambda s^2\|v\|^2/2\). It follows exactly that
\[
 -n\cdot v \ \ge\ \frac{\lambda}{2\|\nabla f(Q)\|}\,s\|v\|^2
 \ >\ 1.08\cdot10^{-6}.
\]
Thus fixing the first old feed and keeping the other shortcut points available forces a measurable release of this **actual** K2 owner tangent, even if the eventual retune moves beyond the ball (the proof uses only its initial subsegment).
