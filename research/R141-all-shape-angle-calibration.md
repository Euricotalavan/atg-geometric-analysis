# R141: Calibrating a hyperbolic triangle in a three-page Euclidean book

The [previous construction](https://github.com/Euricotalavan/atg-geometric-analysis/blob/7a18c0fe6c6db3145d438126be2e8f3f4538c893/research/R138b-angle-compatible-book-triangle.md) calibrated a single side ratio, $2:3:4$. This note shows that the same angle-matching problem has a solution for every strict side shape with a unique longest side, after choosing a suitable common scale.

## Theorem

Let $x,y,z>0$, with $z<\min(x,y)$. For $\lambda>0$ consider the curvature $-1$ hyperbolic triangle with side lengths
$$
 (a,b,c)=\lambda(y+z,\ x+z,\ x+y)
$$
opposite $A,B,C$. Thus $c$ is the unique longest side; no order between $a,b$ is required. For some finite $\lambda>0$ there are three marks on three different Euclidean book pages having these exact three distances and these exact three incident angles. Their heights are strictly positive and their spine abscissas are strictly ordered $A,C,B$. In fact the formulas for all three horizontal gaps are strictly real and nonzero for **every** positive scale and every positive offset triple, without the strict-minimum hypothesis. The hypothesis $z<\min(x,y)$ is used for the existence of a zero in the asserted spine order.

This gives a two-side-ratio reduction for the center calibration. It does not assert uniqueness or simplicity of the scale root, a finite doubling IFT at every root, or existence of a fourth-page singleton.

## Height and gap equations

Write $X=\lambda x,Y=\lambda y,Z=\lambda z$, and $K(u)=\sinh(u)/u$. Put
$$
 Q_A=\frac{K(Y)K(Z)}{K(X+Y)K(X+Z)},\qquad R_A=1-Q_A
$$
and use cyclic formulas for $B,C$. These quantities satisfy $0<R_i<1$ since $K$ strictly increases for $u>0$. The hyperbolic cosine law for $\theta_A$ gives
$$
 1-\cos\theta_A
 =\frac{\cosh a-\cosh(b-c)}{\sinh b\,\sinh c}
 =\frac{2\sinh Y\,\sinh Z}{\sinh b\,\sinh c}.
$$
Consequently
$$
 \Delta_A:=a^2-b^2-c^2+2bc\cos\theta_A=4 YZ R_A.
$$
In a book, in the local chart at $A$ both other pages unfold onto the other side of its spine, so the separation of the unfolded $B,C$ points has squared length $a^2-4h_Bh_C$. Thus the incident angle at $A$ matches exactly when $4h_Bh_C=\Delta_A$, and cyclically. The unique positive solution of the three product constraints is
$$
 h_A=X\sqrt{R_B R_C/R_A},\quad
 h_B=Y\sqrt{R_C R_A/R_B},\quad
 h_C=Z\sqrt{R_A R_B/R_C}.
$$
The required horizontal gaps are
$$
 g_A=\sqrt{a^2-(h_B+h_C)^2},\quad
 g_B=\sqrt{b^2-(h_C+h_A)^2},\quad
 g_C=\sqrt{c^2-(h_A+h_B)^2}.
$$

## Positivity of every radicand, including ties

Write $f=\log K$ and $D_A=-\log Q_A=f(X+Y)-f(Y)+f(X+Z)-f(Z)$, cyclically. We have $f'(u)=\coth u-1/u$ strictly increasing, since $f''(u)=1/u^2-1/\sinh^2u>0$. Also $f'(u)/u$ is strictly decreasing: the sign of its derivative is the opposite of the sign of
$$
 u\sinh u\cosh u+u^2-2\sinh^2u
 =\tfrac u2\sinh(2u)+u^2-\cosh(2u)+1 .
$$
The constant, quadratic and quartic coefficients vanish, and for $n\ge3$ the coefficient of $u^{2n}$ is $2^{2n}(n/2-1)/(2n)!>0$.

Suppose $Y>Z$, set $\alpha=Y/Z>1$, and observe
$$
 D_B-D_C=f(X+Y)-f(X+Z)+f(Y)-f(Z)>0.
$$
Moreover,
$$
 D_B/Y=\int_0^1\!\bigl[f'(X+\tau Y)+f'(Z+\tau Y)\bigr]\,d\tau ,
\qquad
 D_C/Z=\int_0^1\!\bigl[f'(X+\tau Z)+f'(Y+\tau Z)\bigr]\,d\tau .
$$
Both arguments of $f'$ in the first integral are strictly less than $\alpha$ times the corresponding arguments in the second. Monotonicity of $f'$, followed by monotonicity of $f'(u)/u$, gives $D_B<\alpha^2D_C$. Since $D\mapsto(1-e^{-D})/D$ is decreasing for $D>0$, this gives $1<R_B/R_C<\alpha^2$. Therefore $w=\sqrt{R_B/R_C}$ satisfies $1<w<Y/Z$, and
$$
 h_B+h_C=\sqrt{R_A}\left(Y/w+Zw\right)\le \sqrt{R_A}(Y+Z)<Y+Z.
$$
The middle inequality follows by subtracting $Y+Z$, giving $(w-1)(Z-Y/w)\le0$. If $Y=Z$, $w=1$, and that inequality is equality before multiplication by $\sqrt{R_A}<1$. If $Y<Z$, interchange $Y,Z$. Cyclically $g_A,g_B,g_C>0$ at every scale. The argument also gives the useful lower bound $g_A\ge a\sqrt{Q_A}>0$, and cyclically.

## The scalar closure crosses for every shape with unique longest side

Let $\Phi(\lambda)=g_A+g_B-g_C$, and let $s=x+y+z$ use the unscaled offsets.

* As $\lambda\downarrow 0$, $f(u)=u^2/6+O(u^4)$ gives $R_A=\lambda^2 xs/3+O(\lambda^4)$, cyclically. Hence $h_i=O(\lambda^2)$ and $(g_A,g_B,g_C)/\lambda\to(y+z,x+z,x+y)$. It follows that $\Phi/\lambda\to 2z>0$. For an explicit sufficient small-scale inequality, $f'(u)/u\le1/3$ gives $Q_A\ge\exp(-\lambda^2xs/3)$. Using $g_A\ge a\sqrt{Q_A}$, $g_C\le c$ and $e^{-v}\ge1-v$ gives
$$
 \Phi/\lambda\ \ge\ 2z-\frac{\lambda^2s}{6}\bigl[x(y+z)+y(x+z)\bigr].
$$
* As $\lambda\to\infty$,
$$
 Q_A\sim \frac{(x+y)(x+z)}{yz}e^{-2\lambda x}
$$
and cyclically. Since $z<\min(x,y)$, $Q_A,Q_B=o(Q_C)$. Expanding the three exact heights yields
$$
 h_A/\lambda=x(1-Q_C/2+o(Q_C)),\quad
 h_B/\lambda=y(1-Q_C/2+o(Q_C)),\quad
 h_C/\lambda=z(1+Q_C/2+o(Q_C)).
$$
Squaring the corresponding gaps gives
$$
 (g_A^2,g_B^2,g_C^2)/(\lambda^2 Q_C)
 \ \longrightarrow\ (y^2-z^2,\ x^2-z^2,\ (x+y)^2).
$$
Therefore
$$
 \frac{\Phi}{\lambda\sqrt{Q_C}}\ \longrightarrow\
 \sqrt{y^2-z^2}+\sqrt{x^2-z^2}-(x+y)<0.
$$
All square roots here are positive and the sign is strict.

By continuity and the intermediate value theorem, some $\lambda>0$ has $g_C=g_A+g_B$. Place the centers at abscissas $(0,g_C,g_B)$, respectively in three pages, with the heights above. The three horizontal differences are $g_A,g_B,g_C$ in the required opposite-side indexing; their true book distances are $a,b,c$, and the angle computation above then proves exact matching. Strict positivity of the horizontal gaps gives the claimed order.

As a compactness corollary, over any compact set of positive offset triples with $z<\min(x,y)$, the small and large sign limits are uniform. The small expansion is uniform for bounded offsets and positivity bounded away from zero. The long expansion is uniform because all offsets are bounded away from zero and $\min(x,y)-z$ has a strictly positive minimum; the ratio $Q_A/Q_C$ and $Q_B/Q_C$ is exponentially small uniformly, and the displayed negative limit is bounded away from zero by compactness. Thus one common finite compact scale interval can be used for the IVT, and every $h_i,g_i$ has a strictly positive lower bound on that compact product. Arbitrary ties of the shortest offsets are not claimed in the closure conclusion.
