# R131: No division-point insertion in the frozen planar seven-mark hull

Take [R129’s moderate seed](R129-tilted-nine-mark-optical-headroom.md), with \(r_A=.15\), \(c_A=-.7\), \(c_B=-.98\), \(t\simeq .8174253467088397\), and \(r_B\simeq .2011985989490961\). Retain the actual Euclidean precursor and the six independent positive tails. The original marks under consideration are \(O,X_+,X_-,A_+,A_-,B_+,B_-\). Their selected hull, not just their pairwise table, is held fixed. No strictly interior division point of any of the 21 hyperbolic segments joining these labels can be inserted as a further exact mark in that fixed hull, even before testing its distances to \(Y_\pm\).

This conclusion does not cover segments having a \(Y\) endpoint, a new off-axis geometry, or reselection of the original seven marks with a different hull. It concerns geometry in a genuine fixed planar-and-tail precursor, not a universal spectral obstruction.

## Nonradial segments

For a nonradial pair \(F,G\), let \(L=d_{\mathbb H}(F,G)\), let \(f,g\) be the old planar gates, and let \(\lambda_F,\lambda_G>0\) be the final terminal-tail lengths. An exact division at arc length \(s\) from \(F\) is forced onto the already existing geodesic: the two prescribed distances to endpoints sum to \(L\). In the tails the old distance to \(O\) is \(d(O,F)-s\) or \(d(O,G)-(L-s)\), respectively. The corresponding hyperbolic distances are strictly larger at any interior tail point because \(F,O,G\) are not collinear. Only \(\lambda_F\le s\le L-\lambda_G\) remains, with uniquely fixed physical position
\[
 q(s)=f+\frac{s-\lambda_F}{L-\lambda_F-\lambda_G}(g-f).
\]
The sum in the denominator is the true Euclidean core length, so \(q'(s)\) is a unit vector.

Let \(R(s)\) be hyperbolic distance from \(O\) to the proposed hyperbolic division point, and put \(E(s)=\|q(s)\|^2-R(s)^2\). Hyperbolic radial differentiation along a geodesic gives \(R''=\coth R(1-R'^2)\), and the noncollinearity makes \(|R'|<1\) and \(R>0\). Thus
\[
 E''(s)=-2(R\coth R-1)(1-R'^2)<0.
\]
The defect is negative at both old gates by the same strict triangle inequality as on the tails. It has at most two zeros in its core. For exact evaluation of \(R\), and of the distance to any old witness \(K\), use the hyperboloid formula
\[
 \cosh d_{\mathbb H}(K,Z_s)
 =\frac{\cosh d_{\mathbb H}(K,F)\sinh(L-s)+\cosh d_{\mathbb H}(K,G)\sinh s}{\sinh L}.
\]
For a different old witness \(K\), its old fused distance is \(\lambda_K+\|q(s)-q_K\|\); a strictly negative difference of the corresponding coshes disproves that wire.

Central inversion reduces nonradial pairs to six types. An outward interval tangent majorant of \(E\) rules out three of them:
\[
\begin{array}{c|r}
 F,G&\text{strict upper bound for }E\text{ on the entire core}\\\hline
 X_+,A_-&-2.4878\cdot10^{-4}\\
 X_+,B_-&-6.4737\cdot10^{-5}\\
 A_+,B_+&-1.0647\cdot10^{-5}
\end{array}
\]
For the other three, both zeros are bracketed by signed interval tests. Strict concavity then exhausts all candidate positions. The old witness in each bracket has too short a distance; the largest possible cosh difference over all six witness intervals is less than \(-3.7664\cdot10^{-5}\).
\[
\begin{array}{c|cc|cc}
 &\text{first }s\text{ interval}&\text{witness}
 &\text{second }s\text{ interval}&\text{witness}\\\hline
 X_+,A_+&(.68230,.68232)&A_-&(1.07952,1.07954)&X_-\\
 X_+,B_+&(.62288,.62290)&A_-&(1.19583,1.19585)&X_-\\
 A_+,B_-&(.03801,.03803)&X_-&(.33202,.33204)&X_+
\end{array}
\]

## Radial segments

The three opposite-axis segments and six segments incident to \(O\) reduce to the six old radial rays. Work at target radius \(0<r<r_{\rm end}\). In a positive terminal tail, actual distance from the point to any noncollinear old anchor increases at speed \(1\) as \(r\) increases toward \(r_{\rm end}\); its hyperbolic counterpart has slope strictly less than \(1\). Equality at \(r_{\rm end}\) therefore makes the actual distance strictly shorter at every earlier point of the tail. We only need points inside the planar gates.

On an \(A\) or \(B\) radial ray the physical point has norm \(r\). Adding the squared distances to the two planar \(X\)-gates necessarily gives \(2(t^2+r^2)\), independent of direction. Desired cap lengths are \(t+H_\pm(r)-1\), where \(H_\pm(r)=H(r,1,\pm c)\) and \(c=.7\) or \(.98\). Hence the required scalar vanishing is
\[
 E_{\rm rad}(r)=\tfrac12\sum_{\pm}(t+H_\pm(r)-1)^2-t^2-r^2=0.
\]
It never occurs. For \(0<r\le.1\), \(E_{\rm rad}(0)=E'_{\rm rad}(0)=0\) and
\[
 E_{\rm rad}''(r)=\sum_\pm(1-H_\pm'(r)^2)
 \big((t+H_\pm(r)-1)\coth H_\pm(r)-1\big)>0.
\]
Indeed \(H_\pm(r)\ge.9\), \(1-H+\tanh H\) decreases in \(H>0\), and Q54 verifies \(t>.1+\tanh(.9)=.816297870199\ldots\). For \([.1,.202]\), outward interval derivatives and midpoint enclosures give \(E_{\rm rad}>0\) on both entire bands (13 and 53 cells), with lower bounds \(7.6997\cdot10^{-5}\), \(2.4915\cdot10^{-6}\). These bands cover both actual old radial gates.

On the positive \(X\) ray the physical point is \((r,0)\). For old witness \(J=A_+\) or \(B_+\), let \(H_J(r)\) be its desired hyperbolic distance and \(\lambda_J\) its old positive tail. The squared defect before that tail is
\[
 E_J(r)=\|(r,0)-q_J\|^2-(H_J(r)-\lambda_J)^2.
\]
Each \(H_J\) increases because its direction cosine to \(X_+\) is negative; \(H_J(r)-\tanh H_J(r)\) is increasing in \(H_J\). The checker proves \(r_J-\tanh r_J-\lambda_J>0\). Thus \(E_J''<0\) throughout the planar \(X\) ray by the same radial differentiation. Each has \(E_J(0)=0\) and exactly one possible additional zero: it is in \((.31830,.31833)\) for \(A_+\) and in \((.37709,.37713)\) for \(B_+\). The disjoint intervals exclude simultaneous agreement. Central inversion handles \(X_-\).

## Replay

Use the [standalone Q54 checker](../experiments/atg-r131-frozen-planar-division-no-go-q54.mjs). It first independently contracts the moderate old root on a box of radius \(10^{-11}\), then performs all signed brackets, tangent bounds, and radial interval tests. In this proof a positive-radius exact point is not inferred from a residual interval containing zero; each sign needed for the exclusion is strict.
