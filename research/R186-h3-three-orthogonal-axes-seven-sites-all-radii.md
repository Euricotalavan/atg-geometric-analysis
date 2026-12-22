# Seven exact orthogonal H³ sites for all three radii

**Theorem.** In curvature −1 hyperbolic three-space, take an origin O and three mutually perpendicular lines through it. For arbitrary positive real radii \(r_1,r_2,r_3\), mark both signs at radius \(r_i\) on line i. These seven sites (21 distances) have one jointly compatible spectral price over every field. More strongly the whole finite metric embeds in a genuinely priced \(\mathbb R^3\times_2 T\) for a finite real tree T with six marked tips. It is a one-radius-per-axis theorem, not a realization of H³ or its full perpendicular cross.

The needed price on \(\mathbb R^3\times T\) is not an assumed \(\ell_2\)-product principle. Over finite prime fields use the actual affine-factor seam tree theorem R186, starting with one genuinely priced Euclidean \(\mathbb R\times\mathbb R^3\). View T as its finite edge tree of segments: use whole \(\mathbb R\times\mathbb R^3\) product pages, identify the full \(\{t\}\times\mathbb R^3\) fibres at each prescribed vertex, and in the proved compatible tree restrict each whole page to its required closed edge interval times \(\mathbb R^3\). This uses registered translations of the base parameter; the outer-anchor repetitions can also be handled by the actual cofinal distinct-fibre perturbation in R186. The intrinsic metric is the ordinary product of the base real tree and the Euclidean factor, as in the verified product-fibre gluing theorem R185. All 21 rows will be ordinary distances **in that one price**. Pass this one full finite table to every field by R181 finite-table field transfer; no finite-field price character is claimed to be unchanged across characteristic.

## 1. Useful scalar bounds

For positive r,s put
\[
 h(r,s)=\operatorname{arcosh}(\cosh r\cosh s),\quad
 D(r,s)=\frac{h(r,s)^2-r^2-s^2}{2},\quad
 k(r,s)=\frac{D(r,s)}{rs},\quad F(s)=\frac{\log\cosh s}{s}.
\]
The hyperbolic right-triangle formula says \(h\) is the target cross distance, independent of the two signs. We have
\[
 0<k(r,s)<1,\qquad k(r,s)\le\min\{F(r),F(s)\},\qquad
 k(r,s)\ge F(r)+F(s)-1 .\tag{1}
\]

For strict positivity, \(f(t)=\log\cosh\sqrt t\) is strictly concave on \(t>0\) with \(f(0)=0\): its derivative \(\tanh\sqrt t/(2\sqrt t)\) is strictly decreasing (the ratio \(\tanh z/z=\int_0^1\operatorname{sech}^2(vz)\,dv\) makes this immediate). Thus \(f(r^2)+f(s^2)>f(r^2+s^2)\), so \(h>\sqrt{r^2+s^2}\). The strict upper \(h<r+s\) follows from \(\cosh(r+s)>\cosh r\cosh s\).

For the middle upper bound, fix s and write \(h=h(r,s)\), \(c=\log\cosh s\). Since \(h\ge r\),
\[
 h'(r)=\frac{\tanh r}{\tanh h},
 \qquad
 \frac{\partial D}{\partial r}
      =\tanh r\,(h\coth h-r\coth r).
\]
The derivative of \(t\coth t\) is at most one for t>0: this is equivalent to \((1-e^{-2t})/2\le t\). Hence \(\partial_r D\le \tanh r\,(h-r)\le\log\cosh h-\log\cosh r=c\), the last using convexity of log cosh. Integrate with \(D(0,s)=0\); symmetry gives the other upper bound. For the lower, put \(A=r-\log\cosh r\), \(B=s-\log\cosh s\), and \(m=\min(A,B)\). The increasing function \(t-\log\cosh t\) at \(h\ge\max(r,s)\) is at least \(\max(A,B)\), whence \(h\ge r+s-m>0\). Since \((r+s)m\le s A+r B\),
\[
 2D\ge 2rs-2(s A+r B)+m^2,
\]
giving (1).

## 2. Exact placement, including the bad simple-star regime

Write \(x=k(r_1,r_2),\,y=k(r_1,r_3),\,z=k(r_2,r_3)\). First try a six-branch tree with all branches separate from O. Put
\[
 b_1^2=\frac{D_{12}D_{13}}{D_{23}},\qquad
 b_2^2=\frac{D_{12}D_{23}}{D_{13}},\qquad
 b_3^2=\frac{D_{13}D_{23}}{D_{12}},
 \qquad D_{ij}=D(r_i,r_j).
\]
All b are the positive square roots. If \(b_i\le r_i\) for all i, choose mutually orthogonal factor vectors \(u_i\in\mathbb R^3\) of lengths \(\sqrt{r_i^2-b_i^2}\), and use factor positions \(\pm u_i\) at depth \(b_i\) on the two distinct tree rays for each axis i. The center distances are r_i and same-axis antipodes are \(2r_i\). All mixed squared distances are \(r_i^2+r_j^2+2b_i b_j=h(r_i,r_j)^2\), independently of signs.

At most one of these b inequalities can fail: the products of any two of the three ratios \(b_i^2/r_i^2\) are respectively \(x^2,y^2,z^2<1\). Relabel the failing axis as 1, so \(xy>z\). Instead set
\[
 b_1=r_1,\qquad b_2=xr_2,\qquad b_3=yr_3,\qquad
 \Delta=b_2b_3-D_{23}=(xy-z)r_2r_3>0.
\]
Use \(u_1=0\). Choose factor vectors \(u_2,u_3\) with lengths \(\sqrt{r_j^2-b_j^2}\) and \(u_2\cdot u_3=-\Delta\). This Gram choice is possible: (1) gives \(z\ge F(r_2)+F(r_3)-1\ge x+y-1\), hence
\[
 0<xy-z\le(1-x)(1-y)\le\sqrt{(1-x^2)(1-y^2)}.
\]
The two signs of axis 1 are separate rays from O. The positive tips of axes 2 and 3 share a tree stem of length \(\ell\) from O, then branch separately to depths \(b_2,b_3\). Their negative tips similarly share a DIFFERENT stem of length \(\ell\). Choose \(\ell\in(0,\min(b_2,b_3))\) by
\[
 \ell(b_2+b_3-\ell)=\Delta.
\]
The left side increases strictly to \(b_2b_3\) on that interval, and \(0<\Delta<b_2b_3\) since \(D_{23}>0\); therefore the solution exists and is unique. Both post-stem branches have positive length.

The six points have factor positions \(\pm u_i\) on the designated tips. All center distances are \(r_i\); each same-axis opposite pair uses separate sign stems, hence has product distance \(2r_i\). A mixed pair with axis 1 has squared distance \(r_1^2+r_j^2+2r_1 b_j=r_1^2+r_j^2+2D_{1j}\) for either sign. An opposite-sign pair of axes 2 and 3 has tree leg sum \(b_2+b_3\) and factor squared offset \(\|u_2+u_3\|^2\), giving
\[
 r_2^2+r_3^2+2b_2b_3-2\Delta=r_2^2+r_3^2+2D_{23}.
\]
For their same-sign pair the tree path is \(b_2+b_3-2\ell\) and the factor offset uses \(u_2-u_3\). Its squared distance is
\[
 r_2^2+r_3^2+2b_2b_3+2\Delta
     -4\ell(b_2+b_3-\ell)
 =r_2^2+r_3^2+2D_{23}.
\]
These cover all 21 wires. Thus the positive theorem needed only a single tree factor and at most three Euclidean factor dimensions, even in the failed independent-branch regime.

## 3. Uniform small radii and the genuinely failed special architecture

For \(p=r^2,q=s^2\), \(h^2\) is real analytic near (0,0): invert the analytic map \(t\mapsto\cosh\sqrt t-1\) with derivative 1/2 at zero. The excess \(h^2-p-q\) vanishes on both axes, so is \(pq\) times an analytic function, whose value at zero is \(1/3\) by comparing the pq coefficient in \(\cosh r\cosh s\). Thus \(D(r,s)=r^2s^2(1/6+O(r^2+s^2))\) with the multiplicative remainder uniform over aspect ratios. The elementary six-separate-branch solution then works for all sufficiently small radii, with no restriction on their ratios. One explicit box is \(0<r_i\le1/2\): for \(f(t)=\log\cosh\sqrt t\),
\[
 f'(t)=\tfrac12\int_0^1\operatorname{sech}^2(v\sqrt t)\,dv,\quad
 -f''(t)=\tfrac12\int_0^1 v^2\,\operatorname{sech}^2(v\sqrt t)
               \frac{\tanh(v\sqrt t)}{v\sqrt t}\,dv.
\]
On \(0\le t\le1\), \(3/8\le f'\le1/2\) and \(1/20\le -f''\le1/6\), using \(\tanh1>3/4\) and \(\operatorname{sech}^2 1>2/5\) (both by elementary exponential series bounds). From \(f(h^2)-f(p+q)=-\int_0^p\int_0^q f''(u+v)\,du\,dv\) and \(h^2\le(r+s)^2\le1\), obtain \(1/20\le D/(r^2 s^2)\le2/9\). Then the six-branch squared ratio is at most \(r_i^2(2/9)^2/(1/20)\le20/81<1\).

The fallback shared stems are not cosmetic. For \(r_1\to\infty\) and \(r_2=r_3=s>0\) fixed, \(h(r_1,s)-r_1\to\log\cosh s\), so \(k(r_1,s)\to F(s)\). As \(s\downarrow0\), \(F(s)\sim s/2\) and \(k(s,s)\sim s^2/6\). Hence the limiting six-separate-branch ratio \(b_1^2/r_1^2\) tends to \(3/2\) as \(s\to0\). For small fixed s and all sufficiently large r_1 that literal independent-branch construction fails. This is only an obstruction to that simpler architecture; the adjusted two-stem tree above gives the exact all-radii result.
