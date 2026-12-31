# Weighted pair counts with a binary rank constraint

This is the counting lemma for [the clasp bound](a-quadratic-clasp-bound-at-two-excess-rims.md). On $m$ vertices give each unordered pair a nonnegative integer $n_{ij}$. Call a pair of value zero a zero pair, and let $D_1$ consist of the pairs of value one. Write
$$
            W=\sum_{i<j}(2-n_{ij}),\qquad T(m)=\lfloor m^2/3\rfloor .
$$
Let $M$ be an $m$ by $m$ binary matrix, not necessarily symmetric, of rank $r$ over $\mathbb F_2$. We allow one optional auxiliary vertex. Use the following assumptions.

1. $D_1$ has no complete graph on four vertices. An auxiliary vertex lies in no triangle of $D_1$ and belongs to no zero pair.
2. For a zero pair $i,j$ and any third vertex $x$, we have $n_{ix}+n_{jx}\ge3$. If equality holds and $x$ is not auxiliary the two values must be $0,3$ in some order.
3. A vertex $i$ of a triangle of $D_1$ has $M_{ii}=0$ and $M_{ij}=n_{ij}\bmod 2$ for $j\ne i$. For either endpoint $i$ of the pair of value three in a triple with values $0,0,3$, the same row formula holds with $M_{ii}=1$.

**Lemma.** We have
$$
                          r\le 6+2(T(m)-W).                              \tag{1}
$$
If $m\ge4$ and $r\ge m-1$, we also have
$$
             W\le T(m)-\begin{cases}0&m=4,\\1&m\ge5.\end{cases}         \tag{2}
$$

## 1. The rank estimate

Deleting the two ends of a zero pair costs at most $2+(m-2)=m$ in $W$, by assumption 2. Without a zero pair, $W\le |E(D_1)|\le T(m)$ by Turán's theorem. Thus an upper bound $f$ is given by $f(0)=f(1)=0$ and
$$
             f(m)=\max\{T(m),m+f(m-2)\}.
$$
For $m=2,\dots,8$ this gives $2,3,6,8,12,16,21$, respectively. For $m\ge9$,
$$
                T(m)-T(m-2)-m\ge2
$$
by the three residue classes. In particular $f(m)=T(m)$ for all $m\ge5$.

Prove (1) by induction on $m$. The displayed small bounds and $r\le m$ suffice up to $m=6$. With a zero pair, for $m=7,8$ use $W\le m+f(m-2)\le T(m)-1$. For $m\ge9$ delete the pair. The rank drops by at most four on deleting two rows and two columns. The displayed difference of at least two pays for this drop.

Assume now $m\ge7$ with no zero pair. Put $d=T(m)-T(m-1)=\lfloor 2m/3\rfloor$. Deleting a vertex of degree at most $d-1$ in $D_1$ costs at most $d-1$ in $W$ and at most two in rank, so again induction applies. All hypotheses pass to induced submatrices.

It remains to consider minimum degree at least $d$. Every vertex belongs to a triangle since $d>m/2$. Pick a triangle maximizing the sum of its three degrees, and let $q$ be $2m$ minus that sum. Each vertex has at most two neighbors on the triangle. Thus
$$
                         0\le q\le 2m-3d\le2 .
$$
Delete the $e\le q$ vertices having fewer than two such neighbors. The other vertices split into three independent sets according to the unique triangle vertex they miss, counting each triangle vertex as missing itself. Indeed an edge within one class completes a four-clique with the other two triangle vertices.

Put $D=T(m)-|E(D_1)|$. The number of missing cross pairs among the three classes is at most $D+2-e$ when $e>0$, and at most $D$ when $e=0$. To check this, every vertex has degree at most $2m-q-2d$, by taking a triangle containing it and using maximality. If $e=1$ this is at most $d+1$, so deleting it costs at most one more edge than $T(m)-T(m-1)$. If $e=2$, then $q=2$, $m\equiv1\bmod3$ and every degree is $d$. Deleting the two costs at most $2d=T(m)-T(m-2)$. The complete tripartite graph on what remains has at most $T(m-e)$ edges. This proves the estimate.

Over $\mathbb F_2$ the adjacency matrix of a complete tripartite graph has rank at most two, since the three possible rows sum to zero. Each missing cross pair changes rank by at most two. Each additional parity change for a pair of value at least three costs at least one in $|E(D_1)|-W$. The diagonal is zero by assumption 3. Restoring the $e$ deleted rows and columns costs at most $2e$ in rank. The resulting bound is at most
$$
                2+2(D+2)+2(|E(D_1)|-W)=6+2(T(m)-W),
$$
as claimed.

## 2. The small equality cases

Suppose $m\ge4$ and $r\ge m-1$. Without zero pairs, equality $W=T(m)$ requires a balanced complete tripartite graph, by the equality case of Turán's theorem, with every remaining pair of value two. Every vertex lies in a triangle. Assumption 3 gives rank at most two, a contradiction.

With a zero pair and $m\ge7$ we have already shown $W\le T(m)-1$. We examine $m=4,5,6$ under the assumption $W=f(m)$. Every deletion of a zero pair $i,j$ must then cost exactly $m$ and leave value $f(m-2)$. In particular for every ordinary $x$ outside the pair, exactly one of $n_{ix},n_{jx}$ is zero and the other is three.

If there is no auxiliary vertex this describes the entire array. The zero pairs form a complete bipartite graph, with value three on every pair within either part. Explicitly, put $i$ and the zero neighbors of $j$ together, and $j$ and the zero neighbors of $i$ together. For any other zero neighbor $x$ of $j$, apply the same deletion rule to $j,x$ to see that $x$ has the same zero neighbors as $i$. The symmetric argument gives the other side. The two class sizes must be $2,2$ for $m=4$, $2,3$ for $m=5$, or $3,3$ for $m=6$, by the sum $W=f(m)$. Assumption 3 makes the two diagonal blocks all ones with zero off the blocks. This has rank two.

For $m=4$ a maximizing array with a zero pair cannot have an auxiliary vertex. Indeed the remaining two must form a zero pair. For $m=6$ the same conclusion follows by the just proved four-vertex case, using only the description of the maximizing arrays before applying the rank bound.

For $m=5$ with an auxiliary vertex $a$, the three remaining vertices after deleting $i,j$ consist of $a$ and two ordinary vertices $x,y$. They have $W=3$ on those three pairs. In the absence of a zero pair this would be a triangle of $D_1$ through $a$. Thus $x,y$ form a zero pair. On the four ordinary vertices we have two classes of size two with internal values three and cross values zero by the deletion rule. Assumption 3 gives two all-ones blocks there. For every cross pair, its two values to $a$ sum to three, so within each class the values to $a$ agree. Therefore the two ordinary rows in each class still coincide including the auxiliary column. This gives rank at most three. All cases contradict $r\ge m-1$. This proves (2).

A [short enumeration](check_weighted_pair_counts.py) separately checks the exceptional maximizing arrays with zero pairs. Fixing the zero pair and the position of the optional auxiliary vertex gives 14,952 labelled arrays to test. Of these, 18 satisfy the pair and triangle rules with compatible forced rows. All 18 have rank bounded as above. The general rank argument uses no enumeration.
