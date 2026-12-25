# An actual fibred genus-five toroidal knot over SU(2)-cyclic has one marked nonzero SU(2)-cyclic residual

Supply an oriented SU(2)-cyclic integral homology sphere $Y$, an actual fibred genus-five knot $K\subset Y$ with irreducible exterior $E$, and a genuine essential torus $T\subset E$. If an actual nonzero reduced preferred surgery $r=p/q$, $q>0$, is SU(2)-cyclic, its actual torus comparison has winding absolute value two, true inner genus one, and true capped outer genus three. The inner comparison is the marked signed trefoil in the standard sphere, the capped outer exterior is genuinely hyperbolic, and their actual monic Alexander polynomials satisfy
\[
D_P=\Phi_{14},\qquad D_E=\Phi_{12}\Phi_{14}.
\]
Both the original and the capped outer knot have rank-minimal surgery at their actual $r$. Moreover the genuine signed slope is necessarily $r=22$ or $r=-22$, with the sign of its actual companion trefoil. At the positive marking the simple upper-half signature half-jumps of the actual capped outer knot have the relative sign pattern $(+,+,-)$ or its negative, in angle order $1/14,3/14,5/14$. These are necessary conditions only, not a realization or a proof that any such slope is SU(2)-cyclic.

## 1. What failure of actual rank-minimality could mean

Use the genuine adjoint-cover cyclic-finiteness screen in [the genus-at-most-two surgery theorem, §§1–2](poincare-r03-actual-genus-at-most-two-knots-over-an-su-two-cyclic-integral-homology-sphere-have-an-exact-marked-nonzero-su-two-cyclic-surgery-list.md): for an actual SU(2)-cyclic filling at $p/q$, failure of framed rank $|p|$ requires a cyclotomic factor $\Phi_m$ with $m\mid |p|/\gcd(p,2)$ in the actual knot polynomial. Its augmentation precludes every prime-power $m$. At degree at most ten the remaining possible $m$ are $6,10,12,14,15,18,20,22,24,30$ (these follow directly by listing $\varphi(m)\le10$). The even $m=6,10,14,18,22$ force $4\mid p$ and have absolute value $3,5,7,3,11$, respectively, at $-1$. The actual binary-dihedral test of that theorem excludes them. The $m=12,24$ rows are excluded by the [actual repeated mod-two tetrahedral theorem](poincare-r03-an-actual-repeated-mod-two-tetrahedral-alexander-factor-forces-binary-tetrahedral-filling-images-without-a-leading-coefficient-guard.md): their reductions are $(t^2+t+1)^2,(t^2+t+1)^4$ respectively and $3\mid p$.

For a genuine genus-five fibre the monic reciprocal polynomial has degree ten and augmentation one. Each remaining degree-eight factor $\Phi_{15},\Phi_{20},\Phi_{30}$ must therefore have monic reciprocal degree-two cofactor with augmentation one, namely $\Phi_6$. The factors $\Phi_{20},\Phi_{30}$ as the divisibility witnesses above force $4\mid p$, while the cofactor contributes determinant three; the actual binary-dihedral test again applies. Thus any actual non-rank-minimal genus-five case must have
\[
D_E=\Phi_6\Phi_{15},\qquad 15\mid p,\qquad 4\nmid p.                 \tag{1}
\]
We will also use the degree-eight version of the same argument from [the actual fibred genus-four theorem, §1](poincare-r03-a-genuine-fibred-genus-four-exterior-over-su-two-cyclic-has-no-essential-torus-if-one-nonzero-filling-is-su-two-cyclic.md): a true genus-four fibre and actual non-rank-minimal SU(2)-cyclic filling require $15\mid p$, $40\mid p$, or $60\mid p$. No topology from the non-rank-minimal rows is assumed.

## 2. Actual torus transfer and the full genus-five split

Take the exact actual cut of [the genus-at-most-three torus theorem, §§1–2](poincare-r03-a-single-actual-nonzero-su-two-cyclic-filling-in-genus-at-most-three-excludes-every-essential-exterior-torus.md): $Y=X\cup_T Q$, $K\subset Q$, $P=Q\setminus\operatorname{int}\nu K$, and let $Y_X=X(\lambda_Q),Y_Q=Q(\lambda_X)$ be its genuine SU(2)-cyclic integral homology sphere comparisons. The geometric parts of those proofs are independent of their genus ceiling once the actual original bundle is supplied. Thus $W=|w|$ is positive, true genus $g_X\ge1$, true capped genus $g_P\ge0$, and
\[
5=g_P+Wg_X,\qquad D_E(t)=D_P(t)D_X(t^W).
\]
The actual $P$-comparison $r$ and $X$-comparison $r/w^2$, with their actual reduced preferred marks, are both SU(2)-cyclic. Additionally there is a genuine epimorphism
\[
\pi_1(E(r))\longrightarrow \pi_1\bigl((Y_Q)_r(K)\bigr).             \tag{2}
\]
Indeed map the genuine $P$ onto the target group. It surjects because this actual target is obtained by two solid-torus caps, and kills $\lambda_X$ on $T$. Map $X$ through its actual abelianization $\mathbb Z$, sending its actual generator $\mu_X$ to the target image of that same peripheral curve. This agrees on the true torus and gives (2) by van Kampen. This quotient claim is only for the $P$-comparison, not the companion.

Both genuinely once-bordered comparison bundles are irreducible. One direct argument lifts any embedded sphere to the universal cover of their interiors, the product of the universal cover of the interior page (an open disk) and $\mathbb R$. That lifted sphere bounds a compact ball. Distinct deck translates of the lifted sphere are disjoint; intersecting translated balls would be nested. Proper discontinuity rules out strict nesting of a ball and its translate by iterating the nesting, so the ball descends. Thus each true comparison may use the irreducible actual classification and need not invoke any recognition of arbitrary closed manifolds.

For $W=1$, $g_P>0$ by the genuine annulus-product boundary-parallel argument of that theorem. If the genera are $2,3$ in either order, both comparisons have Alexander span at most six and hence are rank-minimal; (1) is impossible since a degree-eight irreducible factor cannot divide either factor of the actual product. For the genera $1,4$, the actual genus-one nonzero slope roster gives numerator either of absolute value six or odd and coprime to three. Since both fillings are at precisely the same reduced rational slope, the degree-eight screen in §1 excludes non-rank-minimality of the genus-four comparison, and (1) excludes non-rank-minimality of the original. Hence again all are rank-minimal. In both allocations the two positive comparison factors then each have top two consecutive coefficients $1,-1$, by the actual next-to-top nonvanishing and alternating unit coefficient argument in the genus-at-most-three torus theorem. Their ordinary product has next coefficient $-2$, contradicting the actual original coherent chain.

For $W\ge2$, the genuine genus decompositions are exhausted by
\[
(W,g_X,g_P)=(2,2,1),\ (3,1,2),\ (4,1,1),\ (5,1,0),\ (2,1,3).
\]
The first three fail the known genuine genus-one and genus-two marked slope bounds from the [actual low-genus roster](poincare-r03-actual-genus-at-most-two-knots-over-an-su-two-cyclic-integral-homology-sphere-have-an-exact-marked-nonzero-su-two-cyclic-surgery-list.md): they respectively require $36\le |r|\le7$, $45\le |r|\le11$, and $80\le |r|\le7$. In the fourth case $D_E=\Phi_6(t^5)=\Phi_6\Phi_{30}$ fails (1), while its next coefficient zero fails the original actual rank-minimal top consecutive coefficient condition.

In the last case the supplied $g_X=1$ genuine companion is an actual signed trefoil in the standard sphere: the low-genus classification gives the local trefoil and irreducibility of its true exterior removes any extraneous homology-sphere summand by the genuine relative prime-cut argument there. The true $g_P=3$ comparison has span six and hence rank-minimality, and its only possible monic polynomials with alternating unit support and consecutive top terms are $\Phi_{14}$ and $\Phi_6\Phi_{12}$: choose whether degree one is present in the normalized Laurent support $\{3,2,\ldots\}$ and impose symmetry and value one at $1$. Since $D_X(t^2)=\Phi_{12}(t)$, either possible product is incompatible with (1). For $D_P=\Phi_6\Phi_{12}$, the product has coefficients $1,-1,-1$ in its top three consecutive powers, also incompatible with the actual original rank-minimal alternating support. This proves $D_P=\Phi_{14}$ and $D_E=\Phi_{12}\Phi_{14}$.

The actual capped $P$ comparison is atoroidal by the genuine genus-at-most-three theorem. If Seifert, [the actual Seifert exterior lemma](poincare-r03-an-actual-seifert-knot-exterior-over-su-two-cyclic-is-an-actual-marked-torus-knot-exterior-in-the-standard-sphere.md) recognizes it as a genuine signed torus knot in a known sphere. Its actual genus three means its coprime absolute orders are $(2,7)$ or $(3,4)$, by the torus-knot genus formula. [Sivek–Zentner, Proposition 4.3, physical p.14](https://arxiv.org/pdf/1912.01866#page=14) makes every actual nonzero SU(2)-cyclic slope on those marked exteriors at most $15$ in absolute value; but the actual companion slope $r/4$ has $|r/4|\ge5$. This contradiction leaves genuine hyperbolicity by actual fibre hyperbolization.

## 3. The signed residue and cyclically finite Casson test

By the same actual genus-one slope roster, the companion slope $r/4$ is $\epsilon6$ or $\epsilon6+1/j$, where $j\ne0$ is signed and $\epsilon$ is its genuine trefoil sign. Mirror the whole marked comparison if necessary to make the positive sign; throughout the residual interval the slope has the companion sign. Since the genuine $P$-knot determinant is $|\Phi_{14}(-1)|=7$, its binary-dihedral test excludes $4\mid p$, eliminating $r=24$ and all odd $j$. The remaining reduced possibilities are
\[
p=24q\pm1,\quad q\ge1\quad(\text{odd }p),
\qquad
p=24q\pm2,\quad q\ge1\text{ odd}\quad(\text{even }p).
\]
For $b=\gcd(p,2)$ and $N=p/b$, in every remaining case $N$ is odd, so the actual primitive-fourteen roots are never sampled. The [signed direct Casson test in arbitrary Casson-zero IHS, §1](poincare-r03-a-genuine-knot-of-alternating-alexander-degree-at-most-five-in-any-casson-zero-integral-homology-sphere-has-an-exact-compact-representation-slope-screen.md#1-degree-controls-the-signature-envelope-even-when-genus-is-larger) uses the actual odd/even cyclically finite formulas displayed there before their special slope-range bounds. Those formulas themselves have no bound on $p/q$; the actual ambient $Y_Q$ has Casson zero since it is SU(2)-cyclic. Here $\frac12\Delta_P''(1)=9-4+1=6$, hence a necessary absolute signed count equality is
\[
   \left|2b\sum_{k=1}^3 e_k\left(N-1-2\left\lfloor Nu_k\right\rfloor\right)\right|
   =48q,\qquad (u_1,u_2,u_3)=(1,3,5)/14,\quad e_k\in\{\pm1\}.
\]
The roots are simple, so the actual half-jumps are signs. Replacing each parenthesis by $N(1-2u_k)$ changes the displayed left side by at most $6b$. Its central register is
\[
\frac{4p}{7}|3e_1+2e_2+e_3|\in \{0,8p/7,16p/7,24p/7\}.
\]
For $p=24q+\delta$, $|\delta|\le2$, the closest of these four values to $48q$ is $16p/7$: comparison with its adjacent midpoints follows from $12p/7<48q<20p/7$, valid for $22\le p/q\le26$. Its distance is at least $(48q-16|\delta|)/7$. This is greater than $6$ for odd $p$ and $q\ge2$, and greater than $12$ for even $p$ and odd $q\ge3$. For $q=1$, the literal triples of sample counts at $p=22,23,25,26$ are
\[
(10,6,4),\qquad(20,14,6),\qquad(22,14,8),\qquad(12,8,4).
\]
Taking absolute signed totals with the respective factors $2b=4,2,2,4$ gives the four finite sets
\[
\{0,32,48,80\},\quad\{0,24,56,80\},\quad
\{0,32,56,88\},\quad\{0,32,64,96\}.
\]
Only the first contains $48$, and only the indicated relative jump pattern $(+,+,-)$ or its negative attains it. Undoing the marked mirror gives exactly the asserted necessary residual. ∎
