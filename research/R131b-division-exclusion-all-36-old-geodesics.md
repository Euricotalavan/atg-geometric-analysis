# R131 supplement: Division points in the complete frozen R129 hull

The [frozen-seven R131 proof](https://github.com/Euricotalavan/atg-geometric-analysis/blob/b3f15837778e7acd48670307d6cde88a990a2d5f/research/R131-frozen-planar-division-exclusion.md) excludes the 21 segments with both endpoints in the original planar seven. This supplement checks the additional 15 segments incident to a \(Y\) terminal. It uses the same actual R129 planar core, its selected copied-page prices and optical contacts, and the same true point tails. No prior price is reselected. The conclusion concerns a distinct new mark with its prescribed hyperbolic distances to all nine original labels.

## The \(Y\) axis and remaining 12 nonradial pairs

The same conclusion extends to **all 36 segments of the frozen nine-mark R129 hull**. This step retains the actual copied flat and its controller contacts, not just the nine-mark distance table. In the positive fold, let \(A\) be the center contact, \(W\) the copied cap, \(d=d(O,A)=.2313\), \(s=d(O,W)=.9999\), and \(q_i\) the six real optical hits for the six old planar gates \(P_i\). The \(Y_+\) terminal lies at the end of a true tail of length \(1-s\) at \(W\). The old \(P_iq_i\) are in the retained genuine old flat, and the \(Wq_i\), \(WA\), and their pairwise angles are in the retained pure copied flat. The construction gives actual geodesics \(P_i\to q_i\to W\) and \(O\to A\to W\). No assertion that all unselected cross-plane distances equal the abstract glue metric is needed.

### Positive \(Y\) ray, then invert

A division with target \(Y\)-radius \(r\le d\) is in the original physical plane. Its positive \(Y\) germ has nonzero horizontal slope \(-.00733\) there. Thus, for \(r>0\), its distances to the two equal-length old \(X\) gates are unequal, although the hyperbolic targets are equal. In the final true \(Y\) tail the same noncollinear-anchor derivative argument as above excludes every point except the old endpoint.

For the copied-axis segment \(d\le r<s\), split at \(r=.34\) and \(r=s-.002\).

* On \([d,.34]\), the squared distance to old \(B_+\)'s gate is bounded above by the CAT(0) convexity bound from \(A,W\). Subtract the squared hyperbolic target with the old \(B_+\) tail removed. The difference is strictly concave on this interval, since \(H-\tanh H-\lambda_{B_+}>0\) for this target and \(H\) is increasing (checked at \(d\)). At \(.34\) the upper defect is \(<-.00012507\) and its derivative is \(>.0077750\), so it is negative throughout.
* On \([.34,s-.002]\), the known angle at \(W\) between the copied-axis germ and \(Wq_{X_+}\) gives a lower squared distance to old \(X_+\)'s gate. Subtract the expected squared cap length. This defect is strictly concave because \(H\ge1\) and \(H-\tanh H-\lambda_{X_+}>0\); its endpoint bounds are \(>.0006073\) and \(>.0001419\), so it is positive throughout.
* For \(0<s-r\le.002\), let \(\delta=s-r\) and let \(c_\pm\) be the actual copied-page cosines between \(WA\) and \(Wq_{X_\pm}\). The real cap-to-\(X_\pm\) lengths agree, say \(L_X\). The CAT(0) angle comparison anchored at \(W\) gives \(d(X_+^{\rm gate},Z_r)\ge L_X-c_+\delta\). The route through the real contact \(q_{X_-}\) gives
\[
 d(X_-^{\rm gate},Z_r)
 \le L_X-c_-\delta+\frac{\delta^2}{2(e_--\delta)},\qquad e_-=\|W-q_{X_-}\|.
\]
The additive correction follows by rationalizing the Euclidean norm in the copied page. The certified lower bound for \(c_--c_+-.002/[2(e_--.002)]\) is \(>.00136\). Thus the two old \(X\) cap distances are unequal throughout that short interval. At \(r=s\) the cap is already strictly too close to \(X_\pm\) compared with the requested hyperbolic \(Y\)-radius, by the terminal-tail derivative argument.

Central inversion of the prescribed original and copied coordinates handles the negative ray and the \(Y_+Y_-\) segment. This transfers the verified local copied-page geometry by construction; it does not assume a globally invariant spectral character. This gives the three previously untested radial segments among the nine old labels. Replay: [exact interval checker](../experiments/atg-r131-frozen-moderate-Y-division-no-go-q54.mjs).

### A \(Y\) terminal and a nonradial planar terminal

Consider \(F_i\to Y_+\), where \(F_i\) is one of \(X_\pm,A_\pm,B_\pm\). Both terminal tails are excluded by the strict hyperbolic triangle inequality against the known distance to \(O\). The middle geodesic is the genuine selected tape from \(P_i\) to \(q_i\) in the old flat, followed by \(q_i\) to \(W\) in its copied flat. Parametrize each leg by a linear \(u\in[0,1]\). The two distances to the segment endpoints again force any putative new point onto this exact tape. Its desired distance to any other old anchor \(F_j\) is given by the hyperboloid interpolation formula in the linked frozen-seven proof.

On the old-flat leg the actual distance to \(F_j\)'s gate is already fixed, so a strict residual in either direction excludes that \(u\). On the copied leg, let \(M\) be its point, \(\ell=\|q_i-W\|\), and \(u\) its fraction from \(q_i\). Write \(D_0=\|q_i-P_j\|\), \(D_1=d(W,P_j)\). The following four conditions are independent lower and upper controls for its distance to the gate \(P_j\):
\[
\begin{aligned}
d(M,P_j)&\ge\|q_i+u\ell\,\widehat{(q_i-P_i)}-P_j\|,\\
d(M,P_j)^2&\ge D_1^2+(1-u)^2\ell^2-2D_1(1-u)\ell\cos\angle(q_i,W,q_j),\\
d(M,P_j)^2&\le(1-u)D_0^2+uD_1^2-u(1-u)\ell^2,\\
d(M,P_j)&\le d(P_j,q_j)+\|q_j-M\|.
\end{aligned}
\]
Use \(P_O=O,\ q_O=A,\ D_1=s\) when the selected witness is the center.

For the first bound, \(q_i\to P_i\) and \(q_i\to M\) are opposite geodesic germs, so the Alexandrov angle from \(q_i\to M\) to the retained old-flat \(q_i\to P_j\) is at least the supplementary old angle. CAT(0) hinge comparison then gives exactly the old-flat straight-continuation lower bound. The second uses the actual copied-page angle at \(W\); the third is the CAT(0) squared convexity inequality along \(q_iW\); the fourth is an actual path through the old protected exit \(q_j\). Add the true old terminal tail \(\lambda_j\) to all cap bounds before comparing to the hyperbolic distance. This logic does not assume the exact distance in any missing individual cross-price.

For each of the six pair types, adaptive outward Q54 arithmetic covers both complete \(u\)-intervals. Every accepted cell has one strict witness, expressed in coshes. The accepted leaf counts on the planar/copied legs are \(5/50,6/52,32/71,91/69,53/63,97/63\); minimum lower bounds on the absolute signed witness gap over these cells are \(2.046\cdot10^{-8}\) and \(8.748\cdot10^{-8}\), respectively. Floating calculations only propose which exact inequalities to try; they never certify a cell. Replay: [exact interval checker](../experiments/atg-r131-frozen-Y-nonradial-division-no-go-q54.mjs). Inversion gives the other six pairs with \(Y_-\).

Together these are \(21+3+12=36\) segments. This rules out adding a **new distinct** tenth mark by dividing any one of the old segments in the fixed actual R129 hull. The already listed origin on several old diameters is not a new mark. It does not rule out arbitrary new points, reselecting the old hull, a different spectral extension, or changes to the underlying pricing model.
