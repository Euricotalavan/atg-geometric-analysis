# Open radius family of signed two-level crosses in \(\mathbb H^3\)

In a neighborhood of \((a,R_1,R_2,R_3)=(1,2,2,2)\), the full signed thirteen-site cross in curvature −1 \(\mathbb H^3\), with inner radius \(a\) and respective outer radii \(R_i\) on the three perpendicular axes, has one genuine compatible price for all 78 wires. Either sign on any one axis uses the same two radii. Unlike the uniform two-radius theorem, the three outer radii are now independently allowed to vary over an open box. We only claim a possibly small positive box by a nonsingular exact implicit function, without a quantified aperture or an additional radial level.

Use \(h(r,s)=\operatorname{arcosh}(\cosh r\cosh s)\) and
\[
 c_a=\frac{h(a,a)^2-2a^2}{2a^2},\qquad
 g_a(r,s)=\sqrt{r^2+s^2+2c_a rs}.
\]
For each \(a\) near one, start in one genuine \(\mathbb R^3\times_2 T_6\) chart. Change only the radial rays, writing \(p_{i,\pm}(v)=(\pm v\sqrt{1-c_a}\,e_i,\text{depth }v\sqrt{c_a}\text{ on its own branch})\). The same-sign and opposite axial rows and the old transverse inner fields now match exactly by construction. For each \(i\), write
\[
 E_i=h(R_i,a)-R_i,\quad t_i=\frac{a^2-E_i^2}{2(E_i-c_a a)},\quad \lambda_i=R_i-t_i,\quad
 u_i=-(t_i+c_a a)/g_a(t_i,a).
\]
These are analytic near the prior chart, with \(a<t_i<R_i\), \(0<c_a<1\), and \(\lambda_i+g_a(t_i,a)=h(R_i,a)\); for the last identity expand and use \(g_a(t_i,a)=t_i+E_i>0\).

Apply the same actual relative R181 cap over \([p_{i,\pm}(t_i),p_{i,\pm}(R_i)]\) inside the pure four-flat of that tree branch, using length \(\lambda_i\) and one shape parameter \(s_i\) for both signs of axis i. All old prices survive all six attachments. If \(s_i>u_i>-1\), then all its old transverse unit-role rows and old same-axis rows are clamped at that initial station exactly as in the fixed full signed construction. The old opposite germs at O give outer antipodal distance \(2R_i\) on the same axis. These comparisons need no tuning.

For axes i≠j, the genuine positive-last-arm argument of the fixed construction works unchanged: the old station-to-station geodesic has a nonzero portion at each end in the genuine respective local four-flat, and the old distances survive succeeding cap selections. Hence the actual cross distance in every signed combination equals
\[
 V_{ij}=\min_{\substack{0\le p\le\lambda_i\\0\le q\le\lambda_j}}
   \left[f_i(p)+g_a(t_i+p,t_j+q)+f_j(q)\right],
 \qquad f_i(p)=\sqrt{\lambda_i^2+2\lambda_i s_i p+p^2}.
\tag{1}
\]
The compactness, positive final overlap and triangle-minimizing argument are exact, and do not assume any general sheet gluing beyond R181.

At the symmetric seed use the exact \(s_*\in(u_1,-L/2)\) of the fixed signed theorem, where \(L=h(1,1)\). The unique optimizing stations satisfy \(p=q=p_*\), by strict convexity of the two positive-height \(f_i\) arms and symmetry of the joint objective. For the diagonal one-dimensional restriction the derivative at zero is \(L+2s_*<0\), while at \(\lambda\) it is \(L+2\lambda(1+s_*)/f(\lambda)>0\). Thus \(0<p_*<\lambda\). Its inner optimization Hessian is positive definite because each \(f_i''\) is positive and \(g_a\) is a convex norm. The stationary point persists analytically and strictly inside all intervals for nearby parameters by the ordinary IFT; joint strict convexity makes it the global minimizing station. Thus each \(V_{ij}\) is analytic near this seed.

Apply the envelope derivative to (1). At the symmetric seed the derivative of \(V_{ij}\) with respect to either involved \(s_i\) equals \(D=\lambda p_*/f(p_*)>0\), since a vanishing station derivative kills the implicit station variation. Its derivative in the unused \(s_k\) is zero. Consequently the residuals \(V_{12}-h(R_1,R_2), V_{13}-h(R_1,R_3), V_{23}-h(R_2,R_3)\) have shape Jacobian
\[
 D\begin{pmatrix} 1&1&0\\1&0&1\\0&1&1\end{pmatrix}
\]
of determinant \(-2D^3\ne0\). The IFT supplies one analytic selection of the three cap shapes for all \((a,R_1,R_2,R_3)\) close to the seed. Shrink the neighborhood to keep \(s_i>u_i\) and the nonzero cap heights. These shapes give the three requested transverse outer values, independently of signs, keeping the previous axial and inner comparisons. Over the fixed field this is a single selected chart for each radius tuple. No assumption of joint validity over the whole parameter continuum in one chart, nor of three radii on any axis, is made.
