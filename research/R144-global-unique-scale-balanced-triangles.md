# Global uniqueness of the scale for the balanced three-center shapes

Let $x=y>z>0$ with $2x+z=1$. In the Euclidean-book calibration of [R143](R143-general-position-and-triangle-calibration-classification.md), the hyperbolic side lengths are $\lambda(x+z,x+z,2x)$. For every such shape there is exactly one legal scale $\lambda>0$. The ordered residual $g_C-g_A-g_B$ has strictly positive derivative at that scale. This covers the whole balanced family, not only the neighborhood of the all-equal tie. It does not assert global uniqueness for asymmetric shapes.

## The exact scalar reduction

Put $X=\lambda x$ and $Z=\lambda z$. Write $K(t)=\sinh(t)/t$, $f=\log K$, $P=Q_A=Q_B$, $Q=Q_C$, where the $Q_i$ are the positive factors in [R143d](R143d-every-root-asymptotics-near-longest-side-ties.md). Define the positive odds $O_A=(1-P)/P$ and $O_C=(1-Q)/Q$. R143d gives the heights
$$
h_A=h_B=\lambda x\sqrt{1-Q},\qquad
h_C=\lambda z(1-P)/\sqrt{1-Q}.
$$
Consequently $g_A=g_B>0$ and $g_C=2\lambda x\sqrt Q$. Expanding the square defining $g_A$ yields the signed identity
$$
\frac{g_C^2}{4}-g_A^2
=\lambda^2z^2P
 \left[(1-P)\left(\frac{O_A}{O_C}-1\right)-\left(\frac{2x}{z}+1\right)\right].
\tag{1}
$$
Indeed, the left side divided by $\lambda^2z^2$ is $(Q-2P+P^2)/(1-Q)-(2x/z)P$, and $O_A/O_C-1=(Q-P)/(P(1-Q))$. Since all gaps are positive and $g_C$ is strictly largest, legal closure is exactly vanishing of the bracket in (1). The residual $g_C-2g_A$ is that bracket times the positive factor $2\lambda^2z^2P/(g_C/2+g_A)$.

For arbitrary positive $X,Y,Z$, let $S=X+Y+Z$. The two elementary identities
$$
\sinh(X+Y)\sinh(X+Z)-\sinh Y\sinh Z=\sinh S\sinh X,\qquad
(X+Y)(X+Z)-YZ=XS
$$
give
$$
O_A=\underbrace{\frac{XS}{(X+Y)(X+Z)}}_{c_A}
 \left(\frac{K(S)K(X)}{K(Y)K(Z)}-1\right)
$$
and the cyclic formulas. The coefficients $c_A,c_C$ depend only on the fixed shape. For $Y=X$ set
$$
u=f(2X+Z)+f(Z)-2f(X),\qquad v=2[f(X)-f(Z)].
$$
Both are positive: $f'>0$ gives $v>0$, and $u\ge f(2X)-2f(X)=\log(X\coth X)>0$. Then
$$
\frac{O_A}{O_C}=\frac{c_A}{c_C}W,\qquad W=\frac{e^{u+v}-1}{e^u-1}.
\tag{2}
$$
Also $O_A=c_A(K(2X+Z)/K(Z)-1)$ is strictly increasing, since $\partial_\lambda[f(\lambda(2x+z))-f(\lambda z)]>0$ by positivity and monotonicity of $f'$. Thus $P'=-(1+O_A)^{-2}O_A'<0$. The strict order $Q_A<Q_C$ from R143d gives $O_A/O_C-1>0$.

## A strict odds-ratio derivative

For $t>0$ we have $f'(t)=\coth t-1/t>0$ and $f''(t)=t^{-2}-\operatorname{csch}^2t>0$. We will use the following elementary inequality:
$$
\sinh^3t>t^3\cosh t.
\tag{3}
$$
To see it, differentiate $3f(t)-\log\cosh t$ and multiply the derivative by $t\sinh t\cosh t>0$. The result is $[q(2+\cosh q)-3\sinh q]/2$ with $q=2t$. The coefficients of $q$ and $q^3$ vanish; the coefficient of $q^{2j+1}$ in the numerator is $(2j-2)/(2j+1)!>0$ for every $j\ge2$. The differentiated function has limit zero at zero, so it is positive for $t>0$, proving (3). Two consequences are
$$
f'''(t)=-2/t^3+2\cosh t/\sinh^3t<0,\qquad
\frac{t f''(t)}{f'(t)}
 =\frac{1-t^2\operatorname{csch}^2t}{t\coth t-1}>
 \frac1{t\coth t}.
\tag{4}
$$
For the second comparison, clear the positive denominators; it is equivalent to $t^3\cosh t/\sinh^3t<1$. Also $t\coth t$ strictly increases, because $\sinh t\cosh t>t$.

In all derivatives below the normalized shape is held fixed. Let $r=X\coth X>1$. From
$$
v=2\lambda\int_z^x f'(\lambda a)\,da
$$
we obtain $\lambda v'/v =1+$ the $f'(\lambda a)\,da$-weighted average of $(\lambda a)f''(\lambda a)/f'(\lambda a)$. By (4) this average is strictly larger than $1/r$. Thus
$$
\frac{\lambda v'}{1-e^{-v}}>\frac{\lambda v'}v>1+\frac1r.
\tag{5}
$$

To bound the scale derivative of $u$, split it as
$$
u=[f(2X)-2f(X)]+[f(2X+Z)-f(2X)]+f(Z).
$$
Each term divided by $\lambda^2$ is decreasing. For the first, use $f(0)=0$ to write the normalized term as
$$
\int_0^x\int_0^x f''(\lambda(a+b))\,da\,db.
$$
For any nonnegative $a<b$, the general normalized difference
$$
\frac{f(\lambda b)-f(\lambda a)}{\lambda^2}
=\int_a^b s\,\frac{f'(\lambda s)}{\lambda s}\,ds
$$
is decreasing because $f'(t)/t$ is the average of the decreasing function $f''$ on $[0,t]$. This handles the second and third terms. So $\lambda u'\le2u$. Since $u\ge f(2X)-2f(X)=\log r$ and $u/(e^u-1)$ decreases for $u>0$,
$$
\frac{\lambda u'}{e^u-1}
 \le\frac{2u}{e^u-1}\le\frac{2\log r}{r-1}
 \le 1+\frac1r.
\tag{6}
$$
The last bound follows by integrating the chord upper bound for the convex function $s\mapsto1/s$ on $[1,r]$.

Finally $W-1=(e^v-1)/(1-e^{-u})>0$, and
$$
\partial_\lambda\log(W-1)=\frac{v'}{1-e^{-v}}-\frac{u'}{e^u-1}>0
$$
by (5) and (6). Thus $O_A/O_C$ has strictly positive derivative at every scale by (2). In (1) both positive factors in the product $(1-P)(O_A/O_C-1)$ have positive derivative. The bracket in (1) is therefore strictly increasing and has positive derivative. Existence of a legal root follows from R143 because the longest side $2\lambda x$ is unique. Equation (1) now proves uniqueness and strictly positive derivative of the stated residual. The scalar monotonicity is for this bracket, not for the normalized gap ratio in general.

The exact identities and derivative inequalities were independently checked. This is an analytic proof, not a Lean formalization.
