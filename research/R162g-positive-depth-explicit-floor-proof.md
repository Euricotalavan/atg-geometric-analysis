# R162g: explicit depth floors in the small-height longitude box

Use exactly the heights, longitudes, labels, page assignment, and omissions permitted in [R162d](R162d-partial-depth-boundary-proof.md). Suppose the profile is not identically zero and \(0\le h_i\le .25\) for all \(i\). Then \(h_i>10^{-6}\) for all \(i\). More explicitly, \(h_1,h_2,h_3,h_4>10^{-5}\) and \(h_5,h_6>10^{-4}\). This is a necessary local search bound, not an existence or exclusion claim in the remaining interior.

Use the exact \(\phi_i,\mathcal K_{ij}\) equations and common \(e^\lambda\) row scaling in §2 of the R162 note, now with all seven depth columns retained in the initial matrix. For \(\max_i h_i\le .005\), all \(4096\) prescribed-sign full \(7\times7\) determinants have absolute lower bound \(217,000,000\), by the same interval endpoint formulas with each \(H_i=.005\). Thus a nonzero profile has \(\max_i h_i>.005\); no limiting argument is needed.

For each index \(c\) test \(0\le h_c\le .001\) and the other height bounds \(H_i=.25\). Use the same seven further rows as R162, except when \(c=7\) replace \(\{3,7\}\) by the retained row \(\{2,7\}\). For each sign list a verified nonsingular minor \(B\) is formed by removing column \(c\) and one row. Denote the removed column on the six remaining rows by \(b\). The actual angles then obey \(B\phi_{\widehat c}=-b\phi_c\). The six Cramer denominators are the very same certified \(|\det B|\); the six numerators are bounded by the intervals for the determinants with one column replaced by \(b\). This gives the uniform bounds
\[
\max_i|\phi_i|\le C_c\phi_c,\qquad
(C_1,\ldots,C_7)=(119,148,143,157,21,16,2308).
\]
The bound includes \(i=c\), since \(C_c>1\). The tape \(\texttt{atg-r162-positive-depth-explicit-floor-q54.mjs}\) asserts these integer bounds directly by exact outward rounding and independently verifies \(8\cdot4096\) sign cases. It uses the same elementary trigonometric and exponential enclosures as the R162 tape.

Throughout the longitude box \(13<d_i<23\). In the overall height cap \(\phi_i\le .25/13<.02\), hence \(\tan\phi_i\le \phi_i/\cos\phi_i<1.001\phi_i\) for positive \(\phi_i\), using \(\cos\phi_i\ge1-\phi_i^2/2\); the weak bound also holds at zero. The inequality \(\arctan z\le z\) gives \(\phi_c\le h_c/d_c\). It follows that
\[
\max_i h_i\le \frac{23(1.001)}{13}\,C_c h_c\le 2C_c h_c.
\]
If \(h_c\le .001\), the already proved maximum lower bound yields \(h_c>.005/(2C_c)\). If \(h_c>.001\), this latter inequality is immediate as well. Taking the indicated conservative decimal floors proves the result.


Replay: `node code/atg-r162-positive-depth-explicit-floor-q54.mjs`. The exact Cramer estimates and 32,768 cases were independently reproduced.
