# R37 — No single B slide, even with unrestricted band crossings

For every $m\geq2$ in the R34 signed-slope family, a single ordinary slide of either B disk over the other fails to expose a primitive B boundary. The band may cross the old A meridians arbitrarily often. In fact the obstruction uses only the two original conjugacy classes in the free group of the A handlebody, not the marked A disk system or the embedding of the band.

Choose the basis $(a,B)$ of the A-side free group so that the original B words are $x=a^2B^3$ and $y=a^{2m+1}B^{3m+1}$. Orient the new third boundary of the pair of pants to make the sign of its $y$ factor positive. Up to an overall conjugation, its word then has the form
$$
 y\, g x^{\epsilon}g^{-1}, \qquad \epsilon\in\{1,-1\}.
$$
Here $g$ is the transport along the band, including the choices of basing. The pair of pants gives one occurrence of each old boundary with an orientation sign. The proof works for every $g$ in the free group, so there is no need to classify real bands or even bound their crossing counts.

Let (q:F$(a,B)$\to C_2*C_3) be the quotient with $a^2=B^3=1$. Then $q(x)=1$ and (q$y$=aB). Every possible new curve therefore has quotient cyclic syllable length two. Rather than invoke the conjugacy theorem for free products, write $|z|$ for reduced syllable length. For cyclically reduced alternating words whose first and last factors differ, $|z^n|=n|z|$. If $z'$ is conjugate to $z$ by $c$, the two lengths of their $n$th powers differ by at most $2|c|$, by the length triangle inequality in both directions. Dividing by $n$ makes the stable syllable length conjugacy invariant.

Now put $w=aB$ and $p=w^2B=aBaB^2$. The pair $p,w$ is a free basis: $a\mapsto aB$ and then $B\mapsto w^2B$ are Nielsen changes, followed by swapping the two basis elements. If the new curve were primitive, its oriented exponent vector ($2k+1,3k+1$), where $k=m+\epsilon\geq1$, would determine its conjugacy class in rank two. A primitive with that vector is $p^kw$ (change the second basis element by multiplication by (p^k)). The uniqueness by exponent vector is the primitive case of Clay–Conant–Ramasubramanian, *Whitehead graphs and separability in rank two*, [Corollary 4.4](https://msp.org/involve/2014/7-4/involve-v7-n4-p01-p.pdf#page=18).

In the quotient, the word (q$p^kw$=(aBaB^2)^k aB) is already cyclically reduced in free-product normal form, since $a$, $B$, and $B^2$ are nonidentity in their respective factors and the factors alternate even at the cyclic join. Its stable syllable length is $4k+2\geq6$. This contradicts length two. The original retained curve, whichever one it is, also cannot be primitive: killing either of the two-block words $x,y$ gives a quotient onto a noncyclic free product of cyclic groups.

This strengthens the bounded crossing statement in R36 for the one-slide question. It neither rules out a sequence of two slides with crossing bands nor gives a new general criterion for reducing arbitrary simply connected diagrams. In particular it is the two conjugacy classes, not just their exponent vectors, that enter the proof.
