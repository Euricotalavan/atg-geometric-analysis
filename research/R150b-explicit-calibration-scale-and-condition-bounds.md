# Explicit scale and condition bounds away from the boundary of triangle shapes

Use the three-center Euclidean-book calibration of [R143](R143-general-position-and-triangle-calibration-classification.md) and its [global uniqueness/transversality proof](R149c-global-unique-simple-three-center-calibration.md). Label normalized semiperimeter offsets $x\ge y>z>0$ with $x+y+z=1$. Let $\lambda_*(x,y,z)$ be the unique legal scale. For each $0<\eta\le1/5$ let
$$
K_\eta=\{x+y+z=1,\ x\ge y,\ z\ge\eta,\ y-z\ge\eta\}.
$$
This is a convex compact set separated from collinearity and longest-side ties; an equality $x=y$ of the two shorter sides is allowed. Everything here is metric; no extra mark or tensor pricing statement is used.

## The quantitative estimate

Put $f(t)=\log(\sinh t/t)$ and define
$$
L=\sqrt{24\eta},\quad U=\frac2\eta\log\frac2\eta,\quad
d_\eta=2L\eta f'(L\eta),\quad r_\eta=1-e^{-d_\eta},\quad
c_\eta=1-\frac{d_\eta}{e^{d_\eta}-1}.
$$
All constants are explicit and positive. For every shape in $K_\eta$,
$$
L\le\lambda_*<U.
\tag{1}
$$
At the root, with the normalized closure residual $\Phi=(g_C-g_B-g_A)/\lambda$ and shape fixed during differentiation,
$$
\partial_\lambda\Phi\ \ge\ m_\eta:=\frac{2\eta^2 r_\eta^3 c_\eta}{3U}e^{-5U}>0.
\tag{2}
$$
The scale function on $K_\eta$ is Lipschitz for the $\ell^1$ distance in offsets, with explicit constant
$$
\operatorname{Lip}_{K_\eta}(\lambda_*)\le
\frac{2e^U(1+r_\eta^{-1/2}+3U/r_\eta)}{m_\eta}.
\tag{3}
$$
These are conservative analytic constants, not sharp scale or condition estimates.

## 1. Scale bracket

Write $X_i=\lambda x_i$ for offsets $x_A=x,x_B=y,x_C=z$, and use the $Q_i,R_i=1-Q_i$ of [R143d](R143d-every-root-asymptotics-near-longest-side-ties.md). The forced normalized heights are $A=h_A/\lambda=x\sqrt{R_BR_C/R_A}$ and cyclically. R143d's height-sum inequality gives
$$
\frac{g_A}{\lambda}\ \ge (y+z)\sqrt{Q_A},
$$
and cyclically. Indeed its estimate is $h_B+h_C\le\sqrt{R_A}(Y+Z)$, where $Y=\lambda y,Z=\lambda z$. For a pair of complementary indices $j,k$ we have
$$
0<-\log Q_i
=\int_0^{X_i}\bigl[f'(X_j+t)+f'(X_k+t)\bigr]\,dt
\ \le\ \frac{\lambda^2 x_i}{3}.
$$
Here $f'(t)\le t/3$ by the decreasing $f'(t)/t$ inequality proved in R143d and its $1/3$ limit at zero. Thus $\sqrt{Q_i}\ge1-\lambda^2 x_i/6$. On the other side $g_C/\lambda\le x+y$, so
$$
\Phi\le -2z+\frac{\lambda^2}{6}\bigl[2xy+z(x+y)\bigr].
$$
At a zero this gives the sharper shape bound $\lambda_*^2\ge12z/[2xy+z(x+y)]\ge24z/(1-z^2)\ge24\eta$, since $xy\le(1-z)^2/4$.

For the upper bound use $Q=Q_C$, $P=Q_A$, $T=Q_B$ and $p=P/Q$, $k=T/Q$, so $0<p\le k<1$. The following calculation also rederives the needed sign condition of [R145c](R145c-unique-scale-thin-collar-and-balanced-strip.md). Put $E_x=(x^2-A^2)/Q$ and cyclically. The height identities give
$$
E_x/x^2=1+\frac{(1-Q)(k-p)}{1-Qp},\quad
E_y/y^2=1-\frac{(1-Q)(k-p)}{1-Qk},\quad
E_z=-\frac{z^2(1-p-k+Qpk)}{1-Q}.
$$
The first two are positive, and their product satisfies
$$
1-\frac{E_xE_y}{x^2y^2}
=\frac{(1-Q)(k-p)^2}{(1-Qp)(1-Qk)}\ge0 .
$$
For $G_i=g_i/(\lambda\sqrt Q)$ this proves $G_C\ge\sqrt{E_x}+\sqrt{E_y}$, using $G_C^2=E_x+E_y+2xy$. Also $G_B^2=E_x+E_z+2xzk$ and $G_A^2=E_y+E_z+2yzp$. Thus if $z(1-p-k)/(1-Q)>2xk$ then $G_C>G_B+G_A$, so $\Phi>0$. For $\lambda\ge6$, $X=\lambda x\ge2$, and the exact $k$ ratio gives
$$
-\log k=\int_Z^Y[f'(t)+f'(X+t)]\,dt
 \ \ge\ \tfrac12\lambda(y-z),
$$
because $f'$ is increasing and $f'(2)>1/2$. At $\lambda\ge U>6$ we have $k\le\eta/2$. Since $x+z<1$, $k<z/[2(x+z)]$, so $z(1-p-k)\ge z(1-2k)>2xk$. The sign condition follows a fortiori, proving no root can be at or above $U$.

## 2. Uniform derivative lower bound from one odds coordinate

At any $\lambda\in[L,U]$ and shape in $K_\eta$, the exact log-ratio integral above and $0<f'(t)<1$ give
$$
d_\eta\le-\log Q_i\le2U,\quad
Q_i\ge e^{-2U},\quad R_i\ge r_\eta.
\tag{4}
$$
For the first inequality, each $X_j,X_k$ is at least $L\eta$, and the integration interval has length at least $L\eta$.

At the root use R149's odds $O_i=R_i/Q_i$, $a=O_A/O_C$, $b=O_B/O_C$, $j=1/O_C$. In the R149 notation for normalized horizontal gaps $u=g_B/\lambda$, $v=g_A/\lambda$ and associated slopes $s=(A+C)/u$, $t=(B+C)/v$, $r=(A+B)/(u+v)$, we have
$$
\Phi_{\log a}=P\frac{v(s+t)(t-r)}2,
\qquad
\Phi_{\log b}>0,\qquad \Phi_{\log j}<0,\qquad
a',b'>0,\ j'<0 .
$$
Hence it suffices to lower bound $\Phi_{\log a}(\log a)'$. By (4), $v\ge2\eta e^{-U}$ and the height formulas give $A\ge xr_\eta$, $B\ge yr_\eta$, $C\ge zr_\eta$, so $s+t\ge2r_\eta$. The strict determinant comparison of R149 has
$$
-D=xM[(1-P)(z/O_C-y/O_B)+P(y-z)]
      +yz\sqrt{1-P}(w-w^{-1})
\ \ge\ x M P(y-z),\qquad M=A/x.
$$
Both omitted terms are nonnegative by the R149 strict odds comparison and $w=\sqrt{R_B/R_C}>1$. Therefore $-D\ge(\eta/3)r_\eta e^{-2U}$ by $x\ge1/3$. The height-to-side slope difference is
$$
\frac{A+C}{x+z}-\frac{A+B}{x+y}
=\frac{-D}{(x+z)(x+y)}\ge -D.
$$
The function taking a height-to-side cosine $q\in(0,1)$ to the corresponding height-to-gap slope $q/\sqrt{1-q^2}$ has derivative at least $1$. Thus $t-r\ge s-r\ge -D$. With $P\ge e^{-2U}$ this yields
$$
\Phi_{\log a}\ge \frac23\eta^2r_\eta^2 e^{-5U}.
$$

For the scale speed of $a$, recall R149's $U_0=f(X+Y+Z)+f(Z)-f(X)-f(Y)$, $V=2[f(X)-f(Z)]$, and $a=cF$ with positive shape constant $c$ and $F=(e^{U_0+V}-1)/(e^{U_0}-1)$. By the high-minus-low integral for $U_0$, its last positive integral alone gives $U_0\ge2\lambda z f'(X)\ge d_\eta$; similarly $V\ge2\lambda(x-z)f'(Z)\ge d_\eta$. Writing $\theta=F-1$, R149's bound with $H=t f''/f'>0$ yields
$$
\lambda(\log\theta)'\ \ge (1+H(X))\left(1-\frac{U_0}{e^{U_0}-1}\right)\ \ge c_\eta .
$$
Since $\theta\ge e^V-1$, $\theta/(1+\theta)\ge1-e^{-V}\ge r_\eta$. Therefore $(\log a)'=(\theta/(1+\theta))(\log\theta)'\ge r_\eta c_\eta/U$. This proves (2) without any numerical lower bound on the other two sensitivities.

## 3. Shape derivative bound and Lipschitz estimate

Take a tangent direction $\xi=(\xi_x,\xi_y,\xi_z)$ to $x+y+z=1$ with $\|\xi\|_1=1$ and hold $\lambda\in[L,U]$ fixed during its derivative. The exact four-term $Q_i$ formula gives $|\partial_\xi\log Q_i|\le2U$ because $0<f'<1$ and $\xi_x+\xi_y+\xi_z=0$; e.g. in the $Q_A$ formula the four coefficients have absolute sum $2(|\xi_y|+|\xi_z|)$. Consequently $|\partial_\xi\log R_i|\le2U/r_\eta$. Differentiating the three normalized positive heights and summing yields
$$
|\partial_\xi A|+|\partial_\xi B|+|\partial_\xi C|
\ \le r_\eta^{-1/2}+3U/r_\eta .
$$
Indeed the explicit factors $\sqrt{R_jR_k/R_i}$ are at most $r_\eta^{-1/2}$ and $A+B+C\le1$ by summing the three strict height-sum inequalities. Each normalized gap is $g_i/\lambda=\sqrt{\ell_i^2-m_i^2}$ for normalized side $\ell_i$ and corresponding height sum $m_i\le\ell_i$, and it is $\ge\ell_i e^{-U}$. Thus its shape derivative is bounded in magnitude by $e^U(|\partial_\xi\ell_i|+|\partial_\xi m_i|)$. Summing all three proves
$$
|\partial_\xi\Phi|\le2e^U(1+r_\eta^{-1/2}+3U/r_\eta).
$$
By R149's implicit function theorem, $\partial_\xi\lambda_*=-\partial_\xi\Phi/\partial_\lambda\Phi$ at the root. Equation (2) bounds the denominator uniformly. Integrate along the straight segment joining any two points of the convex $K_\eta$, using the labeled analytic branch of the unique root also at $x=y$, to obtain (3).

No probability, numerical experiment, or statement about conditioning at a degenerating boundary has been used.
