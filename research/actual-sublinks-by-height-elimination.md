# Actual sublinks by height elimination

Let $K$ be a link in a closed oriented integral homology sphere $Q$. Keep a set $C$ of $t\ge3$ labels and write $M$ for the exterior of that **actual sublink**. Thus when starting from a larger exterior, impose the original meridians of all omitted components, with their full words. Assume $M$ is irreducible.

This hypothesis is automatic in the following application. Take a pseudo-Anosov suspension on the larger exterior. Put $E=\{i:\Delta(\mu_i,D_i)\le1\}$ where $\mu_i$ is the actual meridian and $D_i$ the entire stable degeneracy locus, counting parallel circles. If $C\supseteq E$, all restored slopes meet the total track at least twice. Blowing down at those ends gives a pseudo-Anosov flow on the remaining open exterior. Equivalently use the local models at the restored cores and keep the remaining cusps open. Apply [Boyer, Hu and Lecuire, §3.1 and Lemma 3.1](https://arxiv.org/pdf/2306.10357#page=10). The argument below also allows other choices of $C$ when irreducibility is known separately.

We specify the dependency on the flow result. Only part (1) of that lemma is needed, whose [proof on page 13](https://arxiv.org/pdf/2306.10357#page=13) starts by completing all remaining tori at high intersection. One can equally do this on the original exterior, keeping the actual meridians on the omitted labels. The closed filling has a pseudo-Anosov flow by the blowdown construction of Fried, with all the cores periodic. Its universal cover is a line bundle over the orbit plane by [Fenley and Mosher, Proposition 4.1 and proof](https://arxiv.org/pdf/math/9507216#page=27), using essential laminations. An embedded locally flat sphere in the open exterior lifts to a sphere in this $\mathbb R^3$, bounding a compact ball by ordinary Schoenflies. The ball misses all lifts of the cores over $C$ since these are proper lines avoiding its boundary. Distinct translates of the ball are disjoint. Their boundary spheres are disjoint, no nonidentity deck transformation preserves a lift of the sphere, and strict nesting is impossible by proper discontinuity under iteration. Thus the ball descends in the open exterior. This proves precisely the needed irreducibility without an orbifold uniformization or recognizing a simply connected closed manifold.

We give a finite word certificate for a connected planar fibration of $M$ with **one rim at each torus**. It uses just one end of the height ordering. It needs neither a prior choice of a fibered cone nor a proposed surface. In particular it can detect new fibrations after filling. See [a signed path family](signed-path-examples-of-sublink-descent.md) and a [separate criterion for the original cone](return-cones-after-restoring-meridians.md).

## 1. Test on words

Use any finite presentation of $\pi_1 M$ with generators $g_1,\ldots,g_m$ and take a primitive integral character $\psi$. Invert generators as needed so $w_j=\psi(g_j)\ge0$. Zero weights are allowed. Use a finite list of relators. Proved trivial words can be added, with proofs for example by products of conjugates of defining relators.

Read each word cyclically with height increments $w_j$ on $g_j$ and $-w_j$ on its inverse. Its width $h$ is maximum minus minimum height. Count as **top occurrences** precisely the letter occurrences incident to the maximum. A horizontal edge there counts once, even though both ends are at the maximum. Do not combine separate occurrences of opposite signs.

* Begin by marking a single generator of positive weight, the anchor.
* One may mark $g_j$ using a word if the top occurrences on unmarked generators consist of exactly one occurrence of $g_j^{\pm1}$. Record that word and its width $h_j$.
* Succeed if all generators are marked. For a fixed anchor the existence of such an order can be tested greedily, since marking one generator cannot take away an available move on a different one. Width costs can depend on choices.

**Theorem.** Success implies that $\psi$ fibers $M$. If $r$ is the rank of its fiber group then
$$
                 t-1\ \le\ r\ \le\
                 1+\sum_{j\ne\mathrm{anchor}}h_j-\sum_{j=1}^m w_j.     \tag{1}
$$
In particular if the right side is at most $t-1$, the page is planar and each torus has exactly one rim. In this case the $m-1$ selected words **alone** already present the whole group on the given generators.

A larger upper bound need not be decisive. After any successful order the [finite strip calculation](finite-strips-for-the-fiber-rank.md) gives $r$ exactly. For a presentation with just $m-1$ defining rows used for elimination, a useful special case occurs when they also admit elimination at the bottom. Then the right side of (1) is exact.

## 2. Why one end suffices

In the Cayley graph consider a path with endpoints of height at most zero. If its maximum is positive, use translates of the chosen words at that maximum, in **reverse** marking order. Each occurrence of the last marked generator at the maximum can be replaced by the complementary path around the corresponding relation. This replacement visits no higher level and at the maximum involves only earlier generators. Repeat for all generators except the anchor. At any vertex at that maximum there is now just its unique incoming anchor edge available. Every visit is a backtrack and can be removed. Iterating gives a path in the nonpositive half space.

Thus $-\psi$ is in the Bieri–Neumann–Strebel invariant. By their 3-manifold theorem (Theorem E, also [Dunfield, Theorem 1.6](https://arxiv.org/pdf/math/9908050#page=4)) this primitive ray fibers since $M$ is compact, orientable and irreducible. Reverse the circle orientation to use $\psi$. This is the step specific to a 3-manifold group. Alternatively, when the same test works at both ends, pushing paths into a fixed finite strip directly gives finite generation of the kernel and one can apply Stallings' fibration theorem.

Conversely, for a fibered $\psi$ one may keep **any fixed finite generating set** and achieve success by adding finitely many true words. In the Cayley graph the subgraph of strictly negative heights is connected, by the same invariant and translation by height minus one. At the identity join the lower endpoints of any two incoming positive-weight edges by a path there. This gives a true word with just those two top letters. For a horizontal $g_j$ at height zero, join the lower endpoints of the anchor edges at its two ends instead. Only the anchor and the single horizontal letter occur at the top. These finitely many words suffice. Their widths are not prescribed.

The connected fiber has nonempty boundary. If its genus is $g$ and the number of circles over torus $i$ is $f_i$, then
$$
                         r=2g+\sum_{i\in C} f_i-1 .
$$
Every $f_i$ is at least one. The lower bound and its equality case follow.

## 3. Counting generators in a finite strip

Make a presentation complex $P$ with all $m$ generators but only the selected $m-1$ relations. Its group maps onto $\pi_1 M$ preserving the primitive character. In the associated infinite cyclic cover of $P$ take the subcomplex on $N$ consecutive integer levels. Keep every edge and lifted relation lying fully in those levels. For large $N$ it is connected. Indeed if $a=\max w_j$, the first $2a$ levels suffice to move by any $w_j$ modulo $a$, using a step of length $a$ to return to the first $a$ levels when necessary. Primitivity gives all residues. The remaining levels attach by steps of length $a$.

There are $\sum_j(N-w_j)$ edges, including the horizontal loops. Each selected word has $N-h_j$ lifts for sufficiently large $N$. Each such lift eliminates one edge from the fundamental group calculation. To see this, work down from the largest top level and at each level in reverse marking order. The designated edge occurs just once in its row. It cannot occur in a remaining row at that height by the marking order, nor at any lower height since one of its endpoints attains the current maximum. There is only one translate of that row with the given maximum. Remove the edge and use the complementary path in the row, preserving connectedness. Equivalently this is an elimination in the fundamental groupoid before choosing a maximal tree.

One obtains a connected graph with fundamental group of rank
$$
           1-N+\sum_j(N-w_j)-\sum_{j\ne\mathrm{anchor}}(N-h_j),
$$
exactly the right side of (1). Since the kernel downstairs in $\pi_1 M$ is now known to be finitely generated, a sufficiently large strip about level zero contains loops mapping to all its generators. This proves (1).

In case of equality of the two ends of (1), take any word trivial in $\pi_1 M$. It has height zero. Enlarge the same strip to contain its based lift as well. The strip group maps onto a free group of the same finite rank, hence is carried isomorphically onto it by Hopficity. So the loop was already trivial in this strip. This proves the assertion about the $m-1$ rows.

## 4. Actual deletion and completeness of the certificate

If $r=t-1$, restore also any retained meridians of degree zero. They are kernel slopes and each caps a single rim. There is at least one survivor since actual meridians generate integral first homology. No other knot changes and the remaining degrees can be made positive by orientation. With a nonempty original omission this strictly lowers both the rim count and the lexicographic quantity
$$
                  (b+\#\{\text{components without disks in }Q\},b)
$$
whenever the resulting chart is admitted. The same conclusion holds with no prior omission if at least one retained meridian has degree zero. In the simply connected situation of genus $G\ge3$, the usual two-page genus bound forces at least $G+1$ survivors.

Thus in such a penalized minimum **every** proper $C\supseteq E$ with $t\ge3$ must fail every tight order. For each successful order the right side of (1) must be at least $t$. The exact rank must also be at least $t$. There is no assumption that the retained labels are local, nor that the filled labels admit disks.

The criterion with exact rank is complete as a positive certificate for a given primitive character if true words may be added, by §2. Even the width bound alone is complete if changes of presentation are allowed. For a pure planar fiber take a suspension presentation on the time letter $y$ and $t-1$ free letters of the kernel. The conjugation rows
$$
                    y u_j y^{-1}\alpha(u_j)^{-1}
$$
have width one and top pivot $u_j$, with $y$ the anchor. This realizes equality in (1). A change of presentation must be justified, for example by finite Tietze moves. A failed test in a fixed list is not an obstruction to all presentations.

## 5. Varying the character in a fixed list

For a fixed presentation and fixed list of extra rows one can decide the existence of a tight **width** certificate without guessing a bound on weights. Use signed integer generator degrees in the original words and require all relator sums zero. For each word, maximum and minimum are selected from its prefix heights. Top incidence is determined by these comparisons. Guess an anchor, an order and pivot rows, and require
$$
                    \sum h_j-\sum |w_i|\le t-2.
$$
Here the $w_i$ are signed before reorientation and the anchor degree is nonzero. All these choices and comparisons are finite disjunctions of integral linear systems. A solution need not be required primitive since dividing by its common divisor preserves the order and the inequality. One may optionally impose signs or zeros on specified peripheral words.

There is also a crude finite bound. Let $B$ be the maximum of one and the lengths of all defining and extra words. At a solution keep the signs of generator degrees and all comparisons of prefix heights, including ties. This specifies a relatively open rational cone. Its closure is pointed by the sign conditions. Each primitive extreme ray has coordinates at most $B^{m-1}$ in absolute value by cofactors and Hadamard, since each row defining a wall is a coordinate or an exponent vector of a subword. Write the solution as a positive combination of at most $m$ independent primitive rays. The width expression is linear there and nonnegative on the closure. Indeed on the relative interior it is at least $t-2$ at primitive integral points by (1), hence nonnegative on rational rays and by continuity on the closure. Subtract nonnegative integral multiples of the rays to reduce the coefficients to $(0,1]$. This keeps every comparison and integrality, and cannot increase the expression. Thus some tight order, if one exists, occurs with
$$
                            \max |w_i|\le m B^{m-1}.
$$
This bound concerns the fixed list without extra peripheral comparisons. For added homogeneous sign or equality constraints one can enlarge $B$ to include their word lengths.

[check_filled_section.py](check_filled_section.py) checks a supplied character and computes the exact rank after success. Its optional integer search looks for the width inequality in the supplied list. The input must already present the actual exterior group. The file does not recognize a manifold, prove that a proposed extra word is true, or certify an arbitrary surgery description.
