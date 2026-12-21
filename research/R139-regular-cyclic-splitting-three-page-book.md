# R139. A regular cyclic six-mark family in the genuine three-page book

**Theorem.** In the fixed compatible three-page spectral book of [R132](R132-compatible-three-page-price-tangent.md), for every sufficiently small $\epsilon>0$ there is an exact simultaneous realization of six distinct hyperbolic-plane marks, with a double pair of separation $\epsilon$ in each open page. The three center marks converge to a noncollinear hyperbolic triangle with side ratios $2:3:4$. The limiting displacement of each companion points toward the next center in one common cycle. This is a different six-mark family from [R134](R134-six-hyperbolic-marks-direct-priced-book.md), not a new cardinality or a construction of a seventh mark. It gives an existence interval, not a certified positive numerical value of $\epsilon$.

We use the exact input of [R138b](R138b-angle-compatible-book-triangle.md). For a scale $t\in[1,5/4]$ take hyperbolic center sides $a,b,c=t(2,3,4)$, opposite $A,B,C$, and their angles $\alpha_i$. For any proposed three angles $\theta_i$ let
$$
\Delta_i=d_{jk}^2-d_{ij}^2-d_{ik}^2+2d_{ij}d_{ik}\cos\theta_i,\qquad
h_i=\tfrac12\sqrt{\Delta_j\Delta_k/\Delta_i},\qquad
g_{ij}=\sqrt{d_{ij}^2-(h_i+h_j)^2},
$$
where $\{i,j,k\}=\{A,B,C\}$. The height product equations are $4h_jh_k=\Delta_i$. When $\theta=\alpha$, the [exact interval checker](../experiments/r138-angle-compatible-three-page-triangle-q54.mjs) verifies all positive radicands and that
$$
C_0(t)=g_{BC}+g_{CA}-g_{AB}
$$
is positive at $1$ and negative at $5/4$. It is real analytic on a neighborhood of this compact interval, since all lengths, angles, and radicands are nondegenerate. It has an isolated sign-changing zero $t_0$ in the interior. At that zero the centers lie in their respective pages with spine coordinates $x_A=0,\ x_C=g_{CA},\ x_B=g_{AB}$. Their actual angles are $\alpha_i$ by the height product formula. Fix the cycle $A\to B\to C\to A$.

## Match all one-end wires analytically

In the hyperbolic triangle add a companion at radius $r_i$ from each center $i$, with signed tilt $\beta_i$ from the outgoing center ray, positive toward its other center. Write $H(D,r,u)=\operatorname{arcosh}(\cosh D\cosh r-u\sinh D\sinh r)$, and compare squared lengths to the two endpoints of a Euclidean triangle through
$$
M(D,r,u)=\frac{D^2+r^2-H(D,r,u)^2}{2Dr}.
$$
The numerator vanishes at $r=0$, so $M$ extends analytically with $M(D,0,u)=u$, as follows by differentiation. Also $M(D,r,1)=1$ near zero: the hyperbolic length there is $D-r$. Therefore $K=(1-M)/(1-u)$ extends analytically at $u=1$, and $K(D,0,u)=1$. These are analytic divisions in a neighborhood of $D>0,r=0,u$ in the relevant range; for example an integral of the partial derivative gives each removable quotient. The inverse hyperbolic cosine is taken near $\cosh D>1$.

If $i\to j$ and $k$ is the other center, prescribe an outgoing book tilt and an incoming book angle to the companion by
$$
 b_i=2\arcsin\bigl(\sqrt{K(d_{ij},r_i,\cos\beta_i)}\sin(\beta_i/2)\bigr),
 \qquad
 \delta_i=\arccos M(d_{ik},r_i,\cos(\alpha_i-\beta_i)).
$$
The signed square-root branch above is analytic because $K>0$ near the base data. The incoming arccos is analytic since $0<\alpha_i<\pi$. Set the desired angle between the two **center** rays in page $i$ to $\theta_i=b_i+\delta_i$. Then $\cos b_i=M(d_{ij},r_i,\cos\beta_i)$, and by construction $\cos\delta_i$ is the corresponding matching cosine to $k$. Hence both Euclidean one-end wires from $i$'s companion to the other centers agree exactly with the hyperbolic values by the two cosine laws. At $\mathbf r=0$ we have $b_i=\beta_i,\ \delta_i=\alpha_i-\beta_i,\ \theta_i=\alpha_i$ for every sufficiently small $\boldsymbol\beta$.

These desired angles and their height-product data are formal until the horizontal closure is proved. The next step computes pairwise Euclidean charts before imposing that closure; it does not assert three independently priced charts.

## Match the three both-shifted wires in formal pair charts

Orient the hyperbolic triangle so that the cycle is counterclockwise. At the old physical book root let $\sigma_i=\pm1$ be the sign of the determinant of the outgoing and incoming rays in the local positive-height page coordinates. None is zero. We keep these real sign choices fixed.

For an edge $i\to j$, let $D=d_{ij}$, use its outgoing tilt $b_i$ and the incoming angle $\delta_j$ of the other companion, and construct a **formal** Euclidean chart with the center edge of length $D$. The local coordinate chart at $j$ reflects into the chart of $i$. Its signed component transverse to the edge is therefore $-\sigma_j r_j\sin\delta_j$; the transverse component of the companion at $i$ is $+\sigma_i r_i\sin b_i$. Its formal squared distance is
$$
 E_{ij}=(D-r_i\cos b_i-r_j\cos\delta_j)^2+
       (\sigma_i r_i\sin b_i+\sigma_j r_j\sin\delta_j)^2.
$$
In the actual hyperbolic edge chart set $\gamma=\alpha_j-\beta_j$, and write $c_i=\cosh r_i,s_i=\sinh r_i$ and similarly for $j$. The hyperboloid cosine law for the same two shifted endpoints gives their squared distance as $F_{ij}=(\operatorname{arcosh} Z)^2$, where
$$
Z=\cosh D(c_i c_j+s_i s_j\cos\beta_i\cos\gamma)
 -\sinh D(s_i c_j\cos\beta_i+c_i s_j\cos\gamma)
 -s_i s_j\sin\beta_i\sin\gamma .
$$
Here both hyperbolic transverse turns into the triangle point to its same side of the edge. The formula also follows by using centers $(1,0,0),(\cosh D,\sinh D,0)$ in the hyperboloid, edge-inward tangent $(-\sinh D,-\cosh D,0)$ at the second center, and common unit normal $(0,0,1)$.

The analytic difference $E_{ij}-F_{ij}$ vanishes identically when $r_i=0$, because it is then the already matched one-end wire from the center $i$ to the companion of $j$. It also vanishes identically when $r_j=0$ by the other already matched one-end wire. Both identities hold for the real parameters of the formal charts, not only after solving the spine. Consequently the difference is divisible analytically by $r_i r_j$; this follows for example by integrating its mixed partial derivative on the endpoint rectangle. Call the quotient $\Psi_{ij}$.

At $\mathbf r=0$, its value is
$$
\Psi_{ij}
 =2\left(\sigma_i\sigma_j+\frac{D}{\sinh D}\right)
        \sin\beta_i\sin(\alpha_j-\beta_j).
$$
Indeed the longitudinal mixed part of both squares is $2\cos\beta_i\cos(\alpha_j-\beta_j)$, so cancels identically. The plane-square transverse term is $2\sigma_i\sigma_j\sin\beta_i\sin\gamma$, and the hyperboloid expression yields $-2D/\sinh D$ times the same product. Equivalently differentiate the displayed formula for $Z$, applying $(\operatorname{arcosh} z)^2$ with derivative $2D/\sinh D$ there. In taking mixed derivatives no derivative of the one-end angle laws was dropped: the difference is the Euclidean and hyperbolic mixed difference, and each companion's book direction depends only on its own $r_i$ and $\beta_i,t$; differentiating a mixed longitudinal product at zero uses just the two limiting directions.

Thus at $(t_0,\mathbf 0,\mathbf 0)$ the three $\Psi_{ij}$ vanish and their derivative matrix in the three outgoing tilts is diagonal (row $i\to j$ meets column $i$) with coefficients
$$
2(\sigma_i\sigma_j+D/\sinh D)\sin\alpha_j\ne0.
$$
The implicit function theorem solves all three residuals for $\boldsymbol\beta=\boldsymbol\beta(t,\mathbf r)$ in a neighborhood of this point. For $\mathbf r=0$ the unique local solution is $\boldsymbol\beta=0$ for every nearby $t$.

## Close one actual spine and check the resulting wires

Compute the heights and horizontal gaps from the now prescribed angles $\theta_i(t,\mathbf r)$ using the first formulas. They remain positive near $(t_0,\mathbf 0)$. Set $C(t,\mathbf r)=g_{BC}+g_{CA}-g_{AB}$. For $\mathbf r=0$, this recovers $C_0(t)$. Choose two fixed points $t_-<t_0<t_+$ inside the implicit-function neighborhood with opposite old signs, and with $t_0$ the only old zero in the closed bracket. This is possible by the sign-changing root, and does not require proving that root simple. By continuity at the two endpoints, the opposite signs remain for every sufficiently small $\epsilon>0$ with $r_A=r_B=r_C=\epsilon$. The intermediate value theorem gives $t=t_\epsilon\in(t_-,t_+)$ with $C(t,\mathbf r)=0$. Any such choice converges to $t_0$ as $\epsilon\downarrow0$, since any limit point in the compact bracket must be an old zero by continuity.

At this parameter take the actual book centers $(x_i,h_i)$ with the prescribed order $A,C,B$ and coordinates $0,g_{CA},g_{AB}$. Their squared distances are exactly $d_{ij}^2=g_{ij}^2+(h_i+h_j)^2$. The angle between the two actual center rays in page $i$ is $\theta_i$: in that page's local unfolding the other two projected centers have squared separation $d_{jk}^2-4h_jh_k$, which gives the prescribed cosine by the height-product identity. Their determinant signs are the fixed $\sigma_i$; by making the original neighborhood small, these signs cannot flip because they are nonzero at the old root. Place each actual book companion along its signed outgoing tilt $b_i$, at distance $r_i=\epsilon$ in its own page. The heights stay strictly positive. All formal edge coordinates used above now agree with genuine unfoldings. The three center wires, three within-page short wires, six one-end wires and three both-shifted wires account for all fifteen distances. They use one fixed compatible book spectrum and require no new spectral selection.

No four of the constructed hyperbolic marks are collinear for sufficiently small parameters: a selection spanning all three clusters has noncollinear limiting centers; one that consists of two complete pairs contains a pair whose limiting direction is transverse to the connecting geodesic (the other endpoint of that cycle edge is the tangent one). In particular this branch is genuinely different from R134's exact four collinear tower marks. No bound is claimed here for the size of the existence neighborhood and no singleton is appended.



## Strict incidence at finite split size

The word *cyclic* also has a finite geometric meaning here. For every outgoing edge $i\to j$, in the actual unfolding the line of the $i$ pair intersects the **open** segment of the $j$ pair. The reverse intersection does not occur.

To see this, fix an edge, write $k=\sigma_i\sigma_j$, $\rho=D/\sinh D$, and use the analytic $\Psi_{ij}$ from above. At $\boldsymbol\beta=0$, the outgoing companion lies on the center edge, and direct subtraction gives
$$
 \Psi_{ij}=
 \frac{2(D-r_i)}{r_i}\bigl[M(D-r_i,r_j,\cos\alpha_j)-M(D,r_j,\cos\alpha_j)\bigr].
$$
Expanding the hyperbolic cosine law at $r=0$ gives $M(D,r,u)=u-\tfrac12(1-u^2)(\coth D-1/D)r+O(r^2)$. Thus at the expansion point the only nonzero radius derivative is $\partial_{r_j}\Psi_{ij}=\sin^2\alpha_j(1-\rho^2)/D$. With the diagonal tilt derivative from the proof, and $r_i=r_j=\epsilon$, it follows that $D b_i/\epsilon$ tends to $-\tfrac12\sin\alpha_j(k-\rho)$; all limits are at $t_0$. In this statement $b_i$ has the same first-order term as $\beta_i$, since $K=1+O(\epsilon)$.

In the unfolded edge chart used above, solve for the fraction of the way from the $j$ center to its companion at which the line of the $i$ pair is met. The fraction is
$$
 \frac{\sigma_i D\tan b_i}
 {\epsilon(\sigma_i\tan b_i\cos\delta_j-\sigma_j\sin\delta_j)}
 \ \longrightarrow\ \frac{1-k\rho}{2}\in(0,1).
$$
This gives a strict intersection for sufficiently small $\epsilon$. The reverse line misses the other segment: at $\epsilon=0$ its limiting distance to the $i$ center is $D\sin\alpha_j>0$. This extra incidence property does not append a seventh mark.
