# No pants in a long planar shear

Use a compact bundle $X$ with pure planar time $\phi$ on $b=n+2\ge4$ tori and pseudo-Anosov return. Suppose the integral class $\lambda\ne0$ gives
$$
                        \phi_t=\phi+t\lambda,\qquad 0\le t\le D
$$
with both endpoints pure planar in the **same** open fibered cone, and $D\ge2$ integral. Here $x$ denotes the Thurston norm. Every integer time in the segment is pure planar by convexity and the boundary count. The linear functional $L$ of the cone kills $\lambda$.

Let $r$ count the tori on which $\lambda$ has nonzero restriction, and $B$ be the sum of the divisibilities on them, with zero contribution on all others.

**Theorem.** No coherent minimizing surface for $\lambda$ with null components removed has a pair of pants component. In particular,
$$
            r\le B\le 2x(\lambda),\qquad
            D x(\lambda)\le2n-4,\qquad
            D\left\lceil r/4\right\rceil\le n-2.                  \tag{1}
$$
If $r=b$ then $D\le3$, and $D=3$ requires $b\ge16$. In general $D\le n-2$. The examples of [ordered pair twists](https://github.com/Euricotalavan/atg-geometric-analysis/blob/1da390f3cb1979ed969d5b4493fee0b96df27c2b/research/ordered-pair-twists-and-exact-shear-endpoints.md) attain $n-2$ by taking the two extreme interior integers for even $n\ge4$.

## 1. Compare the two end partitions

Use the alternating determinant $\langle v,w\rangle_j$ of restricted characters in oriented coordinates on $T_j$. Its sum over the tori vanishes for any two classes on $X$, by evaluation of the cup product on the oriented boundary. On every supported torus of $\lambda$ we have
$$
                           \langle\lambda,\phi\rangle_j\ne0 .       \tag{2}
$$
Indeed otherwise $\lambda_j$ is an integral multiple of the primitive $\phi_j$. The primitivity of $\phi_j,\phi_{1,j},\phi_{2,j}$ forces that multiple to be zero.

Suppose there is a pants component. Its class $u$, with sign chosen so that $L(u)=1$, has norm one by additivity of component costs on a minimizer. Here we use nondegeneracy of the norm for the hyperbolic interior. Its three ends are on distinct tori by [the norm-one theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/55cca2984eaa58ed0db44e2e4ecacf2643b8ac47/research/norm-one-classes-on-pure-planar-bundles.md). Boundary coherence implies that on each of them $\lambda_j$ is a nonzero integral multiple of $u_j$. The determinants with $u$ are therefore the same for every $\phi_t$.

By (2) and that norm-one theorem the absolute rim evaluations are $1,1,2$. Call the two single ends $i,j$ and the double end $k$. Use the component conclusion of [§3 of that theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/55cca2984eaa58ed0db44e2e4ecacf2643b8ac47/research/norm-one-classes-on-pure-planar-bundles.md) for $\phi_t-u$, at $t=0,2$. One component gives an integral class $v_t$ with
$$
 \begin{aligned}
     v_{t,i}&=\phi_{t,i}-u_i,\qquad v_{t,j}=0,\qquad
     v_{t,k}=(\phi_{t,k}-u_k)/2,\\
     v_{t,l}&=\phi_{t,l}\quad(l\in R_t),\qquad
     v_{t,l}=0\quad(l\notin R_t,\ l\ne i,j,k).
 \end{aligned}                                                     \tag{3}
$$
Here $R_t$ is a subset of the spare labels.

**The two subsets are identical.** The difference $w=v_2-v_0$ is zero at $j$, equals $2\lambda_i$ at $i$, and equals $\lambda_k$ at $k$. At $k$ its determinant with $\phi$ is even because $\lambda_k$ is a multiple of $u_k$ and the rim evaluation there is two in absolute value. On every spare torus $w$ modulo two is zero or the reduction of $\phi$. Thus $w$ kills every page rim modulo two. The rims span the integral time kernel. Hence $w$ is a multiple of $\phi$ modulo two, and the vanished restriction at $j$ makes that multiple zero. A changed spare label would give the nonzero reduction of a primitive restriction. This proves $R_2=R_0$.

Consequently $w$ restricts to $2\lambda$ at $i$ and on $R_0$, to $\lambda$ at $k$, and to zero elsewhere. Compare the two vanishing sums
$$
           \sum_l \langle w,v_0\rangle_l=0,\qquad
           \sum_l \langle 2\lambda,v_0\rangle_l=0.
$$
The only difference is at $k$, where
$$
          \langle\lambda,v_0\rangle_k
                =\tfrac12\langle\lambda,\phi\rangle_k\ne0 .
$$
This contradiction excludes the pants.

## 2. Counts and support

Each remaining component has norm cost $m\ge2$. Indeed cost one would require pants or a once-punctured torus, and the latter is also excluded by the norm-one theorem. More explicitly its one boundary component would give a nonzero class on just one torus, impossible by the sum relation of page rims and the time kernel. A component of cost $m$ has at most $m+2\le 2m$ boundary curves. This proves the first two comparisons of (1).

For the length bound take a norm functional $H$ with $H(\lambda)=x(\lambda)$. Neither $H$ nor $-H$ equals $L$. Each is at least two below $n$ at both endpoints by strictness and [norm parity](https://github.com/Euricotalavan/atg-geometric-analysis/blob/55cca2984eaa58ed0db44e2e4ecacf2643b8ac47/research/norm-one-classes-on-pure-planar-bundles.md). Subtract the two values of $H$ to get $D x(\lambda)\le2n-4$. Since $x(\lambda)$ is even, $r\le 2x(\lambda)$ gives the remaining bound. It yields $Db\le4b-16$ in full support.

## 3. The largest possible separations

Suppose $D>(n-2)/2$. Then $x(\lambda)=2$ and the minimizer is connected. It has either two boundaries and genus one, or four boundaries and genus zero. One supported torus is impossible by the rim sum. With support exactly two, the two signed rim values are opposite units. In fact $\lambda$ is primitive unless its half has norm one, which cannot be supported on just two tori. A time-one element on a spare torus killed by $\lambda$ and the page rims then give the unit assertion. Hence the two restrictions are primitive and this is the genus-one case of the [first escape theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/1da390f3cb1979ed969d5b4493fee0b96df27c2b/research/first-escape-and-true-meridian-deletion.md).

For support three or four, cap the spare tori temporarily at their common page slopes. The result $Y$ is the bundle of a sphere with $r$ holes and pure return. The same segment descends, including the two pure endpoints. Its class $\lambda$ on $Y$ has norm zero. To see this, rational points of the original segment give fibrations after capping, since each killed restriction has the original rim slope. They have the same planar time norm $r-2$ after capping and normalization. In detail at $t=p/q$ in lowest terms, $q\phi+p\lambda$ has $q$ rims at each spare torus, counted with total multiplicity even if disconnected. The caps subtract exactly $q(b-r)$ from the norm since every resulting connected page has at least three boundary circles. Thus a single linear piece attains the norm at both endpoints downstairs. If the descended direction had positive norm, the same length argument as above would give $D\,x_Y(\lambda)\le2(r-2)-4\le0$.

There is a concrete restriction on the three or four active slope pairs.
$$
       \big\{|\langle\lambda,\phi\rangle_j|:j\text{ active}\big\}
                   =\begin{cases}
                         \{1,1,2\} & r=3,\\
                         \{1,1,1,1\}& r=4 .
                     \end{cases}                                   \tag{4}
$$
Indeed for three rims the capped bundle is pants times a circle. For four rims its pure return is the identity or reducible up to free-boundary isotopy. A periodic pure sphere map on at least three marked points is trivial, and pseudo-Anosov is excluded by the nonzero class of norm zero. In the reducible case cutting on an invariant essential circle gives two pants bundles. This uses the Nielsen–Thurston classification and the trivial pure mapping class group of the three-marked sphere.

On each of these products the circle direction has time one and $\lambda$ vanishes on it. For the latter fact, the product base has negative Euler characteristic, and a nonzero circle value forces positive norm. One can see this without a gluing formula. Represent $\lambda$ by incompressible annuli and tori, after deleting null components and compressing as needed. In the cut case put them in minimal intersection with the incompressible seam. The curves are essential on the surfaces and on the seam by incompressibility and irreducibility, so only annuli and tori remain on each product. Such a surface has relative degree zero to the base, since a map of nonzero relative degree has finite-index image on fundamental groups by the covering argument, whereas the base has nonabelian free group and the surface group is abelian. This degree is the algebraic intersection with a circle fiber. It follows that each absolute determinant in (4) equals the corresponding boundary divisibility. Their sum is four, giving (4).

The caps in this section describe the slope pairs and the simpler bundle. They are auxiliary and need not be actual meridian fillings.
