# A genuine crossing advantage forces both tight systolic ratios by inserting flat collars

## 1. The weighted original-curve criterion

Use the original closed strongly irreducible Heegaard surface \(\Sigma\) of genus at least two, actual handlebody epimorphisms \(u_A,u_B\), and \(K=\ker(u_A,u_B)\). Keep the other standing hypotheses of [the adaptive ratio theorem](poincare-r03-adaptive-smooth-systolic-ratio-controls-the-actual-projected-contact-array.md) when applying its conclusions. Choose a genuine disjoint essential multicurve \(\alpha_1,\dots,\alpha_r\) on \(\Sigma\), with no isotopic components, and positive weights \(w_i\). For \(X=A,B\) define
\[
 m_X=\min_{\partial D,\ D\text{ an actual essential meridian of }X}
                  \sum_i w_i\,i(\partial D,\alpha_i).
\]
These minima exist because each bounded range allows only finitely many nonnegative integral intersection vectors. Suppose a nontrivial \(k\in K\) has one fixed transverse loop representative with \(n_i\) genuine crossings of \(\alpha_i\) and
\[
                             n:=\sum_i w_i n_i<2\min(m_A,m_B).
\]
The representative need not be simple. Then there are smooth nonpositively curved marked metrics on the unchanged \(\Sigma\) for which the shortest nontrivial \(K\)-length \(L\) and the shortest actual meridian lengths \(L_A,L_B\) satisfy both \(L<2L_A\) and \(L<2L_B\).

In particular, a genuine essential simple separating curve diskbusting in both original handlebodies, and one actual nontrivial \(K\)-loop crossing it just twice, suffice. Indeed every original essential meridian then has positive even geometric intersection with that separator, so \(m_A,m_B\ge2\) for weight one. The theorem does not produce such a separator or loop. In particular if a cuff is diskbusting on either side, its cut complement has injective fundamental-group map to that handlebody by the relative Loop Theorem, so one cannot use a nontrivial kernel loop wholly disjoint from that cuff as a shortcut.

## 2. Explicit marked metrics, with uniform lower bounds for all meridians

Start with any marked hyperbolic metric, replacing \(\alpha_i\) by their actual disjoint geodesic representatives and transporting the specified loop through the isotopy. Around each \(\alpha_i\) take a disjoint smooth Fermi collar \(|r|\le r_i\) with metric
\[
                   dr^2+\ell_i^2\cosh^2(r)\,d\theta^2,\qquad
                   \theta\in\mathbb R/\mathbb Z.
\]
Here \(\ell_i\) is the genuine circumference at \(r=0\). For \(r\ge0\) replace \(\cosh r\) by a positive smooth convex function \(f_i\) which is constant near \(0\) and equal to \(\cosh r\) near \(r_i\). Explicitly, for small \(r_i\), take a nonnegative smooth function \(g_i\) zero near \(0\), equal to \(\cosh r\) near \(r_i\), with integral \(\sinh r_i\) on \([0,r_i]\): begin with a cutoff of \(\cosh r\) near \(0\) and restore the missing integral by a nonnegative interior bump. Put
\[
 f_i'(r)=\int_0^r g_i(s)\,ds,\qquad
 f_i(r)=\cosh r_i-\int_r^{r_i}f_i'(s)\,ds .
\]
Then \(f_i(0)\ge\cosh r_i-r_i\sinh r_i>0\), the rim values and derivatives give exact equality to \(\cosh r\) near \(r_i\), and even reflection through the constant part is smooth. The collar curvature is \(-f_i''/f_i\le0\). The metric outside the changed collars is unchanged.

Cut at the genuine central \(\alpha_i\) and insert a flat product annulus of width \(2t w_i\) and circumference \(\ell_i f_i(0)\), gluing both actual old rims by their same \(\theta\) coordinate. The old round collars are already flat near the new seams, so the resulting metrics \(g_t\) are smooth and nonpositively curved. Stretching the old collar radially gives the marking \(\Sigma\to(\Sigma,g_t)\), with the same original central cuff classes, disk boundaries, and kernel. No mapping class or gluing twist is introduced.

An actual original meridian can be tightened to a shortest geodesic in its essential free class. If that geodesic crosses the middle of one inserted annulus, its radial coordinate is affine with nonzero slope in the flat product until it exits on the opposite side: a tangency would instead stay on the central closed line by uniqueness. Hence each transverse middle crossing costs the full \(2t w_i\) and these crossing pieces are disjoint. A core class contributes geometric intersection zero with that cuff, so the same lower bound applies there. Actual crossing counts are at least the geometric intersections, and the inserted annuli are disjoint. It follows uniformly for every actual meridian that
\[
           \ell_{g_t}(\partial D)\ \ge\ 2t\sum_i w_i i(\partial D,\alpha_i),
           \qquad L_X(g_t)\ge 2t m_X .
\]
For the chosen actual \(k\)-representative, cut it at the prescribed transverse crossings. In the stretched surface keep all old pieces and join the matching copies of each cut point by a vertical segment in its own inserted annulus. This is a loop in the same marked nontrivial \(K\)-class, of length \(C+2tn\) where \(C\) is the fixed length in the once-modified old metric. Thus \(L(g_t)\le C+2tn <4t\min(m_A,m_B)\) for all sufficiently large \(t\). The proof needs neither degeneration estimates nor attainment of any infinite disk minimization as \(t\) varies. It gives a positive conditional way to attain both strict ratios, not a general bound on the real minimum crossing integers.
