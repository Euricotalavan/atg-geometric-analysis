# Long planar intervals and local sublinks

Let $X$ be the exterior of a link in a closed oriented integral homology sphere $Q$ of Heegaard genus $G\ge2$. Use the [interval and ranges (1)](active-tori-in-a-long-planar-interval.md) with pure planar times $\phi+t\lambda$ for $0\le t\le D$ integral. Use actual meridians $\mu_i$ as homology basis and preferred longitudes $\ell_i$. Write
$$
        m_i=\phi(\mu_i)>0,\qquad v_i=\lambda(\mu_i),\qquad
        c=Zm,\qquad e=Zv,
$$
where $Z$ is the linking matrix with zero diagonal. Thus $c_i,e_i$ are the two longitude evaluations. Orient the page rims as $\rho_i=c_i\mu_i-m_i\ell_i$ up to a common sign.

Use $A$ for the active labels $(v_i,e_i)\ne(0,0)$, $T$ for their neutral complement, $r=|A|$ and $d_i=c_i v_i-m_i e_i$. Put
$$
 \begin{split}
  w&=\#\{i:v_i\ne0\},\qquad
  j_*=\max_{0\le t\le D,\ t\in\mathbb Z}\#\{i:m_i+t v_i=0\},\\
  \kappa&=\max\big\{\text{number of parts in a partition of }A
                         \text{ into nonempty zero-sum sets for }d\big\}.
 \end{split}
$$
In particular $j_*\le w$ and $1\le\kappa\le\min(\#\{d_i>0\},\#\{d_i<0\})$.

**Locality bounds.** Suppose the actual sublink on $S\subseteq T$ lies in a ball. Write $u=|T\setminus S|$. There is an explicitly computable rank $R$ with
$$
              G\le R+w-j_*+2u,\qquad
              R\le 2(\kappa-1),\qquad
              R\le\max(0,r-3).                                     \tag{1}
$$
Under the additional hypotheses that $Q$ is irreducible, simply connected and nonstandard, and $D\ge4$, one also has
$$
                              u+\kappa\ge4 .                         \tag{2}
$$
In particular if the signed values have no proper nonempty zero-sum subset, omitting fewer than three neutral labels cannot leave a local set in that case. These bounds impose conditions on a supplied interval. They do not force such an interval to exist.

## 1. Actual marking tests

By the active-torus theorem,
$$
                   |c_i v_i-m_i e_i|=\gcd(|v_i|,|e_i|).             \tag{3}
$$
This applies to both positive and negative longitude evaluations.

* At an active label with unchanged meridian value, one must have $m_i=1$.
* At a label with $m_i+t v_i=0$ for an integer time in the interval, primitivity gives $c_i+t e_i=\epsilon_i=\pm1$. Equation (3) gives $|v_i|=\gcd(|v_i|,|e_i|)$, so $v_i\mid e_i$ and
$$
                          c_i=\epsilon_i+m_i(e_i/v_i).
$$
  Thus $c_i\equiv\pm1\bmod m_i$. This does not require $|c_i|=1$.
* In particular for a single deletion $\phi-m_i E_i$ preserving all other meridian values, where $E_i$ is the coordinate at $i$, use the step $-E_i$. Every nonzero linking neighbor must have weight one, and $|c_i|=1$. Here one must have the interval in the stated ranges. If both times are pure with $m_i\ge3$, the interior points are pure by [the separation lemma](https://github.com/Euricotalavan/atg-geometric-analysis/blob/cdc1c1c290198cc3dd5bb6fe108870cecce1feb5/research/integral-planes-of-pure-planar-times.md) with the given sign, since the endpoints agree modulo $m_i$.

At a time killing a meridian the page slope there is exactly the actual meridian. Simultaneous disk caps at all such labels leave the other knots in the **same** $Q$, since the filling slopes are the original markings. A congruence by itself does not provide that fibration.

## 2. A nilpotent map from rim determinants

Cap $T$ at the common page slopes to obtain the pure planar bundle $Y$ on $A$. We use rational homology. Let
$$
               V=\{s\in\mathbb Q^A:\sum_i s_i=0\},\qquad
               \overline V=V/\mathbb Q d .
$$
Signs can be fixed by using the actual oriented rims throughout. For $f\in H^1(Y;\mathbb Q)$ put $s_i=f(\rho_i)$ and take a time-one class $\tau_i$ on each boundary torus. Set
$$
                   J(f)_i=d_i f(\tau_i)-\lambda(\tau_i)s_i .
$$
These values do not depend on the choice of $\tau_i$. They sum to zero by the boundary cup pairing. The rim map $f\mapsto s$ is onto $V$ with kernel $\mathbb Q\phi$, by the homology sequence of the pure planar bundle. Since $J(\phi)=d$ and $J(\lambda)=0$, this defines a linear map
$$
               N:\overline V\longrightarrow\overline V,\qquad
                            [s]\longmapsto [J(f)] .
$$
Let $R=\operatorname{rank}N=\operatorname{rank}J-1$. To compute $J$ before doing any surgery, take just the characters on $X$ vanishing on $\rho_i$ for $i\in T$. Retain the determinant rows for $i\in A$. Equivalently the rows on a meridian column $f$ are $v_i(Zf)_i-e_i f_i$ up to a common sign.

**Claim.** $N$ is nilpotent. If the reduction of the active-torus theorem ends in $k$ products, then $R\le 2(k-1)$.

On one terminal product take the common circle for all $\tau_i$. Then $J(f)$ is a multiple of $d$, proving $N=0$. Otherwise use the first neutral splitting, with label sets $A_1,A_2$ and restrictions $d^{(1)},d^{(2)}$ extended by zero. Both sets have sum zero for $d$, and both vectors are nonzero. In $\overline V$ put
$$
       H=\{[s]:\sum_{i\in A_1}s_i=0\},\qquad L=\mathbb Q[d^{(1)}].
$$
Then $H$ has codimension one, $L$ is a line in $H$, and
$$
                   N\overline V\subset H,\qquad NL=0.
$$
For the first assertion apply the boundary pairing on one side of the seam, where $\lambda$ has zero restriction on the seam. For the second use the character $\lambda$ on the first side and zero on the second, which glue.

The induced map on $H/L$ is the direct sum of the two child maps. Indeed the rim condition on $H$ is exactly vanishing on the seam rim, so both restrictions extend over the child caps. On each child one now takes its own quotient by $d^{(i)}$ for $i=1,2$, which is exactly the quotient by $L$ after already dividing by $d$. This proves nilpotence inductively and bounds the rank by the sum of the child ranks plus two. Thus $R\le2(k-1)\le2(\kappa-1)$. Nilpotence on the space of dimension $r-2$ proves the other rank estimate in (1).

## 3. Compare the closed manifolds

Let $M_T$ be obtained by capping $T$ at the common page slopes and filling $A$ by the actual meridians. Then
$$
                    b_1(M_T)\ge r-1-R-w .                           \tag{4}
$$
Indeed $H^1(Y)$ has dimension $r$, so $\ker J$ has dimension $r-1-R$. Its characters restrict on each active torus to multiples of $\lambda$ there. Thus they kill every unchanged meridian, and restoring the other $w$ meridians costs at most $w$ further dimensions. For $w=1$ this is equality. Every extending character then has zero determinant on all but possibly one torus, hence on all by the sum rule. The last meridian condition drops dimension one on $\ker J$ since $\lambda$ itself is in that kernel.

Now cap only $S$ at the common slopes and fill all other tori by their actual meridians, giving $M_S$. Changing $u$ fillings decreases the first Betti number by at most $u$, by the slope quotient of first homology. Since $S$ is local, $M_S=Q\#L_S$ for the closed comparison from the chosen ball. Thus
$$
                   g_H(M_S)\ge G+b_1(M_S)
                               \ge G+r-1-R-w-u .
$$
At a time attaining $j_*$ the caps on $S$ and on the $j_*$ zero meridians are genuine page caps. There remain $r+u-j_*$ tori. With at most one remaining, the closed result has genus at most one by the sphere or disk bundle model, impossible here. Otherwise the [two-product bound](https://github.com/Euricotalavan/atg-geometric-analysis/blob/78bb82a587e53fbebdd5285b502c9249c266a630/research/free-directions-after-partial-page-caps.md) gives $g_H(M_S)\le r+u-j_*-1$. This proves (1).

For example, if $w=j_*$ the bound for the full neutral set would require $G\le R$. Even without a zero meridian, $w=1$ and no proper cancellation in $d$ already exclude locality of the full neutral set for $G\ge2$.

## 4. Counting neutral branches of a hyperbolic piece

Assume the hypotheses of (2). Cap just $S$ at the common slopes. The resulting pure planar bundle $Y_S$ must have a pseudo-Anosov JSJ piece. In fact, if it were a union of products, filling the other tori by the actual meridians would give a closed graph manifold in Waldhausen's original sense, including possibly compressible gluing tori. This is impossible for $Q\#L_S$. We use [the graph reduction and recognition argument, §§1–2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/6f2566e83ae1171feee736886f93240e01410706/research/poincare-r03-seat3-R838-the-actual-three-core-exterior-of-a-nonstandard-source-cannot-be-a-graph-manifold-and-has-a-genuine-hyperbolic-jsj-bank.md). Waldhausen's reduction into reduced graph, lens and sphere-product summands and prime uniqueness apply unchanged with the arbitrary other summand $L_S$. The nonstandard simply connected irreducible prime $Q$ could not occur. The annulus bundle case is included in the graph case.

Consider such a pseudo-Anosov piece. Write $a,h$ for its numbers of active and neutral tori respectively, counting its JSJ seams as well as its physical labels. If $a=0$, then $h\ge4$ by the page complexity of a pure pseudo-Anosov sphere map. If $a>0$, the restricted interval and the [long shear estimate](https://github.com/Euricotalavan/atg-geometric-analysis/blob/cdc1c1c290198cc3dd5bb6fe108870cecce1feb5/research/no-pants-in-a-long-planar-shear.md) give
$$
                    h\ge4+D\lceil a/4\rceil-a\ge4 .
$$
Each physical neutral torus comes from one of the $u$ remaining neutral labels. Each neutral seam leads out into a different branch of the JSJ tree. A branch either contains a remaining neutral label or contains a nonempty subset of active labels of signed sum zero. The latter sum follows by applying $\lambda$ to the boundary of the page on that side, since the seam is neutral. The labels used for different branches are disjoint. Any active labels left over after taking these zero-sum groups have sum zero too. Hence $h\le u+\kappa$. This proves (2).

In the equality case $u+\kappa=4$, every pseudo-Anosov piece has exactly four tori and $\lambda$ vanishes on it. Indeed a piece with an active end leaves an active label outside all the counted neutral branches, since an active seam has nonzero rim evaluation equal up to sign to the sum on its far side. This would give one more part in the partition. When all ends are neutral the rim generators and any peripheral time-one element show the character on that piece is zero.
