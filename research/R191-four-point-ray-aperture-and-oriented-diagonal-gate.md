# A ray-length aperture for exact hyperbolic quadrilaterals in two book pages

All curvature here is \(-1\). This is a finite necessary test for one two-page quartet, with a local existence/uniqueness result. It does not decide the four-page capacity.

Unfold two open Euclidean book pages containing two marks each. In the noncollinear valid-quartet case exactly one endpoint \(p\) is inside the triangle of the others. A strict convex Euclidean quartet cannot share its six lengths with H², by strict hyperbolic chord comparison along the crossing diagonals. Likewise three collinear points with the fourth off their line are impossible: the middle collinear point is fixed at the same fraction of the H² segment by equality in the triangle inequality, but strict H² chord comparison in the triangle with the off-line point makes its distance to that middle point strictly smaller. Thus the noncollinear case has no collinear triple. Denote the other mark in \(p\)'s page by \(q\), and the opposite page marks by \(A,B\). The line \(qp\) meets \(AB\) at an interior point \(m\). Work on the ray \(m+r e\) with \(|e|=1\), \(p=m+r_1e\), \(q=m+r_2e\), \(0<r_1<r_2\); the angle to the oriented line \(AB\) is \(\theta\in(0,\pi)\). Put \(a=|A-m|,\ b=|B-m|,\ L=a+b,\ \lambda=a/L\).

**Aperture theorem.** If the quartet has an exact H² realization, then:

* If its two marked pair geodesics do not cross, then \(r_2>\sqrt{12\lambda(1-\lambda)}\).
* If they cross, then \(2r_1+|(a-b)\cos\theta|<L\). Also the sum of the two within-page lengths strictly exceeds the sum of the four book heights above the spine.

Consequently \(r_2\le\sqrt{12\lambda(1-\lambda)}\) and \(2r_1+|(a-b)\cos\theta|\ge L\) together rule out the quartet outright. Moreover, for fixed \(A,B,m,e,r_2\) with \(0<r_2\le\sqrt{12\lambda(1-\lambda)}\), there is exactly one \(r_1\in(0,r_2)\) giving the six-distance H² realization (up to isometry), using opposite sides of the hyperbolic anchor line. This last statement is a Euclidean comparison-ray statement; if a particular book spine is prescribed, the root must separately lie in the required open page. A spine parallel to \(AB\) between \(m\) and the resulting \(p\) always realizes the unfolded quartet in two open pages. The forbidden region is nonempty: take \(A=(-1/2,0), B=(1/2,0), m=(0,0), e=(0,1), r_1=3/5, r_2=4/5\). A horizontal spine at height \(3/10\) realizes the interior quartet as an honest unfolding. Here \(r_2<\sqrt3\) and \(2r_1>L=1\), so its six lengths cannot be exact in H².

## 1. Same-side comparison-ray contraction below the aperture

For \(r>0\) let \(u=|A-(m+re)|,\ v=|B-(m+re)|\). Keeping true anchor distance \(L\), the unique H² point \(\Phi(r)\) on a chosen side of \(AB\) with distances \(u,v\) exists from the strict triangle inequalities. Denote by \(c\) the Euclidean cosine of the angle between the two distance gradients, by \(k\) its hyperbolic counterpart. Thus \(k>c\). Let primes denote \(r\)-derivatives. The squared side-fixed speed in H² is
\[
 s_H^2=\frac{u'^2+v'^2-2k u'v'}{1-k^2},
\]
since the unit gradients have Gram matrix with off-diagonal \(k\), and the derivatives \(u',v'\) are the two inner products with velocity. Euclidean speed is exactly 1, with \(c\) in place of \(k\). Subtracting gives the exact identity
\[
 (1-k^2)(s_H^2-1)=(k-c)(k+c-2u'v').
 \tag{1}
\]
The signed Euclidean perpendicular projections of the two gradients to the ray multiply to
\[
 c-u'v'=-\frac{ab\sin^2\theta}{uv}.
 \tag{2}
\]

For completeness the hyperbolic angle gain obeys a global bound
\[
 0<k-c<\frac{uv}{6}(1-c^2)=\frac{L^2r^2\sin^2\theta}{6uv}.
 \tag{3}
\]
To prove it set \(s=(u+v+L)/2\), \(\alpha=s-u,\ \beta=s-v,\ \gamma=s-L\). By the Euclidean and hyperbolic half-angle identities at the point with adjacent sides \(u,v\), putting \(f(x)=\sinh x/x\),
\[
 \frac{\sin^2(\angle_H/2)}{\sin^2(\angle_E/2)}
 = F=\frac{f(\alpha)f(\beta)}{f(u)f(v)},\qquad
 \cos^2(\angle_E/2)=\frac{\gamma s}{uv}.
\]
These identities follow directly from the respective cosine laws. As \((\log f)'(x)=\coth x-1/x<x/3\) for \(x>0\),
\[
 -\log F<\frac{u^2+v^2-\alpha^2-\beta^2}{6}
           =\frac{\gamma s}{3}.
\]
The strict derivative bound follows by expanding \((1+x^2/3)\sinh x-x\cosh x\): the coefficient of \(x^{2n+1}\) is \(4n(n-1)/(3(2n+1)!)\) for \(n\ge1\), and the \(x\) coefficient is zero. Apply \(1-F\le-\log F\) and \(k-c=2\sin^2(\angle_E/2)(1-F)\) to obtain the first upper bound in (3). The final equality uses the area identity \(uv\sqrt{1-c^2}=Lr\sin\theta\).

Equations (1)–(3) show \(s_H<1\) at every \(r>0\) with \(L^2r^2\le12ab\). Therefore the distance between any two points on the **same-side** reconstructed ray segment is strictly smaller than the original ray gap when \(r_2\) obeys the aperture threshold. There is no minimum gap requirement. All matching H² realizations have the same anchor-relative alternatives because a third point with strict sides to \(A,B\) is determined up to side.

## 2. Crossing, the second necessary inequality, and uniqueness

An H² quartet sharing its distances with a noncollinear Euclidean quartet cannot itself have an interior point: the three H² angles there would sum to \(2\pi\), whereas each is strictly smaller than its Euclidean comparison angle and the three shorter Euclidean angles between three rays have sum at most \(2\pi\). Geodesic collinearity also cannot appear when no Euclidean triple was collinear, by the distance characterization. Thus the H² exact quartet here is convex. In a convex quartet, if \(p,q\) are on opposite sides of the hyperbolic anchor line, the two pair segments are the crossing diagonals. If they are instead on the same side, they do not cross. This proves the first aperture claim.

When the pair segments cross, the triangles through their interior intersection give
\[
 L+(r_2-r_1)>
 \max\{d(p,A)+d(q,B),\ d(p,B)+d(q,A)\}.
 \tag{4}
\]
All four distances on the right are the literal Euclidean unfolded distances. Their projection on the oriented ray gives a lower bound \(r_1+r_2+|(a-b)\cos\theta|\) for the maximum: one pairing projects to the signed sum \(r_1+r_2+(a-b)\cos\theta\), the other to \(r_1+r_2-(a-b)\cos\theta\); each norm is at least its signed projection. This proves the second aperture claim. In (4) each cross-page distance also exceeds or equals the sum of its endpoints' heights, giving the four-height bound.

For the uniqueness statement fix \(\Phi(r_2)^+\) and use the reflected anchor-side curve \(\Phi(r)^-\), with \(\Phi(0)=m_H\) the actual point a distance \(a\) from \(A\) on the H² anchor segment. The continuous function
\[
 G(r)=d_H(\Phi(r_2)^+,\Phi(r)^-)+r-r_2
\]
is strictly increasing on \([0,r_2]\). Indeed, the negative-side curve has distance strictly less than the parameter gap between two distinct parameters there by §1, and the reverse triangle inequality gives strict increase. For an interval with endpoint zero, the curve extends continuously with speed at most 1 and is strictly contractive on each compact positive subinterval, so its full length is still strictly below the parameter gap. At zero, strict hyperbolic chord comparison in the triangle \(A,B,\Phi(r_2)^+\) gives \(G(0)<0\). At \(r_2\) the two reflected points are distinct, so \(G(r_2)>0\). Exactly one root exists, and same-side alternatives were excluded. The parameters of the three anchor sides match by construction and the remaining length tested by \(G\) is precisely \(r_2-r_1\).

## 3. Same-side exact completions really exist outside the aperture

This rules out a scale-free claim that pair diagonals must cross. Fix \(A=(-a,0)\), \(B=(a,0)\), \(m=(0,0)\), \(a>0\), and an oblique ray \(e=(c_0,\sqrt{1-c_0^2})\) with \(0<c_0<1\). Choose a small fixed \(\delta>0\) (e.g. \(a=1,\ c_0=1/2,\ \delta=1/10\)). For small positive \(r\) the H² same-side pair distance from \(\Phi(r)\) to \(\Phi(r+\delta)\) is less than \(\delta\). For \(r\to\infty\) it tends to infinity, as follows.

In centered Fermi coordinates \((T,R)\) the exact anchor equations yield
\[
 U=\cosh R\cosh T=\frac{\cosh u+\cosh v}{2\cosh a},\quad
 \tanh T=\coth a\,\frac{\cosh u-\cosh v}{\cosh u+\cosh v},
 \quad
 u,v=\sqrt{r^2+a^2\pm2ac_0r}.
\]
In the expansion analytic in \(1/r\),
\[
 u-v=2ac_0-\frac{a^3c_0(1-c_0^2)}{r^2}+O(r^{-3}).
\]
The derivative of the remainder is \(O(r^{-4})\). The cosh ratio in the \(T\) formula differs from \(\tanh((u-v)/2)\) by exponentially small errors, including its first derivative. Thus \(T\) tends to the finite \(\operatorname{arctanh}(\coth a\,\tanh(ac_0))\), and \(T'(r)=K/r^3+O(r^{-4})\) with \(K>0\); consequently \(|T(r+\delta)-T(r)|\sim K\delta/r^3\). Also \(\cosh R(r)\sim C e^r\) with \(C>0\). The exact Fermi distance identity gives a lower bound
\[
 \cosh d_H\big(\Phi(r),\Phi(r+\delta)\big)
 \ge 1+\cosh R(r)\cosh R(r+\delta)
       \left(\cosh(T(r+\delta)-T(r))-1\right)
 \longrightarrow\infty.
\]
The \(1\) is valid because the remaining term is \(\cosh(R(r+\delta)-R(r))\ge1\). A continuous intermediate value produces an exact same-side pair at some finite positive \(r\), and hence an exact Euclidean-interior H² quartet on two book pages with noncrossing H² marked pair segments. All four sites are distinct and no triple is collinear. Thus an aperture or other quantitative hypothesis is essential in any use of the crossing inference.

## 4. Uniform near-collinear triples at small diameter

Let \(D\le1\) be the maximum of the six lengths in an exact quartet as above. If the two H² diagonals cross as pair segments, then
\[
 \frac{r_1}{r_2}\le\frac56D^2.
 \tag{5}
\]
If the pair segments do not cross, then \(m\) is within \(D^3/6\) of one of \(A,B\). Thus in **either** case some marked unfolded triple has determinant area (twice Euclidean triangle area) at most \((5/6)D^4\). The conclusion is also trivial for a wholly collinear quartet.

To prove (5), identify planar Euclidean coordinates from \(A\) with the first axis along \(AB\), and write \(p,q\) of positive Euclidean heights \(y_p=r_1\sin\theta,\ y_q=r_2\sin\theta\) over the anchor line. At the hyperbolic point representing \(A\), take the true logarithmic tangent coordinates of each point, with first axis the tangent toward \(B\); denote them \(x_H,\pm y_H\), \(y_H>0\). The tangent radius equals its prescribed Euclidean radius \(u=d(A,\cdot)\). Now apply (3) to the angle at \(A\), whose adjacent sides are \(L,u\), with Euclidean and hyperbolic cosines denoted \(c,k\). The exact coordinate comparison is
\[
 |x_H-x_E|=u(k-c)\le Ly^2/6,\qquad
 \left|\frac{y_H^2}{y^2}-1\right|=\frac{|k^2-c^2|}{1-c^2}
 \le Lu/3\le D^2/3.
\]
Thus \(y_H/y\ge1-D^2/3\). The actual H² signs are opposite in the crossing case. The H² distance is at least the Euclidean distance between the tangent logarithms: this is the curvature \(-1\) hinge comparison, or follows by comparing the hyperbolic tangent angle at \(A\) to the Euclidean angle of the triangle with the same three H² distances. Therefore
\[
 \begin{aligned}
 d_H(p,q)^2
 &\ge(\Delta x_H)^2+(y_{H,p}+y_{H,q})^2\\
 &\ge (\Delta x_E)^2+(y_p+y_q)^2-\frac53 D^2(y_p^2+y_q^2).
 \end{aligned}
\]
Indeed \(|\Delta x_E|\le D\); the horizontal squared loss is at most \(D^2(y_p^2+y_q^2)/3\), and the vertical squared loss is at most \(2D^2(y_p+y_q)^2/3\le4D^2(y_p^2+y_q^2)/3\). The exact book squared distance is \((\Delta x_E)^2+(y_q-y_p)^2\), so \(4y_py_q\le(5/3)D^2(y_p^2+y_q^2)\le(10/3)D^2y_q^2\). This proves (5). Since \(r_2\le D\) (norm convexity along \(AB\)), the area determinant on \(A,B,p\) is \(L y_p\le(5/6)D^4\).

In the noncrossing case, the first aperture bound gives \(\lambda(1-\lambda)<r_2^2/12\le D^2/12\), so \(\min(\lambda,1-\lambda)<D^2/6\), and one opposite-page endpoint is within \(LD^2/6\le D^3/6\) of \(m\). The area determinant of that endpoint together with \(p,q\) is at most \(|p-q|(D^3/6)\le D^4/6\).

In particular for an exact small-diameter four-double table this degeneracy is necessary in **each of its six** two-page unfoldings, with no common assumption on which H² pair geodesics do or do not cross. Consequently a scale-normalized sequence of exact four-double layouts at \(D\to0\) must approach a layout with an unfolded collinear marked triple for every pair of pages. This is an obstruction to any compact shape family in which even one pair's normalized triple determinants stay bounded away from zero, not a global eight-point exclusion.

**Review status.** Analytic proof checked with explicit stated scope and assumptions; not Lean-formalized.
