# Norm bounds after filling long meridians

Use the [length notation and simultaneous estimate](strict-short-meridians-and-physical-contacts.md) on a hyperbolic link exterior $X$ in an integral homology sphere $Q$. Keep $R$ of size $r\ge1$ and restore a nonempty set $S$ of actual meridians with
$$
                   c_*=\min_{i\in S}(L_i-6)>0 .
$$
Let $M$ be the exterior of the retained link, hence hyperbolic by that estimate. Denote Thurston norms by $x_X,x_M$. Use actual meridian coordinates and the linking matrix $Z$ with zero diagonal. For an integral class $v$ on $M$ let $\widehat v$ be its pullback, given by zero extension. Put
$$
 \begin{split}
        e_i&=Z[i,R]v \quad(i\in S),\\
        \mathcal L_R(v)&=\sum_{j\in R}
                    \ell\big((Z[j,R]v)\mu_j-v_j\ell_j^0\big),\\
        H(v)&=6x_M(v)-\mathcal L_R(v)
                               -\sum_{i\in S}(L_i-6)|e_i|.
 \end{split}
$$
The lengths here use **the old horotori in $X$**, including for the surviving labels. The zero slope vector contributes zero.

## 1. Two norm comparisons

One has
$$
     0\le x_X(\widehat v)-x_M(v)-\sum_{i\in S}|e_i|
                 \le 2\left\lfloor\frac{H(v)}{2c_*}\right\rfloor ,
                  \qquad H(v)\ge0 .                                \tag{1}
$$
More precisely, start with a coherent minimizing surface for $v$ without null components, and minimize its number of transverse intersections with the restored cores by isotopy. With $n_i$ actual hits one has
$$
          n_i=|e_i|+2s_i,\quad s_i\ge0,\qquad
                     2\sum_{i\in S}(L_i-6)s_i\le H(v).              \tag{2}
$$

For the lower bound in (1), take a coherent minimizing surface for $\widehat v$ on $X$. Remove null components. Coherence here means essential circles all oriented alike on each boundary torus, obtainable by removing inessential circles and joining opposite adjacent orientations by annuli. At each omitted label the $|e_i|$ boundary curves are actual meridians. Cap them. Each component still has nonzero class on $M$, since the original component killed all the omitted meridians and had nonzero value on some retained meridian. Thus none becomes a disk or sphere by irreducibility and boundary incompressibility. The Euler calculation gives the lower bound.

Conversely each component of the minimizing surface on $M$ is incompressible by minimality and hyperbolicity. The same holds after puncturing at the minimized intersections. Indeed a compressing circle would bound a disk on the original component containing some punctures. The two disks bound a ball in $M$ and the rest of the component lies outside by incompressibility. In the disconnected case one can take the compressing disk disjoint from the other punctured components, by the usual innermost-circle argument on the original disjoint surfaces or by compressing their union. More explicitly, if a compressing disk for one meets the others, an innermost intersection essential on its punctured component already gives a compression of the union after eliminating inessential intersection circles by disk replacement. No other whole component is contained in the ball, since every component has essential boundary. Thus isotopy over the ball would decrease the total count.

The algebraic intersection with core $i$ is $e_i$ up to sign, giving the first part of (2). Applying the simultaneous length inequality to the punctured components gives
$$
            \mathcal L_R(v)+\sum_{i\in S}L_i n_i
                          \le6\left(x_M(v)+\sum_{i\in S}n_i\right).
$$
This proves (2). The punctured surface represents $\widehat v$, giving the upper bound in (1). If $H(v)<2c_*$ every minimized hit is coherent at its core and the lower norm bound is attained.

## 2. A finite test on the original cusps

For a pure planar fibration downstairs, one rim per retained torus, use $x_M(v)=r-2$ and $r\ge3$. A necessary condition even without an upstairs fibration is
$$
               \mathcal L_R(v)+\sum_{i\in S}(L_i-6)|Z[i,R]v|
                                       \le6(r-2).                   \tag{3}
$$
This is a finite lattice search. Indeed each retained longitude coefficient $-v_j$ is bounded by the area inequality
$$
                 |v_j|\le
             \frac{L_j}{A_j}\big(6(r-2)-(r-1)w\big)
$$
where $A_j$ is the area of that old horotorus and $w$ is a common waist lower bound. Every other retained label costs at least $w$ since the restrictions are primitive. One can check the primitive pairs, (3), and the old norm using (1), before testing the remaining classes on the actual restored exterior. Exact or certified one-sided bounds on the metric data suffice for exclusions. These are necessary tests.

## 3. A restriction on components of a short class upstairs

Let $f$ be any integral character of $X$ and take a coherent minimizing surface without null components. In each component count $q$ circles on tori where $f(\mu_j)\ne0$, and $h$ on the other tori with $L_j<6$. If the component is planar it must satisfy
$$
         (6-w)(q+h)\ \ge\
          12+\sum_{\substack{j:\, f(\mu_j)=0\\ L_j>6}}
                                   (L_j-6)n_j ,                     \tag{4}
$$
where $n_j$ counts its circles on $T_j$. Indeed every other circle at zero meridian value is a meridian of length at least six. Subtract the cusp sum from six times the number of circles and use the negative Euler characteristic bound. This applies to the unweighted components of the [incidence graph construction](https://github.com/Euricotalavan/atg-geometric-analysis/blob/a28809aadbafbb1712b2713240231a86bdd4072a/research/distinct-tori-for-weighted-surface-components.md). In particular one needs at least three circles on the indicated labels. With a single nonzero meridian the component meeting it once needs at least two strict short meridional contacts elsewhere.

## 4. A pure time that is only supplied after restoring

Suppose $X$ has a pure planar time $\phi$ on $b=r+|S|\ge4$ tori with positive meridian degrees $m$. Suppose $v=m_R$ is a pure planar time on $M$, with the retained degrees **unchanged**. Put
$$
                         D=\gcd_{i\in S}m_i>1 .
$$
For every $i\in S$ one has
$$
                              |e_i|\equiv\pm1\pmod D .               \tag{5}
$$
In fact $\widehat v\equiv\phi\bmod D$ is primitive and has nonzero restrictions. Its primitive kernel fillings on $X$ first restore $S$, then cap the planar fibers on $M$. The result is the sphere bundle $S^2\times S^1$ with Alexander polynomial one. Now use [the unit residue theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/250be80d97e5f7b91fcb2bbe2679a0eb94a93d26/research/normalized-alexander-congruence-after-capping.md) with unit $k=1$. The conclusion (5) requires no genus estimate upstairs.

Here is a further consequence for $D\ge5$. Suppose
$$
                6(r-2)-\mathcal L_R(v)
                         < \sum_{i\in S}(L_i-6)+2c_* .              \tag{6}
$$
Then every $|e_i|=1$, and the downstairs page in minimized position has exactly one physical hit per restored core. Indeed the length inequality bounds the weighted hit sum by the left side, so the total number above one per core is at most one. Equation (5) excludes two, and the parity in (2) finishes the assertion. In particular $\widehat v$ has norm exactly $b-2$ by (1).

Every integer time
$$
                  \phi+t\lambda,\qquad
          \lambda=(\widehat v-\phi)/D,\qquad 0\le t\le D-1           \tag{7}
$$
is therefore pure planar in the original open cone. To check this, $\phi+2\lambda$ has norm at least $b-2$ by [the congruence lower bound](https://github.com/Euricotalavan/atg-geometric-analysis/blob/cdc1c1c290198cc3dd5bb6fe108870cecce1feb5/research/integral-planes-of-pure-planar-times.md) modulo two. Convexity forces equality, so a maximizing linear functional there maximizes at both endpoints, including $\widehat v$. At $\phi$ it is the unique one. Hence the whole segment except possibly $\widehat v$ is in the open cone. The integer norms there force pure planar fibers.

Thus [the active-torus and locality tests](https://github.com/Euricotalavan/atg-geometric-analysis/blob/47a57e8d059574e8d25f139cb535deb5b4eec85e/research/long-planar-intervals-and-local-sublinks.md) apply with length $D-1\ge4$. In particular every retained label $j$ with $Z[j,S]m_S\ne0$ must have $m_j=1$. Also $c_i=(Zm)_i\equiv\pm1\bmod m_i$ on each restored label. For the latter use the unimodular equality at $i$ for the step in (7). Its determinant with $\phi_i$ has absolute value $|\lambda(\mu_i)|$ since the endpoint restriction has longitude value $\pm1$ and meridian value zero. Thus $\lambda(\mu_i)$ divides $\lambda(\ell_i^0)$ and the congruence follows. In the single-deletion case this forces **every nonzero linking neighbor to be a unit**.

One physical hit per restored core alone does not make the cores simultaneous sections of the fibration. The argument only claims fibering along (7), leaving the endpoint on the drilled exterior open.
