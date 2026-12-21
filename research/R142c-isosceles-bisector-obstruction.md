# R142: a complete singleton on the isosceles symmetry bisector is impossible

Take any exact R141 isosceles old triangle with hyperbolic sides $AC=BC=a$, $AB=2q$, $0<q<a$, and locally matched old angles. The book coordinates are $A=(-u,h)$, $B=(u,h)$, $C=(0,k)$ in three distinct pages, $u,h,k>0$, with $u^2+h^2=q^2$. Test a singleton $(X,H)$ in a distinct open page. Require all three center distances and scalar angular equations in the chosen directed old cycle. This proves that $X=0$ cannot succeed, regardless of where in the hyperbolic plane the singleton is sought. It does not exclude $X\ne0$.

At $X=0$, the book distances to $A,B$ are equal, forcing the hyperbolic singleton $P$ onto the perpendicular bisector of $AB$, the complete altitude line through $C$. Let $M$ be its intersection with $AB$, $s$ the signed coordinate of $P$ from $M$, positive toward $C$, and $D=d(M,C)>0$. Set $r=d(A,P)=d(B,P)$, which is $q$ iff $s=0$. The two cyclic chiralities are exchanged by reflection of the old book diagram $x\mapsto -x$ swapping pages $A,B$, together with reflection across the hyperbolic altitude. So assume $A\to B$ is the corresponding outgoing edge; the argument for $B\to A$ is the same.

In the true book unfolding at $A$, measure the vertical coordinate positively toward the opposite half-plane. The ray from $A$ toward the old midpoint of $AB$ has vector $(u,h)$ of length $q$, while the actual singleton ray has direction $(u,h+H)$ of length $r$. Let $\alpha$ be their unsigned angle; since $u>0,H\ge0$ the second ray is a nonnegative rotation toward the vertical and has exact horizontal component $u$, hence
$$
 u=\frac{r}{q}(u\cos\alpha-h\sin\alpha).
$$
For $r>q$, the hyperbolic right triangle $A,M,P$ has angle $\alpha_H\in(0,\pi/2)$ at $A$ with $\cos\alpha_H=\tanh q/\tanh r$, for either sign of $s$. Matching scalar first variation on $A\to B$ requires $\alpha=\alpha_H$, regardless of which transverse sign the target $P$ uses. It follows that
$$
 \frac hu=\frac{r\cos\alpha_H-q}{r\sin\alpha_H}
 =J_q(r)=\frac{\tanh q-(q/r)\tanh r}{\sqrt{\tanh^2r-\tanh^2q}}.
$$
For $r>q$, this is strictly increasing. Write $z=\tanh r,z_0=\tanh q$, $f(z)=z/\operatorname{atanh}z$. Then
$$
 J_q(r)=q\frac{f(z_0)-f(z)}{z-z_0}\sqrt{\frac{z-z_0}{z+z_0}},\qquad
 f''(z)=\frac{2(z-\operatorname{atanh}z)}
             {(1-z^2)^2(\operatorname{atanh}z)^3}<0.
$$
The first factor after $q$ is positive (because $f'(z)<0$) and strictly increasing by strict concavity of $f$; the square-root factor is positive and strictly increasing. The old vertex $C$ itself has the same originally matched angle and distance and gives $J_q(a)=h/u$. Thus $r=a$. Exact distance in the book gives $r^2=u^2+(h+H)^2$ and therefore $H=k$. In the hyperbolic plane $r=a$ gives $|s|=D$, so $P=C$ or the reflection of $C$ across $AB$.

Neither $C$-wire matches. The distinct book pages have $(0,k)$ twice and hence distance $2k>0$. The hyperbolic wire is $0$ for $P=C$, or $2D$ for the reflection. To show $D>k$, unfold the true book pages of $A,C$ and regard $(0,0)$ on the spine as the midpoint of old $A,B$ (also follows by the two-page straight segment). The ray $A\to(0,0)$ is exactly the local unfolded old $A\to B$, both having vector proportional to $(u,h)$ in the local orientation. Thus the flat triangle with $A,\,(0,0),\,C$ has the same two legs $q,a$ and nondegenerate angle at $A$ as the hyperbolic triangle $A,M,C$. Strict hyperbolic hinge comparison makes the opposite hyperbolic side $D$ strictly longer than the flat opposite side $k$. If $s=0$, A/B distances instead force $H=0$, and the prospective $C$-wire would be $k<D$ again. This also covers a spine boundary candidate at the symmetry point.

There is no additional $X=0$ orientation branch. Reversing cyclic orientation exchanges $A,B$ and reflects $X$, so for general $X$ injective solutions come in corresponding chirality-reflected possibilities; this by itself does not imply $X=0$ or any uniqueness.
