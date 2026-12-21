# R83 — All outer radii in two ranges of inner radii

Under the geometric tensor-price inputs in [R81b](R81b-planar-quadrant-proof.md), the nine-mark hyperbolic cross has all 36 distances in one spectral realization over every finite field, for every $T>a$ whenever $a\in[0.9,1.1]$ or $a\ge3$. Each radius pair still gets its own realization. The central band is certified by exact outward intervals; the large-inner-radius range below is analytic.

Use [R82b](R82b-near-diagonal-free-cap.md) notation. The cap can be moved continuously provided $t<K/(2-\ell)$, where $K=2T-B(T,T)$. The cap $t$ exists in $(a,T)$ for all $T>a$: $E(T)=B(a,T)-T$ decreases from $L-a$, and the strictly convex CAT(0) comparison along the positive $Y$ ray gives $B(a,T)^2-a^2-T^2>2caT$ when $T>a$. Thus $F(T)<E(T)<F(a)$ for the strictly decreasing $F(u)=\sqrt{a^2+u^2+2cau}-u$, and $F(t)=E$. Strict convexity here also follows from the hyperbolic Hessian of squared distance along a geodesic not passing through the fixed point. R82b then realizes the mixed distances by the intermediate value theorem and finishes by two copies.

## A concavity test

Let $k=\tanh T$, $b=\sqrt{2-k^2}$, $P=E-ca$, $W=a^2(1-c^2)$, $C=\coth E$, and $\Lambda=2W/[P(P^2+W)]$. Then
\[
 \cosh E+k\sinh E=\cosh a,\quad E_k=-\frac1{1+kC},\quad
 K_k=\frac2{b(b+1)},\quad t=\frac{W}{2P}-\frac P2-ca .
\]
For the $K$ identity, $dK/dT=2(1-1/b)$ and $dk/dT=(b-1)(b+1)$. Consequently
\[
 t_K'=\frac{(1+W/P^2)b(b+1)}{4(1+kC)},\quad
 \frac{d}{dk}\log t_K'=
 \frac{\Lambda-C}{1+kC}
 -\frac{k(C^2-1)}{(1+kC)^2}
 -\frac{k(2b+1)}{b^2(b+1)}.                    \tag{1}
\]
At the diagonal $T=a$, $t=a$, $K=a(2-\ell)$, and $t_K'=1/(2-\ell)$, as follows from the derivatives in R82b. As $K$ increases, strict negativity in (1) gives strict concavity, hence $t<K/(2-\ell)$ by comparison with the tangent at $T=a$.

## Certified central band

The [interval checker](../experiments/check-r83-concavity.mjs) covers $0.9\le a\le1.1$, $\tanh a\le k\le1$ by a staircase of 12,102 closed boxes of side 0.002, discarding only boxes certified below the required range. It uses directed BigInt intervals, Taylor bounds for $\cosh$ and $\log$, and an integer square root. It evaluates
\[
 X=e^E=\frac{\cosh a+\sqrt{\sinh^2a+k^2}}{1+k},
 \quad E=\log X,\quad C=\frac{X^2+1}{X^2-1}
\]
in (1), which has upper endpoint at most $-0.01923647$ over the whole cover. Running the checker yields <code>12102 -19236472844801645345624149</code>; the second integer is the maximum upper endpoint in units of $10^{-27}$. An independent replay with a different endpoint strategy also yields a strictly negative upper bound. No floating-point samples certify the cover.

## Analytic large-inner-radius range

For $a\ge3$, set $D=2a-L$ and $d=a-\log(\cosh a)$. The inequalities $D>\log2-2e^{-2a}>.685$, $D<\log2<.70$, and $d<.70$ follow from the same hyperbolic comparisons as R82. Since $E>\log\cosh a$,
\[
 P>D\left(2-\frac{D}{2a}\right)-d
 >.685(2-.70/6)-.70>.590.
\]
Thus $\Lambda\le2/P<200/59$. Also $C\ge1$, $k\ge\tanh3>.995$, and $1\le b<1.005$. The first term of (1) is bounded above by $(200/59-1)/(1+.995)<1.21$ (if negative, the bound is automatic); the second is nonpositive; the magnitude of the last exceeds $.995\cdot 3/(1.005^2\cdot2.005)>1.47$. This proves strict concavity for all $T>a$ in the stated large-inner-radius range.

The interval and derivative certificates are not Lean formalizations. Inner radii outside the two stated ranges are not excluded; R82b still guarantees their near-diagonal regions.
