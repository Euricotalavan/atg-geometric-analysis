# Area at two parabolic subgroups

Use upper half-space $(z,t)\in\mathbb C\times(0,\infty)$. All groups below act discretely and freely by orientation-preserving isometries. A rank-two parabolic group is a lattice of translations in cusp coordinates. Measure its area on a specified horosphere by taking the Euclidean covolume after normalizing the horosphere to height one.

**Two different centers.** Suppose two rank-two parabolic groups $P,Q$ with different fixed points generate their free product. Take externally tangent horoballs at those points. Let $A,B$ be the two areas. Then
$$
                         AB\ge \frac92+\pi\sqrt3 .                    \tag{1}
$$
The other translates of these horoballs need not be disjoint. Only tangency of this pair is used.

**A self contact.** Suppose $P$ and $g$ generate $P*\langle g\rangle$, with $g$ of infinite order. If $H$ is a horoball for $P$ tangent to $gH$, its area $A$ satisfies
$$
                                  A\ge 2\sqrt{9/2+\pi\sqrt3}.                           \tag{2}
$$
Since volume is half the area, at a maximal self contact this gives a horocusp volume bound $\sqrt{9/2+\pi\sqrt3}=3.152998\ldots$ in the free bicuspid case. Compare the bound $\pi$ and the suggestion after Lemma 3.2 in [Agol, *Bounds on exceptional Dehn filling II*, pp. 1925–1926](https://msp.org/gt/2010/14-4/gt-v14-n4-p02-s.pdf#page=5). The argument below uses a fundamental domain in the interior and an average over logarithmic height. It requires no boundary fundamental domain, limit-set measure assertion or Dehn filling approximation.

See [simultaneous cusp areas](simultaneous-cusp-areas-on-link-exteriors.md) for the group hypotheses and the application to a single system of cusp neighborhoods.

## 1. Two sets and inversion

For a measurable subset $E$ of upper half-space write $E_t$ for its horizontal section and $|E_t|$ for ordinary Euclidean area in the $z$ coordinate. Use the measure
$$
                           d\omega=d^2z\,dt/t .
$$
For an isometry $F$ with new height $t'=t/(|z-c|^2+t^2)$, invariance of hyperbolic volume gives
$$
                       F^*d\omega=(|z-c|^2+t^2)^{-2}d\omega .
$$

In each application there will be sets $U,V$ with
$$
                        U=F(\mathbb H^3\setminus V).
$$
We may ignore null sets. Use a measurable fundamental domain for the generated group, for instance a Dirichlet domain with boundaries omitted. Its translates are labeled by reduced words using **left** multiplication.

* For (1) normalize the horoballs to height one at infinity and diameter one at zero. Take for $V$ the translates whose word does not start with a $P$ syllable, including the identity. The $P$ translates of $V$ are disjoint. The complement consists of words starting with $P$, so the $Q$ translates of the complement are disjoint. Take $F$ induced by $z\mapsto-1/z$, thus $c=0$. The sets $V_t$ inject modulo the first translation lattice, and $U_t$ inject modulo the second in the inverted coordinates. In particular $|V_t|\le A$, $|U_t|\le B$.
* For (2) normalize $H$ to height one at infinity. Take $V$ to consist of words beginning with a negative power of $g$ and $U$ of words beginning with a positive power. Then $U=g(\mathbb H^3\setminus V)$, using cancellation of one letter in the inverse direction. All $P$ translates of $U\cup V$ are disjoint. Thus $|U_t|+|V_t|\le A$. For $F=g$ the height formula holds because the absolute value of the lower-left entry of a determinant-one matrix for $g$ is one, precisely the tangency condition. A horizontal translation in the domain puts $c$ at zero in the integrals.

Here and below section bounds hold almost everywhere, which suffices.

## 2. The range of heights

Fix $0<\eta<1<K$ and $0<\delta<1$. Write $E=\{\eta<|z-c|<K\}$. For $0<\epsilon<\delta$, in the region $E\times[\epsilon,\delta]$ one has
$$
                \epsilon/(K^2+1)\ \le\ t'\ \le\ \delta/\eta^2 .
$$
Write $I=[\epsilon/(K^2+1),\delta/\eta^2]$. It contains $[\epsilon,\delta]$, and its logarithmic length is $\log(\delta/\epsilon)+O_{\eta,K}(1)$. In particular
$$
  \int_I |U_t|\,\frac{dt}{t}
  \ \ge\ \int_\epsilon^\delta
       \left(\int_{E\setminus V_t}
                       \frac{d^2z}{(|z-c|^2+\delta^2)^2}\right)\frac{dt}{t}.
                                                                    \tag{3}
$$
This follows by restricting the integral on the image to the part coming from the indicated region outside $V$.

For the self contact, add the integral of $|V_t|$ on $I$. By the sum bound the left side is now at most $A$ times the logarithmic length of $I$. On the right one can add the contribution from $E\cap V_t$ with density one. Divide by $\log(\delta/\epsilon)$ and first send $\epsilon$ to zero, with all three other parameters fixed. This gives
$$
            A\ge\int_E\min\{1,(|z-c|^2+\delta^2)^{-2}\}\,d^2z .
$$
Expand the annulus and send $\delta$ to zero. The unit disk contributes $\pi$ and its exterior contributes another $\pi$, giving the preliminary bound $A\ge2\pi$. We strengthen it using both directions of the generator.

## 3. The two-lattice estimate

In (1) let $W$ be the closed Voronoi cell of the first translation lattice about zero. Among sets injecting modulo this lattice, $W$ maximizes the integral of any nonnegative integrable decreasing radial function. Indeed in each lattice coset one may take at most one representative, and the nearest one is optimal. Ties have measure zero.

For fixed $\delta$ write $f(z)=(|z|^2+\delta^2)^{-2}$. The inner integral on the right of (3) is bounded below by
$$
                \int_E f-\int_W f .
$$
The left side is at most $B$ times the logarithmic length of $I$. Divide as above, take the same first limit in $\epsilon$, and then expand the annulus at fixed $\delta$. Finally let $\delta$ decrease to zero. This proves the shape-dependent inequality
$$
                       B\ \ge\ \int_{\mathbb C\setminus W}
                                              |z|^{-4}\,d^2z .       \tag{4}
$$
It holds also with the roles reversed.

## 4. Two sites at the self contact

Write $\Lambda$ for the lattice at infinity, $c=g^{-1}\infty$, $d=g\infty$. Their cosets modulo $\Lambda$ are different. Otherwise postcomposing $g$ by a lattice translation would give a Möbius transformation interchanging $c$ and infinity, of order two. Form the planar Voronoi diagram of
$$
                        (c+\Lambda)\cup(d+\Lambda)
$$
and write $W_c,W_d$ for the two cells at $c,d$. They are congruent by the half-turn exchanging these points, each of area $A/2$. Each has at most six sides. In fact the quotient tiling of a torus has two faces, all vertices of valence at least three, and therefore at most six edges. The two faces have the same number of sides, counted with multiplicity.

Apply (3) both to $g$ and to $g^{-1}$, which exchanges $U,V$ since $V=g^{-1}(\mathbb H^3\setminus U)$. Use the same parameters and therefore the same height interval $I$. The sum on the left is at most $A$ times its logarithmic length. For $f_c(z)=(|z-c|^2+\delta^2)^{-2}$ and $f_d$ defined likewise, the two subtractions on the right, at any one height, cost at most
$$
             \int_{V_t} f_c+\int_{U_t} f_d
                       \le \int_{W_c} f_c+\int_{W_d} f_d .            \tag{5}
$$
Indeed $U_t,V_t$ **jointly** inject modulo $\Lambda$. For any lattice coset choose at most one representative and one of the two functions. The largest possible value is given by the nearer of the two orbits of sites. Integrating that maximum over one fundamental domain gives exactly the right side.

Divide by $\log(\delta/\epsilon)$, first let $\epsilon$ tend to zero and then expand both annuli with $\delta$ fixed, just as in §3. Finally send $\delta$ to zero to obtain
$$
             A\ge
             \int_{\mathbb C\setminus W_c}|z-c|^{-4}\,d^2z+
             \int_{\mathbb C\setminus W_d}|z-d|^{-4}\,d^2z .          \tag{6}
$$

## 5. A polygon estimate

Let $W$ be a bounded convex polygon of at most six sides, with zero in its interior. This includes the translated cells of §4 and the single-lattice cell of §3. For the latter, Euler characteristic with one face and valences at least three gives at most three edge orbits.

For one side let $h$ be the distance from zero to its line. Use angles measured from the outward normal. The radial sector for that side is $[\theta-\alpha,\theta+\alpha]\subset(-\pi/2,\pi/2)$, so $0<\alpha<\pi/2$. We allow the perpendicular foot to be outside the side. Within this sector the contributions to area and to the integral of $|z|^{-4}$ on the exterior are respectively
$$
    a=\frac{h^2}2\int_{\theta-\alpha}^{\theta+\alpha}\sec^2 x\,dx,
    \qquad j=\frac{1}{2h^2}\int_{\theta-\alpha}^{\theta+\alpha}\cos^2 x\,dx .
$$
Their product satisfies
$$
    a j=\frac{\sin(2\alpha)}{2}\,
      \frac{\alpha+\tfrac12\sin(2\alpha)\cos(2\theta)}
           {\cos(2\alpha)+\cos(2\theta)}
      \ \ge\ \tfrac12(\alpha\tan\alpha+\sin^2\alpha).
$$
The quotient decreases with $\cos(2\theta)$ since $\sin(4\alpha)/4<\alpha$ and the denominator is positive. The minimum is at $\theta=0$.

The half angles sum to $\pi$. By Cauchy–Schwarz we obtain
$$
        |W|\int_{\mathbb C\setminus W}|z|^{-4}\,d^2z
             \ge\frac12\left(\sum_i F_0(\alpha_i)\right)^2,
                  \qquad F_0(x)=\sqrt{x\tan x+\sin^2 x}.
$$

The function $F_0$ is convex on $[0,\pi/2)$. Here are details. Write $x\tan x=\sum_{n\ge1} a_n x^{2n}$. Then $a_1=1$, $a_2=1/3$ and
$$
                 (2n-1)a_n=\sum_{j=1}^{n-1}a_j a_{n-j}
                 \quad(n\ge2)
$$
by differentiating the tangent. The absolute coefficients of $\sin^2 x$ are $b_n=2^{2n-1}/(2n)!$. We have $a_2=b_2$ and for $n\ge3$,
$$
                a_n/a_{n-1}\ge2/(2n-1)\ge b_n/b_{n-1}.
$$
Consequently $F_0^2$ has nonnegative even coefficients. Taking the square root of a partial sum gives a Euclidean norm of nonnegative convex monomials on $x\ge0$, hence a convex function by monotonicity on the positive orthant and the triangle inequality. Pass to the pointwise limit.

Append zero angles to make six and use Jensen's inequality. The product in question is at least
$$
                      18 F_0(\pi/6)^2=\frac92+\pi\sqrt3 .
$$
Combining with (4) proves (1). In (6) each area is $A/2$, so
$$
                A\ge 2\frac{9/2+\pi\sqrt3}{A/2}.
$$
This proves (2). We make no assertion of sharpness for the group bounds.
