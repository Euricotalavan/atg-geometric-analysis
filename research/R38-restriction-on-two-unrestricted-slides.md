# R38 — Two slides leave one possible exponent column

In the R34 family, let $m\geq3$ and allow two ordinary $B$ slides with arbitrary crossings of the $A$ system. If they expose a primitive boundary, the first must retain the old long meridian, and the final primitive curve must have exponent column $\pm(2,3)$ in the original basis $(a,B)$. This is a necessary condition, not a positive example or a complete two-slide obstruction.

Write $x=a^2B^3$, $y=a^{2m+1}B^{3m+1}$ and let $u=[x]$, $v=[y]$ denote their abelianizations. Keep the quotient $q:F(a,B)\to C_2*C_3$ from R37, with $q(x)=1$, $q(y)=w=aB$. Also keep the free basis $(p,w)$ with $p=w^2B$. The primitive conjugacy class of a given oriented exponent vector, when it exists in rank two, is unique; see [Clay–Conant–Ramasubramanian, Cor. 4.4](https://msp.org/involve/2014/7-4/involve-v7-n4-p01-p.pdf#page=18). We may orient words and use arbitrary conjugators in the pair-of-pants product; this grants more possibilities than actual embedded bands.

## If the first slide keeps \(x\)

Orient its new word $z$ so that $[z]=v+s u$, $s=\pm1$. In the quotient it is conjugate to $w$. A newly formed word at the second slide consequently has exponent $v+(s+t)u$ up to inversion, $t=\pm1$, and still maps to a conjugate of $w$ or $w^{-1}$. A retained $z$ has the same conclusion with $s+t$ replaced by $s$. The corresponding primitive is $p^k w$, with $k\in\{m-2,m-1,m,m+1,m+2\}$. For $m\geq3$ these values are positive. In the quotient it has cyclic syllable length $4k+2$, whereas the actual word has length 2, as in R37. An unchanged $x$ is nonprimitive. This excludes this first choice. For $m=2$, the $k=0$ exception is real: the two-band example can keep $x$ at the first step.

## If the first slide keeps \(y\)

Again $[z]=v+s u$ and $q(z)$ is conjugate to $w$. A second slide combining the two words either gives $\pm u$ (opposing long coefficients), or gives $2v+s u$ up to inverse (same-sign long coefficients). A retained old curve is excluded by R37. In the large-column case choose the final orientation with coefficient $+2$ on $v$. The image is a product of two conjugates of $w$ with the same sign.

Take a representation of $C_2*C_3$ in $\mathrm{PSL}_2(\mathbb Z)$:
$$
 a\longmapsto
 S=\begin{pmatrix}0&-1\\1&0\end{pmatrix},\qquad
 B\longmapsto S^{-1}T,\qquad
 T=\begin{pmatrix}1&1\\0&1\end{pmatrix}.
$$
The lift satisfies $S^2=-I$ and $(S^{-1}T)^3=I$. Thus $w$ maps to $T$, and $p$ maps to $P=\left(\begin{smallmatrix}2&1\\1&1\end{smallmatrix}\right)$ up to the central sign. A product of two same-sign conjugates of $w$ has an $\mathrm{SL}_2$ lift with trace
$$
 \operatorname{tr}(TGTG^{-1})=2-c^2,\qquad c=G_{21}\in\mathbb Z.
$$
This follows by multiplication with $T=I+E_{12}$; changing both signs gives the same trace formula.

On the other hand put $k=m$ if $s=+1$, $k=m-1$ otherwise. The primitive class having exponent $2v+s u$ is represented by $p^kwp^{k+1}w$. To see primitivity, write $h=p^kw$: the word $hph$ is cyclically $ph^2$, which is primitive in the basis $(p,h)$. Its matrix is $A P A$ up to sign with $A=P^kT$. By induction
$$
 A=\begin{pmatrix}e&f\\f-e&e\end{pmatrix},\quad
 f\geq1,\quad e^2+ef-f^2=1 .
$$
The shape holds for $e=f=1$ and is preserved by left multiplication by $P$. Multiplication gives $\operatorname{tr}(A P A)=4f^2+1$. Equality in absolute trace would require $c^2=(2f)^2+3$, strictly between $(2f)^2$ and $(2f+1)^2$. This is impossible. Thus neither large column works.

## Why the small column is not settled

The opposing-sign branch is not obstructed by this quotient. For example at the purely algebraic level put $z=x^{-1}y$ and consider $f=yaz^{-1}a^{-1}$. This has exponent $u$. In the quotient it maps to $waw^{-1}a^{-1}=aBaB^2=q(p)$, the same image as the primitive of exponent $u$. Yet in the free group the cyclic reduction of $f$ has opposite signs of $B$ (it rotates to $a^{P_0-1}B^{Q_0}aB^{-Q_0}a^{2-P_0}B^3$, with $P_0=2m+1,Q_0=3m+1$). It is therefore not the signed Christoffel primitive class. This test shows precisely why quotient compatibility supplies neither an embedded band nor a proof of primitive output.

The trace obstruction and this countercontrol were independently checked by two readers through separate calculations. They leave a single type of possible two-step solution, but no solution of that type has been exhibited.