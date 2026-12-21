# R82 — Two radii can vary, and the mixed wire need not clamp

This note extends the [R81b nine-mark construction](R81b-planar-quadrant-proof.md). The results are exact, rely on the same geometric tensor-price theorems as R81b, and apply over every finite field under those inputs. Each pair of radii has its own realization; this is not one realization of the entire hyperbolic plane.

Let $0<a<T$, write $B(r,s)=\operatorname{arcosh}(\cosh r\cosh s)$, and set
\[
 L=B(a,a),\quad J=B(a,T),\quad H=B(T,T),\quad \ell=L/a,\quad
 c=\ell^2/2-1,\quad E=J-T .
\]
In the old plane let $x,y$ be unit vectors with $x\cdot y=-c$. At gate radius $u$ use $A=ux$, $B_0=uy$ and attach a planar trapezoid with near side $AB_0=u\ell$, far side $UV=H$, and equal legs $T-u$. Its outward cosine is
\[
 Q(u)=\frac{H-u\ell}{2(T-u)} .
\]
Assume $0\le Q(u)<1$ on the interval in use, so that these are nondegenerate trapezoids. R81b uses
\[
 t=\frac{a^2-E^2}{2(E-ca)},\qquad
 g=\frac{\ell(t+a)}{2(t+E)},\qquad q=Q(t).
\]
When $a<t<T$, $E>0$, and $\max(\ell/2,g)<q<1$, the axial and mixed detours through the seam all minimize at their intended gates. The mixed length is then $T-t+\sqrt{a^2+t^2+2cat}=J$ by direct substitution. The two axis-copy steps are those of R81b, with the new radii in place of 1 and 2. The resulting one-scale realization has all 36 distances; its scale is $2H$.

## 1. Certified open range and a failed clamp

The strict gate inequalities hold on both closed boxes
\[
 |a-1|\le10^{-5},\qquad |T-k|\le10^{-5},\qquad k=2,3 .
\]
The interval replay gives $q-g>0.00187$ for the first box and $q-g>0.00652$ for the second. In contrast, when $(a,T)=(1,1.5)$, it gives $q-g\in(-0.000403446,-0.000403444)$: the right derivative of the mixed-route length at the intended gate is negative. The actual distance at this particular placement is strictly less than $J$. This does not obstruct a different placement.

## 2. Moving the gate repairs $(1,1.5)$

Keep $a=1,T=1.5$ and vary $u$ over $[a,t]$. Since
\[
 Q'(u)=\frac{H-T\ell}{2(T-u)^2}>0,\qquad Q(a)>\ell/2,\qquad Q(t)<1,
\]
the two same-axis distances to each outer tip still minimize via its own gate. The old plane and the trapezoid therefore keep the desired $O$–tip and own inner–tip distances throughout. The two mixed distances are equal by reflection symmetry. Their common value $D(u)$ is the minimum over normalized seam parameter $s\in[0,1]$ of
\[
 \big\|ay-[(1-s)A+sB_0]\big\|+
 \big\|U-[(1-s)A+sB_0]\big\|.
\]
These are norms in the respective planar pages. The summand is continuous jointly in $(u,s)$, hence its minimum on the fixed compact interval is continuous in $u$.

At $u=a$ the point $ay$ is the opposite gate itself. The mixed distance is its ordinary Euclidean distance to $U$ in the new page:
\[
 D(a)^2=(T-a)^2+L^2+2L(T-a)Q(a)=(T-a)^2+LH>J^2 .
\]
At $u=t$ the negative derivative checked above gives $D(t)<J$. Hence an interior $u_*$ has $D(u_*)=J$, simultaneously for the two mixed distances. The same two successive axis copies then give all nine marks. This argument chooses one actual cap; it takes no limit or average of price systems.

## 3. A uniform unbounded range at $a=1$

For $a=1$, put $e=\log(\cosh 1)$, $b=\log 2$, $K=2T-H$, and $z=e^{-2T}$. For $T\ge3$,
\[
 e<E<e+z,\quad b-2z<K<b,\quad z<1/400 .
\]
The lower/upper comparisons follow by monotonicity to the limits $E\downarrow e$ and $K\uparrow b$, and by $\operatorname{arcosh}v<\log(2v)$ and $\log(1+z)\le z$. The monotonicities follow by differentiating $J,H$ with respect to $T$.

Define $t_\infty=(1-e^2)/(2(e-c))$. For this $E$ range, $t(E)$ is decreasing and $|t'(E)|<8$. The exact interval checks give
\[
 1.4062<t_\infty<1.4065,\qquad
 .0086<b-(2-\ell)t_\infty<.009 .
\]
Consequently $1.3862<t\le t_\infty<T$ and
\[
 .0036<K-(2-\ell)t<.009+.48663\,(.02).
\]
The identity $q=1-[K-(2-\ell)t]/[2(T-t)]$ gives $.99412<q<1$. Since $g$ decreases in both $t$ and $E$ in this range ($E<1$), $g<.99211$. Also $\ell/2<.757$. Thus every $T\ge3$ works with the original clamped cap when $a=1$.

## Reproducibility and scope

Run <code>node experiments/check-r82-radii.mjs</code> from the repository root. The checker uses outward BigInt intervals, positive series for $\cosh$ and $\log$, and monotone bisection for $\operatorname{arcosh}$. It checks the numerical anchors and sign inequalities; the geometric arguments and references are as in R81b. This is not a Lean formalization. No claim is made here that every $(a,T)$ works or that the method recognizes any three-manifold.
