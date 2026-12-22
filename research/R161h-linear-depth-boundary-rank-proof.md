# R161h: a linear boundary test at simultaneous vanishing page heights

This theorem detects a specific type of degeneration in an all-spine-feed partial book realization. It is not a global obstruction to 25/28 or 26/28 and gives no new matching witness. In particular it addresses *all seven heights tending to zero simultaneously*, not arbitrary loss of one positive-height label.

Consider a sequence of exact specified comparisons on a spine point \(S\) and seven distinct book points with longitudes tending to \(x_i\), heights \(h_i>0\), and fixed pages \(1,2,3,4,3,2,1\). The comparator is one hyperbolic point per label. Suppose \(S\) has longitude tending to \(\lambda\), with \(\lambda>x_i\) for every limiting longitude. Require all seven spine wires and all six wires from the singleton label \(a=4\) to the others to be exact. Additional specified off-spine wires are allowed.

Assume for contradiction that the height maximum \(\epsilon=\max_i h_i\) tends to zero. Pass to a subsequence on which \(H_i=h_i/\epsilon\) converges for every \(i\), so that \(H_i\ge0\) and \(\max_iH_i=1\) in the limit. Put \(d_i=\lambda-x_i>0\), \(u_i=H_i/d_i\), and
\[
 k_{ij}=\sqrt{
 \frac{\operatorname{sinhc}(d_i-d_j)d_i d_j}
 {\sinh d_i\,\sinh d_j}},\qquad
 \operatorname{sinhc}(s)=
 \begin{cases}\sinh(s)/s&s\ne0,\\ 1&s=0.\end{cases}
\]

## Linear equations from the true cosine laws

Let \(\phi_i=\arctan(h_i/(\lambda_{\mathrm{current}}-x_{i,\mathrm{current}}))\) for the actual sequence; this is the small positive book tilt of segment \(S i\) from the leftward spine ray. Thus \(\phi_i/\epsilon\to u_i\), and \(L_i=d_{\rm book}(S,i)\to d_i\). For each specified pair \(i,j\), let \(s_{ij}=+1\) if the two pages differ and \(s_{ij}=-1\) if the pages agree. Their Euclidean unfolded angle is the absolute value of \(\phi_i+s_{ij}\phi_j\). Hence their book chord \(D\) satisfies
\[
 D^2-(L_i-L_j)^2=2L_iL_j\bigl(1-\cos(\phi_i+s_{ij}\phi_j)\bigr).
\]
For the true hyperbolic image, express directions at the image of \(S\) as signed angles \(\theta_i\) relative to its ray toward the singleton \(a\), with \(\theta_a=0\). Hyperbolic cosine law on each retained pair gives
\[
 \cosh D-\cosh(L_i-L_j)=\sinh L_i\sinh L_j\bigl(1-\cos(\theta_i-\theta_j)\bigr).
\]
These identities use the same \(D,L_i,L_j\) because the three relevant wires are prescribed. The function \(z\mapsto\cosh\sqrt z\) is smooth at \(z=0\) with derivative \(\operatorname{sinhc}(\sqrt z)/2\), which treats coinciding limiting radial coordinates too. For a singleton incident wire take \(j=a\); since \(1-\cos(\theta_i)=O(\epsilon^2)\), the signed principal angle can be taken small and \(\theta_i/\epsilon\) is bounded. After further subselection its signed normalized limit is
\[
 \Theta_a=0,\qquad \Theta_i=\sigma_i k_{ia}(u_i+u_a),\quad i\ne a,\quad \sigma_i\in\{+1,-1\}.
\]
A zero limit permits either sign; otherwise use its actual sign. A global angular reflection changes all the signs and permits one fixed choice of the first star sign. Now divide both cosine-law comparisons by \(\epsilon^2\) on every other prescribed pair:
\[
 (\Theta_i-\Theta_j)^2=k_{ij}^2(u_i+s_{ij}u_j)^2 .
\]
Choosing signs \(\eta_{ij}\in\{+1,-1\}\) is equivalent to the exact limiting linear equations
\[
 \Theta_i-\Theta_j=\eta_{ij}k_{ij}(u_i+s_{ij}u_j).
\]
Substitution of the singleton-star formulas gives a homogeneous linear system on the seven \(u_i\). The vector \(u\) is nonzero and nonnegative. This is a necessary condition on a true vanishing-depth sequence, allowing any of the angular sign branches and allowing some \(H_i\to0\). It depends on true book slots and the finite limiting spine coordinate, not the shapes of any nearby numerical iterate.

## A bounded exact exclusion of this degeneration

In addition to the seven spine and six singleton wires require the following seven off-spine wires (using labels 1 through 7):
\[
 (1,3),(1,6),(2,3),(2,5),(3,5),(3,6),(3,7).
\]
They are all retained in the original R160 eight24 ideal mask and in the proposed all-spine-feed 26; they also survive the specific proposed 25 row exchange dropping old \((1,5)\) to add \((4,7)\) and \((5,7)\).

The checker \(\texttt{atg-r161-linear-depth-boundary-rank-q54.mjs}\) rules out a depth-collapse limit in the following closed box. The first longitude is exactly \(-1\); the other six and \(\lambda\) are within \(10^{-6}\) of the respective rational centers
\[
\begin{split}
 (x_2,\ldots,x_7)={}&(-.4915870922931583,\ 2.327027660045367,\ -4.154877197887842,\\
 &-7.439661218284473,\ -4.965148934835604,\ -1.525621980238431),\\
 \lambda={}&15.384615384615385 .
\end{split}
\]
These centers were suggested by a failed finite continuation; the certified conclusion is independent of that continuation. The checker considers all \(2^5\) remaining singleton signed classes and all \(2^7\) pair signs for the seven named wires. It multiplies each row by \(e^\lambda\) for stable evaluation, using the exact expression
\[
 e^\lambda k_{ij}
 =2\sqrt{
 \frac{e^{x_i+x_j}d_i d_j \operatorname{sinhc}(x_i-x_j)}
 {(1-e^{-2d_i})(1-e^{-2d_j})}} .
\]
Each resulting square determinant has absolute value \(>278000000\) over the entire closed box, by outward Q54 using the exponential series with its explicit tail and a directed determinant expansion. This makes all 4096 limiting matrices invertible; the nonzero height vector above cannot exist. Therefore no sequence of true matches of these twenty named wires in this closed longitude/spine box can have \(\max_i h_i\to0\). Equivalently a positive, not explicitly quantified, lower bound on the maximum height exists there whenever a realization exists. The result does not prevent one point's height from shrinking, does not certify our numerical limit satisfies any wire, and does not exclude positive-height candidates in the box or collapse at other longitude limits.


Replay: `node code/atg-r161-linear-depth-boundary-rank-q54.mjs`. The boundary derivation and all 4,096 signed rank cases were independently checked.
