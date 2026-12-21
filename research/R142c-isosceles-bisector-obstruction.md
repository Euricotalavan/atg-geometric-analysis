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


## Coalescing axial station in the isosceles sliver, with finite symmetry breaking allowed

There is also a separate obstruction in a boundary sliver. Suppose the old triangle semiperimeter gaps satisfy $X,Y\to x>0$ and $Z=\delta^2\downarrow0$, with ordinary cyclic local angle matching. Keep the base endpoints $A,B$ on a hyperbolic geodesic, at arclengths $0,L$ with $L=X+Y\to2x$, and hyperbolic $C$ on the positive Fermi side. The book endpoint heights have the common limiting scale $\delta h+o(\delta)$, and the book $C$ height is $\delta k+o(\delta)$, $h,k>0$. The hyperbolic $C$ altitude is $\delta a_C+o(\delta)$, $a_C>0$. Its limiting axial coordinate, in both geometries, is $x$. These height scales follow from the old isosceles semiperimeter limit and apply also if $X-Y\to0$ without equality at finite $\delta$. For bounded exact candidates, [the normal-form lemma](R142d-bounded-thin-singleton-normal-form.md) gives normal size of order at most $\delta$, with book height $\delta q+o(\delta)$, $q\ge0$, hyperbolic signed Fermi altitude $\delta v+o(\delta)$, and its axial coordinates tend to the same station $x$. We do not assume they equal the old $C$ coordinate or that the finite configurations are symmetric.

As before use cyclic outgoing edge $A\to B$; reverse orientation is equivalent by swapping reflection labels. The leading target angle to the singleton is $\delta |v|/\sinh x+o(\delta)$: with A at the Fermi origin, the transverse projection of the hyperboloid singleton is $\sinh(\delta v+o(\delta))$, to be divided by the hyperbolic sine of its distance to $A$. The corresponding unfolded book angular deviation is $\delta q/x+o(\delta)$, since the slopes of $A\to B$ and $A\to S$ are $-\delta h/x+o(\delta)$ and $-\delta(h+q)/x+o(\delta)$. Angular matching gives
$$
 \frac{|v|}{\sinh x}=\frac{q}{x}.
$$

The sum of the two exact $A,B$ wires cancels the singleton axial coordinate. In hyperbolic space the $A,B$ sum is
$$
 L+\delta^2 v^2\coth x+o(\delta^2),
$$
using $\cosh d=\cosh(\delta v+o(\delta))\cosh(\text{axial gap})$ for each center. In the book the two endpoint horizontal gap is $L-\delta^2 h^2/x+o(\delta^2)$ by the old base-wire equation, while the two legs' height corrections sum to $\delta^2(h+q)^2/x+o(\delta^2)$. Thus
$$
 v^2\coth x=\frac{2h q+q^2}{x}.
$$
If $q=0$, these equations give $v=0$. Otherwise they give the unique positive value
$$
 q=\frac{2h}{(\sinh x\cosh x)/x-1}.
$$
The known old vertex $C$ satisfies the same two equations when substituted in place of the singleton in them, using its exact $A,B$ wires and its exact old $A$-angle. So $q=k,\ |v|=a_C$ in the positive case, with $k/a_C=x/\sinh x<1$.

It remains to check the actual $C$-wire, even if the two axial stations approach at a nonstandard rate. The exact $A$-wire implies that, at axial stations near $x>0$, the hyperbolic and book axial coordinates of the singleton differ by $O(\delta^2)$, by the same Fermi and Euclidean leg expansions. They differ by $O(\delta^2)$ for $C$ as well. Therefore their two squared axial gaps between singleton and $C$ differ by $o(\delta^2)$, because both gaps tend to zero. The hyperbolic squared wire is its squared axial gap plus $\delta^2(v-a_C)^2+o(\delta^2)$. To see uniformity as the axial gap vanishes, expand the hyperbolic cosine law
$$
 \cosh d=\cosh(\delta v+o(\delta))\cosh(\delta a_C+o(\delta))\cosh(\text{axial gap})
          -\sinh(\delta v+o(\delta))\sinh(\delta a_C+o(\delta))
$$
and use the analytic inverse of $d^2\mapsto\cosh d$ at zero. The book normal term adds rather than subtracts because the two points are in different pages, giving $\delta^2(q+k)^2+o(\delta^2)$. Thus equality would force $|v-a_C|=q+k$, which is impossible for $(q,v)=(0,0)$, or $q=k,v=\pm a_C$, since $a_C>k>0$. No rate for the axial collision or orientation of the exterior target was assumed. Other axial stations and unbounded scaled normal sizes are outside this argument.


### A genuine old family approaching this sliver

For equal semiperimeter gaps $X=Y=x$ and $Z=\delta^2$, let the three $R_i$ be the half-angle factors of R138. They have $R_A=R_B\to R=1-2x/\sinh(2x)$ and $R_C/Z\to g=2(\coth x-1/x)>0$. All defining functions are analytic in $x,Z$ near any positive $x$ and $Z=0$; divisibility of $R_C$ by $Z$ follows from $R_C(x,0)=0$. The old height formulas are $h_A=h_B=x\sqrt{R_C}$ and $h_C=ZR_A/\sqrt{R_C}$. Positivity of all proposed horizontal gap radicands holds for small $Z>0$ near a fixed positive $x$. The old horizontal closure $g_{AB}=2g_{AC}$ therefore equivalently follows from its squared version
$$
 h_C(2h_A+h_C)=2x Z+Z^2.
$$
After division by $xZ$, the analytic closure function is
$$
 \Phi(x,Z)=2R_A+\frac{R_A^2}{x(R_C/Z)}-2-\frac Zx.
$$
Its zero-$Z$ function is $J(x)=2R+R^2/(xg)-2$. The [standalone integer script](../experiments/r142-isosceles-sliver-closure-q54.mjs) verifies $J(1.878)<-.00041260$, $J(1.880)>.00043215$, and $J'\in(.41252,.43220)$ on the whole bracket. Thus there is one exact simple root in $(1.878,1.880)$; by IFT, it has an exact finite analytic continuation $x(Z)$ for all sufficiently small $Z\ge0$. For $Z>0$ these are true old matched-angle book triangles. Their normal heights are proportional to $\delta=\sqrt Z$; a hyperbolic Fermi cosine expansion gives the same positive altitude order for $C$. This is an actual family on which the axial-collision exclusion applies, not an assumption that other shapes admit old continuations.
