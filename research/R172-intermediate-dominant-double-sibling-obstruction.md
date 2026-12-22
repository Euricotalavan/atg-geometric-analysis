# R172: two off-spine siblings exclude an intermediate dominant exterior double

**Scope.** Let five exterior folded marks occupy \(2+2+1\) pages, all their mutual book/H wires exact. Two other labels p,q in the same fourth page have exact wires to every exterior mark (their mutual wire is not specified). As \(\varepsilon\to0\), assume bounded rescaled coordinates, five pairwise distinct exterior longitudinal limits, and both p and q have book page depths guarded positively on the scale \(\varepsilon\). They may coalesce on that scale, and no lower bound on their mutual gap is imposed. Let \(s_\varepsilon=\max_i H_i/\varepsilon\) over exterior depths and assume \(s_\varepsilon\to0,\ \varepsilon^2/s_\varepsilon\to0\). Suppose precisely one exterior double contains both labels with positively guarded depth divided by \(\varepsilon s_\varepsilon\), and the remaining three exterior depths are \(o(\varepsilon s_\varepsilon)\). Then no such exact configuration sequence exists. This leaves the intermediate regime with a sole dominant exterior label or a sibling with no off-spine guard outside this theorem.

## Shallow anchor coordinate identities

Anchor at the other, shallow, exterior double a,b. Use its actual folded chord as the x-axis, with endpoints at \((0,0),(\varepsilon L_\varepsilon,0)\), \(L_\varepsilon\to L>0\). Write all folded coordinates divided by \(\varepsilon\) as \((x_i,y_i)\). Its two shallow scaled depths are \(d_a=H_a/\varepsilon,d_b=H_b/\varepsilon\), and \(\rho=\max(d_a,d_b)=o(s)\), where \(s=s_\varepsilon\). Let the scaled true depth of any exterior i outside this anchor double be \(d_i=H_i/\varepsilon\), and set
\[
 \ell_\varepsilon(x)=-d_a+m_\varepsilon x,\qquad
 m_\varepsilon=(d_a-d_b)/L_\varepsilon.
\]
The raw ordinate satisfies \(y_i=(d_i+\ell_\varepsilon(x_i))/n_y\) with inward unit normal component \(n_y=1+O(\rho^2)\), by the exact signed-distance relation.

Use rescaled H logarithm coordinates \(V_i=(X_i,Z_i)\) based at a and oriented toward b. The exact axial quadratic-factor estimate of the critical-cubic proof says that the rescaled squared H-versus-Euclidean correction in the b feed is \(O(\varepsilon^2 Z_i^2)\). The a norm is exact. Subtract the two anchored feeds to get, with \(\Delta X_i=X_i-x_i,\ \Delta Z_i=Z_i-y_i\),
\[
 \Delta X_i=2m_\varepsilon d_i+O(\varepsilon^2 Z_i^2),\qquad
 |V_i|^2-|(x_i,y_i)|^2=4d_a d_i,
\tag{1}
\]
and hence \(Z_i=O(d_i+\rho)\) by absorption in the second equation. Substituting the first into that norm identity also gives
\[
 Z_i^2-y_i^2=-4\ell_\varepsilon(x_i)d_i+
                O\big(\varepsilon^2 Z_i^2+(\Delta X_i)^2\big).
\tag{2}
\]
These formulas retain their relative scale when the shallow depths tend to zero at unrelated rates.

Fix the H transverse convention so that p is on the same side of the anchored chord as its folded raw coordinate. For a candidate location \((u,v)\) staying in that compact guarded half-plane, its true H coordinates fixed by the two direct a,b feeds are a smooth function
\[
 P(u,v)=(u,v)+\varepsilon^2\big(L_\varepsilon v^2/6,-L_\varepsilon u v/6\big)+O(\varepsilon^4)
\]
uniformly in C¹. This is the ordinary equal-width two-anchor curvature expansion, with the transverse sign fixed; both feeds are exact and squared norms are preserved at a. Let \(F_i(u,v)\) be the rescaled squared H distance to the fixed exterior H site \(V_i\), minus rescaled ordinary folded squared distance to \((x_i,y_i)\). A same-side point p or q is exact precisely when \(F_i=0\) at its folded site. The polar expansion gives, uniformly in C¹ on this guarded chart,
\[
 F_i=4d_a d_i-2u\Delta X_i-2v\Delta Z_i+\frac{\varepsilon^2}{3}
 \left[v^2X_i(X_i-L_\varepsilon)+uv(L_\varepsilon-2X_i)Z_i+u^2 Z_i^2\right]+O(\varepsilon^4).
\tag{3}
\]
In detail the squared norm of P equals \(u^2+v^2\) exactly, the displacement of P in the Euclidean dot product contributes the linear \(L_\varepsilon\)-terms, and the curvature term is \(\varepsilon^2(u Z_i-v X_i)^2/3\). All rest is a uniform smooth \(O(\varepsilon^4)\) remainder since the bounded rescaled squared H distance is analytic at zero curvature scale and the guarded H transverse branch remains smooth.

## Dominant pair roots

Let i=1,2 be the two labels of the dominant double, with \(d_i/s\to D_i>0\) along a subsequence. From exact p-to-i and (3),
\(\Delta Z_i=O(\rho s+\varepsilon^2)\); also \(Z_i=O(s)\), \(y_i=d_i+o(s)\), hence \(Z_i/s\to D_i\). Formula (2), divided by \(d_i\) and using (1), now gives \(|\ell_\varepsilon(x_i)|=O(\rho s+\varepsilon^2)\). The two limiting longitudes are distinct, so by affine interpolation \(\rho=O(\rho s+\varepsilon^2)\), whence \(\rho=O(\varepsilon^2)\). Pass to limiting \(\ell_c=\lim\ell_\varepsilon/\varepsilon^2\) and \(m_c=\lim m_\varepsilon/\varepsilon^2\). Write v_*<0 for the limiting rescaled p ordinate, negative because p lies on the opposite side from the exterior sites. Define
\[
 w(x)=\frac{v_*}{6}x(x-L),\qquad \eta(x)=2\ell_c(x)+w(x).
\]
At each dominant i, (3) now gives \(\Delta Z_i/\varepsilon^2\to w(x_i)\), because all terms of order \(\rho d_i\) are \(o(\varepsilon^2)\). Divide (2) by \(s\varepsilon^2\) to get \(2D_i w(x_i)=-4D_i\ell_c(x_i)\). Therefore both dominant longitudes are roots of the genuine concave quadratic \(\eta\).

The H q branch cannot be opposite to its raw folded side. In that case the Euclidean comparison in its direct feed to a dominant i would contain a term of size \(2|v_q|(Z_i+y_i)\asymp s\) in the rescaled squared difference, whereas the other terms are \(O(\rho s+\varepsilon^2)=o(s)\). Here its true H transfer, with transcription onto the opposite branch, has the reflected raw leading ordinate and curvature error \(O(\varepsilon^2)\). The exact q feed would be impossible. Thus q uses the same chart (3). From its exact feed in that chart the limiting q ordinate is also \(v_*\): at a dominant i the limit of \(\Delta Z_i/\varepsilon^2\) from q is its limiting ordinate times \(x_i(x_i-L)/6\), and the distinct longitudes ensure this coefficient is nonzero.

## Relative sibling difference

The straight p–q segment in rescaled folded coordinates stays in a compact guarded negative-normal half-plane and converges in its v component to \(v_*\), whether or not the scaled siblings coalesce. Differentiate the exact expansion (3) along that segment. For each dominant i the following limits hold uniformly on the segment:
\[
 \frac{\partial_u F_i}{\varepsilon^2 s}
   \longrightarrow -2D_i\eta'(x_i),\qquad
 \frac{\partial_v F_i}{\varepsilon^2}
   \longrightarrow 2w(x_i).
\tag{4}
\]
Indeed \(\Delta X_i/(\varepsilon^2s)\to2m_cD_i\) from (1), \(Z_i/s\to D_i\), and \(\Delta Z_i/\varepsilon^2\to w(x_i)\). The derivative of the polynomial in (3) in u yields \(v_*(L-2x_i)D_i/3\) alongside the longitudinal term \(-4m_cD_i\), which is \(-2D_i\eta'(x_i)\). The v derivative yields \(2v_* x_i(x_i-L)/3-2w(x_i)=2w(x_i)\). The error \(O(\varepsilon^4)\) in C¹ is \(o(\varepsilon^2s)\), since \(\varepsilon^2=o(s)\).

Both exact feeds give \(F_i(p)=F_i(q)=0\). Integrate gradients along their straight segment; this uses differences of exact equations and is valid even for arbitrarily small sibling gaps. Since \(w(x_i)\ne0\), a purely vertical nonzero gap would already contradict (4). If the longitudinal gap were zero, the vertical gap would therefore also be zero, impossible for distinct marks on that page. Otherwise the exact divided differences require
\[
 \frac{\Delta v}{s\,\Delta u}
 \longrightarrow \frac{D_i\eta'(x_i)}{w(x_i)}
\tag{5}
\]
for both dominant labels. But their two longitudes are the two distinct roots of \(\eta\), and \(\eta(0)=-2\lim d_a/\varepsilon^2\le0,\ \eta(L)=-2\lim d_b/\varepsilon^2\le0\). Neither anchor lies strictly between the roots of a downward quadratic, and neither is a root equal to one of these distinct exterior sites. Thus the two roots lie in the same component of \(\mathbb R\setminus\{0,L\}\), so \(w\) has the same strict sign at both. Meanwhile \(\eta'\) has opposite signs at its two roots and \(D_i>0\). The two limits in (5) have opposite signs, contradiction. No limit of the omitted width itself was required.
