# R143f: R90's seven positive marks are not a Hilbert/tree product metric

**Theorem.** Consider the origin and the positive radii $1,2,3$ on each of two perpendicular geodesics in curvature-$-1$ hyperbolic space. These seven sites cannot be approximated with maximum pair-distance error at most $10^{-10}$ in any Hilbert space times any $\ell_2$-product of real trees, with the inherited product metric. The product can have arbitrarily many factors, and the conclusion is without symmetry assumptions. This is not an obstruction to spectral realization: these very seven sites occur in the [genuinely priced R90 construction](R90-thirteen-mark-cross.md).

## Positive mixed second differences in arbitrary products

Let two actual product geodesic segments leave a common origin and denote their parameters by $s,t$. Each projection travels along a geodesic at constant speed, allowing speed zero. One proof uses equality in the product triangle inequality: for an intermediate point, its component endpoint distances give vectors $a,b$ of nonnegative lengths, and total chord component lengths $c$ satisfy $c\le a+b$ coordinatewise and
$$
 \|c\|_2\le\|a+b\|_2\le\|a\|_2+\|b\|_2 .
$$
Equality forces equality coordinatewise and proportional vectors in the second inequality, so the factor marks are the same chord fractions. The assertion holds also for arbitrary index sets because along any fixed chord the nonzero component distances are square summable.

In one tree factor, let its two speeds be $a,b$ and let $\ell\in[0,\infty]$ be the common initial length of the two rooted segments up to their branchpoint (or through the shorter whole segment). Their squared mixed distance is
$$
 (as-bt)^2+4(as-\ell)_+(bt-\ell)_+.
$$
If either point is at or before the branchpoint the two lie on a common rooted path and the second term is zero. Otherwise both lengths extend past the branchpoint, so their distance is $as+bt-2\ell$, whose square is the same formula. Infinite initial overlap is treated by a zero second term. The formula includes degenerate constant projections.

Put $c=(1,-2,1)$ and take equally spaced $s_i,t_j$ along the two segments. The stencil $\sum_{i,j}c_ic_j d(s_i,t_j)^2$ annihilates $(as-bt)^2$. It is nonnegative on the second term because it factors as four times the product of two nonnegative second differences of convex positive-part functions. The Hilbert factor also has stencil zero, since its squared distance is a linear combination of $s^2,t^2,st$. Summing all factors preserves nonnegativity: each squared distance is a convergent nonnegative sum and the stencil is finite. No sign averaging is used.

## Explicit hyperbolic violation and stability

For $s_i=t_i=i$, $i=1,2,3$, the directed rational tape [Q54 interval replay](../experiments/r143-r90-tree-product-stencil-q54.mjs) encloses
$$
 Z=\sum_{i,j}c_ic_j\,\operatorname{arcosh}(\cosh i\cosh j)^2
  \in(-.023161971907,-.023161971690).
$$
The 9 required arcosh brackets are checked by comparing cosh of their exact rational endpoints against the product of the two original coshes. All coshes use positive Taylor series through degree 56 and twice the next term bounds the tail for the evaluated arguments, which are at most 6. Interval operations and the strict sign tests are integer exact.

An approximate model's original labels need not lie on genuine chords. Keep its origin $O$ and endpoints $X_3,Y_3$. Replace each inner mark $X_i$ by the proportion $i/3$ of the chord $[O,X_3]$, and likewise for $Y_i$. These exist in the $\ell_2$-product by componentwise interpolation. Let $\lambda=i/3$. The CAT(0) squared chord estimate, which also follows by summing the factor inequalities, gives
$$
 d(X_i,[O,X_3]_\lambda)^2
 \le (1-\lambda)d(X_i,O)^2
   +\lambda d(X_i,X_3)^2-\lambda(1-\lambda)d(O,X_3)^2.
$$
The right side at exact axial data is zero. With each distance within $\epsilon\le10^{-10}$ of the target and all target distances at most 6, the change in each square is at most $13\epsilon$. Thus the squared movement is at most $16.25\epsilon$, and each movement is less than $.00005$. By the triangle inequality each resulting cross distance is within $\epsilon+2(.00005)<.00011$ of its hyperbolic target. Its squared error is less than $(12+.00011)(.00011)$. The stencil's total error is less than $16(12+.00011)(.00011)=.0211201936<.0231619716$, so the resulting stencil is still negative. But the two new product chords force nonnegativity, contradiction.

The result specifies the inherited Hilbert/tree product metric. It neither applies to intrinsic path metrics on arbitrary subsets of a product nor assumes that point-attached caps or more general CAT(0) charts are products. In particular early exact product controls at two positive levels with outer tails are unaffected. Here R90's already-known compatible price realizes a concrete distance pattern outside the entire direct-product architecture, before any continuum argument.

The analytic obstruction and interval replay were independently checked. The script verifies its bounds with exact integers; decimal displays are not used for assertions.
