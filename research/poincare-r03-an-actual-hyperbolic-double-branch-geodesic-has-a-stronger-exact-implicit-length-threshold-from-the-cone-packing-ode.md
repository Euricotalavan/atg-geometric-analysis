# An actual hyperbolic double branch geodesic has a stronger exact implicit length threshold from the cone-packing ODE

**R616 — quantitative refinement of the earlier R615 increasing-angle estimate, not an independent source-recognition mechanism.** Supply the genuine closed orientable smooth hyperbolic \(X\), actual isometric positive involution \(\tau\) with one fixed circle \(J_0\), and its actual simply connected underlying quotient \(Q\), with genuine cone circle \(J\) of angle \(\pi\), as in [the coarse uniform length theorem](poincare-r03-an-actual-hyperbolic-double-with-cyclic-branch-over-a-simply-connected-source-has-a-uniform-positive-branch-geodesic-length.md). The two genuine branch circles have common length \(\ell_0\). The following larger lower bound uses the full Hodgson–Kerckhoff packing differential inequality, rather than a prescribed cutoff radius.

Define the exact functions and constants
\[
 k=3.3957,\quad u_c=\tanh(0.531),\quad
 f(u)=k\,\frac{u(1-u^2)}{1+u^2},\quad
 G(u)=\frac12\log(1-u^2)-\frac{1}{1+u^2}
 \quad(u_c\leq u<1).
\]
Let \(u_\dagger\) be the unique solution in \((u_c,1)\) of
\[
 G(u_c)-G(u_\dagger)=\log 2.
\]
Then the genuine branch geodesic must satisfy
\[
 \boxed{\ell_0\ \geq\ \frac{f(u_\dagger)}{\pi}.}
\]
The constant is approximately \(0.058838\) (numerically \(u_\dagger\approx0.9439006626\)). The exact implicit equation defines the constant and the proof does not require numerical root-finding.

## 1. Analytic domain and the smooth upstairs tube

Hodgson–Kerckhoff (HK), [*Universal bounds for hyperbolic Dehn surgery*, Annals of Mathematics 162 (2005), 367–421](https://annals.math.princeton.edu/wp-content/uploads/annals-v162-n1-p06.pdf), define \(h(r)=f(\tanh r)\) on the decreasing branch \(r\ge0.531\) (Lemma 5.2, p. 405). Hence \(f\) is strictly decreasing on \([u_c,1)\), tending to zero at \(1\). Direct differentiation gives
\[
 G'(u)= -\frac{u}{1-u^2}+\frac{2u}{(1+u^2)^2}
       =\frac{u^2}{1+u^2}\frac{f'(u)}{f(u)}<0 .
\]
Thus \(G(u_c)-G(u)\) is strictly increasing to \(+\infty\); this proves existence and uniqueness of \(u_\dagger\).

We record an elementary rigorous check that \(f(u_\dagger)/\pi<0.111\), so the initial smooth tube estimate can be used without any numerical root. For \(x=u^2\in[0,1)\), \(\log(1-x)\le-x\), so
\[
 G(u)\le -x/2-1/(1+x)\le 1/2-\sqrt2<-0.9
\]
(the quadratic-free final inequality follows from \(y/2+1/y\ge\sqrt2\) with \(y=1+x\)). Also \(G(0.9)>-0.9-100/181>-1.46\), since \(e^{1.8}>100/19\) follows already by retaining the first four positive Taylor terms, and therefore \(\log(0.19)>-1.8\). It follows that
\[
 G(u_c)-G(0.9)<0.56<2/3\le\log2 .
\]
Here \(\log2\ge2/3\) follows by integrating \(1/t\) from \(1\) to \(2\) and using Jensen's inequality, or the tangent at \(3/2\). Since \(u_c<0.9\), the unique solution has \(u_\dagger>0.9\). Consequently \(f(u_\dagger)<f(0.9)<0.321\), and \(\pi>3\) gives \(f(u_\dagger)/\pi<0.107<0.111\).

Suppose for contradiction that the genuine common length \(\ell_0<f(u_\dagger)/\pi\). By HK p. 414 (smooth geodesic tube estimate immediately before Corollary 6.3, citing Gabai–Meyerhoff–Milley Theorem 3.1), its actual simple smooth fixed geodesic \(J_0\subset X\) has an embedded metric tube of radius at least \(0.982\). The actual isometry \(\tau\) fixes this geodesic pointwise, preserves its tube and acts by the normal half-turn. Its quotient is the genuine angle-\(\pi\) tube in the actual cone pair \((Q,J)\), with no other singular component. In particular the initial maximum radius \(R\) is greater than \(0.531\). This is the same true metric argument as in the predecessor; it makes no general assertion that a short cone geodesic in an arbitrary singular metric has a large tube.

## 2. Exact integration on the actual cone-angle path

The actual cone deformation starts at \(\alpha=\pi\) and increases \(\alpha\) via HK's local cone-angle theorem [28, Theorem 4.8], explicitly invoked in HK pp. 369–371. Define \(A(\alpha)=\alpha\ell(\alpha)\), where \(\ell(\alpha)>0\) is the real singular length on this path on the actual fixed pair \((Q,J)\). Set \(A_c=h(0.531)=f(u_c)\). The initial value \(A_0=\pi\ell_0<f(u_\dagger)<A_c\).

On any initial path portion where \(A<A_c\), the radius-retention argument in the proof of HK Theorem 5.4 (printed pp. 405–406) gives \(R\ge0.531\): the true initial radius was greater, and Proposition 5.3 keeps the maximal tube radius on the large-radius inverse branch as long as its product bound holds. Proposition 5.3 now gives \(R\ge\rho=h^{-1}(A)\), with the inverse on \([0.531,\infty)\). Let \(u=\tanh\rho\); this is the uniquely determined point of \([u_c,1)\) with \(f(u)=A\).

Theorem 2.7 and Proposition 5.5 (HK pp. 384, 406) give, on that path,
\[
 \frac{\alpha}{A}\frac{dA}{d\alpha}
 =1+\frac{\alpha}{\ell}\frac{d\ell}{d\alpha}
 \le 2+\frac{1}{\sinh^2\rho}
 =\frac{1+u^2}{u^2}.
\]
We use the upper, not the lower, derivative bound. Since \(G'(u)=\frac{u^2}{1+u^2}\frac{f'(u)}{f(u)}\), the chain rule (regardless of the sign of \(A'\)) yields
\[
 \frac{d}{d\alpha}G(u(\alpha))
 =\frac{u^2}{1+u^2}\frac{A'(\alpha)}{A(\alpha)}
 \le\frac1\alpha .
\]
Integrating from the actual initial angle gives
\[
 G(u(\alpha))\le G(u_0)+\log(\alpha/\pi)
                  \le G(u_0)+\log2 < G(u_c),
 \qquad \pi\le\alpha\le2\pi ,
\]
because \(u_0=f^{-1}(A_0)>u_\dagger\).

This is a uniform strictly positive gap from \(G(u_c)\). By the strict monotonicity and continuity of the actual scalar functions, it gives a uniform lower bound \(u(\alpha)\ge u_{\min}>u_c\) and uniform upper bound \(A(\alpha)\le f(u_{\min})<A_c\). No first point where the length-angle product reaches \(A_c\) is possible by continuity. Thus the bounds hold throughout the actual maximal increasing-angle path for all angles attained at most \(2\pi\); in particular the maximal radius is bounded below by \(0.531\), indeed by \(\operatorname{atanh}(u_{\min})\).

Schläfli's formula gives bounded volume since the angle increases, so HK Theorem 1.2 grants bilipschitz nondegeneration on the actual fixed pair to any endpoint \(a\le2\pi\); the local angle theorem extends the path if \(a<2\pi\). Therefore the path reaches \(2\pi\), and the true original \(Q\) has a complete smooth hyperbolic metric. It is impossible that a closed hyperbolic manifold is simply connected. This proves the exact length threshold.

## 3. Numerical orientation and scope

For orientation only the scalar implicit solution may be computed by ordinary bisection of a monotone function on \((u_c,1)\). For example \(u_\dagger\) is near \(0.9439006625705\), giving \(f(u_\dagger)/\pi\) near \(0.0588379917013\). These approximate values are not part of the rigorous avoidance of the degeneration threshold; its decisive input is strict \(G(u_0)+\log2<G(u_c)\). This uses the same primary pre-PC cone deformation mechanism as the earlier estimate and refines its explicit constant. It is a necessary length bound only, applies to the actual singleton branch geodesic and the equal-length elevations when the genuine hyperbolic dihedral tower is supplied, and makes no claims about general occurrence, equality, optimality, or other singular components.