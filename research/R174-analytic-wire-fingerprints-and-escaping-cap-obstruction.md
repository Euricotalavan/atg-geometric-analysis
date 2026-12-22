# Anchor matching: an analytic metric substitute and an escaping-cap normalization obstruction

These are two complementary statements about the finite-block route of R173. The first gives a sufficient **metric** substitute for common tensor fingerprints under a genuine analytic regularity assumption. The second shows why normalizing at large moving caps cannot by itself cheapen the common-price comparison.

## 1. Common analytic regularity plus small shared wire tests

Fix a finite X list, one field \(k\), one physical unit, and a compact Y interval \(J=[0,L]\) in nominal arclength. For each refinement \(n\), allow arbitrarily many distinct actual priced blocks, each with a common positive exact X and Y anchor cap long enough for \(J\). The original finite X marks and each desired Y station are the true fractions on their actual cap geodesics. Let \(f^{(a)}_{n,j}(t)\) be the mixed distance from X-magnitude \(a\) to \(Y_t\) in the complete canonical hull of block \(j\)'s anchor character. Use the analogous two signed sides if signed rails are directly supplied.

Assume the **physically attained** real profiles \(f^{(a)}_{n,j}\) all extend holomorphically to one connected open complex neighborhood \(\Omega\supset J\), with locally uniform bounds independent of \(n\) and \(j\) (one per fixed \(a\) is enough). On one fixed nonempty real seed subinterval \(I\subset J\) of positive length, require a common finite mesh of spacing \(\eta_n\to0\), with all blocks' seed wire values agreeing to accuracy \(\epsilon_n\to0\) at every mesh point. It is enough that they all lie within \(\epsilon_n\) of the same vector of real seed values; that vector need not be a price or a geometry. Then
\[
 \lim_{n\to\infty}\sup_{j,k,a}\sup_{t\in J}
       |f^{(a)}_{n,j}(t)-f^{(a)}_{n,k}(t)|=0.
\]
Indeed the true distances on arclength rays are 1-Lipschitz, so the pairwise seed difference is at most \(2\epsilon_n+2\eta_n\) on all of \(I\). If the conclusion fails, fix a bad magnitude along a subsequence (the list is finite), and select a bad pair of block profiles from each of those refinements. Their difference is a locally bounded family of holomorphic functions on \(\Omega\). Montel gives a locally uniformly convergent subsequence. Its limit vanishes on \(I\), hence on all of \(\Omega\) by the identity theorem, contradicting failure of uniform convergence on compact \(J\). The same proof gives a finite seed test for a prescribed error \(\rho\) if the family is subject to a specified fixed locally uniform holomorphic envelope: otherwise finer meshes and smaller tolerances would contradict the established sequential assertion. This is qualitative, not an effective condition number without further complex-domain estimates.

Consequently each block may separately check only its assigned mixed target subset, plus the shared seed wire samples and the regularity certificate. Choosing one actual block's hull transfers the other blocks' metric rows with vanishing error. Nothing asserts that their full tensor prices become equal, nor keeps an arbitrary previous character; an exact compatible price comes from the chosen hulls and the usual fixed-field finite-menu limit after this metric comparison. Exact common seed **interval** values + real analyticity of the true profiles over a connected real interval already suffice by the real identity theorem, with no approximation. For a cofinal moving cap, impose the uniform complex hypothesis separately on each fixed bounded test interval, not merely on a changing short subinterval at either end.

This is a conditional route with a real additional optical test. A common complex neighborhood is plausible when the profiles arise from a finite analytic relay sequence with true minimizer ownership, strict inward/unsquared signs and quantitative implicit Jacobian margins on the whole bounded interval. It is **not** supplied by CAT(0), the first polynomial source alone, smoothness of the desired target, finite point witnesses, or separate real analytic germ intervals ending at branch switches. Certifying real support/analytic continuation through the missing range remains a construction problem. Fixed bounded semialgebraic formats cannot provide cofinal approximation to the hyperbolic target on a positive-length seed interval (or on a cofinal covered interval) by the R173 finite-diagnostic obstruction. Agreement of a family on an arbitrary nonhyperbolic seed alone is not excluded.

## 2. Normalized matching can become vacuous at large caps

Fix \(A>0\), let \(B\to\infty\), put \(H_B=h(A,B)=\operatorname{arcosh}(\cosh A\cosh B)\), and work in a field admitting both the Euclidean-plane and tripod priced models (for instance the current admitted finite fields). There are full physical priced anchor characters \(P_B\) (Euclidean triangle) and \(Q_B\) (tripod) with the identical exact three anchor wires
\[
 OF=A,\qquad OG=B,\qquad FG=H_B.
\]
All triangle inequalities are strict, so both constructions are nondegenerate. The tripod is a real tree [Grenfell Thm. 1.1](https://hexagonmath.org/pdf/2612.03435v1#page=1); the Euclidean triangle is a restriction of the genuine priced plane from EGT, as used in R165. Let \(\delta_P,\delta_Q\) be the respective full three-anchor binary diagonal scales. Both lie in \([B,A+B]\) by the wire lower and star upper bounds.

For any fixed nonzero three-anchor tensor \(T\), let \(q_F\) be its F-leg dimension and \(r\) its bipartite flattening rank across \(G\mid OF\). Moving F to O in either physical system costs at most \(A\log_2q_F\) by EGT (2.2). After grouping the coincident O and F slots, the two-site tensor's price is \(B\log_2 r\): rank classifies bipartite tensors under mutual restriction. Thus
\[
 |P_B(T)-B\log_2r|,\ |Q_B(T)-B\log_2r|\le A\log_2q_F .
\]
Consequently on every fixed finite list of nonzero tensors, the **normalized log-price** values \(P_B(T)/\delta_P\) and \(Q_B(T)/\delta_Q\) come within \(O_{A,T}(1/B)\) of one another (individually, within \(A(\log_2q_F+\log_2r)/B\) of \(\log_2r\)). Zero tensors have normalized spectral value zero in both and are not compared by log subtraction. This bound does not apply uniformly to tensors whose dimensions or powers grow with \(B\).

Nevertheless their actual row from \(F=X_A\) to a fixed true arclength \(Y_{t_0}\) remains physically separated. Put \(c=\log\cosh A<A\), and take \(0<t_0<(A-c)/2\). Since \(H_B=B+c+O(e^{-2B})\), the tripod branch station on its Y rail, \((A+B-H_B)/2\), is \(>t_0\) for all large \(B\). Thus its row is \(A-t_0\). The Euclidean cap angle has
\[
 \cos\angle FOG=\frac{A^2+B^2-H_B^2}{2AB}\longrightarrow -c/A,
\]
so its row tends to \(\sqrt{A^2+t_0^2+2ct_0}>A\). The limiting row discrepancy is strictly larger than \(t_0\), even though all fixed-format normalized comparisons tend to equality and even though the three physical anchor wires were exact in both.

Therefore large-cap matching requires physical prices or stronger information, not equality up to \(o(1)\) at the diverging normalization scale on a fixed list. Even after subtracting the identical divergent principal term \(B\log_2 r\), the bounded physical residuals are not shown to match. This example does not obstruct the R173 finite comparisons on a fixed cap or with appropriate cap-dependent physical tolerances, nor does it prove impossibility of the required hyperbolic common character.

## 3. An explicit propagation bound if a tube radius and price-row envelope are known

The normal-family step has a direct quantitative substitute. Write \(g\) for a difference of two achieved canonical rows. Suppose the whole real \(J=[0,L]\) has a common holomorphic neighborhood containing the closed disks of radius \(8r\) about every point of \(J\), \(|g|\le M\) on those disks, and \(|g|\le d\le M\) on a seed real segment \([x_0-r,x_0+r]\subset J\). A mesh version obtains this \(d\) by the physical Lipschitz error already noted above.

For \(m\ge1\) use polynomial interpolation at \(m+1\) equally spaced real nodes in that seed. On \(|z-x_0|\le2r\) the sum of the moduli of its Lagrange weights is at most
\[
 \left(\frac{3m}{2}\right)^m\sum_{i=0}^m \frac1{i!(m-i)!}
 =\frac{(3m)^m}{m!}\le 9^m
\]
(using \(m!\ge(m/e)^m\) and \(e<3\)). The Cauchy remainder on the circle of radius \(8r\) is at most \((4/3)M(3/7)^{m+1}\), because each node contributes at most \(3r\) to the numerator and at least \(7r\) to the denominator, while \(8r/(8r-2r)=4/3\). This formula includes the elementary one-node case \(m=0\). For \(d>0\) choose \(m=\lfloor\log(M/d)/\log21\rfloor\). Putting \(\alpha=\log(7/3)/\log21>0\), the sum of the two bounds is \(\le(7/3)M(d/M)^\alpha\) on the radius-\(2r\) seed disk (take limit \(d\downarrow0\) if necessary). 

To continue to any point of \(J\), move the disk center in steps of length at most \(r\). The radius-\(r\) disk at a new center lies inside the old radius-\(2r\) disk. Hadamard's three-circles theorem at radii \(r,2r,4r\) bounds the new radius-\(2r\) supremum by the geometric mean of its radius-\(r\) bound and \(M\). With \(N=\lceil L/r\rceil\) steps enough in either real direction, this gives the explicit uniform bound
\[
 \sup_J |g|\le M\left[\min\left\{1,\tfrac73(d/M)^\alpha\right\}\right]^{2^{-N}}.
\]
This supplies a finite prescribed seed accuracy for any given physical tolerance and a specified tube/envelope. It can deteriorate rapidly as the tube narrows or the gap length grows. It is an analytic propagation certificate for true profiles after one has verified their complex regularity, not an assertion that local optical signs imply that tube.
