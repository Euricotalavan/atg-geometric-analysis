# Uniform separated-bank approximation on a whole Fermi rectangle

This audited supplement quantifies the existing R179 geometric approximation; it changes neither the field/relative-selector input nor existing whole-surface exact pricing. It gives a uniform geometry bound and page count, not complexity of computing a finite spectral character.

Take a global Fermi metric
\[
 g=dx^2+G(x,t)^2\,dt^2
\]
on a smooth Hadamard surface, with the usual normalization \(G(0,t)=1\) and \(G_x(0,t)=0\). Convexity in \(x\) and \(G\ge1\) follow from the normal Jacobi equation or the previously audited R179 Fermi proof. Let \(Q=[-R,R]\times[t_0,t_0+T]\) with \(R,T>0\), let \(M=\max_QG\), and take anisotropic rectangle Lipschitz constants
\[
 |G(x,t)-G(y,s)|\le L_x|x-y|+L_t|t-s| .
\]
Put \(D_*=2R+MT\) and \(\delta=T/N\). Use precisely one compatible separated chain of \(N+1\) actual Euclidean planes for this rectangle: rails at the subdivision phases and alternating compact convex epigraph gates at the midpoint phases, with lip height \(\frac{\delta}{2}G\) and any common top magnitude \(H>\frac{\delta}{2}M\). The entire sets in each intervening page have opposite nonzero height signs, since \(G\ge1\). No positive auxiliary floor is necessary in these genuine Fermi coordinates. Round each marked phase to a nearest rail, preserving \(x\). For **all** pairs in \(Q\), in this same priced chain,
\[
 \boxed{\quad
 \big|d_{\rm bank}(\operatorname{round}p,\operatorname{round}q)-d_g(p,q)\big|
 \le\delta\big[M+L_xD_*+L_t T\big].
 \quad}
\]
The hypothesis needed to compare with the *global*, rather than intrinsic rectangle, target distance is the exact confinement explained below. In particular \(O(1/\varepsilon)\) planes suffice for fixed cap and curvature-coordinate constants to give additive metric error \(\varepsilon\), independent of the number of labels or their minimum longitudinal separation. The proof of exact page pricing remains the known separated-bank selector/cofinal construction.

## Exact confinement, without a smooth monotone parametrization

The global Fermi distance between points of \(Q\) equals the intrinsic rectangle distance. First orient a competing absolutely continuous path from its lower \(t\)-endpoint to its upper \(t\)-endpoint. Replace \(t\) by its running maximum clipped to those two endpoint levels, keeping \(x\) unchanged. The clipped maximum is absolutely continuous, by the absolute-continuity variation bound on the original coordinate over disjoint intervals. Its derivative is either zero or the original nonnegative derivative at times when the clipped value agrees with the original \(t\), almost everywhere. This follows from local constancy off contact and equality of derivatives almost everywhere on the contact set. Therefore transverse cost never increases, even for \(t\)-dependent \(G\); the horizontal velocity is unchanged. Next clip \(x\) into \([-R,R]\). Clipping decreases the horizontal speed, and pointwise \(G(\operatorname{clip}(x),t)\le G(x,t)\) by convexity and the global minimum at \(x=0\). This second comparison is essential when using a cap in the whole surface: convexity of a general \(G(x,t)\) alone would not supply it if its \(x\)-minimizer is outside the cap. For a metric defined intrinsically on \(Q\), no global clipping assertion is needed. The same procedure supports horizontal-then-vertical trials costing at most \(D_*\). Nothing uses a bound on \(dx/dt\), or strict monotonicity of the phase.

## Mesh-node distances

Take distinct mesh endpoints; phases can be reversed for traversal. Each pure Euclidean arm has a span \(\alpha\in\{\delta,\delta/2\}\) in target phase. Between adjacent lip points its norm is \(\sqrt{(\Delta x)^2+\alpha^2 w^2}\), where \(w\) is the average of \(G\) at its two midpoint controllers, or the single midpoint evaluation for an endpoint half-span. Same-rail endpoints have exact distance \(|\Delta x|\), both in the pure plane and in the target.

**Upper.** On an arbitrarily close-to-minimal monotone competitor for the two mesh endpoints, take its actual positions at each half-cell crossing. For a span with total horizontal variation \(V\), the cell rectangle containing that part of the path has horizontal width at most \(V\) and phase width \(\alpha\). With \(m\) the minimum of \(G\) there, Minkowski bounds the true length on the span below by \(\sqrt{(\Delta x)^2+\alpha^2m^2}\). The lip chord's error above it is at most
\[
 \alpha(w-m)\le \alpha(L_xV+L_t\alpha).
\]
Here we used the 1-Lipschitz bound of the Euclidean norm in its vertical component, with the sampled weight in the same rectangle. Summing uses \(\sum_i V_i\le D_*+o(1)\) and \(\sum_i\alpha_i\le T\), so the total model upper error is at most \(\delta(L_xD_*+L_tT)\).

**Lower.** Take an actual minimizing Euclidean route in the compact controllers. Lower every height to its lip: adjacent controllers have opposite signs, the two endpoint rails are zero, and lowering therefore weakly decreases every arm. It remains a permitted minimizing lip route. Interpolate each horizontal coordinate linearly over its phase span. The resulting actual target path stays in \(Q\). Its span cost exceeds the lip chord by at most \(\alpha(L_x|\Delta x|+L_t\alpha)\), by comparing to the maximum weight on that span's rectangle (constant horizontal velocity on that span). The summed \(|\Delta x|\) is bounded by the minimizing Euclidean route length, which is at most \(D_*\): choose any model gate route monotone in \(x\), each arm costing at most \(|\Delta x|+M\alpha\). This proves the reverse comparison with the same bound.

Each of the two rounding operations costs at most \(M\delta/2\) by the corresponding vertical target path within \(Q\). This gives the bound for arbitrary phases, including points arbitrarily close longitudinally or rounded to the same rail. Since by the separated-tree theorem the arm minimization is the actual model distance simultaneously, no per-pair spectral choice is being made.

## Optional positive floor and the hyperbolic sharpening

If a proof uses the conventional \(G+\eta\) floor with \(\eta>0\), compare the two formal lip route formulas at identical horizontal positions (choose caps large enough). Along each normal arm the vertical component increases by exactly \(\eta\alpha\), so the bank minimum can only increase and increases by at most \(\eta T\). This gives the additional \(\eta T\) term while retaining the rounding bound \(M\delta\) relative to the original target. The comparison of route infima does not require the zero-floor model to have been priced; even for a nonnegative coefficient vanishing at a boundary it is an algebraic comparison of these formulas, and the strictly positive floor produces the admissible separated bank. Where \(G\ge1\) there is no reason to introduce this extra error term.

For the hyperbolic Fermi strips of R183d §4, \(G=\cosh x\) is independent of \(t\), and the sharper bound is \(\delta[\cosh R+(\sinh R)(2R+T\cosh R)]\). The aperture \(R\) can be the actual chosen symmetric cap radius rather than an inflated bound on individual near-minimizers, by exact horizontal clipping. Boundary rails at \(t=0\) stay literal and are not rounded. This improves the uniform compact-rail estimate in the crossing curved-halves-on-flat-plane application, not the new geometric scope of that application.
