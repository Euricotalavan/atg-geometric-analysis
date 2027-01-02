# Dense characters after filling an ordinary cyclic exterior cover

**Research draft for review.** In a cyclic cover, the attaching word can project to a nonprimitive peripheral class. Its central sign can sometimes be corrected in the cover. Keeping the word and this sign gives a numerical bound independent of the knot.

Let $K$ be a knot bounding no embedded disk in a closed oriented $SU(2)$-cyclic integral homology sphere. Use the exterior $X$ and marking of the [core angle theorem](poincare-r03-dense-surgery-core-angles.md). Let $\phi:G=\pi_1X\to\mathbb Z$ be meridional degree. The degree-$m$ cyclic exterior $X_m$ has group $H=\ker(\phi\bmod m)$ and a single boundary torus with marks $(\mu_m,\lambda_m)$ projecting to $(\mu^m,\lambda)$. Let

$$
Y_m=X_m(p\mu_m+q\lambda_m),\qquad
m,q\ge1,\quad p\ne0,\quad \gcd(p,q)=1 .
$$

Set $P=m|p|$, $D=2q-P$, $s=\gcd(2,|p|)$, $g=\gcd(P,q)$ and $h=\dim_{\mathbb F_2}H^1(Y_m;\mathbb F_2)$.

**Theorem 1.** Suppose $0<P<2q$. If **any** of

$$
q/g>4,\qquad g>5,\qquad q\ge21
$$

holds, then $Y_m$ has at least $2^h$ distinct conjugacy classes of dense $SU(2)$ representations. In particular the result is uniform in $m$ and includes projected words with large common divisor. For $m=1$ the first condition recovers denominator five. The endpoint $P=2q$ is excluded from this assertion.

## 1. A computable lower bound

Use turns $x=\alpha/(2\pi)$ and $y=-\operatorname{sgn}(p)\beta/(2\pi)\pmod1$ on the cylinder of the [first note](poincare-r03-dense-surgery-core-angles.md). Form the set $\mathcal F$ of pairs

$$
(x,y)=\left(\frac{a}{2n},\frac{b}{2n}\right),\quad
n\in\{2,3,4,5\},\quad 1\le a<n,\quad 1\le b<2n,
$$

requiring $b$ even when $n=4$. There are 55 distinct pairs. The cases $n=3,4,5$ give $10,9,36$ respectively and are disjoint by their first coordinates. The $n=2$ list is contained in $n=4$.

For each integer $k$ divisible by $s$ with $0\le k\le D$, use the line

$$
2(qy-Px)=k,\qquad 0\le x\le\tfrac12.
$$

Call $k$ blocked if this equation has a solution in $\mathcal F$, equivalently $qb=Pa+kn$ for some listed triple. Let $N$ count the **unblocked** levels with $0\le 2k\le D$ and $s\mid k$. Then

$$
\#\{\text{dense }SU(2)\text{ conjugacy classes of }\pi_1 Y_m\}\ \ge\ 2^h N .
$$

This count uses full conjugacy classes. There is no claim of distinct peripheral traces after restriction. For a bound using only $m,p,q$, replace $2^h$ by $s$, since when $p$ is even meridional degree $\phi/m$ modulo two on $H$ descends to a nontrivial character on the filling.

**Proof.** Each line joins the ends of the cylinder. It meets the essential circle at $0<x<1/2$ and $0<y<1$ by the level bounds and $P>0$. In particular $\rho(\lambda)\ne I$. For a nondense image the first note leaves only the exceptional binary groups. A commuting peripheral pair generates a cyclic subgroup in their common circle, so the order of a generator divides one of $4,6,8,10$. This uses a single denominator for both angles. Order eight requires the binary octahedral group. Since $\lambda\in G''$, its image projects to $S_4''=V_4$ and has order dividing four upstairs. This gives the parity condition on $b$. Thus an unblocked level gives an exterior representation with dense image.

The attaching word is $\mu^{mp}\lambda^q$. Its eigenangle in turns is $\operatorname{sgn}(p)(Px-qy)=-\operatorname{sgn}(p)k/2$ modulo one, so its image is $(-I)^k$. For even $k$ restrict to $H$ directly. For odd $k$, $p$ is odd, so twist the restriction by $(-I)^{\phi/m}$. This changes the value on the word to $I$. Either construction descends to $Y_m$ and remains dense, since any finite-index subgroup of a dense subgroup of a connected compact group is dense.

To check multiplicity, project to $SO(3)$. If two projected restrictions are conjugate, conjugate one so they agree on $H$. For any $z\in G$, the two values at $z$ implement the same conjugation on the dense image of $H$ by normality. They coincide because $SO(3)$ has trivial center. Thus the original exterior lifts agree up to conjugation and a sign character of $G$. The only possible nontrivial sign is the meridional one since $G_{\rm ab}=\mathbb Z$. In our coordinates it acts by

$$
(x,y)\longmapsto (1/2-x,1-y),\qquad k\longmapsto D-k .
$$

We count just one level per reflected pair, including a fixed level at most once. Blocking is invariant under this reflection, which acts by $(a,b)\mapsto(n-a,2n-b)$. Distinct counted levels therefore give distinct projective classes. Each has a lift by construction, and twisting it by every sign of $\pi_1Y_m$ gives $2^h$ distinct dense classes. A conjugator identifying two twists would project to the trivial centralizer of the dense projective image, so would be central upstairs. This proves the count. $\square$

## 2. Why two levels suffice for Theorem 1

If $D>0$ then $s\mid D$, so $0$ and $s$ are allowed. If zero is blocked then $qb=Pa$ gives $q/g\mid a$ and $q/g\le4$. If $s$ is blocked, possibly at a different point, then $qb=Pa+sn$ implies $g\mid sn$. As $s\mid p$ and $g\mid q$, we have $\gcd(s,g)=1$, hence $g\mid n$ and $g\le5$. Simultaneous blocking forces $q\le20$. Otherwise an unblocked level or its reflection contributes to $N$. This proves Theorem 1.

For $m=5$, $p=7$, $q=20$ one has $D=5$. Every $k=0,1,\dots,5$ is blocked already by $n=5$, with $(a,b)$ respectively

$$
(4,7),\ (1,2),\ (2,4),\ (3,6),\ (4,8),\ (1,3).
$$

Thus this finite test alone cannot lower 21 to 20. A blocked level says nothing about whether an exceptional representation actually exists.

## 3. Linear growth including the limiting slope

For a fixed marked exterior, choose $0<\delta<1/4$ so that its essential circle is in $\delta<x<1/2-\delta$, possible by the first note. Then for **all** the primitive covered slopes above there are at least

$$
\max\{0,\ q-(1/2-2\delta)P-28\}
$$

distinct dense classes. In particular $P\le 2q$ gives a lower bound $4\delta q-28$ even at equality. The same estimate gives linear growth in the larger range $P\le Cq$ for each fixed $C<2/(1-4\delta)$.

Indeed use all multiples of $s$ in

$$
[-2P\delta,\ D+2P\delta].
$$

Project each entire line to the cylinder. At its intersection with the circle, the real value $y=(Px+k/2)/q$ still belongs to $(0,1)$ by the strict bounds on $x$. The interval is symmetric under $k\mapsto D-k$. Its length, when nonempty, is $L=2q-(1-4\delta)P$. There are at least $L/s-1$ allowed levels. At most 55 of them are blocked since one pair blocks only one real level. When $s=2$, at most 23 pairs can block an allowed level. Indeed $P$ is even and $q$ odd, so $qb=Pa+kn$ with even $k$ requires even $b$. This leaves at most $4$ and $16$ pairs for $n=3,5$. For $n=4$, $qb\equiv Pa\bmod 8$ fixes at most one $b$ for each of three choices of $a$.

Counting at least half the remaining levels up to reflection and using $2^h\ge s$ gives $L/2-28$ for $s=1$ and $L/2-24$ for $s=2$. An empty interval gives the trivial bound.

There is also an immediate extension of the first-level test. If $q/g>4$ and $0<P\le 2q/(1-2\delta)$, level zero belongs to the enlarged interval and is unblocked. For $m=1$ this gives a dense character with core angle below $\pi/q$ even for some slopes beyond two.

**An explicit margin for a simply connected meridional filling.** In that case $G$ is normally generated by $\mu$. Choose a finite generating list $g_i=t_i\mu t_i^{-1}$, including $\mu$, with each $t_i$ a word of length at most $R\ge1$ in the list and its inverses. Such a list exists by writing a finite set of generators as products of conjugates of $\mu^{\pm1}$ and then expressing the conjugators in the resulting generating list.

For an irreducible representation write $U=\rho(\mu)$, $T_i=\rho(t_i)$, and let $M=\max_i\|\rho(g_i)-U\|>0$ in operator norm. Replacing each letter in $T_i$ by the corresponding $U^{\pm1}$ produces a power $V_i$ of $U$ with $\|T_i-V_i\|\le RM$ by telescoping products of unitary matrices. Since $V_i$ commutes with $U$ and $\|U-\cos(\alpha)I\|=\sin\alpha$,

$$
\|\rho(g_i)-U\|
=\|T_iU-UT_i\|
\le 2\sin(\alpha)\|T_i-V_i\|.
$$

Consequently $\sin\alpha\ge1/(2R)$. The same horizontal-collar argument as in the first note keeps the entire circle out of the two open collars free of irreducibles. Any $0<\delta<\arcsin(1/(2R))/(2\pi)$ works. This explicit choice uses the supplied conjugating words. The qualitative margin only uses the cyclicity hypothesis.

## 4. Verification and scope

The underlying existence result is the [LPZ essential circle theorem](https://zentner.app.uni-regensburg.de/toroidal_su2.pdf#page=12). [R568](poincare-r03-an-actual-varying-longitude-character-arc-gives-the-full-marked-dense-lower-count-in-every-ordinary-cyclic-cover.md) and [R573](poincare-r03-every-actual-non-disk-bounding-knot-over-su-two-cyclic-has-linearly-many-dense-characters-in-every-long-ordinary-covered-cap.md) give path-dependent covered counts. Here the first two levels give a knot-independent threshold, and the full circle controls growth near $P=2q$.

Run from the repository root with Python 3.9+ and the pinned Lean 4.19.0 toolchain.

~~~sh
python3 research/check_pillowcase_core.py
python3 research/check_pillowcase_core.py --trefoil
python3 research/check_pillowcase_core.py --slope 9 5
python3 research/check_pillowcase_core.py --degree 35 --slope 1 21
lean research/PillowcaseCoreArithmetic.lean
~~~

* [Exact replay](check_pillowcase_core.py) compares the core intervals with the level count at $m=1$ on the 8,772 primitive positive slopes $p\le2q$, $1\le q\le120$. They agree, with 8,760 strict improvements over the R824 formula. In $0<P<2q$ the level test is inconclusive for 42 pairs $(P,q)$ with $s=1$ and six with $s=2$. These are pairs at a specified step, not counts of knots or fillings. The two-level proof bounds the inconclusive search by $q\le20$. Every admissible triple $(P,q,s)$ is represented by $m=P/s$, $p=s$.
* The trefoil check uses the explicit arc in the [first note](poincare-r03-dense-surgery-core-angles.md). With $d=6q-p$ the filling relation reads $d\alpha\equiv q\pi\bmod 2\pi$. The program enumerates $\alpha=n\pi/d$ in the open arc, tests this congruence and computes the core directly. It discards trivial longitudes and possible exceptional core orders. For both signs of the same slopes, all 660,244 predicted intervals across 17,544 fillings contain a surviving angle. This checks a single knot.
* [Lean arithmetic](PillowcaseCoreArithmetic.lean) checks the first-interval inequality, both divisibility bounds, the covered alternative and the example at 20. The formal grid even allows odd $b$ for $n=4$, so the exclusion works for that larger grid. The example uses $n=5$ throughout. The file prints the axiom dependencies of all five theorems.

The topology, representation theory, counts of distinct classes and interval growth proof are analytic arguments. The programs check arithmetic only.
