# R163: exact exclusion of the guarded finite-star 25-wire branch below depth 1/2

Consider one Euclidean four-page book with spine point \(S=(\lambda,0)\) and seven other labels \((x_i,h_i)\) in page schedule \((1,2,3,4,3,2,1)\). A zero height is allowed and denotes the actual spine, regardless of its page tag. Suppose all seven \(S\)-wires agree with those of one hyperbolic plane, and the only non-\(S\) wires permitted to disagree are \(\{1,7\},\{2,6\},\{1,5\}\) (any subset may be omitted). Let \(x_1=-1\) and take \(x_2,\ldots,x_7,\lambda\) in the closed \(10^{-6}\) neighborhoods of the exact decimals
\[
(-.4915870922931583,\ 2.327027660045367,\ -4.154877197887842,\ -7.439661218284473,\ -4.965148934835604,\ -1.525621980238431,\ 15.384615384615385).
\]
If \(0\le h_i\le1/2\) for all seven sites, then every \(h_i=0\). Thus there is no nonzero-depth 25-wire witness on this specific schedule and box, including its boundaries. The conclusion is not an exclusion at larger depths, other longitudes, other omission schedules, or any wider eight-label class. The all-spine line remains possible.

## 1. Exact oriented angular equations

Use the R162 angular comparison with \(d_i=\lambda-x_i>13\), \(L_i=(d_i^2+h_i^2)^{1/2}\), \(\phi_i=\arctan(h_i/d_i)\), \(\theta_a=0\) for \(a=4\), and \(s_{ij}=+1\) across pages and \(-1\) otherwise. The full derivation is repeated to specify the input of the certificate.

For \(\alpha=\phi_i+s_{ij}\phi_j\), the squared book law and the hyperbolic law of cosines on a retained row give
\[
D^2-(L_i-L_j)^2=4L_iL_j\sin^2(\alpha/2),\qquad
\cosh D-\cosh(L_i-L_j)=2\sinh L_i\sinh L_j\sin^2((\theta_i-\theta_j)/2),
\]
where \(D=D_{ij}\) denotes the literal book distance. For \(z_0=(L_i-L_j)^2,\ z_1=D^2\), define
\[
F(z)=\operatorname{sinhc}\sqrt z=\sum_{n\ge0}\frac{z^n}{(2n+1)!},\qquad
J_{ij}=\int_0^1 F((1-u)z_0+uz_1)\,du .
\]
Since the derivative of \(\cosh\sqrt z\) is \(F(z)/2\), the preceding equations imply
\[
 \left|\sin\frac{\theta_i-\theta_j}{2}\right|=k_{ij}\left|\sin\frac{\alpha}{2}\right|,\qquad
 k_{ij}^2=\frac{L_iL_j}{\sinh L_i\sinh L_j}J_{ij}.
\]
The formula for \(k\) includes \(\alpha=0\), with \(z_0=z_1\) and the integral interpreted literally. For nonzero \(\alpha\) comparison of the hyperbolic angle with the Euclidean angle gives \(k\le1\). The branches are ordinary signed angles: since each \(ai\) is retained and in different pages, choose every \(|\theta_i|\le\phi_i+\phi_a<.077\) and then \(|\theta_i-\theta_j|<\pi\) for all pairs. With \(\alpha=0\) the difference is zero. Thus
\[
\theta_i-\theta_j=\eta_{ij}\mathcal K_{ij}(\phi_i+s_{ij}\phi_j),\quad
\mathcal K_{ij}=k_{ij}\frac{\sin(\alpha/2)}{\alpha/2}
                         \frac{\arcsin w}{w},\qquad
w=k_{ij}|\sin(\alpha/2)|,
\]
with either sign \(\eta_{ij}\) and unit continuous quotient convention at zero. If \(H_i\) are upper height bounds, put \(B_{ij}=H_i/d_i+H_j/d_j\); the product of quotients is enclosed by \([1-B_{ij}^2/24,(1-B_{ij}^2/4)^{-1/2}]\), from the sine bound and the derivative of \(\arcsin\). When \(\alpha=0\) this interval still contains the chosen factor \(1\).

For a tight interval on \(J_{ij}\), let \(z_b^-\le z_b\le z_b^+\) be the lower and upper squared argument bounds for \(b=0,1\). Compute \(z_0\) using \(L_i-L_j=\delta_i-\delta_j\), where \(\delta_i=L_i-\lambda=-x_i+h_i^2/(L_i+d_i)\), without cancelling \(\lambda\) numerically. The tape uses \(z_1^-\) from \((x_i-x_j)^2\) and \(z_1^+\) from that squared longitude difference plus \((H_i+H_j)^2\) across pages or \(H_i^2\) within a page (here all \(H_i=1/2\)). Monotonicity of \(F\), Jensen's inequality, and the composite trapezoid bound on the two halves of the integration interval give
\[
F\big((z_0^-+z_1^-)/2\big)\le J_{ij}\le
 \frac{F(z_0^+)+2F((z_0^++z_1^+)/2)+F(z_1^+)}4 .
\]
Both monotonicity and convexity follow directly from the nonnegative power-series coefficients. Pointwise endpoint evaluation uses the increasing square root and \(\operatorname{sinhc}\). The row-rescaled \(e^\lambda k_{ij}\) is then enclosed via
\[
e^{2\lambda} k_{ij}^2
=\frac{4e^{-(\delta_i+\delta_j)}L_iL_jJ_{ij}}
       {(1-e^{-2L_i})(1-e^{-2L_j})}.
\]
All divisions are on strictly positive intervals. Heights affect these enclosures but are never replaced by linear approximations in the equations.

## 2. Exact separating row certificates

Eliminate the angles \(\theta_i\) via the six singleton-star rows:
\(\theta_i=\sigma_i\mathcal K_{ia}(\phi_i+\phi_a)\) for \(i\ne a\). Reverse all hyperbolic argument signs to fix \(\sigma_1=-1\); if that argument vanishes either sign can be used. For each of the 32 remaining star sign lists, start with the seven extra retained equations
\[
(1,3),(1,6),(2,3),(2,5),(3,5),(3,6),(3,7)
\]
and all \(2^7\) sign orientations on them. Every resulting linear-in-\(\phi\) row can be written
\[
 (\sigma_i e^\lambda\mathcal K_{ia}-v)\phi_i+
 (-\sigma_j e^\lambda\mathcal K_{ja}-s_{ij}v)\phi_j+
 (\sigma_i e^\lambda\mathcal K_{ia}-\sigma_j e^\lambda\mathcal K_{ja})\phi_a=0,\quad
 v=\eta_{ij}e^\lambda\mathcal K_{ij}.
\]
Actual coefficients vary with the geometry; the tape encloses each independently. If a fixed rational linear combination of rows has all seven coefficients strictly positive throughout those enclosures, no nonzero \(\phi\ge0\) can solve them. This is the sole certificate used for the final branches, not a numerical residual criterion. In particular no putative mixed nonzero-height profile survives because of a rounded comparison close to zero.

On 3727 base sign cases, a decimal-rational multiplier chosen using the midpoint matrix has positive exact lower bounds in all seven columns. On 353 more, a separating multiplier is found by iterative proposals, converted to decimal rationals and checked with the same exact directed bounds. On 15 cases one of the five extra retained rows below suffices, checking both possible orientations with separate valid combinations. On the last case all \(2^5\) orientations of all five extra rows are checked. The ordered extra list is
\[
(1,2),(2,7),(5,6),(5,7),(6,7).
\]
These are all retained even on the three-omission 25-wire schedule. Each leaf verifies a positive linear combination valid on its entire coefficient box. The smallest verified per-column lower bound among the accepted combinations exceeds \(.002\) in the certificate's scaling.

The standalone tape is \(\texttt{[atg-r163-guarded-25-half-height-no-go-q54.mjs](../code/atg-r163-guarded-25-half-height-no-go-q54.mjs)}\). Proposed row weights are not obtained by verified floating point; proposal correctness is irrelevant because only the exact integer interval product is accepted. It asserts all 4096 base cases covered and the strict rational coefficient floor. The same exact roundings enclose square roots, and the exponential uses a positive Taylor sum through degree 168 plus twice the first omitted term as upper-tail bound on the literal argument domain. There is no dependency on an ideal \(\lambda=\infty\) configuration, on abstract rank at the old solution, or on existence of another branch.
