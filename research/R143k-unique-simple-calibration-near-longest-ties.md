# R143k: Near a nondegenerate longest tie, the calibration scale is unique and simple

This is a local-in-shape result, not global uniqueness. It concerns only the three-center side-and-incident-angle calibration in a Euclidean book. No spectral assertion is used or made.

## Statement and previously proved input

Let $x+y+z=1$ with $x\ge y>z>0$. The hyperbolic side lengths at scale $\lambda>0$ are $\lambda(y+z,x+z,x+y)$. For every fixed limiting shape $(x_*,z_*,z_*)$ with $x_*\ge z_*>0$ and $x_*+2z_*=1$, there is a relative neighborhood in the normalized shape space such that each nearby shape with a unique longest side has exactly one legal scale. At that scale, the ordered residual $g_C-g_B-g_A$ has strictly positive $\lambda$-derivative. The root is locally real-analytic in the labeled offsets throughout this neighborhood on the unique-longest side, by the implicit function theorem.

The inputs are the existence criterion of [R143](R143-general-position-and-triangle-calibration-classification.md) and the ordered positive gaps plus every-root asymptotics of [R143d](R143d-every-root-asymptotics-near-longest-side-ties.md), including its exact factorizations (3) and (4). In particular, every legal root solves $g_C=g_A+g_B$, all three gaps are strictly positive for all positive scales, and every sequence of legal roots approaching the nondegenerate tied shape has $\lambda\to\infty$. We do not differentiate the conclusions of an every-root asymptotic: every derivative below is taken in the exact expressions, holding the normalized shape $x,y,z$ fixed.

Use R143d notation:
$$
K(t)=\sinh(t)/t,\quad f=\log K,\quad
P=Q_A,\quad T=Q_B,\quad Q=Q_C,\quad p=P/Q,\quad k=T/Q,
$$
where, for example, $Q_A=K(\lambda y)K(\lambda z)/[K(\lambda(x+y))K(\lambda(x+z))]$. Set $\Delta=x-z,\ \delta=y-z,\ s=1-k$ and use normalized heights $A=h_A/\lambda,B=h_B/\lambda,C=h_C/\lambda$ and normalized gaps $G_i=g_i/(\lambda\sqrt Q)$. Explicitly, with $w=\sqrt{(1-Qk)/(1-Q)}$,
$$
A=x\sqrt{\frac{(1-Qk)(1-Q)}{1-Qp}},\qquad
B=y\sqrt{1-Qp}/w,\qquad C=z\sqrt{1-Qp}\,w.
$$
Here $0<p\le k<1$, and $Q=O(e^{-c\lambda})$ uniformly in a compact positive neighborhood, for some $c>0$.

## Exact derivatives controlling small shape gaps

A prime denotes $\partial_\lambda$. Holding $a>0$ fixed, $\partial_\lambda f(\lambda a)=a f'(\lambda a)$. As a function of $a$, the derivative of the latter is
$$
\partial_a[a f'(\lambda a)]=\coth(\lambda a)-\lambda a\,\operatorname{csch}^2(\lambda a)
=1+O(e^{-c\lambda})
$$
uniformly on the relevant compact interval of positive arguments, reducing $c$ if necessary. Applying this to both positive-length differences in the exact ratios
$$
p=\frac{K(\lambda z)K(\lambda(y+z))}{K(\lambda x)K(\lambda(x+y))},
\qquad k=\frac{K(\lambda z)K(\lambda(x+z))}{K(\lambda y)K(\lambda(x+y))}
$$
gives
$$
p'/p=-2\Delta(1+O(e^{-c\lambda})),\qquad
k'/k=-2\delta(1+O(e^{-c\lambda})).
\tag{6}
$$
Also $Q'=O(Q)$, by logarithmically differentiating its exact formula. These are relative estimates with respect to $\Delta,\delta$ and do not lose control when $\delta$ is exponentially small.

For differentiating the gap squares, the following expressions extend smoothly across $Q=0$:
$$
E_x=x^2\frac{1+k-p-Qk}{1-Qp},\quad
E_y=y^2\frac{1+p-k-Qp}{1-Qk},\quad
E_z=z^2\frac{p+k-1-Qpk}{1-Q}.
$$
They are just $(x^2-A^2)/Q$, $(y^2-B^2)/Q$, $(z^2-C^2)/Q$. Because $BC=yz(1-P)$, $AC=xz(1-T)$ and $AB=xy(1-Q)$, the squared gaps are
$$
G_A^2=E_y+E_z+2yzp,\quad G_B^2=E_x+E_z+2xzk,\quad G_C^2=E_x+E_y+2xy.
\tag{7}
$$

## Case 1: two-way tie, or all-equal with $\delta/\Delta\to0$

In both cases R143d gives $p\to0,\ k\to1$, $s\sim2\lambda\delta$, and $p\asymp s^2$ along the sequence of roots (indeed its equation (2) provides the limit of $p/(\lambda\delta)^2$). Thus $\delta/s=O(1/\lambda)$. By (6), $\beta=s'/s\sim1/\lambda$. Both $G_B,G_C$ tend to $\sqrt{2x_*(x_*+z_*)}>0$ by (7).

Set $U=G_C-G_B>0$ and $V=G_A>0$. Introduce
$$
\theta=[(1-Q)(w+1)]^{-1},\quad H=2A+B+C,\quad J=y+z+y/w+zw,
$$
so the exact identity $w-1=Qs\theta$ holds. The exact factorizations (3) and (4) of R143d become
$$
U=\delta A_0+sB_0,\qquad
V^2=(y+z)^2p+\delta s C_0-Qs^2D_0,
\tag{8}
$$
where
$$
\begin{aligned}
A_0&=\frac{2x+y+z-\sqrt{1-Qp}\,H}{Q(G_C+G_B)},&
B_0&=\frac{\sqrt{1-Qp}\,\theta(y/w+z)H}{G_C+G_B},\\
C_0&=(1-Qp)\theta J,& D_0&=C_0\,y\theta/w.
\end{aligned}
$$
The numerator of $A_0$ vanishes identically at $Q=0$ as a function of all the other variables, so the quotient by $Q$ extends smoothly there (or integrate the $Q$-derivative on the segment from zero to $Q$). Equations (7) and the positive limits of $G_B,G_C$ ensure their square roots are smooth in the same neighborhood. All four coefficients and their first partial derivatives in $Q,p,k$ are bounded on a sufficiently small compact neighborhood of the limiting point. Moreover $B_0$ has a strictly positive limit: $\theta\to1/2$, $y/w+z\to2z_*>0$, $H\to2(x_*+z_*)>0$, and $G_B+G_C$ has a finite positive limit. Let $E=Q+\Delta p+\delta$. By (6) and the chain rule every coefficient has $\lambda$-derivative $O(E)$. Along the root sequence, $E=o(\Delta+1/\lambda)$ since $p\to0$, $\lambda Q\to0$ and $\lambda\delta\to0$.

From $U=s[B_0+(\delta/s)A_0]$, the bracket is bounded away from zero, and $(\delta/s)'=-(\delta/s)\beta=O(\lambda^{-2})$. Hence
$$
U'/U=\beta+O(E+\lambda^{-2})=1/\lambda+o(\Delta+1/\lambda).
$$
At the roots, $V^2/p=(y+z)^2+O(\lambda^{-1}+Q)$ by (8) and $p\asymp s^2$. For its derivative use the products in (8) without subtracting an absolute error: $(\delta s/p)'=(\delta s/p)(\beta-p'/p)$, with $\delta s/p=O(1/\lambda)$, and
$$
(Qs^2/p)'=(Qs^2/p)(Q'/Q+2\beta-p'/p),\qquad Qs^2/p=O(Q).
$$
With the coefficient derivative bounds, this proves
$$
\left|(V^2/p)'\right|
=O\!\left(\lambda^{-1}(\lambda^{-1}+\Delta+E)
         +Q(1+\lambda^{-1}+\Delta+E)\right)
=o(\Delta+1/\lambda).
$$
Here only the bounds at the actual root are used; the derivative identities hold at all positive scales in a neighborhood of that root. Dividing by $V^2/p$, bounded away from zero, yields $V'/V=-\Delta+o(\Delta+1/\lambda)$. We have proved the sharper signed derivative statement
$$
\partial_\lambda\log(U/V)=\Delta+1/\lambda+o(\Delta+1/\lambda)>0
\tag{9}
$$
eventually along every root sequence in this case. Since $U=V$ at a root, this gives $(G_C-G_B-G_A)'>0$ there.

## Case 2: all-equal with $\delta/\Delta\to\kappa_*>0$

Let $m=1/3$. By R143d, $\lambda\Delta\to v>0$, $\lambda\delta\to\kappa_*v>0$, where $e^{-v}+e^{-\kappa_*v}=1$, and $p\to p_*=e^{-2v}>0$, $k\to k_*=e^{-2\kappa_*v}>0$. At $x=y=z=m$, $Q=0$, the three smooth expressions in (7) reduce identically in $p,k$ to $4m^2(p,k,1)$. Their derivatives in $p,k$ therefore converge, respectively, to $(4m^2,0)$, $(0,4m^2)$ and $(0,0)$. Since $p',k'=O(1/\lambda)$ by (6) and $Q'=o(1/\lambda)$, the chain rule in (7) and then the strictly positive limits of the gaps give
$$
G_A'=-\Delta G_A+o(1/\lambda),\quad
G_B'=-\delta G_B+o(1/\lambda),\quad
G_C'=o(1/\lambda).
$$
Consequently $\lambda(G_C-G_B-G_A)'$ tends to
$$
2m v\big(e^{-v}+\kappa_*e^{-\kappa_*v}\big)>0.
$$

## From the sequence statements to exactly one scale

At any fixed nondegenerate tied shape, if no relative neighborhood had strictly positive derivative at all legal roots, there would be a sequence of untied shapes approaching it together with roots of nonpositive derivative. For a two-way tie Case 1 excludes this. For the all-equal tie, take a subsequence on which $\delta/\Delta$ converges in $[0,1]$; the two cases exclude both possibilities for its limit. Thus some neighborhood has only positive-derivative roots. This statement concerns all roots there, not just the root nearest a guessed scale.

At a root the derivative of $F=g_C-g_B-g_A$ has the same sign as the normalized residual derivative, since the multiplier $\lambda\sqrt Q$ is positive and the residual is zero. If a fixed shape in the neighborhood had two roots $\lambda_1<\lambda_2$, the strict positive derivative would give $F(a)>0$ just to the right of the first and $F(b)<0$ just to the left of the second, for $\lambda_1<a<b<\lambda_2$. The first $t\in[a,b]$ with $F(t)\le0$ would be an interior root with $F>0$ immediately to its left, contrary to positive derivative there. Thus there is at most one scale. Existence comes from R143. All the defining expressions are real-analytic at that scale, and the longest-side labeling is unchanged in a small shape neighborhood; the implicit function theorem supplies the local analytic branch.

Nothing here settles scales away from the nondegenerate longest-tie locus or at the collinear side-shape boundary (a vanishing offset).

The exact coefficient identities, asymptotic differentiation and crossing argument were independently checked. No computer search or Lean theorem is used.