# Return cones after restoring meridians

Let $X$ be the exterior of $b\ge4$ marked knots in an integral homology sphere $Q$, with a pure planar pseudo-Anosov fibration $\phi$ having one rim per torus. Use meridians $\mu_i$ as the homology basis and $Z$ for the linking matrix with diagonal zero. The preferred longitude has row $Z[i,*]$. Write $\Omega$ for the open fibered cone of $\phi$ and $N$ for the integral linear piece of the Thurston norm there.

Keep $C$ of size $t\ge3$ and restore the actual meridians of $S=C^c$, giving the actual sublink exterior $M$. Extend a column $u\in\mathbb R^C$ by zeros to $\widehat u$ on the full meridian list. Define
$$
 \begin{split}
    \Omega_C &=\{u:\widehat u\in\Omega\},\qquad
                  q_h(u)=Z[h,C]u\quad(h\in S),\\
    R(u)&=N(\widehat u)-\sum_{h\in S}|q_h(u)|.
 \end{split}                                                           \tag{1}
$$
These formulas make no assumption about a two-torus support or about disks.

## 1. Exact test within the chosen cone

An integral $u\in\Omega_C$ gives a connected pure planar page after restoring $S$ if and only if
$$
                                  R(u)=t-2.                            \tag{2}
$$
When testing the equation one need not require primitivity or check the individual surviving boundary multiplicities in advance.

Indeed the restriction at a restored torus has image $q_h(u)\mathbb Z$. It cannot vanish for a rational ray in the cone since a fiber meets every torus. By rationality of the cone and the linear form, $q_h$ is everywhere nonzero there, of constant sign. So $R$ is linear on this slice. For primitive $u$ the connected fiber on $X$ caps $|q_h(u)|$ circles along the genuine meridian at $h$, extending as a fibration of $M$ by the disk mapping torus models. Capping preserves connectedness. If the genus is $g$ and $f_i$ circles remain at torus $i$, then
$$
                    R(u)=2g+\sum_{i\in C} f_i-2\ \ge\ t-2.
$$
For any nonprimitive integral class multiply the inequality by its divisibility. Since $t\ge3$, equality (2) forces primitivity, genus zero and $f_i=1$ for all $i\in C$. As in the [height test](actual-sublinks-by-height-elimination.md), any further zero meridian values can then be capped. To keep exactly $C$ with nonzero meridian values require $u_i\ne0$ there.

**Finite test.** If $\Omega_C$ is nonempty, take the primitive rays of its closed rational polyhedral cone, pointed since the original norm is nondegenerate. For each independent subset of rays $v_1,\ldots,v_l$, check integral points of
$$
                  \left\{\sum_j a_j v_j:0<a_j\le1\right\}
                            \ \cap\ \Omega_C
$$
for (2). In testing the nonzero-coordinate variant first cut into the open orthants of interest. The test is exact. Express any solution as a positive combination of independent rays and reduce its coefficients to $(0,1]$ by integral subtractions. Every strict inequality stays strict since the support is unchanged. The result is still integral, and $R$ cannot increase since it is nonnegative on the closure by the argument above and rational density. The lower bound forces equality again. The same procedure minimizes $R$ even if (2) fails.

This only searches for fibrations obtained from $\Omega$. The [signed path examples](signed-path-examples-of-sublink-descent.md) explain the importance of this qualification.

## 2. If even the open slice is empty

There is the following precise alternative. Exactly one of these holds.

* There is a primitive fibration from $\Omega$ admitting all the indicated meridian caps, without a genus requirement on the result.
* At most $t+1$ closed suspension orbits or oriented boundary prong circles, with positive integer multiplicities, have **nonempty sum homologous to zero in $M$**.

The second statement permits a single orbit. The sum is nonzero in the original homology since $\phi$ is positive on it. In other words it is carried homologically by the omitted meridians. The assertion concerns a sum in homology, not a disjoint system of spanning disks or a product equal to the identity in the fundamental group.

Here are details of the finite set of directions used in the proof. The open cone $\Omega$ is cut out by positivity on a finite collection of these orbit and prong classes. All oriented closed orbits and prong classes are positive throughout that cone. We explain a reduction to the fully punctured case so that even a one-prong puncture is covered.

1. Use the cyclic cover of the page sending each oriented rim to $1\bmod b$ and take the mapping torus of a lift of the pure return. Pullback takes the open cone into the open cone of the lifted page. Indeed rational rays lift to fibered rays, and a change of cones on a rational segment would hit a rational wall. Each lifted rim has at least $b$ prongs.
2. Drill interior singular orbits upstairs. By the common suspension theorem of Fried as stated in [Landry, Minsky and Taylor, §7.2](https://arxiv.org/pdf/2008.04836#page=47) the cone pulls into one open fibered cone there. The drilled space is a closed pseudo-Anosov suspension with every singular orbit removed. For this description cap the lifted original ends at the page slopes. Their prong counts are at least three. The suspension has no perfect fits.
3. In this fully punctured space use [Landry, Minsky and Taylor, Theorems 5.1 and 5.12](https://arxiv.org/pdf/2008.04836) and [Theorem 6.1, Remark 4.6 and §9.2 of their flow paper](https://arxiv.org/pdf/2107.04066). The open cone is given by strict positivity on the simple directed cycles of the finite flow graph. Their classes are closed orbits or multiples of oriented prong curves. All closed orbits and oriented prong curves have positive evaluation. Stable and unstable prong curves give the same oriented slope. Map the finite list back by filling the newly drilled tori and projecting the finite cover. A prong curve there at a newly drilled torus maps to a positive multiple of the corresponding interior singular orbit.
4. Conversely, positivity on the projected finite list puts the lifted drilled class in this same open cone. For a rational ray, filling back the drilled interior orbits extends the fibration because the class vanishes on those meridians. The kernel of the class on $X$ then has a finitely generated subgroup of finite index, the kernel upstairs. Stallings gives a fibration on $X$. Every rational ray on the segment to $\phi$ satisfies the same test, so the ray lies in $\Omega$ by the rational wall argument. This proves equality of the two rational polyhedral open cones. Positivity on every original orbit and prong follows by taking lifts.

Project these finitely many homology columns to $\mathbb Z^C$. A functional strictly positive on them exists precisely when zero is outside their convex hull. In that case choose a primitive rational direction after clearing denominators. Otherwise Carathéodory gives at most $t+1$ columns, and rational convex coefficients can be cleared to positive integers after discarding zeros. This proves the alternative.

## 3. A necessary budget without the whole cone

Write $D_i=k_i\delta_i$ for the union of the stable boundary prong circles, $\delta_i$ primitive and flow oriented. Set
$$
      p_i=\phi(D_i),\qquad d_i=\Delta(\mu_i,D_i).
$$
For each interior singular orbit $O_a$ use prong number $r_a\ge3$ and period $l_a=\phi(O_a)$. Count the orbit once, even if its period is large.

Suppose now that $C$ contains $E=\{i:d_i\le1\}$. Define
$$
 \begin{split}
      B_0&=\sum_i(p_i-k_i)+\sum_a(r_a-2)(l_a-1),\\
      B&=B_0-\sum_{h\in S}(d_h-k_h).
 \end{split}
$$
For every solution of (2) one has the identity in nonnegative integers
$$
 \begin{aligned}
      B={}&\sum_{i\in C} k_i(\widehat u(\delta_i)-1)\\
           &+\sum_{h\in S}(d_h-2)(|q_h(u)|-1)\\
           &+\sum_a(r_a-2)(\widehat u(O_a)-1).
 \end{aligned}\tag{3}
$$
In particular the sum of the deletion costs $d_h-k_h$ cannot exceed $B_0$. Each cost is nonnegative since for $h\in S$ the positive $d_h$ is a multiple of $k_h$. Every omitted **one-prong** label costs at least one. No filling of a zero-intersection end is possible within this cone, even without (2), by positivity on its prong circle.

For the identity we use the linear formula
$$
           2N(\xi)=\sum_i \xi(D_i)+\sum_a(r_a-2)\xi(O_a).              \tag{4}
$$
One only needs the local cross-section calculation near $\phi$. Here is a justification. For any integral $\eta$, represent it by a circle map $f$ on the compact blown-up bundle. Averaging its real increments along the suspension for one unit of time makes it differentiable in the flow direction with bounded derivative. Explicitly, if $c(z,s)$ is the real increment up to time $s$ starting at $z$, add $\int_0^1 c(z,s)\,ds$ to $f(z)$ modulo one. The derivative along the flow of the result is $c(z,1)$. Thus adding $L$ times the old time gives a transverse circle map for all large integers $L$. Its compact level sets are sections, possibly disconnected, representing $L\phi+\eta$.

On each such section intersect the weak stable foliation with the section. The interior singularities above $O_a$ have $r_a$ prongs. At each boundary circle, shrinking that circle to a marked point gives one prong for each encounter with the stable prong circles. This is the local blown-up puncture model. In angular order the radial stable separatrices meet the section at these hits and the sectors between consecutive ones are the ordinary intervening foliated sectors. Transversality allows projection along the flow in each such chart, including at the seams. The counts are algebraic since the section is positive. On the capped surfaces apply the index formula with index $1-p/2$ at a $p$-prong point. On undoing each cap its contribution to negative twice the original Euler characteristic is $p$. This gives (4) on $L\phi+\eta$, since fibers realize the norm. Subtracting the equality for $L\phi$ gives (4) on the entire vector space as an identity for the linear piece $N$.

For $h\in S$, the evaluation on $D_h$ is $d_h|q_h(u)|$ by positivity. Subtract twice the cap count from (4) and use (2). Comparing with $2N(\phi)=2b-4$ gives (3).

## 4. Consequences and limits

* If all boundary prongs and all interior singular points are fixed at first return, $B_0=0$. Each omitted label must have $d_h=k_h$ and at least two prongs. Every surviving primitive boundary track must have value one and every interior singular orbit must have value one. Each omitted label with $d_h>2$ must have $|q_h(u)|=1$.
* More generally, if $B\ge0$, each evaluation in (3) with positive coefficient $a$ is in $[1,1+\lfloor B/a\rfloor]$. For the absolute values use the sign of the longitude coefficient of $D_h$ to orient $q_h$. If the rows with positive coefficients span the dual of $\mathbb R^C$, choose $t$ independent ones. The resulting finite box of integer values gives all candidates by solving a nonsingular linear system. For $d_h=2$ one still needs the sign and nonvanishing test even though this row has zero coefficient. Any surviving candidate still needs the cone test or an independent proof of fibering with the required page.
* An empty slice, a negative budget or an unsuccessful finite search excludes only the specified form of descent. The [one-sided group certificate](actual-sublinks-by-height-elimination.md) operates directly on the filled exterior and does not require an intersection with this cone.
