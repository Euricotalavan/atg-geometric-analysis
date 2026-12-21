# R154e. Large mirror radii exclude three shared stations on growing station windows

Fix \(g>0\) and \(0<\alpha<1\). There is \(R(g,\alpha)\) such that the [R152e mirror-tower 26-wire slate](R152e-two-mirror-tower-26-criterion.md) is impossible whenever
\[
 r_2-r_1\ge g,\quad r_1\ge R(g,\alpha),\quad s_2\le\alpha r_1 .
\]
Here \(s_2\) is the farther of the two necessary negative stations, measured from the common hyperbolic perpendicular foot. The result does not assume a positive separation among the station distances and does not treat the complementary regime \(s_2>\alpha r_1\). In particular it excludes all fixed bounded station windows once the mirror radii are large.

## Exact comparison-altitude identity

With \(K,V\) as in R152, set \(Q(s)=V(s)+s^2-K(s)^2/4\). At the two radial marks \(r_i\) the hyperbolic squared distances \(d_{r_i}(s)^2\) equal \((r_i+K(s)/2)^2+Q(s)\). Consequently \(Q(s)\) is the squared Euclidean comparison altitude from the station to the line of those radial marks. At every shared station \(\frac12 K(s_i)=w|s_i-b|\) by the station-order equations. Thus the left-minus-right divided-slope residual is exactly
\[
 \mathcal D V(s_0,s_1)-\mathcal D V(s_1,s_2)
 =(1-w^2)(s_2-s_0)+\mathcal D Q(s_0,s_1)-\mathcal D Q(s_1,s_2).
\]
The quadratic term was computed using \(w^2(s_i-b)^2-s_i^2\) at all three values, regardless of their sides of \(b\). The last two secant terms in absolute value are bounded by \(\frac12(s_2-s_0)\sup_{0\le s\le s_2}|Q''(s)|\), by averaging the derivative difference over the two intervals.

## Uniform estimates as the radii grow

Write \(f(s)=\log\cosh s\), \(h(s)=\operatorname{sech}^2 s\), and \(p_r=e^{-2r}\). Solving the quadratic for \(e^{d_r-r}\), where \(d_r=\operatorname{acosh}(\cosh r\cosh s)\), gives
\[
 d_r=r+f+\epsilon_r,\qquad
 \epsilon_r(s)=\log\frac{1+p_r+\sqrt{(1+p_r)^2-4p_r h(s)}}{2}.
\]
For \(r\ge1\), the log formula is a smooth function of \(p,h\) on the compact rectangle \([0,e^{-2}]\times[0,1]\). It vanishes at \(p=0\) for every \(h\), and so do its first two derivatives in \(h\). Hence each of these three functions has absolute value at most a constant times \(p\), uniformly by the mean-value theorem in \(p\). Since \(h',h''=O(h)\), this gives \(\epsilon_r=O(p_r)\) and \(\epsilon_r',\epsilon_r''=O(p_rh)\) uniformly on \(s\ge0\).

Now
\[
 G_r=2rf+f^2-s^2+E_r,\qquad E_r=2(r+f)\epsilon_r+\epsilon_r^2.
\]
Using \(0\le f\le s\), \(|f'|\le1,\ f''=h\), and boundedness of \((s+1)^2h\), obtain
\[
 |E_r|\lesssim p_r(r+s+1),\quad |E_r'|\lesssim p_r(r+1),\quad
 |E_r''|\lesssim p_r(r+s+1)h .
\]
All implicit constants here are absolute. Each function \((r+s+1)e^{-2r}\) decreases for \(r\ge1\). With \(\Delta=r_2-r_1\ge g\) define
\[
 B=\frac{E_{r_2}-E_{r_1}}{2\Delta},\quad
 A=\frac{r_2E_{r_1}-r_1E_{r_2}}{\Delta}.
\]
Then \(K/2=f+B,\ V=f^2-s^2+A,\ Q=A-2fB-B^2\). The bounds above give
\[
 \sup_{s\ge0}|B'(s)|\lesssim_g (r_1+1)e^{-2r_1},\qquad
 \sup_{s\ge0}|Q''(s)|\lesssim_g (r_1+1)^2e^{-2r_1}.
\]
For the second estimate use \(Q''=A''-2(f''B+2f'B'+fB'')-2(B'^2+BB'')\), the fact \(r_2/\Delta=1+r_1/\Delta\), and boundedness of \((s+1)^2h\). These estimates are uniform even if \(r_2\) grows without bound.

Finally \(w=\mathcal D(K/2)(s_1,s_2)\le \tanh(\alpha r_1)+O_g((r_1+1)e^{-2r_1})\). For sufficiently large \(r_1\) the error is less than half of \(1-\tanh(\alpha r_1)\), since \(1-\tanh u\ge e^{-2u}\). Thus \(1-w^2\ge\frac12e^{-2\alpha r_1}\), while \(\sup|Q''|=o_g(e^{-2\alpha r_1})\). The exact divided-slope residual is strictly positive for every distinct station triple. This excludes the required shared-station equality and establishes the claim.
