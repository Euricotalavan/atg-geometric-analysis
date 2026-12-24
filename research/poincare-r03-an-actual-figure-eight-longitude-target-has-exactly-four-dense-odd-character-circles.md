# An actual figure-eight longitude target has exactly four dense odd character circles

In the actual longitudinal zero-target construction of [the two-circle restriction theorem](./poincare-r03-the-actual-odd-longitudinal-zero-target-has-two-circles-over-each-trace-zero-lower-character.md), suppose the supplied lower $N$ is the actual figure-eight exterior with its genuine meridian and preferred longitude. Keep the actual upper marking, with $J_{21}$ odd. Then the entire odd $SO(3)$ character space of the actual zero target is a disjoint union of **four circles**. Every character already has dense image on the lower exterior. No claim on any original restoring filling is made.

## 1. Exactly two projective lower classes with trace-zero longitude

Use two actual figure-eight Wirtinger meridians $A,B$, and write $x=\operatorname{tr}A=\operatorname{tr}B$, $y=\operatorname{tr}(AB)$. [Heusener–Porti, *The scheme of characters in* $SL_2$, Example 51, PDF pp.20–21](https://www.recercat.cat/bitstream/handle/2072/537050/SchemeofCharacters.pdf?isAllowed=y&sequence=1#page=21) gives the literal two-meridian presentation and the whole plane character curve: the abelian factor is $y-x^2+2=0$ and the nonabelian equation is
$$
y^2-(x^2+1)y+2x^2-1=0.
$$
On this latter component the actual meridian/longitude eigenvalue equation, in $(M,L)$, is
$$
M^4L^2+(-M^8+M^6+2M^4+M^2-1)L+M^4=0
$$
([Côté–Manolescu, §6.2, equation after (6.2), PDF p.29](https://web.stanford.edu/~cm5/sl2c_knots.pdf#page=29), citing the original Cooper–Long calculation). This yields the trace identity $\operatorname{tr}\lambda=x^4-5x^2+2$ on the whole nonabelian component: divide by $LM^4$, put $x=M+M^{-1}$, and extend the resulting regular-function equality from the dense peripheral curve. The character curve has just this one nonabelian component. Inverting either meridian or longitude does not change the two traces.

An abelian character cannot send the actual longitude to trace zero. In $SU(2)$ the trace-zero identity on the nonabelian component forces
$$
x^2=a=\frac{5-\sqrt{17}}{2}\in(0,\tfrac12),
$$
since the other quadratic root is larger than four. For each sign $x=\pm\sqrt a$, the nonabelian quadratic $f(y)=y^2-(a+1)y+2a-1$ has one root in $(a-2,0)$ and one in $(0,2)$: its values at $a-2,0,2$ are $5-a>0,\,2a-1<0,\,1>0$. Both are actual $SU(2)$ characters. Indeed for two unit quaternions of common trace $x$, writing each real part as $x/2$ gives the range $a-2\le y\le 2$ by the dot product of their unit imaginary axes. Strict interior means the axes are neither parallel nor antiparallel, so the pair is irreducible. The resulting pair with given $x,y$ is an actual representation of the knot presentation, since the plane curve supplies an irreducible $SL_2(\mathbb C)$ pair with these same traces. Two such irreducible pairs are conjugate in $SL_2$: after diagonalizing the first matrix with its two distinct eigenvalues, the two traces involving the second determine its two diagonal entries, its determinant sets the product of its nonzero off-diagonal entries, and a diagonal conjugation matches either off-diagonal entry. For unit quaternions with the same traces, rotating the two axes also proves uniqueness up to $SU(2)$ conjugacy.

There are consequently four lower $SU(2)$ classes. The unique nontrivial sign character on the actual lower exterior sends both Wirtinger meridians to their negatives and hence swaps the two $x$ signs with $y$ fixed. The two sign lifts exhaust all lifts of one projective representation. Therefore these four classes project to exactly two lower $SO(3)$ classes.

## 2. Lower density and the four actual circles

For either projective lower class the actual meridian has infinite order. If it had finite order then $M^2$ would be a root of unity, which makes all Galois conjugates of $M^2+M^{-2}$ lie in $[-2,2]$. Here $M^2+M^{-2}=x^2-2=(1-\sqrt{17})/2$ has its other conjugate larger than $2$. Since the actual longitude lies in $\pi_1(N)''$ and has nontrivial projective image, the lower image cannot lie in the metabelian normalizer of a circle. The classification of closed rotation subgroups used in [the finite-image screen, §1](./poincare-r03-the-actual-odd-longitudinal-zero-target-has-an-exact-eight-point-finite-image-screen.md#1-no-finite-extension-of-an-actual-octahedral-lower-character) therefore makes it dense in $SO(3)$.

This exact discrete two-point lower register has two full embedded circles of extensions over each point by the actual upper conjugator monodromy. The two fibres are disjoint closed subsets, so these are exactly four circle components of the odd character space. This is an unperturbed projective statement, not an instanton differential or rank computation and not extension over a restoring slope.
