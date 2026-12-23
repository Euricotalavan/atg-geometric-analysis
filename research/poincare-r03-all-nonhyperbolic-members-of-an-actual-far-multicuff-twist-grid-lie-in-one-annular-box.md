# All nonhyperbolic members of a far multicuff twist grid lie in one uniformly bounded exponent box

Let \(A\cup_\Sigma B\) be an actual closed orientable genus-\(g\) Heegaard splitting, \(g\ge2\). Let \(\Gamma=\{b_i\}_{i=1}^k\) be actual disjoint essential pairwise nonparallel level cuffs, each at distance at least three from both true disk sets. In the actual marked grid obtained by changing the \(B\)-marking by \(F_{\mathbf n}=\prod_i T_{b_i}^{n_i}\), there is a center vector \(\mathbf r\in\mathbb Z^k\), obtainable from two original disk projections at each cuff, and a constant \(R_g\) from the single-cuff Feller–Sisto–Viaggi theorem such that all nonhyperbolic closed outputs lie in
\[
                      |n_i-r_i|<R_g+32 \quad\text{for every }i .
\]
If a coordinate satisfies \(|n_i-r_i|\ge R_g+32\), the closed output is hyperbolic and its actual \(b_i\) is isotopic to an individual geodesic of length at most \(C_g/(|n_i-r_i|-32)\). No connectedness hypothesis on the cut level is needed. The statement localizes parameters, unlike the explicit cardinality \(12^{k-1}k!\) for simply connected outputs; here \(R_g\) is the threshold from the cited theorem. Separate single-cuff applications do not assert simultaneous link isotopy.

## 1. The actual annular action and a uniform bound for the other coordinates

Use the annular arc graph for the genuine cuff \(b_i\): vertices are spanning proper arcs of the compactified cyclic annular cover, with their endpoints fixed in the isotopy, and edges connect arcs that can be realized with disjoint interiors. This is the convention of [Masur–Minsky §2.4, Eqs. (2.3)–(2.6)](https://arxiv.org/pdf/math/9807150#page=16) and [Feller–Sisto–Viaggi, Definitions 7.1–7.2, PDF pp. 43–44](https://pagine.dm.unipi.it/~a058753/EffHypLenBnd-FellerSistoViaggi.pdf#page=43). A curve crossing \(b_i\) has nonempty projection of diameter at most one. Mapping classes preserving the cuff act by arc-graph isometries, equivariantly on these projections. Write \(T=T_{b_i}\) for the true surface twist, not the formal fixed-endpoint twist of the compactified annular cover.

For a selected arc \(v\) projecting from an actual simple curve crossing \(b_i\), the true surface formula (2.6) gives
\[
              |n|\le d(v,T^nv)\le |n|+2 .
\]
Indeed the projection-set union diameter is \(|n|+2\) for \(n\ne0\), and each of the two constituent projection sets has diameter at most one; (2.6) for the physical twist need not be an exact arc-to-arc displacement formula. The lower and upper inequalities for one projected arc are what is needed here. Its true \(T\)-orbit is 3-dense in the arc graph. To see this, let \(f\) be the integer-coordinate quasi-isometry of (2.5), so \(|f(a)-f(b)|\le d(a,b)\le|f(a)-f(b)|+2\). For \(f_j=f(T^jv)\) the displacement inequalities give
\[
            |j-m|-2\le |f_j-f_m|\le |j-m|+2 ,
       \qquad |f_{j+1}-f_j|\le3 .
\]
The positive and negative rays of \(f_j\) tend to opposite infinities: each tends away from \(f_0\) and its sign cannot change past a fixed index by the step bound, while equal directions would make \(|f_j-f_{-j}|\le4\) for large \(j\). Any target integer is therefore within one of some \(f_j\) (consider the two integers immediately before and after a crossing), giving graph distance at most three to the orbit.

Complete the actual cuffs to level pants, and choose an actual elementary transversal \(a_i\) of \(b_i\) in the one-holed torus or four-holed sphere made by its adjacent pants. It has genuine crossings of \(b_i\) and is disjoint from all other pants cuffs. Every product \(F_{\ne i}\) of arbitrary powers of the other given twists fixes the isotopy class of \(a_i\) and commutes with \(T\). For \(v\in\pi_{b_i}(a_i)\), it follows that \(d(v,F_{\ne i}v)\le1\). Use the 3-dense actual orbit of \(v\): for any arc \(y\), choose a true \(T^jv\) at distance at most three and compare it to its translate. Thus
\[
                            d(y,F_{\ne i}y)\le7
\]
with no dependence on the number or size of the other twist powers.

## 2. The original marking gives the center and the hyperbolic test

Because the cuff is diskbusting on each true side, its annulus is a hole for each actual disk complex; [Masur–Schleimer, Theorem 10.1](https://sschleimer.warwick.ac.uk/Maths/2012geom_disk_complex.pdf#page=18) bounds each of the two annular disk-image diameters by eleven. This remains true on the retwisted \(B\)-side by the equivariant isometry. Choose \(x_i\in\pi_{b_i}\mathcal D(A)\) and \(y_i\in\pi_{b_i}\mathcal D(B)\) from actual disks. Pick the integer \(r_i\) with \(d(x_i,T^{r_i}y_i)\le3\) supplied by the true dense orbit argument of §1. For the tuple \(\mathbf n\), the indicated opposite projected arc is \(T^{n_i}F_{\ne i}y_i\). Consequently
\[
 \begin{split}
 d(x_i,T^{n_i}F_{\ne i}y_i)&\ge |n_i-r_i|-3-7,\\
 \operatorname{dist}\bigl(\pi_{b_i}\mathcal D(A),\pi_{b_i}(F_{\mathbf n}\mathcal D(B))\bigr)
       &\ge |n_i-r_i|-32 .
 \end{split}
\]
In the second line \(\operatorname{dist}\) is the minimum between the two arc sets; subtracting the two diameter bounds accounts for every pair and so is also a lower bound for the annular set coefficient in the cited theorem.

Each cuff's two true distances to the \(A\) and moved \(B\) disk sets are unchanged since the entire tuple fixes that actual cuff. Both halves are therefore pared acylindrical at this individual cuff by [Feller–Sisto–Viaggi Lemma 2.5(ii)](https://doi.org/10.1112/S0010437X24007565). Apply [Feller–Sisto–Viaggi, *Effective hyperbolization and length bounds for Heegaard splittings*, Theorem 2, PDF p. 3](https://pagine.dm.unipi.it/~a058753/EffHypLenBnd-FellerSistoViaggi.pdf#page=3). Its annular-coefficient threshold \(R_g\) suffices independently of the nonannular sum. Its upper geodesic-length bound is \(C_g S/(S^2+d^2)\), where \(S\ge1\) is the nonannular star and \(d\) the actual annular coefficient, hence at most \(C_g/(2d)\). The above concrete lower bound on \(d\) proves the claimed uniform box and the length bound for the actual single core. This is an application of the cited single-cuff hyperbolization to each closed member separately, not an assumption about connectivity or an identification of a different filling as the original.
