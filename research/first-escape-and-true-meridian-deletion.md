# First escape and true meridian deletion

Let $X$ be a pure pseudo-Anosov planar bundle with time $\phi$ and one page rim on each of $b=n+2\ge4$ boundary tori. Let $\eta$ be a primitive integral character **supported on exactly two tori**. It vanishes on both directions of every other torus. Normalize its angular sign as below. Write $x$ for the Thurston norm.

**Result.** For $x(\eta)=2$, an adapted pair of disk braids exists by the [genus-one cut theorem](genus-one-cuts-and-two-disk-braids.md). In the resulting basis, take one word $r$ enclosing a specified set of punctures. Follow its freely reduced images under the lifted return. The first time it uses a letter strictly to the right of its original cell is **exactly** the positive endpoint $p$ for the shear $\phi-s\eta$. One has $1\le p\le n-1$. The other endpoint is obtained in the same way from the reversed factors as specified in §4. This gives an exact test of true meridian deletion in these directions from words. It does not require the full norm polytope or a search for a steeper annulus.

We prove the algebraic test first, including a finite test with several possible letters at the upper level. See [ordered pair twists](ordered-pair-twists-and-exact-shear-endpoints.md) for sharp examples.

## 1. The cover and its heights

The two supported tori have opposite unit rim evaluations. Indeed the page rims generate $\ker\phi$ on integral first homology with their sum as sole relation, and there is an element of time one killed by $\eta$ on a spare torus. This proves the assertion by primitivity. Temporarily cap the $n$ other rims at their page slopes. One obtains a thickened torus, the mapping torus of an annulus. The other $n$ labels are section strands of time one and angular degree zero, taking angle to represent $\eta$. See [the annular description, §1](https://github.com/Euricotalavan/atg-geometric-analysis/blob/1585d72234f39906ea4bf69e0c87271dbc321694/research/annular-shears-and-same-source-page-deletion.md).

View the page as an annulus with $n$ punctures, retaining collars when needed. Its infinite cyclic cover in the angular direction is a strip. Choose based meridians of the puncture lifts in one cell cut off by neighboring lifts of an arc between the two ends. Use one side of the strip for basing. Translate this choice in both directions. With $K=\ker(\phi,\eta)$ in $\Gamma=\pi_1 X$, this gives
$$
        K=\mathop{*}_{j\in\mathbb Z} K_j,\qquad
        K_j=\langle x_{1,j},\ldots,x_{n,j}\rangle,\qquad
        U_j=\mathop{*}_{l\le j} K_l .                                  \tag{1}
$$
Each $K_j$ is free of rank $n$. This is the fundamental group of the strip with its punctures removed, by exhaustion. Write $U=U_0$.

Choose commuting elements $D,T$ on the basing end with $(\phi,\eta)$ values $(0,1),(1,0)$, respectively. They exist by the unit rim evaluation. They split the map onto $\mathbb Z^2$. Use the conventions
$$
       \tau(w)=D wD^{-1},\quad \tau(x_{i,j})=x_{i,j+1},\qquad
                          F(w)=T^{-1}wT .
$$
Thus $F$ is the return on the strip, with the time path chosen to have zero angular degree. It commutes with $\tau$. For $s\ge1$ integral put
$$
     \psi_s=\phi-s\eta,\qquad
     g_s=\tau^{-1}F^s,\qquad
              g_s(w)=(DT^s)^{-1}w(DT^s).
$$
Here $D$ has $\psi_s$-degree $-s$, $T$ has degree one and $DT^s$ has degree zero. In particular $\ker\psi_s=K\rtimes\langle DT^s\rangle$.

## 2. A finite test for a nonincreasing return

Suppose $g=g_s$ satisfies $g(U)\subseteq U$. It suffices to check the $n$ generators of $K_0$ by translation. Then
$$
        \psi_s\text{ fibers}\quad\Longleftrightarrow\quad
                          g^n(U)\subseteq U_{-1}.                      \tag{2}
$$
Membership in $U_j$ always refers to the **freely reduced** word. One may also change the cell number of each generator orbit by a separate integer before applying this result. The adjusted generators still give (1). Failure to find such a nonincreasing basis has no negative implication.

First suppose $\ker\psi_s$ is finitely generated. Adjoin $DT^s$ to a finite generating set and remove its powers from the other generators. The resulting finite subset of $K$ generates $K$ under all iterates of $g$, positive and negative. By simultaneous translation, which commutes with $g$, we may assume the subset lies in $U_{-1}$. Thus
$$
                         K=\bigcup_{m\ge0}g^{-m}(U_{-1}).               \tag{3}
$$
Here the subgroups are nested because $g(U_{-1})\subseteq U_{-1}$.

Conversely, whenever some positive power $g^a$ takes $U$ into $U_{-1}$, the character fibers. This direction works **without** the one-step nonincrease hypothesis. By translation any word of $K$ eventually enters $U$ under multiples of $a$. The Cayley subgraph of $\Gamma$ at $\psi_s\ge0$ is connected. Use generators of $K_0$, $D,T,DT^s$. Any word in $U$ can be spelled staying at nonnegative height, using $D^{-l}x_{i,0}D^l$ for $x_{i,-l}$, $l\ge0$. Any word of $K$ is conjugate to such a word by a power of the height-zero generator. An arbitrary element of nonnegative degree can be written as a word in $K$, a power of $DT^s$, and finally a nonnegative power of $T$. This proves the connectivity. By the Bieri–Neumann–Strebel theorem for compact orientable irreducible three-manifolds the primitive character fibers, as in the [height test, §2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/95a3024eed748ee33052c67b3e460caed802209c/research/actual-sublinks-by-height-elimination.md). Here irreducibility holds already on $X$.

For the exponent in (2), set $V_m=U\cap g^{-m}(U_{-1})$. These are nested free factors of $U$ containing $V_0=U_{-1}$. Indeed the intersection of a subgroup with a free factor is a free factor of the subgroup, by the Kurosh subgroup theorem. Each strict inclusion consumes at least one of the $n$ available ranks. To justify this also for infinite rank, refine a finite chain of inclusions into free product decompositions, ending with $U$. After killing the normal closure of $U_{-1}$ in $U$ one obtains a free group of rank $n$, with a nontrivial free factor for each strict step. Since $V_{m+1}=U\cap g^{-1}(V_m)$, one stationary step makes the sequence constant. Thus (3) implies $V_n=U$, proving (2).

## 3. First escape through one word

Suppose there is a primitive free generator $r$ in some basis of $K_0$ with
$$
                         F(U)\ \subseteq\ U*\langle \tau r\rangle.     \tag{4}
$$
To check it, write each image of a level-zero letter with the upper cell in a basis containing $\tau r$. All its upper syllables must be powers of this same word. There is no restriction on the lower syllables.

Define the first escape
$$
                     d=\min\{l\ge1:F^l(r)\notin U\}.
$$
Then $d$ exists. For every positive integer $s$,
$$
                            \psi_s\text{ fibers}\quad
                                   \Longleftrightarrow\quad s<d.        \tag{5}
$$

Indeed $F^j(U)$ lies in the subgroup generated by $U$ and $\tau r,\tau F(r),\ldots,\tau F^{j-1}(r)$, by induction from (4). So $F^j(U)\subseteq U_1$ through $j=d$, or for all $j$ if escape never occurs. In the latter case $g_s^2(U)\subseteq U_{-1}$ for every $s$. In the former case $F^{ds}(U)\subseteq U_s$ by translation, and hence $g_s^d(U)\subseteq U_{s-d}$, proving fibering for $s<d$.

All fibers along the line must have norm $n$. Cap the spare rims in the thickened torus description to obtain an annulus fiber. The end restrictions stay primitive. See [the interval calculation, §3](https://github.com/Euricotalavan/atg-geometric-analysis/blob/55cca2984eaa58ed0db44e2e4ecacf2643b8ac47/research/recognizing-two-torus-support-by-punctured-annuli.md) for the same argument with rational parameters. In particular unbounded success is impossible since $x(\eta)>0$.

At the first escape $g_d(U)\subseteq U$. Moreover $F^{d-1}(r)\in U$, so (4) gives
$$
              g_d(r)\in (U_{-1}*\langle r\rangle)\setminus U_{-1}.
$$
Every positive iterate of $r$ under $g_d$ still lies in this difference. For the elementary free group point, write $B=U_{-1}$ and $v=g_d(r)$. Any $v\in(B*\langle r\rangle)\setminus B$ freely adjoins to $B$. To see it, take a finite subset of a basis of $B$ containing all letters needed in $v$ and the word being tested. It generates a group $B'$ which is a free factor of $\langle B',v\rangle$ by Kurosh. The rank increases by exactly one, so $v$ with those basis letters freely generates by Hopficity in finite rank. Apply this to the injective images of lower syllables under $g_d$, all lying in $B$. A reduced word involving $r$ cannot map into $B$. This proves persistence and contradicts (2) for $s=d$.

Finally a larger fibered parameter would put $d$ strictly inside the original fibered interval. Indeed the normalized line has constant norm between the old and proposed fibers, since the linear piece at the old fiber has zero slope there as shown by the annulus argument at small parameters of either sign. An open segment from the relative interior of a face to any point in that face stays in its relative interior. This proves (5).

## 4. Both endpoints and the actual markings

Now suppose $x(\eta)=2$. By the [genus-one cut theorem](genus-one-cuts-and-two-disk-braids.md) one can orient the angular coordinate and take a disk braid factorization $F=G H$ giving (4). In these conventions $H$ is applied first. Use $G H$ to compute $p=d$, and $G^{-1}H^{-1}$ to compute $q$ by the same first escape with the same $r$. Indeed $F^{-1}=H^{-1}G^{-1}$ is conjugate to $G^{-1}H^{-1}$ by $G^{-1}$. This preserves the angular deck generator, and the latter product has the same geometric form. Reversing time changes $\phi$ to $-\phi$. Thus the other computation tests $\phi+s\eta$ up to overall sign.

By [the norm-two interval formula, §3](https://github.com/Euricotalavan/atg-geometric-analysis/blob/55cca2984eaa58ed0db44e2e4ecacf2643b8ac47/research/recognizing-two-torus-support-by-punctured-annuli.md) both endpoints are integers with sum at most $n$. Hence the first failing integers just computed are the exact endpoints.
$$
      \phi-s\eta\text{ lies in the open cone}
                 \quad\Longleftrightarrow\quad -q<s<p,\qquad
             1\le p,q,\quad p+q\le n.                                 \tag{6}
$$
If the desired angular orientation is reversed, interchange the two answers.

For actual meridians of degrees $m_i>0$ let $\eta(\mu_i)=1$ at a supported end. Then the first escape test needs only $m_i$ steps to decide deletion there. If $F^j(r)\in U$ through $j=m_i$, the fibration $\phi-m_i\eta$ caps there at the **actual meridian**. Cap the other supported end too if it also has zero degree. All other meridians are retained and all other knots remain the actual ones, with degrees made positive by orientation. The annulus argument shows one rim on each surviving torus and planarity, so both the rim count and the penalty (rim count plus number without disks, then rim count) decrease. Conversely an escape by step $m_i$ forbids this shear. For a positive integral cancellation the unit condition on $\eta(\mu_i)$ is forced by primitivity of the slope in the basis $(\phi_i,\eta_i)$.

In particular suppose the signed linking graph of a link in an integral homology sphere has a leaf $i$ with sole neighbor $j$. Its coordinate character $e_i$ is supported on these two tori, and $|z_{ij}|=m_j=1$ follows from the unit rim evaluations, where $z_{ij}$ is the signed linking number. If $x(e_i)=2$, (6) therefore gives a complete word test for removing $i$ by this shear, **even if $i$ has no disk**. An eligible minimum must have first escape by time $m_i$ in the required orientation. With $m_i=1$ a single reduced word must already involve the next cell.

Failure concerns the specified shear. A different character on the actual restored exterior can still require a separate test. The free group test (2) remains valid independently of the genus-one geometry whenever its one-step containment is supplied.
