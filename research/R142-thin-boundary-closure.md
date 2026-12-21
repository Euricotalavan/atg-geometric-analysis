# R142: exact thin-boundary equation and a simple continuation

## Statement

In the [R141 side-and-angle calibration](R141-all-shape-angle-calibration.md), write $x,y,z>0$ for the physical semiperimeter offsets. Thus the hyperbolic side lengths opposite $A,B,C$ are
$$
(a,b,c)=(y+z,\ x+z,\ x+y).
$$
Fix $x,y$ away from zero and let $z\downarrow0$. Put $\Phi=g_A+g_B-g_C$, the real-spine closure residual with order $A,C,B$. The normalized residual $\Phi/z$ extends analytically through $z=0$; its sign there equals the sign of
$$
 f(x,y)=u(x)+u(y)-1-u(x+y),\qquad u(t)=t/\sinh t.
$$
For each $y>0$, $f(\,\cdot\,,y)$ has exactly one positive root $X(y)$. It is simple and $\partial_x f(X(y),y)<0$. The function $X$ is an analytic decreasing involution of $(0,\infty)$. The limiting equation therefore has a unique local thin continuation $x=x(y,z)=X(y)+O(z)$ with $\Phi=0$. A compact interval of positive $y$'s admits common sufficiently small positive $z$ and uniform estimates near this graph. This is a center calibration only, not a singleton, finite splitting, or an exclusion of solutions escaping the positive-offset thin window.

## Analytic charts at the degenerate side triangle

Let $k(t)=\sinh(t)/t$, with $k(0)=1$, and $\ell=\log k$. Use the R141 quantities
$$
 R_A=1-\frac{k(y)k(z)}{k(x+y)k(x+z)},\qquad R_B,R_C\text{ cyclic}.
$$
At $z=0$ write
$$
 a_0=k(x),\quad b_0=k(y),\quad C_0=k(x+y),\qquad
 A=1-\frac{b_0}{a_0C_0},\quad B=1-\frac{a_0}{b_0C_0},\quad
 P=\ell'(x)+\ell'(y).
$$
All of $A,B,P$ are strictly positive. Indeed $k$ is strictly increasing for positive inputs and $\ell'(t)=\coth t-1/t>0$. Also $R_C(x,y,0)=0$ and $\partial_z R_C(x,y,0)=P$. Thus $R_C/z$, analytically extended at zero, is positive in a neighborhood of any given positive $x,y$ and $z=0$.

The three R141 heights have the form $\sqrt z$ times analytic functions of $x,y,z$, for physical $z>0$, with respective limits after division by $\sqrt z$
$$
 p=x\sqrt{BP/A},\qquad q=y\sqrt{AP/B},\qquad r=\sqrt{AB/P}.
$$
For example $h_A/\sqrt z=x\sqrt{R_B (R_C/z)/R_A}$. For $h_C$, use $h_C/\sqrt z=\sqrt{R_AR_B/(R_C/z)}$. Although the heights themselves are not analytic at $z=0$, their squared sums are $z$ times analytic functions. Thus the gaps
$$
 g_A=\sqrt{(y+z)^2-(h_B+h_C)^2},\quad
 g_B=\sqrt{(x+z)^2-(h_A+h_C)^2},\quad
 g_C=\sqrt{(x+y)^2-(h_A+h_B)^2}
$$
extend analytically there, with positive values $y,x,x+y$, respectively. Hence $\Phi(0)=0$ and $\Phi/z$ extends analytically.

## First nonzero closure coefficient and its factorization

Taylor expansion of the positive square roots gives
$$
 \Phi=z\,\Phi_1(x,y)+O(z^2),\qquad
 \Phi_1=2-\frac{(q+r)^2}{2y}-\frac{(p+r)^2}{2x}+\frac{(p+q)^2}{2(x+y)} .
$$
The expansion is uniform on every compact positive $x,y$ rectangle.

Introduce $K=AB(x+y)/(xyP)>0$. We have $pr=xB$, $qr=yA$, and
$$
 \frac{(yp-xq)^2}{xy(x+y)}=\frac{(A-B)^2}{K},\qquad
 r^2(1/x+1/y)=K.
$$
Subtracting $(p+q)^2/(x+y)$ from $(p+r)^2/x+(q+r)^2/y$ and using these identities gives
$$
 \Phi_1=2-A-B-\tfrac12\{K+(A-B)^2/K\}
       =-\frac{(K-K_+)(K-K_-)}{2K},\qquad
 K_\pm=(\sqrt{1-A}\pm\sqrt{1-B})^2 .
$$
The addition formula for $\sinh$ yields
$$
 \frac{xyP}{x+y}=\frac{C_0}{a_0 b_0}-1.
$$
In particular $C_0-a_0b_0>0$. Substitution of this identity and $AB=1-(a_0/b_0+b_0/a_0)/C_0+1/C_0^2$ gives
$$
 K-K_\pm=\frac{a_0 b_0}{C_0-a_0b_0}
 \left[(1\pm C_0^{-1})^2-(a_0^{-1}\pm b_0^{-1})^2\right].
$$
The minus bracket $M_-=(1-C_0^{-1})^2-(a_0^{-1}-b_0^{-1})^2$ is strictly positive: $C_0>\max(a_0,b_0)>1$, and $|a_0^{-1}-b_0^{-1}|\le 1-1/\max(a_0,b_0)<1-C_0^{-1}$. The plus bracket is $-f(x,y)(1+C_0^{-1}+a_0^{-1}+b_0^{-1})$. In particular we have the literal identity
$$
 \Phi_1=\mathcal P(x,y) f(x,y),\qquad
 \mathcal P(x,y)=\frac{(a_0b_0)^2 M_-(1+C_0^{-1}+a_0^{-1}+b_0^{-1})}
 {2K(C_0-a_0b_0)^2}>0 .
$$
No sign information from an asymptotic equality of two small quantities was discarded.

## The thin equation has one simple root

Direct differentiation gives
$$
 u''(t)=\frac{N(t)}{\sinh^3 t},
 \qquad N(t)=\tfrac t2(\cosh 2t+3)-\sinh 2t.
$$
The linear coefficient vanishes, the cubic coefficient is $-1/3$, and the coefficient at $t^{2n+1}$ is $2^{2n-1}(2n-3)/(2n+1)!>0$ for $n\ge2$. Therefore $N(t)/t^3$ increases strictly from $-1/3$ to $+\infty$; $u'$ strictly decreases until one positive inflection point $t_*$ and then strictly increases. Also $u'<0$ for $t>0$ from strict growth of $k$, and $u'(0)=0$.

For fixed $y>0$,
$$
 f_x(x,y)=u'(x)-u'(x+y).
$$
It is positive when $x,x+y\le t_*$ with $x<t_*$, and negative when $t_*\le x<x+y$. On the interval where $x<t_*<x+y$, it is strictly decreasing, since the first term decreases and the second increases. Since $f_x(0,y)=-u'(y)>0$, there is exactly one sign change, from positive to negative. Now $f(0,y)=0$, while $\lim_{x\to\infty}f(x,y)=u(y)-1<0$. This proves exactly one positive root, occurring with $f_x<0$. By symmetry $f_y<0$ there as well. The root graph is analytic by the implicit function theorem and $X'(y)=-f_y/f_x<0$. Symmetry and uniqueness imply $X(X(y))=y$; the graph therefore maps the full positive axis onto itself.

## Scope of the thin continuation

At every boundary solution, the $x$-derivative of the regularized closure equals $\mathcal P f_x<0$. The analytic implicit function theorem yields the claimed unique local continuation and real positive-height book centers for positive $z$ (with $c$ longest). On a compact $y$-interval the branch graphs patch by local uniqueness, with estimates uniform by compactness. On any fixed compact positive $x,y$ set disjoint from the root graph, no sufficiently thin center solution is possible: $|\Phi_1|>0$ has a positive minimum, and the normalized closure converges uniformly. Likewise on a compact positive $x,y$ window containing that graph in its interior, for sufficiently small positive $z$ every zero must lie on the local continuation, by compactness and uniqueness.

In the R141 convention of fixing normalized $x_0,y_0>0$ and varying the scale, set $(x,y,z)=\lambda(x_0,y_0,\zeta)$. The increasing ray $\lambda(x_0,y_0)$ meets $x=X(y)$ exactly once, at a finite positive scale $\lambda_0$. The limiting $\lambda$-derivative of the regularized closure is $\mathcal P(x_0 f_x+y_0 f_y)<0$ there, so there is also a local analytic scale continuation $\lambda(\zeta)$, with strictly positive heights and gaps for small positive $\zeta$ and a simple closure. This asserts neither uniqueness of all finite-scale roots at fixed $\zeta>0$ nor control of scales diverging or vanishing as $\zeta\to0$.

For a literal example, at $y=1$ the positive root is in $(3.04211178221056,3.04211178221058)$, and $f_x$ is between $-.08976936$ and $-.08976934$ on that bracket. The [optional standalone Q54 runner](../experiments/r142-thin-boundary-y1-q54.mjs) checks these literal signs; the theorem itself does not depend on that computation.
