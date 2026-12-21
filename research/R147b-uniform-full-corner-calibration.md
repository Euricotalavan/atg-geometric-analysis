# All sufficiently asymmetric corner shapes have a unique simple calibration scale

This is a Euclidean-book metric result. Normalize $x+y+z=1$, $x\ge y>z>0$, and set $X=\lambda x$, $Y=\lambda y$, $Z=\lambda z$, $d=Y-Z>0$. Use the three positive ordered gaps of [R143d](R143d-every-root-asymptotics-near-longest-side-ties.md); the legal scale condition is $F=g_C-g_B-g_A=0$.

**Theorem.** There exists an absolute $\epsilon>0$ such that every normalized shape with $y<\epsilon$ has exactly one legal scale, which is simple with positive $F'(\lambda)$. The quantifier is uniform over the whole ratio range $0<z/y<1$; it does not imply global uniqueness outside the corner.

The following asymptotics are **per sequence of legal roots** as $y\to0$, not a convergence claim for a drifting $Y$. Always $X\to\infty$. Along subsequences:
* If $Y\to0$, then $e^{-X}\sim (y-z)/(12x)$, even if $z/y\to0$ or $1$.
* If $Y\to R\in(0,\infty)$, then $Z\to R$ and $P/d^2\to C_R>0$ with the formula below; equivalently $d e^X/X\to 2e^{-R}K(R)/\sqrt{C_R}$.
* If $Y\to\infty$, then $Z/Y\to1$ and $d\to0$; $P/(Qd^2)\to1/2$, equivalently $d(Y/X)e^{X-Z}\to1$.

Here $K(t)=\sinh(t)/t$, $f=\log K$, $P=Q_A,T=Q_B,Q=Q_C$, $R_i=1-Q_i$ as in R143d, and $\mathcal B(t)=e^{-t}/K(t)$.

## 1. Exact signed residual

Write the physical heights as $A=h_A=XM$, $B=h_B=Y\sqrt{1-P}/w$, $C=h_C=Z\sqrt{1-P}\,w$, with
$$
M=\sqrt{R_BR_C/(1-P)},\qquad w=\sqrt{R_B/R_C}.
$$
Let $b=g_B$. In the sign convention $\langle(a,b),(c,d)\rangle_L=ac-bd$, both $U=(X+Z,A+C)$ and $V=(d,B-C)$ are positive timelike: the former by $g_B>0$, the latter since $1<w<Y/Z$ implies $|B-C|<d$. Put $D=\det(U,V)$ and $L=\langle U,V\rangle_L>0$. Using $\|U\|_L=b$, $\|V\|_L^2=g_A^2-4YZP$, and $\|U+V\|_L=g_C$ gives
$$
F=\frac{2[D^2-4YZP(b^2+b g_A+YZP)]}
{(g_C+b+g_A)(L+b g_A+2YZP)}.
\tag{1}
$$
Indeed $g_C^2-(b+g_A)^2=2(L-b g_A-2YZP)$ and $L^2-b^2\|V\|_L^2=D^2$. The denominator is strictly positive. With $O_B=R_B/T$, $O_C=R_C/Q$, and $W=Z/O_C-Y/O_B$,
$$
D=X(B-C)-dA+ZB-YC
=-XM[(1-P)W+Pd]-YZ\sqrt{1-P}(w-w^{-1}).
\tag{2}
$$
At roots, the positive ratio $\mathcal R=D^2/[4YZP(b^2+b g_A+YZP)]$ is one, and the sign of $F$ near such a root is the sign of $\mathcal R-1$. In particular if $\mathcal R'>0$ at the root then $F'>0$ by the exact positive factors in (1).

## 2. Bounded $X$ is impossible

Use the normalized quantities
$$
r_B=R_B/Y,\quad r_C=R_C/Z,\quad \rho=Z/Y,\quad r=w\sqrt\rho=\sqrt{r_B/r_C}.
$$
For $X$ bounded away from zero and from infinity, $r_B,r_C$ extend smoothly and positively through $Y=Z=0$ with equal value $f'(X)$; interchanging $Y,Z$ interchanges $r_B,r_C$. Thus $r-1=O(d)$ uniformly on a positive compact interval for $X$. By the first form of (2),
$$
\widetilde D=\frac{D}{X\sqrt{YZ}\,d}
=\sqrt{1-P}\frac{r^{-1}-r}{d}
-\sqrt{\frac{r_Br_C}{1-P}}
+\frac{\sqrt{1-P}(\rho/r-r)}{X(1-\rho)}.
\tag{3}
$$
The last quotient in $\rho$ is bounded even at $\rho=1$, since $r-1=O(d)=O(Y(1-\rho))$. This bounds $\widetilde D$ for bounded positive $X$. If $X\to0$, use the even analytic small-scale factorization of [R145c](R145c-unique-scale-thin-collar-and-balanced-strip.md): $R_i=\lambda^2 x_i D_i(\lambda^2,x,y,z)$ with analytic $D_i(0,x,y,z)=1/3$. Interchanging $y,z$ interchanges $D_B,D_C$, while their difference vanishes identically at $\lambda=0$, so $D_B-D_C=O(\lambda^2(y-z))$. Hence $r-1=O(\lambda d)$, $\sqrt{1-P}/X=O(1)$, and $\sqrt{r_Br_C/(1-P)}=O(1)$, still bounding (3). These bounded-$X$ formulas also give $b/X\to1$: $Z/X\to0$ and $(A+C)/X=O(\sqrt{YZ})$. But at a root (1) gives $\widetilde D^2=4(P/d^2)(b^2+b g_A+YZP)/X^2$, and its right side diverges because $P$ stays bounded below and $d\to0$. This proves $X\to\infty$.

## 3. Bounded physical $Y$: factors and every-root scaling

Let $Y$ stay bounded and pass to a subsequence $Y\to R\ge0$. For bounded $Y,Z$ and $X\ge1$, the exact formula
$$
r_B=(1-e^{-Y L_B})/Y,\qquad
L_B=\int_0^1[f'(X+tY)+f'(Z+tY)]\,dt
$$
and its $Y,Z$ interchange for $r_C$ extend positively through zero. On each compact $Y,Z$ window all partial derivatives used below are uniformly bounded and $r_B,r_C$ are bounded below by a fixed positive constant. Their $X$ derivatives and their mixed derivatives in $X$ and one or two of $Y,Z$ tend to zero uniformly, since $f^{(j)}(X+u)\to0$ for $j\ge2$ at bounded $u$. The same applies to their analytic products and reciprocals. In particular $W/d=(Q/r_C-T/r_B)/(Y-Z)$ is a smooth divided difference. Its numerator is antisymmetric and the quotient follows by integrating a first derivative on the $Y,Z$ segment with their sum fixed. The $X$ derivative of the quotient therefore tends to zero uniformly, and its $Y,Z$ derivatives remain bounded. In (2), equivalently,
$$
\widetilde D=-\sqrt{\frac{r_Br_C}{1-P}}\,[ (1-P)W/d+P]
+\frac{\sqrt{1-P}(\rho/r-r)}{X(1-\rho)} .
\tag{4}
$$
The latter quotient extends smoothly through $\rho=1$ since $r=1$ there; for bounded $Y$ and $X\ge1$ its partial derivatives are bounded once $P$ is uniformly small. This also handles $\rho\to0$, since $r$ uses the regularized $r_C$ rather than $Z$ itself.

When $R>0$, take a subsequence on which $Z\to Z_*\in[0,R]$. In the large-$X$ limit, for $S=Y+Z$,
$$
O_B/Y=H_S(Y),\quad O_C/Z=H_S(Z),\qquad
H_S(t)=\frac{\mathcal B(S-t)-\mathcal B(S)}{t\mathcal B(S)} .
$$
These identities at $Z=0$ use the analytic extensions. The function $\mathcal B$ is strictly convex on $[0,\infty)$: for $g(t)=t/(e^t-1)$, $g''=e^t[(t-2)e^t+t+2]/(e^t-1)^3>0$ for $t>0$ (the bracket and its derivative vanish at zero and its second derivative is $te^t$), and its Taylor series gives $g''(0)>0$. Then $H_S>0$ and $H_S'>0$, including $t=0$ by the limiting derivative. Thus the exact limiting divided difference $W/d=[1/H_S(Z)-1/H_S(Y)]/(Y-Z)$ is strictly positive even at $Z=Y$ (where its value is $H_S'(Y)/H_S(Y)^2$). It follows from (4) that $\widetilde D$ has a strictly negative limit. At a root, the right side $4(P/d^2)(b^2+b g_A+YZP)/X^2$ is then bounded below, so $d\to0$ because $P\to0$ and the bracket is $O(X^2)$. Therefore $Z_*=R$. Put
$$
q_R=\mathcal B(2R)/\mathcal B(R),\quad m_R=1-q_R,\quad
\gamma_R=H_{2R}'(R)/H_{2R}(R)^2,\quad
C_R=\frac{(m_R/R)^2\gamma_R^2}{4(1-m_R^2)}>0.
$$
Then $\widetilde D\to-(m_R/R)\gamma_R$ and $(b^2+b g_A+YZP)/X^2\to1-m_R^2$, giving $P/d^2\to C_R$. Here $P\sim4X^2 e^{-2X}[e^{-R}K(R)]^2$ by the exact $K$ expression.

When $R=0$, let $a=f'(X)$ and $c=f''(X)/2+1/6-a^2/2$. The exact Taylor formulas give $r_B=a+cY+Z/3+O(Y^2)$ and $r_C=a+cZ+Y/3+O(Y^2)$. In their **difference** the remainder is $O(Yd)$: the remainder for $r_B$ has uniformly bounded second derivatives, its gradient is $O(Y)$ on the segment from $(Y,Z)$ to $(Z,Y)$, and the other remainder is its interchange. This makes the next comparison relative even for tiny $d$. Thus $\log r/d=(c-1/3)/(2a)+O(Y)\to-1/3$, and $(r^{-1}-r)/d\to2/3$. Equation (3) now yields $\widetilde D\to-1/3$; its last ratio is bounded before division by $X$ by the smooth $\rho=1$ extension in (4). Also $(b^2+b g_A+YZP)/X^2\to1$. Hence $P/d^2\to1/36$. Since $P\sim4X^2 e^{-2X}$, substitution $d=X(y-z)/x$ proves the first asymptotic.

## 4. Unbounded physical $Y$: no large difference, then a different scale law

Let $Y\to\infty$. If a subsequence satisfied $\rho\le\rho_+<1$, then $d\ge (1-\rho_+)Y$. The defining integrals give
$$
T/Q\le e^{-d f'(X)},\qquad 1-Q\le-\log Q\le2Z .
$$
Also $T,P\to0$. Now $Z/O_C=ZQ/(1-Q)\ge Q/2$, while $Y/O_B=YT/(1-T)=o(Q)$, so $W\ge ZQ/[2(1-Q)]$. As $M\asymp\sqrt{1-Q}$ and all terms in (2) have the same negative sign, $|D|/(X\sqrt{YZ})\ge cQ/\sqrt{Y}$. A root would imply $P/Q^2\ge c'/Y$ because $b^2+b g_A+YZP\le C X^2$. This is impossible: the exact hyperbolic ratios and $f(t)=t+O(\log(1+t))$ give
$$
\log(P/Q^2)=-2X+4Z+O(\log(1+X))\to-\infty
$$
at a rate linear in $X$, since $Z/X\to0$. Thus $\rho\to1$ and $Z\to\infty$ in this regime. Also $d\to0$: otherwise along a subsequence $d\ge d_0>0$, so $T/Q$ stays below a constant less than 1, and $Y/Z\to1$. Then $W\ge c ZQ$, $M\to1$, and (2) would give $P/Q^2\ge c'(Z/Y)$ at a root, again impossible.

Define the exact divided logarithm
$$
\mu=\frac{-\log(T/Q)}d
=\int_0^1[f'(Z+td)+f'(X+Z+td)]\,dt,\quad k=T/Q=e^{-\mu d},\quad
H_0=\mu\psi(\mu d),\quad \psi(t)=(1-e^{-t})/t .
$$
Thus $\mu\to2$, $H_0\to2$, $k\to1$, and $Q-T=Qd H_0$ exactly. There is no absolute error divided by $d$. In particular
$$
\frac W{ZQd}=\frac{H_0}{(1-Q)(1-T)}-\frac{k}{Z(1-T)}\to2,\qquad
\frac{w-w^{-1}}{Qd}=\frac{H_0}{\sqrt{R_BR_C}}.
$$
By (2),
$$
\widetilde D_\infty:=\frac{D}{X\sqrt{YZ}\,Qd}
=-M(1-P)\sqrt{Z/Y}\,\frac{W}{ZQd}
-\frac{MP}{Q\sqrt{YZ}}
-\frac{\sqrt{YZ}}X\frac{\sqrt{1-P}H_0}{\sqrt{R_BR_C}}\to-2.
\tag{5}
$$

Let $p=P/Q$. Exactly
$$
\frac{b^2}{X^2Q}
=\frac{1+k-p-Qk}{1-Qp}
+\frac{Z^2}{X^2}\frac{p+k-1-Qpk}{1-Q}
+\frac{2Zk}{X}\to2 .
\tag{6}
$$
The exact small gap identity from factoring the height square is
$$
g_A^2=(Y+Z)^2 P+(1-P)(w-1)(Y/w-Z)(Y+Z+Y/w+Zw).
\tag{7}
$$
Here $w-1=Qd H_1$ with $H_1=H_0/[(1-Q)(w+1)]\to1$, and $Y/w-Z=d(1-YQ H_1/w)$ exactly. In this regime $YQ\to0$ by the exact $K$ expression for $Q$ (indeed $Q\sim e^{-2Z}(X+Z)(Y+Z)/(XY)$). Thus $g_A/(X\sqrt Q)\to0$ by dividing (7) by $X^2Q$. Also $YZP/(X^2Q)\to0$, so $\widetilde B_\infty=(b^2+b g_A+YZP)/(X^2Q)\to2$. At a root $\mathcal R=Q d^2\widetilde D_\infty^2/(4P\widetilde B_\infty)=1$, giving $P/(Qd^2)\to1/2$. As $p\sim X^2 e^{-2(X-Z)}/(2Y^2)$ by the exact ratios and $Z/Y\to1$, this is equivalent to $d(Y/X)e^{X-Z}\to1$.

## 5. Explicit derivative estimates and uniform uniqueness

All derivatives in this section are taken **in the exact formulas** along the scaling ray with shape fixed, using $X$ as variable. In particular $Y'=Y/X$, $Z'=Z/X$, $d'=d/X$, and $\rho'=0$. The exact formulas yield $(\log P)'=-2+o(1)$ and $(\log Q)'=o(1)$ along every corner root sequence with $X\to\infty$: for the latter use
$$
-(\log Q)'=(1+Z/X)f'(X+Z)-f'(X)
+((Y+Z)/X)f'(Y+Z)-(Y/X)f'(Y).
$$
Thus $P'=O(P)$, $Q'=o(Q)$ and $p'/p=-2+o(1)$. These estimates only require the normalized offsets tending to the corner, not any lower bound on $d$.

**Bounded $Y$.** The smooth divided differences in (4) have $X$ partial derivative $o(1)$ and bounded $Y,Z$ partial derivatives as noted above. Combined with $Y',Z'=o(1)$, this gives $\widetilde D'=o(1)$. The expression $b/X=\sqrt{(1+Z/X)^2-(M+C/X)^2}$ has a positive limit and derivative $o(1)$ by the same exact coefficients. If $\rho$ is bounded away from 1, $Y\to0$ in this case and $g_A/Y$ has positive limit bounded away from zero (the exact square is $(1+\rho)^2-\rho(1-P)(r+r^{-1})^2$), with bounded derivative. If $\rho\to1$, use (7) divided by $d^2$. Its second term becomes
$$
(1-P)\frac{w-1}{1-\rho}\frac{1/w-\rho}{1-\rho}(1+\rho+1/w+\rho w).
$$
Both divisions extend smoothly because the respective numerators vanish at $\rho=1$; their total $X$ derivatives are bounded. This term is nonnegative, and tends to 1 when $Y\to0$. The first term of (7) divided by $d^2$ is $(Y+Z)^2P/d^2$, whose derivative is bounded at roots because $P/d^2$ tends to a positive finite constant and $(\log(P/d^2))'=-2+o(1)$. When $Y$ has positive limit this first term is bounded below; when $Y\to0$ use the second term. Thus in either case $g_A/d$ and its derivative remain bounded at roots, so $(g_A/X)'=o(1)$. Hence $\widetilde B=(b^2+b g_A+YZP)/X^2$ has derivative $o(1)$ and positive limit. The exact $\mathcal R=d^2\widetilde D^2/(4P\widetilde B)$ gives $(\log\mathcal R)'=2+o(1)$.

**Unbounded $Y$.** This case has $Z\to\infty,d\to0$. The exact integral for $\mu$ gives
$$
\mu'=\int_0^1[f''(Z+td)(Z'+td')+f''(X+Z+td)(1+Z'+td')]\,dt=o(1).
$$
Consequently $H_0'=o(1)$, $k'=-k(\mu'd+\mu d')=o(d)$, and $T'=(Qk)'=o(Q)$. These are exact multiplicative/difference bounds, even for exponentially small $d$. The formula for $W/(ZQd)$ has derivative $o(1)$ (also $Z'/Z=1/X$). As $M'=o(1)$ and $p'/p$ bounded, each of the three terms in (5) has derivative $o(1)$. The rational expression (6) has derivative $o(1)$ since all inputs there have derivative $o(1)$ and $Z/X$ is fixed. For the only small square root in the remaining bracket, write (7) as the sum of two nonnegative terms:
$$
\frac{g_A^2}{X^2Q}
=\frac{(Y+Z)^2}{X^2}p
+\frac{d^2}{X^2}(1-P)H_1(1-YQ H_1/w)(Y+Z+Y/w+Zw).
$$
The first term has bounded logarithmic derivative since $(Y+Z)/X$ is fixed. In the second, $d/X$ is fixed, $H_1\to1$, $H_1'=o(1)$, and the third factor in parentheses tends to 1 with derivative $o(1)$ since $YQ\to0$ and $(YQ)'=o(1)$. The last factor is comparable to $Y$ and has logarithmic derivative $O(1/X+|w'|)=o(1)$. Thus each term has bounded logarithmic derivative; their sum tends to zero, and the derivative of its positive square root $g_A/(X\sqrt Q)$ is $o(1)$. Finally $YZP/(X^2Q)=(YZ/X^2)p$ tends to zero with derivative $o(1)$. We obtain $\widetilde B_\infty'=o(1)$. From the exact $\mathcal R=Qd^2\widetilde D_\infty^2/(4P\widetilde B_\infty)$, again $(\log\mathcal R)'=2+o(1)$.

If there were bad roots (nonpositive residual derivative) at arbitrarily small $y$, choose such a sequence and a subsequence on which $Y$ tends to a finite limit or infinity. The cases just proved give an eventually positive derivative at every such root; the change from $X$ to $\lambda$ multiplies by $x>0$. This contradiction proves all roots positive simple crossings for some absolute corner threshold. As usual, if two roots existed, positive values just after the first and negative just before the second would force a first nonpositive value between them with nonpositive derivative. There is at most one root. Existence follows from the unique-longest criterion in [R143](R143-general-position-and-triangle-calibration-classification.md).

No numerical search, price statement, or claims about roots outside this corner are used.
