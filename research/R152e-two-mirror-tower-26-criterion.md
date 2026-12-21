# R152e. Two mirror orbits on a four-station tower: exact reduction for a 26-wire slate

This is a conditional design criterion and a necessary placement theorem, not a positive 26/28 witness or a blanket tower exclusion. It is independent of the fixed-seven A/B/D schedule.

## Geometry and the two invariant constraints

Put four hyperbolic stations on one geodesic, with signed unit-speed coordinates \(t\). In the book, put their line across the first two pages, with raw common spine coordinate \(ct\) and positive page height \(w|t|\), where \(0<w<1\) and \(c=\sqrt{1-w^2}\). The page is selected by sign of \(t\); \(t=0\) is excluded by the stipulated positive heights. The other two pages contain two mirror orbits. Orbit \(j\) has physical book coordinates \((x_j,h_j)\) on both pages. In \(\mathbb H^2\) it is the pair at signed Fermi coordinates \((b_j,\pm r_j)\) about the station line. Require all six wires among those four mirror marks to be exact. Require both orbits' wires to three stations and the first orbit's two wires to a fourth station. That is \(6+6+6+8=26\) wires (station-station, mirror-mirror, three stations to second mirror pair, all four stations to first mirror pair).

The two within-orbit wires force \(h_j=r_j\). Let \(C=\cosh r_1\cosh r_2\cosh(b_1-b_2)\) and \(R=\sinh r_1\sinh r_2>0\). The book's difference of opposite-page and same-page cross-orbit squared distances equals \(4r_1r_2\); the corresponding hyperbolic difference is \(f(C+R)-f(C-R)\) with \(f(z)=\operatorname{acosh}(z)^2\). Strict concavity of \(f\) on \([1,\infty)\) means this difference strictly decreases with \(C\). It already equals \(4r_1r_2\) at \(b_1=b_2\). Therefore all cross-orbit wires force \(b_1=b_2=b\), and the same-page wire then forces \(x_1=x_2=x\). Conversely these identities, with \(r_1\ne r_2\), give all six mirror wires exactly. For distinct labels in this forced configuration relabel so \(0<r_1<r_2\).

For
\[
 G_r(s)=\operatorname{acosh}(\cosh r\cosh s)^2-s^2-r^2,\qquad
 K(s)=\frac{G_{r_2}(s)-G_{r_1}(s)}{r_2-r_1},\qquad
 V(s)=G_{r_1}(s)-r_1K(s),
\]
a station \(t\) matches both mirror orbits if and only if
\[
 K(t-b)=2w|t|,\qquad V(t-b)=x^2-b^2+2(b-cx)t. \tag{1}
\]
Indeed the required equality for a single \(r\) is
\(G_r(t-b)+b^2-2bt=x^2-2cxt+2wr|t|\), and subtracting the two single-orbit equations yields (1).

## Necessary station order

The following elementary facts hold at arbitrary positive radii: \(K\) is even and strictly convex with \(K(0)=0\); \(V\) is even and strictly decreasing in \(s>0\). To prove them, put \(d=\operatorname{acosh}(\cosh r\cosh s)\) and
\[
 J(d)=(d\cosh d-\sinh d)/\sinh^3d.
\]
One computes \(G_r''(s)=2\sinh^2r\,J(d)\). The function \(J(d)\cosh^2d\) is strictly increasing: its derivative has the sign of \(3+\sinh^2d-3d\coth d\); multiplying this expression by \(\tanh d\) gives a function zero at \(0\) with derivative \(2\sinh^4d/\cosh^2d>0\). Also \(\sinh^2 r/\cosh^2d=\tanh^2r/\cosh^2s\) strictly increases with \(r\) at fixed \(s\). These two facts imply \(K''(s)>0\).

For \(s>0\), \(G_r'(s)=2\tanh s\,[d\coth d-s\coth s]\). The \(r\)-derivative of \(d\coth d\) is \(\tanh r[1-J(d)]\), strictly increasing with \(r\): \(J\) is positive, strictly decreasing, and has limit \(1/3\) at \(0\). For its derivative, the numerator has sign \(3\sinh d\cosh d-d(3+2\sinh^2d)<0\), as can be checked by differentiating its negative. Therefore \(G_r'(s)/r\) strictly increases with \(r\), and \(V'(s)<0\).

If \(b=0\), strict convexity of \(K\) makes \(K(s)/s\) strictly increasing for positive \(s\), so (1) cannot give three distinct stations. Reflect \(t\) and the book spine coordinate if necessary to take \(b>0\). There is exactly one positive root \(t_0\) in \((0,b)\) of the first equation of (1), by monotonicity. For negative roots use \(s=b-t>b\); then \(K(s)-2ws=-2wb\), with at most two roots. For positive roots beyond \(b\) use \(s=t-b>0\); then \(K(s)-2ws=2wb\), with at most one root. The latter, if present, lies farther in \(s\) than every negative root, because \(K(s)-2ws\) is strictly convex and starts at zero. The small root has \(s=b-t_0<b\).

Since \(V\) strictly decreases with \(s>0\), two positive roots and one negative cannot satisfy the affine-in-\(t\) condition in (1): the values in increasing \(t\)-order are middle, largest, smallest. Two negative roots followed by the far positive root similarly give a rise then a fall. Thus three shared stations must be **two negative stations and the unique positive station between 0 and \(b\)**. In particular they must all lie strictly to the same side of the common hyperbolic perpendicular foot.

## A finite two-scalar criterion

Choose \(0<r_1<r_2\) and positive \(s_1<s_2\), and compute
\[
 2w=\frac{K(s_2)-K(s_1)}{s_2-s_1},\qquad b=s_1-\frac{K(s_1)}{2w}.
\]
Require \(0<w<1\) and \(0<b<s_1\). Let \(s_0\in(0,b)\) be the unique solution to \(K(s_0)=2w(b-s_0)\), and set
\[
 \ell=\frac{V(s_2)-V(s_1)}{s_2-s_1},\qquad x=(b+\ell/2)/\sqrt{1-w^2}.
\]
The three common stations are exactly \(t=b-s_i\) for \(i=0,1,2\) if the following two scalar residuals vanish:
\[
 V(s_0)-V(s_1)-\ell(s_0-s_1)=0,\qquad
 x^2-b^2-V(s_1)-\ell(b-s_1)=0. \tag{2}
\]
They are both necessary and sufficient in this branch, by (1). To add the fourth station for the first orbit, check the scalar profile
\[
 R(t)=G_{r_1}(t-b)+b^2-2bt-x^2+2cxt-2wr_1t,\qquad t>0.
\]
If \(R'(b-s_0)<0\) and \(\log\cosh r_1+\ell/2-wr_1>0\), then \(R(t)\to+\infty\) as \(t\to+\infty\), so a distinct fourth positive station follows by IVT. In this event (2) would yield the full 26-wire slate on four pages. No simultaneous zero and fourth-root witness is asserted here.


## Exact exclusion for both mirror radii at most one

The criterion has no solution whenever \(0<r_1<r_2\le1\). Indeed
\[
 \frac{G_r''(s)}{r}
 =\frac{2}{\cosh^2s}\,\frac{\tanh^2 r}{r}\,
      [J(d)\cosh^2d].
\]
The last factor is strictly increasing with \(r\). The middle factor is also strictly increasing for \(0<r\le1\), since its logarithmic derivative is \(4/\sinh(2r)-1/r>0\). The inequality follows from monotonicity of \(\sinh u/u\) and \(\sinh2<4\) (for example \(e^2<8\) by its elementary series). Thus \(G_r''(s)/r\) strictly increases with \(r\), and
\[
 V''(s)=\frac{r_2 G_{r_1}''(s)-r_1 G_{r_2}''(s)}{r_2-r_1}<0.
\]
The three forced coordinates \(s_0<s_1<s_2\) cannot be collinear on a strictly concave \(V\), so the first residual in (2) never vanishes. This is a genuine uniform bounded-radius obstruction to the specific two-mirror 26-wire slate. More generally the same proof applies when \(\sinh(2r_2)\le4r_2\); it does not treat arbitrary mirror radii or other missing-wire schedules.


## Why the concavity proof does not cover every radius

At \(s=0\), \(G_r''(0)/r=2(\coth r-1/r)\), which strictly increases in \(r\), so \(V''(0)<0\) for all \(r_1<r_2\). But for fixed \(r\) as \(s\to+\infty\),
\[
 \frac{G_r''(s)}r
 =\frac{2}{\cosh^2s}\frac{\tanh^2r}{r}
    \bigl(s+\log\cosh r-1+o(1)\bigr).
\]
This follows from \(d=s+\log\cosh r+o(1)\) and \(J(d)\cosh^2d=d-1+o(1)\). If \(\sinh(2r_1)>4r_1\) and \(r_2>r_1\), the coefficient \(\tanh^2r/r\) strictly decreases between them, hence \(V''(s)>0\) for sufficiently large \(s\). Thus the exact two-equation test, not global concavity, is needed in this radius regime. A curvature sign change alone does not supply the simultaneously required secant and intercept equalities.
