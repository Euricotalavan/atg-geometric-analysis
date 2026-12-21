# R143d: every-root scale asymptotics near longest-side ties

Following [R143](R143-general-position-and-triangle-calibration-classification.md), this is a standalone metric proof for the three-center side-and-incident-angle calibration. It treats every legal spine closure root, not just a selected root or one assumed simple. No finite fourth-page extension or uniqueness is asserted.

## Theorem

For a sequence of normalized offsets write $x\ge y>z>0$, $x+y+z=1$, and let $\lambda>0$ be any scale at which the triangle with sides $\lambda(y+z,x+z,x+y)$ has a side-and-angle match by three centers in three distinct open book pages. The offsets and scales depend on the sequence index, which is suppressed. Assume $x\to x_*,\ y\to z_*,\ z\to z_*$, where $x_*\ge z_*>0$. Write $\Delta=x-z,\ \delta=y-z$. Then $\lambda\to\infty$. More precisely:

1. **Two-way longest tie** $x_*>z_*$:
   $$
   \lambda\delta e^{\lambda\Delta}\longrightarrow x_*/z_*,
   \qquad
   \lambda\sim\frac{\log(1/\delta)}{x_*-z_*}.
   $$
2. **All-equal tie** $x_*=z_*=1/3$: let $v_\kappa$ be the unique positive solution of $e^{-v_\kappa}+e^{-\kappa v_\kappa}=1$, with $\kappa=\delta/\Delta\in(0,1]$. Then
   $$
   \lambda\Delta-v_{\delta/\Delta}\longrightarrow0.
   $$
   This holds even if the ratio drifts. If $\kappa\to\kappa_*>0$, then $\lambda\Delta\to v_{\kappa_*}$. If $\kappa\to0$, then
   $$
   \lambda\delta e^{\lambda\Delta}\longrightarrow1,\qquad
   \lambda\Delta+\log(\lambda\Delta)=\log(\Delta/\delta)+o(1).
   $$
   In particular $\lambda\Delta=W(\Delta/\delta)+o(1)$, with the positive real Lambert $W$ branch.

## Calibration formulas and order of every legal root

Put $X=\lambda x,\ Y=\lambda y,\ Z=\lambda z$, and $K(t)=\sinh(t)/t$ for $t>0$. Define
$$
 Q_A=\frac{K(Y)K(Z)}{K(X+Y)K(X+Z)},\qquad R_A=1-Q_A
$$
and use cyclic formulas. The hyperbolic cosine law for $\theta_A$, the angle opposite $a=Y+Z$, gives
$$
 a^2-b^2-c^2+2bc\cos\theta_A=4YZ R_A,\qquad b=X+Z,\quad c=X+Y.
$$
For example $1-\cos\theta_A=2\sinh Y\sinh Z/(\sinh b\,\sinh c)$; expanding the side squares proves the stated identity.

In the local unfolding at book center $A$, both other centers develop to the same opposite half-plane. Their squared separation there is their full book squared distance minus $4h_Bh_C$. Thus exact angle and side matching forces $h_Bh_C=YZ R_A$ and cyclic identities. Their unique positive solution is
$$
 h_A=X\sqrt{R_BR_C/R_A},\quad h_B=Y\sqrt{R_CR_A/R_B},\quad h_C=Z\sqrt{R_AR_B/R_C}.
$$
Write $g_A^2=(Y+Z)^2-(h_B+h_C)^2$ for the horizontal gap opposite $A$, and cyclically.

Here is a short proof of positivity and ordering of these gaps, so that the asymptotics do not assume a particular ordering of an arbitrary root. Let $f(u)=\log K(u)$ and $D_i=-\log Q_i$. For $u>0$, $f'$ is strictly positive and increasing, and $f'(u)/u$ strictly decreases. The increasing property follows from $f''(u)=u^{-2}-\sinh(u)^{-2}>0$. For the ratio, the sign of its negative derivative is that of
$$
 u^2+u\sinh u\cosh u-2\sinh^2u
 =u^2+(u/2)\sinh(2u)-\cosh(2u)+1,
$$
whose first three even coefficients vanish and whose $u^{2n}$ coefficients for $n\ge3$ are $2^{2n}(n/2-1)/(2n)!>0$.

If $Y>Z$, put $\alpha=Y/Z>1$. Then
$$
 D_B-D_C=f(X+Y)-f(X+Z)+f(Y)-f(Z)>0.
$$
Moreover
$$
 D_B/Y=\int_0^1[f'(X+tY)+f'(Z+tY)]\,dt,\quad
 D_C/Z=\int_0^1[f'(X+tZ)+f'(Y+tZ)]\,dt.
$$
Each argument in the first integral is strictly smaller than $\alpha$ times the corresponding argument in the second. The two monotonicities yield $D_B<\alpha^2D_C$. Since $(1-e^{-u})/u$ decreases strictly, $w=\sqrt{R_B/R_C}$ satisfies $1<w<Y/Z$. Thus
$$
 h_B+h_C=\sqrt{R_A}(Y/w+Zw)\le\sqrt{R_A}(Y+Z)<Y+Z.
$$
Equality $Y=Z$ just gives $w=1$; the case $Y<Z$ interchanges $B,C$. This proves all radicands are positive. Also $h_B-h_C=\sqrt{R_A}(Y/w-Zw)<Y-Z$ when $Y>Z$, while $2h_A+h_B+h_C<2X+Y+Z$ by the positive gaps already proved. Multiplying these, or taking the first difference separately if negative, gives
$$
 (h_B-h_C)(2h_A+h_B+h_C)<(Y-Z)(2X+Y+Z),
$$
so $g_C>g_B$. Equality $Y=Z$ gives $g_C=g_B$. Cyclically the gaps have the same strict ordering and ties as the opposite side lengths.

Positive gaps of three actual points on one line must have their largest equal to the sum of the other two. Thus for our ordering every root uses $g_C=g_A+g_B$. A longest tie at any finite positive scale has two positive tied maximal gaps, so no closure then. Near $\lambda=0$, uniformly for the present compact positive offset range,
$$
 R_i=\lambda^2 x_i(x+y+z)/3+O(\lambda^4),\quad h_i=O(\lambda^2),\qquad
 (g_A,g_B,g_C)/\lambda=(y+z,x+z,x+y)+O(\lambda^2).
$$
In particular all three possible closure differences divided by $\lambda$ stay positive near zero. Any bounded scale subsequence would therefore have a further positive finite limit, forbidden at the tied shape by continuity. Hence $\lambda\to\infty$.

## Uniform large-scale comparison

Use $P=Q_A,\ T=Q_B,\ Q=Q_C,\ p=P/Q,\ k=T/Q$. The order ensures $0<p\le k<1$, and $Q\to0$ exponentially because the offsets stay uniformly positive. Exact ratios are
$$
 p=\frac{K(Z)K(Y+Z)}{K(X)K(X+Y)},\qquad
 k=\frac{K(Z)K(X+Z)}{K(Y)K(X+Y)}.
$$
Uniformly in this compact positive offset range they give
$$
 p=\frac{x(x+y)}{z(y+z)}e^{-2\lambda\Delta}(1+o(1)),\qquad
 k=\frac{y(x+y)}{z(x+z)}e^{-2\lambda\delta}(1+o(1)).
$$
For instance use $K(s)=e^s(1-e^{-2s})/(2s)$. This multiplicative estimate is **not** used to subtract $k$ from $1$ in the small-$\delta$ regime. The exact difference control instead is
$$
 -\log k=\int_Z^Y [f'(s)+f'(X+s)]\,ds
        =(2+O(\lambda^{-1}))\lambda\delta.
$$
Indeed $f'(s)=\coth s-1/s=1+O(\lambda^{-1})$ uniformly over all the integration points. This remains relative even for exponentially tiny $\delta$.

Denote normalized heights by $A=h_A/\lambda,\ B=h_B/\lambda,\ C=h_C/\lambda$. From the exact formulas,
$$
 A=x\sqrt{(1-T)(1-Q)/(1-P)},\quad
 B=y\sqrt{1-P}/w,\quad C=z\sqrt{1-P}\,w,\quad
 w=\sqrt{(1-T)/(1-Q)}.
$$
First-order expansion in $Q$ (with $p,k$ bounded) yields
$$
\begin{aligned}
 g_A^2/(\lambda^2Q)&=(y+z)[(y+z)p+(y-z)(1-k)]+O(Q),\\
 g_B^2/(\lambda^2Q)&=(x+z)[(x+z)k+(x-z)(1-p)]+O(Q),\\
 g_C^2/(\lambda^2Q)&=(x+y)[(x+y)+(x-y)(k-p)]+O(Q).
\end{aligned}
\tag{1}
$$
These expansions are only used for bounded normalized comparisons. They are not adequate by themselves for very small gap differences.

## Sharp lemma when $p\to0,\ k\to1$

Assume $p\to0,\ k\to1$ and the tied offset limits above. We prove
$$
 \frac{p}{(\lambda\delta)^2}\longrightarrow\frac{x_*+z_*}{2x_*},
 \qquad \lambda\delta e^{\lambda\Delta}\longrightarrow x_*/z_*.
\tag{2}
$$
This hypothesis will follow in the two-way case and in the nested all-equal case.

The exact logarithmic formula gives $\lambda\delta\to0$, $1-k\sim2\lambda\delta$. Accordingly
$$
 w-1=\frac{Q(1-k)}{(1-Q)(w+1)}\sim Q\lambda\delta,\qquad
 y/w-z=\delta-y(w-1)/w\sim\delta
$$
because $\lambda Q\to0$. Now use the exact factorization
$$
 \frac{g_A^2}{\lambda^2}
 =(y+z)^2P+(1-P)(w-1)(y/w-z)(y+z+y/w+zw).
\tag{3}
$$
It follows by factoring $(y+z)^2-(y/w+zw)^2$. Its second term divided by $Q(\lambda\delta)^2$ is $O(1/\lambda)$, independently of how small $P$ is relative to $Q^2$.

For the difference of the two larger squares use
$$
\begin{aligned}
 \frac{g_C^2-g_B^2}{\lambda^2}
 &=\delta[(2x+y+z)-\sqrt{1-P}(2A+B+C)]\\
 &\quad+\sqrt{1-P}(w-1)(y/w+z)(2A+B+C).
\end{aligned}
\tag{4}
$$
Indeed the left side is $\delta(2x+y+z)-(B-C)(2A+B+C)$, and
$B-C=\sqrt{1-P}\{\delta-(w-1)(y/w+z)\}$.
The bracket is $O(Q)$ uniformly by the normalized height formulas. Divide (4) by $Q\lambda\delta$; its first term tends to zero, and its second tends to $4z_*(x_*+z_*)$. Formula (1) gives
$$
 (g_C+g_B)/(\lambda\sqrt Q)\longrightarrow
 2\sqrt{2x_*(x_*+z_*)}.
$$
Hence
$$
 \frac{g_C-g_B}{\lambda\sqrt Q\,\lambda\delta}
 \longrightarrow\frac{2z_*(x_*+z_*)}{\sqrt{2x_*(x_*+z_*)}}.
$$
Now square the exact equality $g_A=g_C-g_B$ and use (3), whose second term is negligible on this scale. This yields the first conclusion of (2). The ratio expansion for $p$ has prefactor tending to $x_*(x_*+z_*)/(2z_*^2)$, giving the second conclusion of (2). No additive Taylor error of size $Q^2$ has been used to approximate a term that might be much smaller.

## Two-way tie

Since $x_*>z_*$, we have $p\to0$. Take any subsequence on which $k\to k_0\in[0,1]$. Formula (1) gives $g_A/(\lambda\sqrt Q)\to0$, and its second and third rows have square-limit difference $2z_*(x_*+z_*)(1-k_0)$. But $g_C=g_B+g_A$, with the two large normalized gaps bounded; thus their square-limit difference is zero. So $k_0=1$. Every subsequence forces $k\to1$, and (2) applies. Taking logarithms gives
$$
 \lambda\Delta+\log\lambda=\log(1/\delta)+\log(x_*/z_*)+o(1),
$$
whence the stated leading scale. More explicitly, with $w_0=\lambda\Delta$,
$w_0+\log w_0=\log(\Delta/\delta)+\log(x_*/z_*)+o(1)$.

## All-equal tie and arbitrary drifting ratio

When $x,y,z\to m=1/3$, (1) gives the three normalized gap squares in the form $4m^2(p,k,1)+o(1)$. Taking nonnegative square roots is valid uniformly even if one ratio tends to zero. Closure and the ratio expansions therefore give
$$
 e^{-\lambda\Delta}+e^{-\lambda\delta}\longrightarrow 1.
\tag{5}
$$
Along any subsequence with $\kappa=\delta/\Delta\to\kappa_*>0$, $w_0=\lambda\Delta$ stays bounded away from zero and infinity by (5). The unique positive solution of $e^{-v}+e^{-\kappa_*v}=1$ is therefore its limit. In particular $e^{-w_0}/(1-e^{-\kappa w_0})\to1$ there.

Along a subsequence with $\kappa\to0$, (5) forces $w_0\to\infty$ (a bounded subsequence would give a sum strictly above one), and then $\lambda\delta\to0$. Thus $p\to0,\ k\to1$, and (2) applies with $x_*=z_*$. It gives $\lambda\delta e^{w_0}\to1$, so again $e^{-w_0}/(1-e^{-\kappa w_0})\to1$, including exponentially unbalanced approaches. Taking logarithms gives $w_0+\log w_0=\log(\Delta/\delta)+o(1)$, equivalently $w_0=W(\Delta/\delta)+o(1)$ by the derivative $1+1/w_0>1$.

Every subsequence has a further subsequence in one of these two cases, so the ratio conclusion holds without assuming $\kappa$ converges. For the varying $\kappa$, define $F_\kappa(v)=v+\log(1-e^{-\kappa v})$ for $v>0$. It has the unique root $v_\kappa$ and derivative $>1$. Thus
$$
 |w_0-v_\kappa|\le |F_\kappa(w_0)|
   =\left|\log\frac{e^{-w_0}}{1-e^{-\kappa w_0}}\right|=o(1).
$$
This completes the every-root assertion.

Remark: all comparisons use exact center formulas or uniform asymptotic expansions in the indicated compact positive offset regime. They do not apply to a collinear side-shape boundary where an offset tends to zero, nor to an arbitrary finite singleton placement.

The exact factorizations and uniform estimates were independently reviewed. No computer search or Lean theorem is used.
