# R82b — Every inner radius admits a near-diagonal outer interval

The [free-cap argument of R82](R82-variable-radii-and-mixed-wire.md) works for every fixed inner radius $a>0$ and all sufficiently close outer radii $T>a$. In this regime the original fixed-gate rule fails, even though moving the gate succeeds.

Use R82 notation, with $t=t(T)$ the solution of $J-T=\sqrt{a^2+t^2+2cat}-t$. We first separate the geometric interpolation from the estimate on $t$.

## Free-cap criterion

Suppose $a<t<T$ and $Q(t)<1$. The diagonal function $s\mapsto B(s,s)$ is strictly convex and vanishes at zero: its derivative for $s>0$ is $2j(s)$ with $j(s)=\cosh s/\sqrt{\cosh^2s+1}$ strictly increasing. Hence $H>T\ell$, so $Q(a)>\ell/2$ and $Q(u)$ increases on $[a,t]$. The axial distances are therefore correct for every such $u$.

At $u=a$, the two equal mixed distances have square $(T-a)^2+LH$. The hyperbolic plane is CAT(0), so [the CAT(0) Ptolemy inequality](https://arxiv.org/abs/0705.1042) on $X_a,X_T,Y_T,Y_a$ gives
\[
 J^2\le (T-a)^2+LH .
\]
At $u=t$, the particular path through $A$ has length $J$; the actual mixed distance is at most that, regardless of the sign of the derivative. The common mixed distance varies continuously (R82), so an appropriate $u\in[a,t]$ realizes $J$ while keeping the axial distances. The two copies recover the full cross, over any finite field under the geometric price inputs of R81b. In particular no sign check on the mixed derivative is required for the success of the free-cap construction.

## Near-diagonal feasibility for all $a>0$

Set $x=\ell/2$, $D=2a-L$, $j=j(a)$, and $j_0=1/\sqrt{2}$. Then $j_0<x<j<1$ since $x=a^{-1}\int_0^a j(s)\,ds$. For $F(u)=\sqrt{a^2+u^2+2cau}-u$ one has $F'(a)=x-1\ne0$. Thus $t(T)$ is smooth near $T=a$, with $t(a)=a$ and
\[
 r=t'(a)=\frac{1-j}{1-x}\in(0,1).
\]
In particular $a<t(T)<T$ just to the right of $a$. Let
\[
 W(T)=B(T,T)-2T+(2-\ell)t(T).
\]
Then $W(a)=W'(a)=0$. Differentiation of $F(t(T))=B(a,T)-T$ gives
\[
 \tfrac12 W''(a)=
 \underbrace{\frac{(1-x^2)r^2}{a\ell}}_{A}
 -
 \underbrace{\frac1{\sinh a\,(\cosh^2a+1)^{3/2}}}_{M}.
\]
Indeed $F''(a)=(1-x^2)/(a\ell)$ and $B_{12}(a,a)=-M$, so $W''=2F''(a)r^2+2B_{12}(a,a)$ at $T=a$.

We show $A/M<1$. Rearrangement gives
\[
 \frac{A}{M}=\frac{1+x}{x}\frac{j}{(1+j)^2}\frac{\tanh a}{D}.
\]
For $s>0$, the ratio of the derivatives of $2s-B(s,s)$ and $\tanh s$ is $2j(s)^2/(1+j(s))$, strictly larger than its initial value $1/(1+j_0)$. Integrating therefore gives $D/\tanh a>1/(1+j_0)$.

Also $j'(s)/s$ decreases for $s>0$. Its logarithmic derivative is
\[
 \coth s-\frac1s-\frac{3\cosh s\sinh s}{\cosh^2s+1}
 <\tanh s-\tfrac32\tanh s<0 ,
\]
where $\sinh s\cosh s>s$. Thus $j(s)-j_0\ge(s/a)^2(j-j_0)$ for $0\le s\le a$ (apply concavity to $j(\sqrt{z})$), and $x\ge j_0+(j-j_0)/3$.

Define $R(v)=(1+j_0)v/[1+(1-j_0)v+v^2]$. One has $R(j_0)=j_0$ and $R'(v)\le R'(j_0)=1/[2(1+j_0)]<1/3$ for $j_0\le v\le1$, by differentiating. Hence $x>R(j)$, which is equivalent to
\[
 \frac{1+x}{x}\frac{j}{(1+j)^2}<\frac1{1+j_0}.
\]
Combining the two strict inequalities gives $A<M$.

It follows that $W(T)<0$ for all sufficiently close $T>a$. Since $Q(t)-1=W(T)/[2(T-t)]$, the free-cap criterion applies. Moreover $Q(t)-1$ has negative linear coefficient in $T-a$, while $g(a)=1$ and $g'(a)=0$, as follows from
\[
 g=\frac{\ell(t+a)}{2\sqrt{a^2+t^2+2cat}}.
\]
Thus $Q(t)<g$ near the diagonal: the fixed-gate mixed distance is strictly too short, but the free-cap realization is exact.

## Limits of the theorem

The neighborhood depends on $a$. This does not establish the only remaining free-cap feasibility inequality $t(T)<(2T-H)/(2-\ell)$ for all $a<T$. No Lean formalization is claimed.
