# R127: Frozen R126 tangent compatibility excludes every extra radius 0<ε≤.0026638

This is a CAT(0) rigidity statement for a specified realized old geometry, not a failure of the 10-point distance table in all spectra. The geometric hypothesis is that an actual isometric open flat at the origin and the initial segments of all eight rays are retained. In the priced construction this is guaranteed by preserving the full auxiliary priced configuration, including the planar diamond around O and the axial entrance labels, via [Zhou, Proposition 3.15](https://arxiv.org/pdf/2611.38525v3#page=55). The old nine terminal distances alone need not fix those directions.

Let O be in an open piece of a genuinely Euclidean 2-plane in the old CAT(0) host. Suppose that for each of four matched pairs at radius r, the actual germs at O form opposite planar directions ±u, while their intended H² directions are ±v. For the unit X and Y pairs use u=v=e_x,e_y, as in the R126 construction. For the two off-axis pairs use u=Q/rho and v=(c,sqrt(1−c²)) from its exact old seed. Initial germs are unchanged by subsequent gluing of tails. Let P be a proposed new point at actual radius ε, with target unit polar direction w in H². Let E be a proposed upper bound on ε with E<min r. Assume all eight wire targets are correct.

On the real vector space of planar directions define
b(u)=lim_{a↓0} [d(P,O+a u)−ε]/a.
The limit exists and is finite since distance is convex along Euclidean short segments and 1-Lipschitz. Pointwise limits of the rescaled convex distance functions make b convex, and b is positively homogeneous. Thus it is subadditive and b(u)+b(−u)≥0. Along any old arm γ of length r and unit initial direction u, the CAT(0) CN inequality makes d(P,γ(s))²−s² convex, with right derivative 2ε b(u) at s=0. Consequently
d(P,F)^2≥ε²+r²+2 ε r b(u).

The hyperbolic target for one arm has cosh h(s)=cosh r cosh s−(v·w)sinh r sinh s. For 0≤s≤ε≤E<r, h>0, h'(0)=−v·w, |h'|≤1, and h''=coth(h)(1−h'^2). Therefore
(h²)''=2+2(1−h'^2)(h coth h−1)≤2[1+(r+E)^2/3].
Here h≤r+E and x coth x≤1+x²/3 for x>0; multiply by sinh x and compare Taylor coefficients, which are 4n(n−1)/[3(2n+1)!] for x^(2n+1), including zeros at n=0,1. Taylor's bound then yields b(u)≤−v·w+κ_r ε, κ_r=(r+E)^2/(6r), and the opposite arm yields |b(u)+v·w|≤κ_r ε.

Applying the latter to e_x,e_y and using subadditivity and b(−u)+b(u)≥0 yields
|b(u)+u·w|≤κ_1 (|u_x|+|u_y|) ε.
Hence for each off-axis i the distortion η_i=u_i−v_i satisfies
|η_i·w|≤C_i ε, C_i=κ_{r_i}+κ_1(|u_ix|+|u_iy|).
Let \(\Delta=\det(\eta_A,\eta_B)\ne0\) and \(J\) be planar rotation by \(\pi/2\). Write \(\ell_i=\eta_i\cdot w\). The exact inverse identity
\[
 \Delta w=\ell_B J\eta_A-\ell_A J\eta_B
\]
and the bounds on the two \(\ell_i\) give
\[
 |\Delta|\le\varepsilon\sqrt{C_A^2|\eta_B|^2+C_B^2|\eta_A|^2+2C_A C_B|\eta_A\cdot\eta_B|}.
\]
This bound is uniform in the direction \(w\).

Take \(E=0.0026638\). The [exact outward interval checker](../experiments/check-r127-frozen-flat-radius-obstruction.mjs) bounds the denominator above by \(0.001068113188\), the determinant strictly away from zero, and a lower bound for the quotient of \(0.00266388232798\). Therefore \(\varepsilon>E\), a contradiction. This excludes every new radius in \((0,E]\) under the actual frozen-germ hypothesis, with no constraint on where the new point lies or on the number of new stages. The old nine terminal distances by themselves do not determine these actual directions. This is not a sharp cutoff, nor an obstruction to reselecting the old geometric configuration.

## Lean check of the planar determinant step

The squared inverse identity and squared bound are formalized in [R127Determinant.lean](https://github.com/Euricotalavan/atg-geometric-analysis/blob/9e1e089e530831c1928963cae783852c7fe26394/lean-analysis/R127Determinant.lean). Both statements passed [pinned Mathlib CI](https://github.com/Euricotalavan/atg-geometric-analysis/actions/runs/50806628989/job/156793940643); the audit lists only `propext`, `Classical.choice`, and `Quot.sound`. This validates the scalar determinant step, not the CAT(0) argument, the interval calculation, or any complete spectral realization.
