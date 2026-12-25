# An exact angular-bracket certificate screens actual Casson-zero knot fillings from twelve to thirteen

Supply a genuine oriented integral homology sphere \(Y\) with ordinary Casson invariant zero, and a genuine knot with symmetric normalized Alexander polynomial \(\Delta\) of positive Laurent degree \(d\le6\). Assume its nonzero coefficients alternate and have magnitude one. Let the actual preferred slope be \(n/q\) in lowest terms, \(q>0\), with \(12\le n/q<13\). Put \(b=\gcd(n,2)\), \(N=n/b\), and assume that \(\Delta\) has no zero at any \(N\)-th root of unity. This last condition holds for prime-power \(n\).

If the actual filled group has no irreducible \(SU(2)\) representation, one of the following two necessary polynomial and slope conditions holds:
\[
\begin{array}{c|l}
\text{actual polynomial mark}&\text{actual slope rule}\\\hline
t^3\Delta=\Phi_6\Phi_{12}&n=12q+1\\
t^4\Delta=\Phi_{10}\Phi_{12}&
28q=b\left(132k+4(s-1)-2\sum_{a\in\{5,6,18,25\}}\lfloor sa/60\rfloor\right),
\quad N=60k+s,\ 0\le s<60.
\end{array}
\]
In the second row \(10\nmid N\) and \(12\nmid N\) by the root premise. These are honest necessary conditions, not knot-type recognition or sufficiency. The result extends the [actual below-twelve polynomial screen](poincare-r03-actual-casson-zero-knot-fillings-below-twelve-have-one-more-marked-alexander-possibility-and-no-new-even-possibility.md) by means of a reusable **exact root-bracket signature test**.

## 1. A general certifiable angular-envelope test

Use the marked odd/even Casson formula and Hermitian matrix jump bound of the prior theorem. In this genuine setting absence of irreducibles requires
\[
 qD=\frac b8\left|\sum_{z^N=1}\sigma_K(z)\right|,\qquad
 D=\tfrac12\Delta''(1).
\]
List the upper-half unit-circle zeros of the actual \(\Delta\) by fractional angles \(u_i\in(0,1/2)\), counting multiplicity. There are \(M\le d\) of them. The absolute signature jump is at most twice the multiplicity, so the right-hand side is bounded by the sum of the nonnegative weights
\[
    \mathcal W_i/4,\qquad
    \mathcal W_i=b\bigl(N-1-2\lfloor Nu_i\rfloor\bigr).
\]
The root premise excludes a jump at a sampled point; the true even midpoint contributes once. If a real root is simple, its jump is exactly one of \(+2,-2\) (one Hermitian sign changes since the determinant crosses a simple zero). For the explicit simple polynomial rows below the actual signed-sum magnitude is thus either the all-signs-agree value or at most the all-value minus twice the smallest weight.

Here is the reusable finite arithmetic criterion for the other rows. For a chosen upper slope bound \(B\) and integral grid size \(L\), certify exact lower endpoints \(k_i/L<u_i\), including multiplicity. Set \(S_0=\sum k_i\). Then by the floor bound
\[
   \sum_i\mathcal W_i\ \le\ n(M-2S_0/L)+bM .
\]
In particular, if \(G=4LD-B(ML-2S_0)>0\), then all denominators \(q> 2ML/G\) are excluded for slope \(<B\). For the finitely many smaller \(q\), test the actual reduced numerators in the interval using the stronger exact bound with \(\lfloor N k_i/L\rfloor\) in place of \(\lfloor Nu_i\rfloor\). If \(M=0\), the signature bound is zero and excludes the positive \(D\) directly. This test uses neither the genus of the actual Seifert surface nor approximate root phases.

## 2. Exact interval verification for 59 rows

Write \(x=t+t^{-1}\) and \(C_0=2,\ C_1=x,\ C_j=xC_{j-1}-C_{j-2}\). The actual polynomial in \(x\) is the appropriate alternating sum of \(C_j\) over an arbitrary positive-exponent support containing \(d\), with the uniquely determined alternating constant term. There are \(1+2+4+8+16+32=63\) supports. The [complete reproducible integral replay](poincare-r03-actual-thirteen-slope-general-signature-certificate-replay.js) enumerates them and certifies the grid \(L=1024\) for 59 rows. The four omitted supports are \((1),(2,1),(3,2),(4,3)\), handled separately below.

For precision, the replay is not a floating trigonometric test. An angle \(i/L\) is compared to a polynomial root by bracketing \(2\cos(2\pi i/L)\) with rational endpoints. Obtain a certified rational \(\pi\)-bracket from \(\pi=16\arctan(1/5)-4\arctan(1/239)\), summing the alternating arctangent series with exponents through \(29,31\) on both terms. The identity follows by the tangent addition formula with the angle in \((0,\pi)\). On \([0,\pi]\) the alternating cosine truncations of orders \(24,26\) give rational upper/lower bounds at a rational angle, since the consecutive magnitudes decrease from the quadratic term onward. Cosine is decreasing on this interval. Endpoint angles \(0,1/2\) are evaluated exactly. Sturm variation counts at both rational \(x\)-brackets agree at every actual query. Sturm sequences use positive primitive rescaling of negative remainders; repeatedly taking the last nonzero term, the gcd with the derivative, counts every repeated root once per actual multiplicity. This certifies an integer interval of length one for every actual ordered upper-half angle in units \(1/L\).

With \(B=13\), the minimum positive \(G\) across the 59 rows is \(1722\). There are only these rows needing small-denominator checks:
\[
\begin{array}{c|c|c|c|l}
\text{positive support}&D&(k_i)_i&\lfloor 2ML/G\rfloor&
    (n,q):\ \text{upper bound on }\sum_i\mathcal W_i\\\hline
(2)&4&(85,426)&1&(12,1):12\\
(3,2,1)&6&(73,219,365)&3&(12,1):18,\ (25,2):44,\ (37,3):64,\ (38,3):64\\
(4,3,1)&8&(68,136,273,477)&1&(12,1):28\\
(5,4,1)&10&(73,85,219,365,426)&2&(12,1):30,\ (25,2):68
\end{array}
\]
All entries are strictly below the required \(4qD\). Other denominators are excluded by §1. The replay uses only integral or rational sign, index and floor operations.

## 3. Exact exceptional registers and exclusions

The four remaining polynomials, after the centering monomial is removed, are \(\Phi_6,\Phi_{10},\Phi_6\Phi_{12},\Phi_{10}\Phi_{12}\) with \(D=1,3,5,7\), respectively. Their exact upper angles are \((1/6)\), \((1/10,3/10)\), \((1/12,1/6,5/12)\), and \((1/12,1/10,3/10,5/12)\). All are simple. For the last three rows, the mixed-sign bound \(\sum_i\mathcal W_i-2\min_i\mathcal W_i\) has leading coefficient \(2/5,\ 4/3,\ 28/15\) in \(n\), respectively, with additive error at most \(bM\) by bounding each floor. Hence it is strictly below \(4qD\) using \(n<13q\) for, respectively, \(q>2,\ q>11,\ q>2\); the finitely many smaller primitive root-regular cases pass by the exact weight register (45 comparisons in the replay).

For \(\Phi_6\), the single signed magnitude satisfies \(\mathcal W_1\ge(2/3)n-b>4q\). For \(\Phi_{10}\), the agreeing sum satisfies \(\mathcal W_1+\mathcal W_2\ge(6/5)n-2b>12q\) for \(q\ge2\); at \(q=1,n=12\) the exact value is \(16>12\). These two shapes are excluded.

For \(\Phi_6\Phi_{12}\), the agreeing odd equation with \(n=12k+s\) has scaled residuals \(0,4,8,12,16,20\) after \(20k\), for \(s=1,3,5,7,9,11\). Equality to \(20q\) in \(12\le n/q<13\) gives \(s=1,k=q\), because the only other congruent residue is \(s=11,k=q-1\), below the interval. In the even case \(N=12k+s\), divide the scaled agreeing sum by \(b=2\). Its residuals after \(20k\) are \((-3,0,3,4,7,8,9,12,13,16,17,20)\); none is \(10\bmod20\), as required by \(10q\) with \(q\) odd. Thus there is no even row of this shape. For \(\Phi_{10}\Phi_{12}\), summing the four stated exact weights gives exactly the second displayed residue rule. No assignment of a sign to an unknown actual knot, and no assumed existence of a knot at an allowed numerical slope, is needed.
