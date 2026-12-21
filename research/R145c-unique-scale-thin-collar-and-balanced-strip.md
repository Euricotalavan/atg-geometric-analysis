# Unique calibration scales in a thin collar and a uniform balanced strip

This concerns the three-center side-and-incident-angle calibration in a Euclidean book, not a seven-point extension or any pricing claim. Let $x+y+z=1$, $x\ge y>z>0$, and let the side lengths be $\lambda(y+z,x+z,x+y)$ at scale $\lambda>0$. “Simple” below means the derivative of $F=g_C-g_B-g_A$ at the legal scale is strictly positive.

## Theorem

1. **Thin collar.** For every $\eta>0$ there is $\varepsilon_\eta>0$ such that if $y\ge\eta$ and $0<z<\varepsilon_\eta$, then there is exactly one legal scale and it is simple. The quantifier is uniform in the remaining normalized offsets. In particular it covers asymmetric approaches to each non-corner collinear boundary point, not merely a selected near-balanced path.
2. **Uniform balanced strip.** There is an absolute $\varepsilon>0$ such that if $0\le x-y<\varepsilon$, then there is exactly one legal scale and it is simple. Here $\varepsilon$ is independent of $z$ in the range $0<z<y$.

The previous inputs are the existence criterion of [R143](R143-general-position-and-triangle-calibration-classification.md), the formulas and positive gap ordering in [R143d](R143d-every-root-asymptotics-near-longest-side-ties.md), the limiting thin analytic equation of [R142](R142-thin-boundary-closure.md), the [R143k](R143k-unique-simple-calibration-near-longest-ties.md) uniqueness neighborhood of a nondegenerate longest tie, and the [R144](R144-global-unique-scale-balanced-triangles.md) balanced-family theorem.

## Exact large-scale exclusion outside a longest tie

Use $K(s)=\sinh(s)/s$, $\ell=\log K$, and $P=Q_A,T=Q_B,Q=Q_C,p=P/Q,k=T/Q$ as in R143d. The order gives $0<p\le k<1$ and $0<Q<1$. Write $A=h_A/\lambda,B=h_B/\lambda,C=h_C/\lambda$ and $G_i=g_i/(\lambda\sqrt Q)$. By the exact height formulas, $E_x=(x^2-A^2)/Q$, $E_y=(y^2-B^2)/Q$, $E_z=(z^2-C^2)/Q$ satisfy
$$
\begin{aligned}
E_x/x^2 &=1+\frac{(1-Q)(k-p)}{1-Qp},\\
E_y/y^2 &=1-\frac{(1-Q)(k-p)}{1-Qk},\\
E_z &=-\frac{z^2(1-p-k+Qpk)}{1-Q}.
\end{aligned}
$$
In particular $E_x,E_y>0$: for $E_y$ its numerator is $1-k+p(1-Q)>0$. An exact cancellation gives
$$
1-\frac{E_x E_y}{x^2y^2}
=\frac{(1-Q)(k-p)^2}{(1-Qp)(1-Qk)}\ge0.
\tag{1}
$$
Also
$$
G_A^2=E_y+E_z+2yzp,\quad
G_B^2=E_x+E_z+2xzk,\quad
G_C^2=E_x+E_y+2xy.
$$
It follows from (1) that $G_C\ge\sqrt{E_x}+\sqrt{E_y}$. Thus the strict sufficient condition
$$
\frac{z(1-p-k)}{1-Q}>2xk
\tag{2}
$$
forces $E_z+2yzp<0$ and $E_z+2xzk<0$ (using $y\le x,p\le k$), hence $G_C>G_A+G_B$. No separate lower bound on $z$ entered that implication.

For any fixed $\eta>0$, condition (2) holds at all sufficiently large $\lambda$, uniformly when $y-z\ge\eta$. Indeed, $\ell'(t)=\coth t-1/t$ is increasing with $0<\ell'(t)<1$ and tends to $1$. From the exact ratios,
$$
\begin{aligned}
-\log Q&=\big[\ell(\lambda(x+z))-\ell(\lambda x)\big]
        +\big[\ell(\lambda(y+z))-\ell(\lambda y)\big]\le 2\lambda z,\\
-\log k&=\int_{\lambda z}^{\lambda y}
       [\ell'(t)+\ell'(\lambda x+t)]\,dt
       \ge\lambda(y-z)\ell'(\lambda x).
\end{aligned}
$$
Thus $z/(1-Q)\ge1/(2\lambda)$ and, for all sufficiently large $\lambda$ (since $x\ge y\ge\eta$), $k\le e^{-\lambda\eta/2}$. In (2), the left side is then at least $1/(4\lambda)$ and the right side is at most $2e^{-\lambda\eta/2}$. This proves uniform eventual positivity of $F$ even when $z\downarrow0$ arbitrarily fast with $\lambda\to\infty$.

## Uniform exclusion of small scales through the thin boundary

Fix $\eta>0$ and restrict to a compact normalized shape set with $x,y\ge\eta$ (permitting $z=0$). Near $\lambda=0$ write $s=\lambda^2$. The even analytic function $\ell(t)$ has expansion $\ell(t)=t^2/6+O(t^4)$. Because $-\log Q_i$ vanishes identically at $s=0$ and when its own $x_i=0$, the exact functions $R_i=1-Q_i$ factor as
$$
R_i=s\,x_i D_i(s,x,y,z),\qquad D_i(0,x,y,z)=(x+y+z)/3.
$$
The $D_i$ are real-analytic and uniformly positive near the compact set at $s=0$. This follows directly by division in the power series, or by integrating the relevant partial derivatives; the coefficient at order $s$ is $x_i(x+y+z)/3$. For example,
$$
h_A/\lambda=\lambda\sqrt{xyz}\sqrt{D_BD_C/D_A},
$$
and cyclically. Thus every squared normalized height sum is $sxyz$ times an analytic function even at $z=0$, and every $g_i/\lambda$ is a positive analytic square root there because its limiting side at $s=0$ stays positive. The normalized residual $F/\lambda$ vanishes identically at $z=0$, as the height sums vanish and the sides there are $y,x,x+y$. Hence
$$
\Xi(\lambda,x,y,z):=\frac{F}{\lambda z}
$$
extends analytically near $s=0,z=0$ as a function of $s,x,y,z$, and its value at $s=0$ is identically $-2$ (the unregularized side residual is $-2z$). It follows, uniformly on this compact family for $z\ge0$ sufficiently small, that $F<0$ for all positive sufficiently small $\lambda$ when $z>0$.

The same small-scale negative sign and compactness argument are also available in any compact positive normalized shape set away from $z=0$ by the ordinary $\lambda$ expansion $F/\lambda=-2z+O(\lambda^2)$.

## Thin collar: all legal roots compact, with positive derivative

Suppose there are shapes $x_n\ge y_n\ge\eta$, $z_n\downarrow0$, and legal roots $\lambda_n$ with $F'(\lambda_n)\le0$. The estimates above apply uniformly once $y_n-z_n\ge\eta/2$. They put every such root in a common compact subinterval of $(0,\infty)$. After passing to a subsequence, $\lambda_n\to\lambda_*>0$, $x_n\to x_*>0$, $y_n\to y_*>0$, with $x_*+y_*=1$.

At finite positive $\lambda$, the function $\Xi$ is exactly minus the physical divided residual $\Phi_{\mathrm{R142}}/Z$ of R142 at
$$
(X,Y,Z)=(\lambda x,\lambda y,\lambda z).
$$
R142 analytically extends it through $Z=0$. Its exact boundary equation is
$$
\Xi(\lambda,x,y,0)=-\mathcal P(\lambda x,\lambda y)\,f(\lambda x,\lambda y),
\qquad
f(X,Y)=X/\sinh X+Y/\sinh Y-1-(X+Y)/\sinh(X+Y),
$$
where $\mathcal P>0$. By continuity the limit point is a boundary root. R142 proves $f_X,f_Y<0$ at every positive root. Therefore at this limit,
$$
\partial_\lambda\Xi=-\mathcal P(\lambda x,\lambda y)(x f_X+y f_Y)>0.
$$
This contradicts $F'(\lambda_n)\le0$, because at the actual positive roots $F'=\lambda z\,\partial_\lambda\Xi$ and the latter derivative is continuous there through the boundary. Consequently for some uniform $\varepsilon_\eta>0$ every legal root in the asserted thin collar has positive derivative.

A real differentiable scalar residual cannot have two roots when its derivative is positive at every root: between a point with positive residual just after the first root and a point with negative residual just before the second, the first nonpositive value gives a root with nonpositive left derivative. Thus there is at most one legal root; existence follows from R143. This proves the first conclusion.

## Uniform perturbation around the whole balanced line

For every interior balanced shape $x_*=y_*>z_*>0$, an open neighborhood in normalized shape space has only positive-derivative roots. Otherwise there is a sequence of approaching shapes with bad roots. The small- and large-scale signs above put their roots in a common compact positive scale interval, since $z$ and $y-z$ stay bounded below. Every subsequential limit is then the unique balanced root of R144. Its residual derivative is strictly positive, contradicting continuity along the bad-root subsequence. Existence and the sign-crossing argument again give exactly one root in the neighborhood.

Finally, if no uniform $\varepsilon$ worked, there would be a sequence of admissible shapes with $x_n-y_n\to0$ that violated the uniqueness or simplicity assertion. A subsequence limits to a point of the closed balanced segment. At an interior point the preceding argument applies. At $x_*=y_*=1/3$ the previous near-longest-tie theorem R143k applies. At $x_*=y_*=1/2,z_*=0$, the new thin collar applies with any fixed $\eta<1/2$. All cases give a contradiction. This proves the uniform strip, with no numerical constant claimed.

The thin collar does not cover limits where $y\to0$. The strip does not cover arbitrarily large asymmetry. Global uniqueness for all positive uniquely-longest shapes is still open.

The exact factorization, uniform bounds and compactness argument were independently checked. Neither theorem asserts global asymmetric uniqueness or provides a numerical strip width.
