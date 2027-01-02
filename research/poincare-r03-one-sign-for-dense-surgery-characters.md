# A single sign for dense SU(2) surgery characters, with no numerator bound

The sign can be chosen before the slope, even before the degree of a cyclic cover.

**Theorem.** Let $K$ be a smooth or PL knot in a closed oriented $SU(2)$-cyclic integral homology three-sphere. Suppose it bounds no embedded disk. Use its preferred meridian and longitude $\mu,\lambda$. Write $X_m$ for the ordinary degree-$m$ cyclic exterior cover, marked by $\mu_m,\lambda_m$ over $\mu^m,\lambda$. There is a sign $\epsilon\in\{1,-1\}$ such that

$$
Y_m(\epsilon p/q)=X_m(\epsilon p\mu_m+q\lambda_m)
$$

has a representation of its fundamental group with dense image in $SU(2)$ for **every** $m,p,q>0$ with

$$
\gcd(p,q)=1,\qquad q\ge5,\qquad (q>5\ \text{or}\ 5\nmid m).
$$

For $m=1$ this includes every reduced slope in one direction of denominator at least five. For example, failure at $+11/5$ would give density at *every* $-p/q$ in this range, including the indicated covered fillings. The statement with both signs in [the first core interval](poincare-r03-dense-surgery-core-angles.md) has a numerator bound and gives more information about the core.

Call the triples in the theorem **eligible**. If even one eligible filling lacks a dense image, the other sign has at least $c(mp+q)-C$ distinct dense conjugacy classes for **all** positive $m,p,q$ with $\gcd(p,q)=1$, for constants $c>0,C$ depending on the marked exterior. In particular this last assertion permits small denominators, with a possibly nonpositive bound.

## 1. The same arc tests every slope

Use coordinates $u=\alpha/\pi$ and $v=-\beta/\pi$ modulo two in the longitude coordinate, with simultaneous peripheral eigenvalues $e^{i\alpha},e^{i\beta}$. The [core note, §1](poincare-r03-dense-surgery-core-angles.md) gives the reduction to the boundary summand, the application of [Lidman, Pinzón-Caicedo and Zentner, Theorem 3.5](https://zentner.app.uni-regensburg.de/toroidal_su2.pdf#page=12), and the exclusion of the two meridional ends. Take the resulting embedded essential circle of actual boundary values, oriented to wind once positively in $v$. Lift it and take the part from the last hit of $v=0$ before a first hit of $v=2$ to that hit of $2$. This gives a continuous arc

$$
(u(t),v(t)),\quad 0<u(t)<1,\quad v(0)=0,\quad v(1)=2,\quad
0<v(t)<2\quad(0<t<1).
$$

No monotonicity is assumed. Write $u_0=u(0)$ and $u_r$ for the $u$ coordinate at the first hit of height $r$ for $0<r\le2$.

For a candidate sign $e$ put $P=mp$ and $s=\gcd(2,p)$. At any interior point with

$$
qv-ePu\in s\mathbb Z
$$

a dense exterior representation would give a dense representation of $Y_m(e p/q)$. Indeed the attaching word has value $(-I)^{qv-ePu}$. On the cover we can cancel a negative sign by the mod-two meridional character of the cover, since in that case $p$ is odd. Restriction and the sign twist preserve density by connectedness of $SU(2)$.

If the filling has no dense image, every such point therefore belongs to the grid

$$
(u,v)=(a/n,b/n),\qquad n\in\{2,3,4,5\},\quad 0<a<n,\quad 0<b<2n
$$

with integral $a,b$ and **even $b$ when $n=4$**. Indeed the longitude is nontrivial, lies in the second derived subgroup, and excludes all proper images except the binary Platonic ones. The pair has a common cyclic generator of order dividing $2n$. See [the covered count, §1](poincare-r03-dense-characters-in-ordinary-cyclic-fillings.md). In detail, use $n=4$ only for a generator of order eight, which requires the binary octahedral group. The longitude projects into $S_4''=V_4$, so has order dividing four upstairs. This is why the apparent height $1/4$ is excluded. For $s=2$ we necessarily have **even** $b$, since $q$ is odd, $P$ even and $qb-ePa$ divisible by $2n$.

Thus a failed eligible slope has no hit of $s\mathbb Z$ for $0<v<s/5$. At $v=s/5$ a hit is also impossible if $q=5$, since it would require $5\mid P$ while $5\nmid mp$. The displacement of the phase from $0$ to that first height has absolute value at most $s$, with strict inequality if the final value is off the lattice. Consequently

$$
eP(u_{s/5}-u_0)>0,\qquad
eP(u_{s/5}-u_0)\ge s(q/5-1).
$$

In particular all failures of a given numerator parity have the same sign. The issue is to compare the two parities.

## 2. Opposite failures of different parities

Suppose there are two such failures. Choose the longitude sign so the odd numerator gives the first phase below. If necessary, use $v=\beta/\pi$ instead and take the arc anew. Write $P,q$ for the odd-numerator projected data and $D,Q$ for the even-numerator data. In particular $D$ is even and $Q$ odd. The two phases and their tested lattices are

$$
F=qv-Pu\quad(\mathbb Z),\qquad G=Qv+Du\quad(2\mathbb Z).
$$

**Two forced integer levels.** Stop at the first height $2/5$. In the open portion $G$ stays in $(2l,2l+2)$ for a single integer $l$. At the endpoint $G\ge 2+Du_{2/5}>2$, so $l\ge1$. Also $2l\le Du_0<D$, hence $D\ge4$. The displacement inequality in §1 gives $u_{2/5}<u_0$, whence

$$
F_{\rm end}-F_0>2q/5\ge2,\qquad F_0=-Pu_0 .
$$

Let $k=\lfloor F_0\rfloor+1$. The arc hits $k$ and $k+1$ strictly before the stop. For $j=1,2$ take a point $(x_j,y_j)$ at level $k+j-1$. Its height must be $1/5$ or $1/3$ by the grid. At it

$$
P(x_j-u_0)\ge qy_j-j,\qquad 2l<Qy_j+Dx_j<2l+2. \tag{1}
$$

**First level.** If $y_1=1/3$, then $x_1>u_0$, so the second phase is strictly between $2l+5/3$ and $2l+2$. But it belongs to $\tfrac13\mathbb Z$. Hence $y_1=1/5$, forcing $q\ge6$ by eligibility at five.

**Second level.** If $y_2=1/5$, the consecutive levels give $P(x_1-x_2)=1$. Since both meridian coordinates are fifths, $P=5$, and $5\mid q$ by integrality of $F$. Thus $q\ge10$. At the first point (1) gives

$$
2l+1+D/5\ \le\ Q/5+Dx_1\ <\ 2l+2.
$$

It follows that $D=4$ and $l=1$. The middle value is a multiple of $1/5$, so it must be $19/5$. Equality throughout the lower estimate requires $Q=5$ and $4x_1=14/5$, impossible for a fifth.

We are left with $y_2=1/3$. Now $x_2\ge u_0$ since $q\ge6$. The second phase is a multiple of $1/3$ lying in $[2l+5/3,2l+2)$. This forces

$$
Q=5,\quad Dx_2=Du_0=2l,\quad x_2=u_0,\quad q=6,\quad F_0=k-1 .
$$

Indeed $0=P(x_2-u_0)\ge q/3-2\ge0$, giving equality in the first estimate of (1). Put $x_1=a/5$, $x_2=b/3$. The two level equations give $3\mid P$ and $P(3a-5b)=3$. Thus $P=3$, $a=2$, $b=1$, $k=0$, $D=6l$. At the first point $1+12l/5<2l+2$, so $l=1$ or $2$.

**Excluding the last two possibilities.** At the first level $F=0$ and $2l<G<2l+2$. Starting there, the path must leave the open rectangle

$$
-1<F<2,\qquad 2l<G<2l+2
$$

before reaching $v=2$, since throughout its closure

$$
(5+12l)v=G+2lF\le 6l+2,\qquad v<1/2.
$$

A first exit would be at a grid point of height $1/5,1/3$ or $2/5$. At thirds, $G=5/3+2la$ with $u=a/3$, so it is not an integer. At fifths $G=5v+6la/5$ with $u=a/5$, again nonintegral since $l=1,2$. Meanwhile the only integral values of $F$ at these grid points are $0,1$ by substitution. No side can be reached. This contradiction excludes opposite failures and proves the theorem.

## 3. Quantitative consequence

Return to the original longitude coordinate. If there is a failure, choose $\epsilon$ opposite to its sign and take $\eta=s_{\rm failed}/5$. Then $\delta=\epsilon(u_0-u_\eta)>0$ by §1. If there is no failure choose $\eta=1/5$ and a sign with $\delta\ge0$.

For an arbitrary positive primitive $p/q$ in direction $\epsilon$ and arbitrary $m$, the phase changes by $\eta q+\delta mp$ up to the first hit of height $\eta$. The open interval between its endpoint values contains at least

$$
\left\lceil\frac{\eta q+\delta mp}{s}\right\rceil-1
$$

multiples of $s$. At most six of these can be lost to the grid, from four points at height $1/5$ and two at $1/3$. The loss is zero when $\eta=1/5$ or $s=2$.

The remaining levels give distinct projective characters on the filled cover. Indeed conjugate projective restrictions on the normal cyclic subgroup force conjugate projective representations of the exterior, since the restricted image is dense and has trivial projective centralizer. The exterior lifts could differ by the meridional sign only. That sign sends $(u,v)$ to $(1-u,2-v)$, outside the chosen strip. Different levels cannot have identical pairs. As in [the covered count](poincare-r03-dense-characters-in-ordinary-cyclic-fillings.md), twisting each lift by all sign characters of the filling multiplies this bound by $2^h$, where $h=\dim_{\mathbb F_2}H^1(Y_m;\mathbb F_2)$. A negative count is replaced by zero and for eligible triples the theorem supplies at least one projective class.

If $\delta>0$, we may take $c=\min(\eta,\delta)/2$ and $C=7$ in the stated consequence. This argument gives no density conclusion on the original meridional manifold.

## 4. Scope and independent checks

Two plane curves explain the limits of this argument. At $q=4$ use straight segments in the order shown, then close along $v=0$ on the cylinder.

$$
\begin{gathered}
(9/10,0),\ (4/5,1/5),\ (1/5,4/5),\ (1/5,1),\\
(4/5,1),\ (4/5,6/5),\ (1/5,9/5),\ (1/10,2).
\end{gathered}
$$

This is an embedded essential circle. Every intersection at $0<v<2$ with $4v-u$ or $4v+5u$ integral is a fifths grid point. Thus this grid argument alone permits simultaneous failure at $+1/4$ and $-5/4$. For $m=q=5$, $p=1$, the vertical circle $u=1/5$ meets both tests $5v\pm5u\in\mathbb Z$ only at fifths away from the horizontal. Neither model is asserted to be realized by a knot. The first is invariant under the meridional sign and the second may be taken together with its reflected copy.

Run these checks from the repository root.

~~~sh
lean research/PillowcaseOneSign.lean
python3 research/check_single_sign.py
~~~

* [Lean](PillowcaseOneSign.lean) proves the discrete reductions in §2. For the $j$-th point $(a/n,1/n)$, multiply (1) by $nD$ and use $Du_0\ge2l$ to obtain the integer inequality in `Hit.drift`. The formal last step excludes all four sides even on the enlarged grid allowing odd $b$ for $n=4$. The analytic reduction to thirds and fifths earlier in the proof uses the actual longitude restriction.
* [Exact rational check](check_single_sign.py) takes a different route. Below $2/5$ there are at most six grid points, so $2q/5<7$. At $q=5$ the fifths are excluded and there is at most one integral hit at thirds. Two consecutive levels have $1=q\,\Delta v-P\,\Delta u$ with $|\Delta v|\le2/15$ and $|\Delta u|\ge1/15$, so $P\le2q+15$. At the first height $1/5$ the increase in $F$ is at most one and the increase in $G$ strictly less than two, hence $D(q-5)<P(10-Q)$. This leaves 5,443 combinations of $P,q,D,Q$. In the $(F,G/2)$ plane a path can pass between closed unit cells only through a grid point. The code allows every such transition, including a diagonal one. No cell can itself span both ends since its vertical range in $v$ is at most $(D+2P)/(qD+QP)$. The check finds no chain from $v=0$ to $v=2$ and also tests the two abstract curves above.

The checks concern arithmetic and the auxiliary plane models. The existence of the essential circle and the transfer of dense images to the fillings remain mathematical inputs.
