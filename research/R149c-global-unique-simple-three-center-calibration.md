# Global uniqueness and transversality of the three-center scale

Consider the Euclidean-book side-and-incident-angle calibration of [R143](R143-general-position-and-triangle-calibration-classification.md). Label normalized semiperimeter offsets $x\ge y>z>0$, $x+y+z=1$, so the side opposite $C$ is the unique longest one. Then there is **exactly one** legal scale $\lambda>0$. At that scale the residual $g_C-g_B-g_A$ has strictly positive $\lambda$ derivative; in particular the scale is locally real-analytic in labeled shapes throughout the uniquely-longest region.

This is a statement about the three centers only. It neither solves an extra-mark extension nor changes a metric result into a pricing assertion. We use the existence criterion of R143 and the positive ordered gap and forced height formulas of [R143d](R143d-every-root-asymptotics-near-longest-side-ties.md). The proof below does not use the earlier boundary analyses.

## 1. Monotone coordinates along the scale

Write $X=\lambda x,Y=\lambda y,Z=\lambda z,S=X+Y+Z$, $K(t)=\sinh(t)/t$, $f=\log K$. Use
$$
P=Q_A=\frac{K(Y)K(Z)}{K(X+Y)K(X+Z)},\qquad T=Q_B,\qquad Q=Q_C
$$
and $R_i=1-Q_i$. Thus $0<P\le T<Q<1$. Define positive odds $O_i=(1-Q_i)/Q_i$. The scale coordinates will be
$$
a=O_A/O_C,\qquad b=O_B/O_C,\qquad j=1/O_C .
$$
We show $a',b'>0$, $j'<0$, where primes in this section are scale derivatives with the normalized shape fixed.

First, the function $H(t)=t f''(t)/f'(t)$ is positive and strictly decreasing for $t>0$. Here $f'(t)=\coth t-1/t>0$, $f''(t)=t^{-2}-\operatorname{csch}^2t>0$. For the decreasing claim write $r_0=t\coth t,k_0=t^2\operatorname{csch}^2t$, so $H=(1-k_0)/(r_0-1)$. Since $t r_0'=r_0-k_0$ and $t k_0'=2k_0(1-r_0)$, the sign of $-H'$ is the sign of $(1-k_0)(r_0-k_0)-2k_0(r_0-1)^2$. Clearing its positive denominator and canceling a factor $t$, this is the sign of
$$
N=\sinh^3t\cosh t-3t\sinh^2t+3t^2\sinh t\cosh t-t^3\cosh(2t).
$$
With $w=2t$,
$$
8N=\sinh(2w)-2\sinh w-6w(\cosh w-1)+3w^2\sinh w-w^3\cosh w.
$$
The linear coefficient is zero. For odd $k\ge3$ the coefficient of $w^k$ is $(2^k-L(k))/k!$, with $L(k)=k^3-6k^2+11k+2$. It vanishes at $k=3,5,7$, is positive at $k=9$, and is positive at every larger odd $k$ by induction because $4L(k)-L(k+2)=3k(k-3)(k-5)>0$ for $k\ge9$. Thus $N>0$.

Using
$$
\sinh(X+Y)\sinh(X+Z)-\sinh Y\sinh Z=\sinh S\sinh X,\qquad
(X+Y)(X+Z)=YZ+XS,
$$
we have
$$
O_A=c_A\left[\frac{K(S)K(X)}{K(Y)K(Z)}-1\right],\qquad
c_A=\frac{XS}{(X+Y)(X+Z)},
$$
and cyclically. The $c_i$ are positive constants of normalized shape. Set
$$
U=f(S)+f(Z)-f(X)-f(Y),\quad V_A=2(f(X)-f(Z)),\quad V_B=2(f(Y)-f(Z)).
$$
Then $U>0$ (also by the positive integral below), $V_A,V_B>0$, and each of $a,b$ is a fixed positive factor times $(e^{U+V}-1)/(e^U-1)$ with the corresponding $V$.

A crucial integral representation uses only high arguments $\ge X$ and low arguments $\le Y$:
$$
U=\lambda\int_0^{y-z}[f'(\lambda(x+t))-f'(\lambda(z+t))]\,dt
+\lambda\int_{y-z}^{y+z}f'(\lambda(x+t))\,dt.
$$
Indeed this integrates to $f(S)-f(X)-(f(Y)-f(Z))$. For a fixed positive $d$, the scale logarithmic derivative of $\lambda f'(\lambda d)$ multiplied by $\lambda$ is $1+H(\lambda d)$. In the difference integrand the high contribution therefore has multiplier at most $1+H(X)$, and the subtracted low contribution has multiplier at least $1+H(X)$. Both integrals give
$$
\lambda U'\le (1+H(X))U .
$$
Also $V_A=2\lambda\int_z^x f'(\lambda t)\,dt$; the weighted-average derivative gives $\lambda V_A'/V_A\ge1+H(X)$. The same bound holds for $V_B$ (its stronger lower bound is $1+H(Y)$). Consequently, for either $V$,
$$
\lambda\frac{d}{d\lambda}\log\left(\frac{e^{U+V}-1}{e^U-1}-1\right)
=\frac{\lambda V'}{1-e^{-V}}-\frac{\lambda U'}{e^U-1}>0.
$$
The first fraction exceeds $1+H(X)$, while the second is bounded above by $(1+H(X))U/(e^U-1)<1+H(X)$. This proves $a',b'>0$. The exact $Q$ formula gives $Q'<0$ because each of the differences $(x+z)f'(X+Z)-x f'(X)$ and $(y+z)f'(Y+Z)-y f'(Y)$ is positive. Thus $j=Q/(1-Q)$ has $j'<0$. Finally $b\to y/z$ as $\lambda\downarrow0$ by $R_i=\lambda^2 x_i/3+O(\lambda^4)$, so
$$
O_B/O_C>y/z\qquad\text{for all }\lambda>0.
\tag{1}
$$

## 2. The three algebraic sensitivities at any root

Use normalized physical quantities for the rest of the proof: $A=h_A/\lambda$, $B=h_B/\lambda$, $C=h_C/\lambda$ and $\Phi=(g_C-g_B-g_A)/\lambda$. At a root write $u=g_B/\lambda>0$, $v=g_A/\lambda>0$, so $g_C/\lambda=u+v$. Define positive slopes
$$
s=(A+C)/u,\qquad t=(B+C)/v,\qquad r=(A+B)/(u+v).
$$
We have $t\ge s>r>0$. To prove $t\ge s$, use $C/z\ge B/y\ge A/x$ from the ordered $R_i$ and the height formulas: it implies $(B+C)/(y+z)\ge(A+C)/(x+z)$ since $y\le x$. Passing from these height-to-hypotenuse ratios to height-to-gap slopes is strictly increasing. To prove $s>r$, let $M=A/x=\sqrt{R_BR_C/R_A}$, $w=\sqrt{R_B/R_C}>1$, and $\delta=y-z$. The expression
$$
D=(x+z)(B-C)-\delta(A+C)
=xM[(1-P)(y/O_B-z/O_C)-P\delta]+yz\sqrt{1-P}(w^{-1}-w)
$$
is strictly negative by (1). For the identity use $B/M=yR_A/R_B$, $C/M=zR_A/R_C$ and expand $(x+z)(B-C)-\delta(A+C)=x(B-C)-\delta A+zB-yC$. Then $(x+y)(A+C)-(x+z)(A+B)=-D>0$, which proves the strict height-to-hypotenuse ratio comparison and hence $s>r$.

Set $s_1=s-r>0$, $t_1=t-r>0$. For partial derivatives of the analytic residual hold $x,y,z$ fixed and vary the three $R_i$ independently in a neighborhood of the root (each radicand is strictly positive there). Direct differentiation gives
$$
\Phi_{\log R_A}=\tfrac12v(s+t)t_1,\qquad
\Phi_{\log R_B}=\tfrac12u(s+t)s_1,\qquad
\Phi_{\log R_C}=-\tfrac12(u+v)s_1t_1 .
\tag{2}
$$
For example the three height derivatives of $\Phi$ are $s_1,t_1,s+t$, and $2\Phi_{\log R_A}=-As_1+Bt_1+C(s+t)$. Substitution of $A=us-C$, $B=vt-C$, $2C=us_1+vt_1$ gives the first identity; the other two follow directly by the same substitution.

Since $O_A=a/j$, $O_B=b/j$, $O_C=1/j$ and $R_i=O_i/(1+O_i)$, we have
$$
\Phi_{\log a}=P\Phi_{\log R_A}>0,\qquad
\Phi_{\log b}=T\Phi_{\log R_B}>0,\qquad
-\Phi_{\log j}=P\Phi_{\log R_A}+T\Phi_{\log R_B}+Q\Phi_{\log R_C}.
\tag{3}
$$
It remains to show the last sum strictly positive. This sign is a pure geometric identity on a root, with no scale derivative.

## 3. The remaining sign is strict by half-rapidity factorization

Let $s_0=\sqrt{1+s^2}$, $t_0=\sqrt{1+t^2}$, $r_0=\sqrt{1+r^2}$, and put $L_{ij}=\sqrt{1+i^2}\sqrt{1+j^2}-ij$. The root relations give $x+z=us_0$, $y+z=vt_0$, $x+y=(u+v)r_0$, and the analogous three height-sum identities with $s,t,r$. Using $BC=yz(1-P)$ and cyclically yields
$$
4yzP=2u(u+v)(L_{rs}-1),\quad
4xzT=2v(u+v)(L_{rt}-1),\quad
4xyQ=2uv(L_{st}+1).
\tag{4}
$$
For the first, $4(yz-BC)=v^2-[(y-z)^2-(B-C)^2]$ and the bracket is $(u+v)^2+u^2-2u(u+v)L_{rs}$. The second follows by interchange; for the third the bracket is $(x-y)^2-(A-B)^2=u^2+v^2-2uvL_{st}$ and the first term is $(u+v)^2$.

Define $I=(L_{rs}-1)/(s-r)$, $J=(L_{rt}-1)/(t-r)$. By (2) and (4), positivity of the last sum of (3) is equivalent to
$$
(s+t)(x I+y J)>z(L_{st}+1).
\tag{5}
$$
Indeed divide (2) by $s_1t_1/2$, substitute (4), and cancel $uv(u+v)/(2xyz)>0$. Now
$$
\begin{aligned}
2x&=u(s_0+r_0)+v(r_0-t_0),\\
2y&=v(t_0+r_0)+u(r_0-s_0),\\
2z&=u(s_0-r_0)+v(t_0-r_0).
\end{aligned}
$$
The coefficient of $u$ in twice the difference of (5), divided by $(s+t)(s_0-r_0)>0$, is
$$
 I\frac{s_0+r_0}{s_0-r_0}-J-\frac{L_{st}+1}{s+t}.
\tag{6}
$$
The coefficient of $v$, after the analogous division, is (6) with $s,t$ and $I,J$ interchanged.

Use half-rapidity variables
$$
\alpha=\tanh\bigl(\tfrac12\operatorname{arsinh}s\bigr),\quad
\beta=\tanh\bigl(\tfrac12\operatorname{arsinh}t\bigr),\quad
\gamma=\tanh\bigl(\tfrac12\operatorname{arsinh}r\bigr),\qquad
0<\gamma<\alpha\le\beta<1.
$$
By the elementary hyperbolic addition identities,
$$
 I\frac{s_0+r_0}{s_0-r_0}=\frac{1-\alpha\gamma}{\alpha+\gamma},\qquad
 J=\frac{\beta-\gamma}{1+\beta\gamma},\qquad
 \frac{L_{st}+1}{s+t}=\frac{1-\alpha\beta}{\alpha+\beta}.
$$
For instance $L_{rs}-1=2\sinh^2((\operatorname{arsinh}s-\operatorname{arsinh}r)/2)$; factor $s-r$ and $s_0\pm r_0$ by the sum/difference identities. Consequently (6) is exactly
$$
\frac{(\beta-\gamma)(1-\alpha\beta)(1-\alpha\gamma)}
     {(\alpha+\gamma)(\alpha+\beta)(1+\beta\gamma)}>0.
$$
Interchanging $\alpha,\beta$ gives strict positivity of the second coefficient too. This proves (5), and consequently $\Phi_{\log j}<0$ at every root.

## 4. Transversality and root count

By Section 1, the independent scale variables satisfy $a',b'>0$ and $j'<0$, while at every root (3) has $\Phi_{\log a},\Phi_{\log b}>0$ and $\Phi_{\log j}<0$. The chain rule gives $\Phi'>0$ at every root. Multiplying back by $\lambda$ preserves this sign at a zero. If two distinct positive-scale zeros existed, the positive derivative would give positive values just after the first and negative values just before the second. The first nonpositive value between them would be a zero with nonpositive left derivative, a contradiction. Existence is the unique-longest case of R143. All formulas are real-analytic locally at each root, with the longest-side labeling unchanged; hence the implicit function theorem gives the local analytic branch claimed.

The proof uses only exact identities and inequalities. It does not assume the normalized gap ratio is monotone on the whole scale axis, nor does it make any assertion about a collinear limiting shape.
