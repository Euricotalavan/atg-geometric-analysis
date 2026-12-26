# An actual square-free finite cap descent with two inner steps needs genus forty-one, and has one slope at equality

In the scope of the [actual square-free finite SU(2)-cyclic cap descent theorem](poincare-r03-a-genuine-squarefree-finite-su-two-cyclic-surgery-has-a-finite-weighted-actual-cap-descent-with-an-exponential-depth-bound.md), suppose a genuine terminal path takes at least two inner-side steps. Then $g\ge41$. If $g=41$, mirror the whole actual pair if necessary to give positive slope. The actual original slope is necessarily $95$, and the actual descent has precisely the following three terminal leaves in the marked order (outer, inner-then-outer, inner-then-inner):
\[
\begin{array}{c|c|c|c}
 &\text{actual weight}&\text{actual genus}&\text{actual slope}\\\hline
 \text{outer}&1&23&95\\
 \text{inner then outer}&2&7&95/4\\
 \text{inner then inner}&4&1&95/16.
\end{array}
\]
The first actual terminal is the genuine right $T(2,47)$ in the standard sphere, the last actual terminal is the genuine right trefoil in the standard sphere, and the middle terminal is genuinely hyperbolic or the actual right $T(3,8)$ in the standard sphere. No equality-case occurrence is asserted, and the middle Seifert alternative is not claimed realizable.

## Proof

It suffices to analyze $g\le41$. Let $W$ be the actual weight of the chosen terminal, and $U_i$ the weights of the actual divergent outer terminals just before its successive inner-side steps, defined in the recursive theorem. By the same genuine genus budget and finite slope bounds, the all-outer actual leaf has genus at least $\lceil(5W^2-3)/4\rceil$. If $W\ge6$ this is already at least $45$. Since $W$ is a product of at least two integers each at least two, the only remaining weight is $W=4$, coming from exactly two winding-two inner-side steps. Thus their actual outer leaf weights are $U_0=1,U_1=2$. Let their true genera be $h_0,h_1$ and the chosen terminal genus $h_2$. We always have
\[
                   g\ge h_0+2h_1+4h_2 .
\]

If $h_2\ge3$, its true finite slope is at least five in absolute value, so $|r|\ge80$ and the true two off-path finite upper bounds give $h_0\ge20,h_1\ge5$. Thus $g\ge20+10+12=42$. If $h_2=2$, the exact genuine positive-genus-two finite list already used in the descent theorem gives absolute slope at least nine, so $|r|\ge144$; this forces $h_0\ge36,h_1\ge9$, and $g\ge62$. Therefore $h_2=1$. The actual terminal by the genuine genus-one surgery theorem is the true signed trefoil in the standard sphere, and because its genuine group is finite its actual slope is $\pm6+1/j$ with $j\ne0$. The regular fibre slope yields a connected sum with infinite group and is not included. Mirror now so that $r>0$; its genuine trefoil sign is positive.

The genuine chosen terminal slope is the rational $p/(16q)$, in the original reduced marking $p/q$. Since the true original $p$ is square-free, $\gcd(p,16)\le2$, hence its genuinely reduced denominator is $16q/\gcd(p,16)\ge8$. Therefore $|j|\ge8$, yielding the full real interval
\[
                           94\le r\le98 .
\]
The actual outer finite bound forces $h_0\ge23$, and the true weight-two leaf finite bound forces $h_1\ge6$ since $r/4\ge23.5$. If $h_1=6$, its genuinely atoroidal terminal exterior is either hyperbolic, giving finite absolute slope at most $23$, or a genuine positive known-sphere torus knot. The latter's coprime orders satisfying $(A-1)(B-1)=12$ are $(2,13),(3,7),(4,5)$, whose actual finite positive slope intervals are contained in $[25,27]$, $[20,22]$, and $[19,21]$. None intersects the actual $r/4\in[23.5,24.5]$. Therefore $h_1\ge7$, whence $g\ge23+14+4=41$.

For equality the three actual weighted terms just found exhaust the genuine genus identity, so $h_0=23,h_1=7,h_2=1$ and there are no other leaves. A full two-daughter descent with those three leaves has exactly its two windings on the stated true inner spine. The actual first terminal cannot be hyperbolic (its finite upper bound is $4\cdot23-1=91$), and among coprime orders satisfying $(A-1)(B-1)=46$ only $(2,47)$ is possible up to interchange; the other factor allocation gives $(3,24)$, not coprime. Its true signed finite slope is $94+1/a$ with $a\ge1$ integral since $r\ge94$. Since $r\le95<96$, the genuine last terminal also writes the original slope as $96-16/b$ with $b\ge8$ integral. Consequently $(2a-1)b=16a$. Here $\gcd(2a-1,a)=1$, so the positive odd number $2a-1$ divides $16$ and must be one. Thus $a=1,b=16,r=95$. The middle terminal is atoroidal; if actually Seifert its coprime order pairs for genus seven are $(2,15),(3,8)$ up to interchange, and the first's finite interval $[29,31]$ excludes $95/4$. The remaining $T(3,8)$ has the indicated marked slope $24-1/4$. All statements refer to the actual comparison knots and their true peripheral marks; no assertion that all three can coexist in one genuine exterior follows from the arithmetic alone. ∎
