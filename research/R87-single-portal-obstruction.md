# R87 — One shared planar portal cannot fit three diagonal distances

In this specific architecture the entire positive \(X\) ray is in one Euclidean page, the entire positive \(Y\) ray is in the other, and the mixed distance is the infimum over a common portal set \(K\) in registered planar coordinates. This includes a Chessa-style convex planar controller containing the origin, but the obstruction requires neither convexity nor origin membership. With the origins coincident, choose Euclidean coordinates in which the ray directions are \(x=(u,v),y=(-u,v)\), \(u,v\ge0\), \(u^2+v^2=1\). The proposed distances are
\[
 d_{rs}=\inf_{p\in K} (|rx-p|+|sy-p|).
\]

Write \(h_{rr}=\operatorname{arcosh}(\cosh^2r)\), \(A_r=h_{rr}/2\). The condition \(d_{11}=h_{11}\) already gives \(u\le A_1\) by the ordinary Euclidean triangle inequality. For \(p=(\xi,\eta)\) define
\[
 F_r(p)=\eta^2+(1-r^2u^2/A_r^2)\xi^2-2rv\eta+r^2-A_r^2.
\]
When \(A_r>ru\), the condition \(F_r(p)<0\) means that \(p\) is strictly inside the ellipse of level \(h_{rr}\) for the two foci \(rx,ry\); complete the square to obtain squared semiaxes \(A_r^2\) and \(A_r^2-r^2u^2\). The degenerate case \(A_1=u\) causes no problem for the exterior inequality, since then \(F_1=(\eta-v)^2\). For \(r=2,3\), \(A_r/r>A_1\) by strict convexity of \(h_{rr}\) with \(h_{00}=0\), so the ellipses are nondegenerate.

The crucial identity is
\[
 F_2(p)-\tfrac12(F_1(p)+F_3(p))
 =\Gamma+u^2\Xi\,\xi^2 ,
 \quad
 \Gamma=\frac{A_1^2+A_3^2}{2}-A_2^2-1,\quad
 \Xi=\frac{A_1^{-2}+9A_3^{-2}}2-4A_2^{-2}.
\]
Both constants are positive. For the exact bounds it suffices to use
\[
 h_{11}\in(1.5133740065,1.5133740067),\quad
 h_{22}\in(3.3419024481,3.3419024483),\quad
 h_{33}\in(5.3117798540,5.3117798543).
\]
These enclosures follow by comparing the hyperbolic cosines of the indicated rational endpoints with \(\cosh^2r\). On \([0,6]\), sum the positive Taylor series through degree 40 and bound the tail by the first omitted term divided by \(1-36/(43\cdot44)\). Direct rational substitution gives \(\Gamma>.02108\) and \(\Xi>.07857\).

If the first and third diagonal targets are exact, every \(p\in K\) has \(F_1,F_3\ge0\), so \(F_2\ge\Gamma>0\) everywhere on \(K\). In fact let \(s=(|2x-p|+|2y-p|)/2\). Then \(s>A_2\); subtracting the same level-set polynomial with \(A_2\) replaced by \(s\), which vanishes at \(p\), gives
\[
 \Gamma\le F_2(p)
 = s^2-A_2^2-4u^2(A_2^{-2}-s^{-2})\xi^2
 \le s^2-A_2^2 .
\]
Therefore \(d_{22}\ge2\sqrt{A_2^2+\Gamma}> h_{22}\). No assumption that the portal infimum is attained was needed.

This excludes the single registered portal model for the \(1,2,3\) positive quadrant, before testing any off-diagonal requirements. It uses neither a restriction on the folded angle nor any conjecture about general spectral points. It does not exclude more than two pages, different portal registers, or a joint price realization of all thirteen marks.

## Extension: arbitrary three levels at or above 2

The same obstruction holds for any \(r_1<r_2<r_3\) with \(r_1\ge2\), not just equal spacing. Let \(A(r)=h(r,r)/2=\operatorname{arsinh}(\sinh r/\sqrt2)\). We show \(G(r)=A(r)^2-r^2\) and \(M(r)=r^2/A(r)^2\) strictly convex on \([2,\infty)\). Write \(j=A'=\cosh r/\sqrt{\cosh^2r+1}\) and \(k=A''=\sinh r/(\cosh^2r+1)^{3/2}\). Then
\[
 G''=\frac{2}{\cosh^2r+1}\left(\frac{A(r)\sinh r}{\sqrt{\cosh^2r+1}}-1\right)>0.
\]
Both factors in the product inside parentheses increase for \(r\ge2\), and at 2 they exceed \(1.65\) and \(.92\). For \(M\),
\[
 M''=\frac{2}{A^4}\left[(rj-A)(3rj-A)-r^2Ak\right].
\]
Set \(P=rj-A-r^2k/2\). We have
\(P'=-r^2A'''/2>0\) on this interval, since
\(A'''=2\cosh r(2-\cosh^2r)/(\cosh^2r+1)^{5/2}<0\).
At \(r=2\), \(j>.96,\ A<1.68,\ k<.076\), so \(P>.088\). These elementary endpoint bounds follow by the same rational Taylor tests above. Hence \(rj-A>r^2k/2\) and \(3rj-A>2A\), giving \(M''>0\).

With \(r_2=\lambda r_1+(1-\lambda)r_3\), apply the same \(F_r\) at these three levels. The difference \(F_{r_2}-\lambda F_{r_1}-(1-\lambda)F_{r_3}\) equals the positive convexity gap for \(G\) plus \(u^2\xi^2\) times the positive convexity gap for \(M\). This is the same contradiction and yields a uniform positive error as for the three levels 1,2,3. The argument makes no assertion for other triples below 2 beyond those for which these two explicit divided-difference signs hold.
