# Nonlocal pairs above a nonunit principal determinant

Use [the principal block setup](basis-counts-for-local-extensions-of-a-principal-block.md) with $r=2$, so $|R|=s-2$ and the remaining label set $P$ has size $p=G+3$. Here $Q$ is irreducible and simply connected of genus $G\ge3$. Keep arbitrary positive weights. No individual disks are assumed.

Draw a graph $D$ on $P$ with edge $ij$ when $R\cup\{i,j\}$ is local. Write $N=\binom p2-|E(D)|$ and $a=\det A[R,R]$.

**Theorem.** The following bounds supplement [the unrestricted estimate $N\ge p-1$](https://github.com/Euricotalavan/atg-geometric-analysis/blob/4e342ce3226376ed5e987e3e26a6911cca1c6638/research/nonlocal-extension-bounds-without-a-weight-restriction.md).

* If $a$ is even, including zero, then
$$
                     N\ge\binom p2-\left\lfloor\frac{(p-1)^2}3\right\rfloor.          \tag{1}
$$
  If the binary nullity of $A[R,R]$ is at least two, one can replace $p-1$ by $p-2$ on the right.
* If $|a|>1$, including even values, then
$$
                                  N\ge 2p-4.                            \tag{2}
$$
  Equality in (2) requires a single heavy label in $P$. Its only nonzero linking neighbor in the full diagram is a unit $y$ with linking number of absolute value one. These two vertices form an isolated edge in $D$ and the other $p-2$ vertices span a complete graph.

A heavy label means $m_i>1$. The singular case uses the binary test, while the nonsingular case also uses the Euler identity.

## 1. Heavy labels and the available partners

Assume throughout that $|a|\ne1$. Write $H$ for the heavy labels in $P$, with $h=|H|$. If $h=0$, $D$ is a matching by [isolation](https://github.com/Euricotalavan/atg-geometric-analysis/blob/4e342ce3226376ed5e987e3e26a6911cca1c6638/research/isolation-of-a-saturated-local-set-with-unit-complement.md). If any heavy label in $P$ links $R$ nontrivially, every edge of $D$ contains that label by [the old linking theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0cd74ec29b62740ce0ae69b1d6deeedb27751940/research/old-linking-numbers-at-a-saturated-local-capping.md). In either case there are at most $p-1$ edges. This gives both estimates, even the stronger binary one since $p\ge6$, and excludes equality in (2).

Thus take $h\ge1$ and assume all links from $H$ to $R$ vanish. No pair inside $H$ is an edge of $D$, because its selected determinant is a multiple of $a$. If two labels of $H$ have nonzero mutual linking, both are isolated in $D$. Indeed each could only partner with the other by the old linking theorem. In this case $D$ has at most $\binom{p-2}2$ edges, and for even $a$ the three-coloring gives at most $\lfloor(p-2)^2/3\rfloor$ by restricting to the remaining vertices.

We may therefore assume that $H$ has no internal links. Let $Y\subset P-H$ be the set of nonzero linking neighbors of $H$ and put $X=P-(H\cup Y)$. Every heavy has a neighbor by connectivity, so $Y$ is nonempty. Each member of $Y$ has at most one partner in $D$, namely the heavy label to which it links. If it links two heavies it is isolated.

## 2. An even fixed determinant

Every induced subgraph on $l$ vertices has at most $\lfloor l^2/3\rfloor$ edges by [the binary test](basis-counts-for-local-extensions-of-a-principal-block.md). For binary nullity two the vector of each heavy is zero since the label has no links to $R$. Thus all heavies and their neighbors in $Y$ are isolated. Nullity greater than two permits no edges. This proves the stronger assertion.

For the remaining case, an isolated vertex already gives (1). If there are at least two vertices in $Y$, remove two of them to get
$$
               |E(D)|\le 2+\left\lfloor\frac{(p-2)^2}3\right\rfloor
                         \le \left\lfloor\frac{(p-1)^2}3\right\rfloor.
$$
Otherwise the only case without an isolated vertex has exactly one heavy and one neighbor. An edge at this heavy leaves only units outside the selected set, so it is an isolated edge by isolation. Removing its two ends gives the same bound.

## 3. An independent set when $|a|>1$

Assume $|a|>1$. Define
$$
                    I=\{i\in X:\text{some }h'\in H
                                          \text{ has }h'i\in E(D)\}.
$$
Then **$I$ is independent in $D$**.

Let $C=A[R,R]$, $u_k=1/m_k$, and let $\mathcal L$ be the relative Euler row with sign chosen so $\mathcal L(m)=b-2$. On $P$ use the Schur complement and the adjusted Euler row
$$
             M=A[P,P]-A[P,R]C^{-1}A[R,P],\qquad
             F=\mathcal L_P-(\mathcal L_R-u_R)C^{-1}A[R,P].
$$
For any edge $ij$ and a column $x$ supported on $i,j$, extend by $z_P=x$, $z_R=-C^{-1}A[R,P]x$. This kills all rim evaluations at $R$. If also $(Mx)_i=0$, [the relative Euler equality](atg_r832_equality_in_the_actual_local_branch_page_cap_budget_forces_a_precise_relative_euler_covector_identity_on_its_supported_character.md) gives
$$
                               F x = u_i x_i .                          \tag{3}
$$
For a nonzero column, take its primitive integral direction. The selected block is unimodular, so with all but one selected evaluations zero, the last has absolute value one. Thus the divisor is one and the Euler equality applies with $s-1$ vanishing selected rims. Scale back over the rationals. This is also [the saturated character calculation, §1](https://github.com/Euricotalavan/atg-geometric-analysis/blob/99bd5862efd818efb09748020328cf9ee68706c4/research/nonlocal-extensions-at-the-planar-genus-bound.md).

For $i\in I$ take its heavy partner $h'$. There is no linking between $h'$ and $Ri$, and $c_{h'}$ is a unit up to sign by the selected determinant. Thus $|\det A[Ri,Ri]|=1$, writing $Ri=R\cup\{i\}$. Formula (3) with the heavy row killed and $x$ supported on $i$ gives $F_i=0$.

If two members $i,j$ of $I$ were partners, $F_i=F_j=0$. Then every column on this pair killing the $i$ row would have $x_i=0$ by (3). Thus $M_{ij}=0$, and likewise $M_{ji}=0$. The selected determinant would have absolute value
$$
                 \left|\frac{\det A[Ri,Ri]\det A[Rj,Rj]}a\right|
                       =1/|a|,
$$
a contradiction.

## 4. Counting for the nonsingular case

For $h=1$, an edge at the heavy is isolated by the same unit-complement argument as in §2. Thus $D$ has at most $1+\binom{p-2}2$ edges. If the heavy has no edge, it and all of $Y$ are isolated. Equality in (2) requires an isolated edge with the remaining clique. Every linking neighbor of the heavy must be its partner, since any other such neighbor could not lie in the clique. The heavy row off its diagonal now has only this neighbor $y$. Deleting $y$ from the full page matrix gives a minor of absolute value $m_y=1$ by [the cofactor identity](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0cd74ec29b62740ce0ae69b1d6deeedb27751940/research/old-linking-numbers-at-a-saturated-local-capping.md), so $|c_{h'}|=|z_{h'y}|=1$ for this heavy $h'$.

Take $h\ge2$. If $|Y|\ge2$, at least $2p-5$ pairs are missing at any two of its vertices. A pair inside $H$ gives one more. Equality would require $h=2$ and all other pairs avoiding the chosen two vertices and outside $H\times H$ present. The $p-4\ge2$ other unit vertices would then each partner with both heavies and also with one another. They would belong to $I$ by the degree bound on $Y$, contradicting §3.

If $|Y|=1$, that one vertex is isolated. Write $x=|X|$, $i=|I|$, so $p=1+h+x$. Additional missing pairs occur within $H$, from $H$ to $X-I$, and within $I$. Hence
$$
 \begin{aligned}
 N-(2p-4)
 &\ge (p-1)+\binom h2+h(x-i)+\binom i2-(2p-4)\\
 &=\frac{(h-1)(h-2)}2+\frac{(i-1)(i-2)}2+(h-1)(x-i).
 \end{aligned}
$$
All terms are nonnegative. Equality would force $h=2$ and $x=i\le2$, incompatible with $p\ge6$. This proves (2) with its equality restriction.
