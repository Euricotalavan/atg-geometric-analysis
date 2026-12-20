# R38 — No two unrestricted B slides in the marked family

**Theorem.** For the R34 signed-slope family with $m\geq3$, no sequence of at most two ordinary B disk slides exposes a primitive B meridian. The bands may cross the old A boundaries arbitrarily; a change of the A markers does not affect the obstruction. This does not bound longer sequences. At $m=2$ there is a two-slide success (R31).

The proof is algebraic. Let
$$
 x=a^2B^3,\quad y=a^{2m+1}B^{3m+1},\quad
 u=[x]=(2,3),\quad v=[y]=(2m+1,3m+1).
$$
A slide gives a product of arbitrarily conjugated, oriented versions of the two old words, and retains one of them. Thus it suffices to exclude primitive words in the larger algebraic set, without deciding which conjugations are induced by actual bands. We use two complementary quotients, killing whichever original curve the first move retains. Write $w=aB$, $p=w^2B=aBaB^2$; $(p,w)$ is a free basis by two Nielsen moves. We use uniqueness of primitive conjugacy class with a given oriented rank-two exponent vector, as in [Clay–Conant–Ramasubramanian, Corollary 4.4](https://msp.org/involve/2014/7-4/involve-v7-n4-p01-p.pdf#page=18).

## First move keeps the short curve

Use $C_2*C_3$, where $x$ vanishes and $y$ maps to $w$. The new curve after the first move is, up to orientation, of vector $v+s u$ for $s=\pm1$, and its quotient image is conjugate to $w$ up to inversion. After the second move either a first-stage curve remains, or the new vector is $v+(s+t)u$ up to sign, $t=\pm1$. The quotient of the new word likewise has stable syllable length two: it was formed by multiplying conjugates of the previous new word and $x^{\pm1}$, and the latter factor vanishes. If the vector is $v+(s+t)u$, the primitive representative is $p^kw$, $k=m+s+t$. With the possible retained first-stage curve use $k=m+s$ instead. For $m\geq3$, all these $k$ are at least 1. The quotient image $(aBaB^2)^k aB$ has stable length $4k+2>2$ by free-product normal form, a contradiction. The retained $x$ itself is nonprimitive. The endpoint $k=0$ at $m=2$ explains why this argument leaves the known two-step positive control.

## First move keeps the long curve

Use instead $C_{2m+1}*C_{3m+1}$, where $y$ vanishes and $x$ maps to $a^2B^3$, a cyclically alternating word of length two. After the first slide the new word has vector $v+s u$, $s=\pm1$, after choosing orientation. Its image is a conjugate of $x$ or $x^{-1}$ in this quotient. A second slide combines it with the vanished long curve, so the new image still has stable syllable length two. Its vector is either $\pm u$ or, up to orientation, $2v+s u$. The original long curve and the unchanged first-stage curve are already excluded by R37.

For vector $u$ the primitive representative is $p$. Its image has length 4: $a,B,B^2$ are all nonidentity in the larger cyclic factors. For vector $2v+s u$, put $k=m$ for $s=+1$ and $k=m-1$ for $s=-1$. The primitive representative is $p^kwp^{k+1}w$. Indeed, with $h=p^kw$ the word is $hph$, conjugate to $ph^2$, which is primitive because $(p,h)$ is a basis. Its image in the larger free product is cyclically alternating of length $(4k+2)+(4k+6)=8k+8>2$. Inverses preserve the comparison. This excludes both possibilities.

All comparisons use stable syllable length, which is independent of arbitrary conjugation (see R37). The complementary quotient is essential to the small-column comparison: in $C_2*C_3$, if $z=x^{-1}y$, the product $yaz^{-1}a^{-1}$ has vector $u$ and maps to $aBaB^2$, just as the primitive $p$ does. This does not make the product primitive in the free group. The larger quotient separates them. The two-quotient argument closes the two-slide obstruction without using a trace computation, a crossing budget, or a finite enumeration.
