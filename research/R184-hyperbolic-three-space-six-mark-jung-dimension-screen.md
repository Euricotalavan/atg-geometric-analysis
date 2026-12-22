# A named six-mark obstruction to geometrically two-dimensional CAT(0) hosts

**Scope.** This strengthens the earlier 18-mark planar-graph obstruction in geometric host dimension, at the cost of a smaller numerical floor. Six explicit marks in \(\mathbb H^3\) cannot all be approximated to absolute error \(10^{-5}\) in any CAT(0) space of geometric dimension at most two. Planarity, flat separators, properness, and absence of branching are not needed. The result does not rule out spectral realizations in higher-dimensional CAT(0) hosts.

The one external input is [Caprace–Lytchak, At infinity of finite-dimensional CAT(0) spaces, Theorem 1.3](https://arxiv.org/pdf/0810.2895#page=2): a CAT(0) space of geometric dimension at most two has circumradius at most \(\operatorname{diam}(S)/\sqrt3\) for every bounded \(S\). This circumradius is over all centers in the ambient host.

## Four vertices and two midpoint labels

In \(\mathbb R^3\), take the unit regular tetrahedron vertices
\[
 v_1=(1,1,1)/\sqrt3,\quad v_2=(1,-1,-1)/\sqrt3,\quad
 v_3=(-1,1,-1)/\sqrt3,\quad v_4=(-1,-1,1)/\sqrt3
\]
and add \(w_1=(v_1+v_2)/2,\ w_2=(v_3+v_4)/2\). The vertex distance is \(D=\sqrt{8/3}\), and \(d(w_1,w_2)=L=2/\sqrt3\). Suppose a CAT(0) host approximates these six Euclidean labels to maximum error \(e\le10^{-3}\). Denote the actual midpoint of the first approximating pair by \(m_1\), and of the second by \(m_2\). By the CAT(0) squared midpoint inequality, each corresponding named midpoint image \(\widehat w_i\) is within
\[
 \rho(e)=\sqrt{(3/2)De+e^2}\le11/200
\]
of \(m_i\). Indeed the old mark-to-end distances are at most \(D/2+e\), while the pair distance squared is at least \(D^2-2De\); expansion gives the formula. Therefore \(d(m_1,m_2)\ge L-e-2\rho(e)>1\).

For any host point \(z\), apply squared midpoint convexity on each approximating vertex pair, and then once more on \(m_1,m_2\). Dropping the last nonnegative squared distance gives
\[
 \frac14\sum_{i=1}^4 d(z,\widehat v_i)^2
 \ge \frac18\bigl(d(\widehat v_1,\widehat v_2)^2+
                     d(\widehat v_3,\widehat v_4)^2\bigr)
       +\frac14d(m_1,m_2)^2
 > \frac{(163/100)^2+1}{4},
\]
since \(D-e>163/100\). The bound is uniform in \(z\) because \(D-e\ge D-10^{-3}\) and \(d(m_1,m_2)\ge L-10^{-3}-2(11/200)>1\). Thus the squared circumradius of the four vertex images is strictly larger than that constant. However their diameter is at most \(D+e<41/25\), so Theorem 1.3 in dimension two gives the squared upper bound \((41/25)^2/3\). This is strictly lower: \(36569/40000>1681/1875\). Consequently no such dimension-two host realizes this approximate Euclidean six-site table.

## An explicit small hyperbolic copy of the test

At a point \(o\in\mathbb H^3\) choose an orthonormal tangent frame and send the six Euclidean marks \(u\) above to \(p_u=\exp_o(u/50)\). In hyperbolic normal coordinates, the angular length coefficient \(\sinh r\) replaces Euclidean \(r\), so comparing all curves for the lower bound and the straight tangent-coordinate segment in the radius-\(1/50\) ball for the upper bound gives
\[
 |u-u'|\le 50\,d_H(p_u,p_{u'})
 \le \frac{\sinh(1/50)}{1/50}|u-u'|.
\]
Since \((2n+1)!\ge6^n\), the last factor is at most \(15000/14999\), and the full scaled table differs from its Euclidean version by less than \(2/14999<1/2000\). A dimension-two CAT(0) witness within absolute error \(10^{-5}\) of the hyperbolic table would, after rescaling by 50, have error less than \(1/2000+50\cdot10^{-5}=10^{-3}\) from the Euclidean six-site test. That is impossible by the preceding dimension bound. This is a finite obstruction for all geometrically two-dimensional CAT(0) graph-of-surfaces models, whether they are planar or not and whether their actual page adjacency contains cycles.
