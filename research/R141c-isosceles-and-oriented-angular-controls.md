# R141c: Matching singleton angles does not ensure matching distances

These are geometric controls only. The exact interior angular center below does **not** fit either remaining center-distance residual, and the oriented-ray example is a separate stronger directional condition whose distances also fail. No complete singleton, finite split, or exact seven is claimed.

## 1. Exact isosceles family of matched old angle triangles

Let the hyperbolic center sides opposite $A,B,C$ be $(a,a,2q)$, $q=\eta a$, $a>0$, $1/2<\eta<1$. In the book take $A,B$ at spine coordinates $x_A=-u,x_B=u$, both at height $h$, and $C$ at spine coordinate 0 at height $k$, all in distinct pages. Define
$$
 u=a\frac{\sinh q}{\sinh a},\qquad v=a\frac{\tanh q}{\tanh a},\qquad
 h=\sqrt{q^2-u^2},\qquad k=\frac{q(v-q)}{h}.
$$
All $u,h,k>0$. In fact $u<q$ since $\operatorname{sinhc}(s)$ increases strictly on $s>0$; $v>q$ since $\tanh(s)/s$ decreases strictly. These derivative facts follow respectively from $s\cosh s>\sinh s$ and $\sinh s\cosh s>s$ for $s>0$.

The old center line between $A,B$ has length $2q$ by construction. Hyperbolic right triangles at the altitude give $\sin(\psi_C/2)=\sinh q/\sinh a$ and $\cos\psi_A=\cos\psi_B=\tanh q/\tanh a$. In the $C$ unfolding, the two other vertices have separation $2u$ (same height), so if their old distances to $C$ are exactly $a$, the local $C$ angle matches. At $A$, the squared distance of unfolded $B,C$ is their full old squared distance minus $4hk$. Thus, provided the same old distances hold, the local cosine at $A$ equals $(4q^2+4hk)/(4qa)=v/a$, and the same holds at $B$. The only remaining old center-distance equation is
$$
 \mathcal C(a,\eta)=k(2h+k)-(a^2-q^2)=0,
$$
equivalently $u^2+(h+k)^2=a^2$.

For each fixed $\eta\in(1/2,1)$, such a positive $a$ exists. As $a\downarrow0$, both $h,k=O(a^2)$ by the Taylor series, so $\mathcal C=-(1-\eta^2)a^2+O(a^4)<0$. As $a\to\infty$, one has $(h+k)^2=(qv-u^2)^2/(q^2-u^2)$ exactly, and hence
$$
 \mathcal C=(v^2-a^2)+(v/q-1)^2u^2+O(u^4/a^2).
$$
The constant in the error may depend on fixed $\eta$. Here $u^2\sim a^2e^{-2(a-q)}$, $v/q-1\to1/\eta-1>0$, and $v^2-a^2=O(a^2e^{-2q})$. Since $a-q<q$, the positive $u^2$ term dominates, so $\mathcal C>0$ for sufficiently large $a$. The intermediate value theorem proves existence. There is no global uniqueness or transversality assertion for this continuum.

## 2. Exact R140 angular center at $q=3a/4$, with both true residuals signed

Use cyclic order $A\to B\to C\to A$. Let $U_i$ be the future unit hyperboloid vectors of the old hyperbolic triangle. For positive weights $p_A,p_B,p_C=1$, put $V=\sum p_iU_i$, $N=\sqrt{-\langle V,V\rangle}$, and $P=V/N$. This is an interior point by the Klein model. Given old proposed hyperbolic side lengths, its distances are computed without coordinate solves:
$$
 C_i=\cosh d_i=\frac{\sum_j p_j\cosh d_{ij}}{N}, \qquad
 N^2=\sum_{i,j} p_i p_j\cosh d_{ij}.
$$
At $i$ with successor $j$, let $L=d_{ij}$. The Lorentz projection onto the outgoing tangent is $(\cosh L\,C_i-C_j)/\sinh L$; divide by $\sinh d_i$ to obtain the hyperbolic angle cosine. Thus the genuine R140 substituted-distance scalar is
$$
 F_i(P)=\frac{d_j^2-d_i^2-L^2+
 2L\frac{d_i}{\sinh d_i}\frac{\cosh L\,C_i-C_j}{\sinh L}}{4h_j}.
$$
Solve the three equations $\Phi=(\mathcal C,F_B-F_A,F_C-F_A)=0$ in $(a,p_A,p_B)$.

For $\eta=3/4$, the standalone script $\texttt{atg-r141-isosceles-true-angular-control-q54.mjs}$ gives an exact existence-and-local-uniqueness certificate. Use the closed box of radius $10^{-10}$ in all three coordinates centered at
$$
 (2.9720442497538455, \; .2526737888475121,\; .29377722301631015).
$$
It uses integer Q54 outward intervals, analytic interval derivatives, and bisection for positive $\operatorname{arcosh}$. A rational preconditioner $M$ (constructed from rounded midpoint numerical inverse, but certified below) defines the map $z\mapsto z-M\Phi(z)$. Its image is within $8.702\cdot10^{-15}$ of the given center in sup norm; its derivative has sup norm less than $4.488\cdot10^{-7}$ on the box. These imply a unique box fixed point. Since $\|I-MD\Phi\|<1$, the product $MD\Phi$ is invertible and hence $M$ is invertible; the fixed point is an exact root of $\Phi$. Thus $a,p_A,p_B>0$ exactly and $H=F_A=F_B=F_C\in(.0981907296,.0981907432)$.

For the remaining distance checks set $B_i=d_i^2-(h_i+H)^2$ and fit $A,B$ difference by $X=(B_A-B_B)/(4u)$. The first residual $B_C-B_A+u^2+2Xu$ is within $(-.110587626,-.110587470)$; the second $B_A-(X+u)^2$ is within $(.0371146624,.0371147826)$, uniformly on the checked box. So this exact **R140 scalar-angle** solution does not solve any remaining center-distance requirement as a system. Neither a numerical near-root nor a full singleton is being inferred.

## 3. Separate exact actual oriented rays; the natural choice misses all three distances

This is a different angular diagnostic, using the **actual** book distances from a real book point, rather than substituting the desired hyperbolic distances in the angular equations. For any old angle-compatible center triangle define $\gamma_i>0$ by factoring
$$
 \frac{\sinh d_{ij}}{d_{ij}}=\gamma_i\gamma_j,\qquad
 \gamma_i=\sqrt{\frac{\operatorname{sinhc}(d_{ij})\operatorname{sinhc}(d_{ik})}
                         {\operatorname{sinhc}(d_{jk})}}.
$$
Let $T=\sum_i1/h_i$, $w_i=1/(T h_i)$, $H=1/T$, and $X=\sum_iw_i x_i$. Put the book singleton at $(X,H)$ in its separate page and let the hyperbolic candidate be $P=V/N$ with $V=\sum_i(w_i/\gamma_i)U_i$, $N=\sqrt{-\langle V,V\rangle}$. Since the local old angles are matched, the local old tangent plane of the hyperbolic vertex is isometric to the folded book tangent plane in the orientation matching both old neighboring rays. In these identified planes, the projected tangent vector of $V$ at $U_i$ has Euclidean representative
$$
 \gamma_i\sum_{j\ne i} w_j(x_j-x_i,h_j+h_i)=\gamma_i(X-x_i,H+h_i).
$$
This follows because $\sum_jw_j h_j=3H$ and $w_i h_i=H$. Thus the **full oriented rays** toward the candidate match exactly, each lying inside its corresponding old wedge. If $b_i$ is the actual book wire, this argument also gives $\sinh d_i=(\gamma_i/N)b_i$; center-distance matching would be equivalent to $N\,\operatorname{sinhc}(b_i)=\gamma_i$ at every vertex. The script $\texttt{atg-r141-oriented-special-center-r138-distance-miss-q54.mjs}$ covers the entire original R138b bracket by 512 closed interval cells. In book order $B,C,A$, the lower bounds for $\cosh b_i-\cosh d_i$ are respectively $.45430,\ .31905,\ .41034$. Hence this candidate misses all three distances at every original seed root; all book wires are strictly longer.

Even after center-distance equality, the R140 scalar first variation along one outgoing edge matches only cosines / unsigned angles. Full oriented ray matching additionally needs the transverse signs relative to that outgoing line to agree after aligning the old third ray in the two charts. For an interior target it is the inside-wedge branch. The scalar equations permit the reflected exterior ray across that outgoing line. Before distance equality, the R140 scalar equations use hyperbolic target distances instead of the actual book distances; they do not automatically follow from actual angle equality. The special weights above are therefore one exact directional candidate, not an alternative uniqueness statement for roots of the R140 map.


Reproduce the outward interval checks with Node.js: [isosceles center](../experiments/r141-isosceles-true-angular-control-q54.mjs) and [oriented rays](../experiments/r141-oriented-special-center-r138-distance-miss-q54.mjs). These are interval certificates, not Lean theorems.
