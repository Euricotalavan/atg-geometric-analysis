# R154l. Three broad two-radius boxes certified by the cap sign alone

The [scalar-cap criterion](R154k-mirror-single-inflection-cap-criterion.md) excludes the entire R152 mirror 26-wire schedule throughout each of these closed rectangles in \((r_1,r_2)\), with no restrictions on station positions:
\[
 [.7,1.4]\times[1.9,2.8],\qquad
 [1,2]\times[2.5,3.25],\qquad
 [1.4,2.4]\times[2.9,3.9].
\]
These are materially broader radius boxes than the earlier direct derivative replays. Each of the three proofs is the strictly negative sign of \((r_2-r_1)J(\sigma)\), verified on every radius cell by directed intervals. The conclusion uses either branch of the cap criterion; no extra single-inflection sign has to be pre-certified within a cell.

Here is the finite arithmetic reduction. Use \(\Delta=r_2-r_1>0,\ p_i=e^{-2r_i},\ f=\log\cosh s,\ h=\operatorname{sech}^2s,\ \eta_i=\log(1+p_i)\), and
\[
 \xi_i=\log\frac{1+\sqrt{1-4p_i h/(1+p_i)^2}}2,\qquad
 \epsilon_i=\eta_i+\xi_i .
\]
Then \(d_i=r_i+f+\epsilon_i\), \(l_i=\log\cosh r_i=r_i-\log2+\eta_i\). Instead of subtracting large squares directly, compute the cap residual as
\[
 \Delta[K(s)+m_\infty s+C_\infty]
 = [d_2^2+(s+l_2)^2-2r_2^2]-[d_1^2+(s+l_1)^2-2r_1^2] .
\]
The code expands this as products of differences of \(\epsilon_i,\eta_i\) and explicitly keeps the term \(2\Delta(s+f-\log2)\). Its derivative in \(s\) is at least \(2(l_2-l_1)>0\). For each interval radius cell a floating midpoint proposes a single point \(q\); exact bounds for the cap residual at \(q\) and its global lower derivative enclose the true unique root \(\sigma\) within \(|\text{residual at }q|/[2(l_2-l_1)]\) of \(q\). Intersect with \([0,1]\). The proof does not rely on any numerical convergence of the proposing step.

For the sign test use
\[
 \Delta J(s)=\Delta P(s)+r_2\chi_1-r_1\chi_2,\quad
 P=\psi(s+f-\log2),\quad \psi=\log(1+e^{-2s}),
\]
\[
 \chi_i=2(r_i+f)\xi_i+2\psi\eta_i+(\epsilon_i+\eta_i)\xi_i .
\]
These identities follow from the exact comparison expansion in the [large-mirror proof](R154i-large-mirror-all-stations.md), not an asymptotic truncation. The directed checker tests the strictly negative upper bound across the interval for \(\sigma\); otherwise it bisects a radius cell. All exponentials, logs, and square roots are interval enclosures, including the log arguments below one. Endpoint logarithm proposals are directly verified by directed exponential bounds.

Replay the [checker](../code/atg-r154-mirror-cap-three-broad-radius-boxes-q54.mjs) with `node code/atg-r154-mirror-cap-three-broad-radius-boxes-q54.mjs`.

The three exact visited-cell counts are 189, 61, and 47. The smallest directed margins in the three covers exceed \(0.0000399,\ 0.0060083,\ 0.0012665\), respectively. The radius boxes, and their true reflected/paired geometry, are separate from the earlier fixed seven/eight fixture. No assertion is made about untested radius pairs.
