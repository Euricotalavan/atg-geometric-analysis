# R143g: a four-page six-site control, and a typed seventh-site gate

This is an exact non-sliver construction occupying all four pages, with page counts $2+2+1+1$. It is not a seven-site result. Its four collinear hyperbolic tower sites have unequal signed spacings and the book-spine crossing is off their perpendicular symmetry station. In particular it is not the fixed symmetric tower of R136 or a thin cyclic doubling.

## Exact construction

Use Fermi coordinates $ (t,v)\mapsto(\cosh v\cosh t,\cosh v\sinh t,\sinh v) $ in the hyperboloid. Put the two hyperbolic mirrors at $P_\pm=(0,\pm1)$. Put four old tower sites on $v=0$ at the stations specified below.

In the book let $s=.4,\ w=1/4,\ c=\sqrt{15}/4,\ X=-s/c,\ \eta=1$. Place the tower station $t$ at
$$
 (c(t-s),w|t-s|)
$$
on page $L$ when $t<s$, page $R$ when $t>s$. Put $P_+$ and $P_-$ in the two separate remaining pages at the identical wing coordinates $(X,1)$. All tower pair distances are $|t-u|$, because their union unfolds into the Euclidean line with unit tangent $(c,w)$. The mirror pair wire stays $2$ across its two pages. The wire from either mirror to a tower station has squared book length
$$
(c(t-s)-X)^2+(w|t-s|+1)^2
 =t^2+1+s^2/15+\tfrac12|t-s|,
$$
using $s+cX=0$. The corresponding squared hyperbolic distance is $\operatorname{acosh}(\cosh1\cosh t)^2$. Thus use four roots of their difference.

The runner [standalone interval replay](../experiments/r143-four-page-six-tower-mirror-q54.mjs) compares $\cosh1\cosh t$ with $\cosh\sqrt{t^2+1+s^2/15+\tfrac12|t-s|}$; its sign agrees with the squared distance difference. Interval-certified opposite signs in the respective brackets
$$
(-3,-2.5),\quad(.30,.36),\quad(.50,.65),\quad(1,1.5)
$$
give four distinct roots by the intermediate value theorem. Their signs are $+,-;\ -,+;\ +,-;\ -,+$, and every endpoint evaluation has absolute margin $>.0049$ in the cosh comparison. Each root is unique on its bracket: on either side of $s$ the squared-distance residual is strictly convex, with derivative strictly increasing, so a crossing bracket with opposite signs cannot have two zeros in it. Strict convexity is the Fermi identity for $G(t)=\operatorname{acosh}(A\cosh t)^2-t^2$, $A>1$, as below. The property of being in disjoint crossing brackets and thus existence alone would suffice for the exact marked metric.

The closer two tower marks are distinct with separation $>.14$. All tower heights are $>.01$, and both mirrors have height $1$. Every one of the $15$ distances is consequently exact, in one finite four-page book scene. No limiting step or independent pairwise assembly is used. A bona fide four-page price theorem for this book may be applied as in R135/R137; this note adds only metric geometry and does not require a new price-extension theorem.

## Incidence restriction on a seventh label

Any seventh label in this same four-page book must enlarge one of the two currently singleton pages: the [R137b occupancy restriction](R137b-exact-common-spine-recognition.md) requires the profile 2+2+2+1 for a noncollinear seven-mark realization, with no spine marks. By exchanging the hyperbolic mirrors and their two pages, adorn the $P_+$ page. Write the new book point as $(Y,H)$, $H>0$. Let $k=c/w=\sqrt{15}$ and let $I_L,I_R$ denote the **open** height bands between the two tower marks on the left and right pages. Their lines are, respectively, $x=-kh$ and $x=kh$. The $P_+$ mark is strictly between those two lines at height $\eta$ since $|X|<k\eta$.

The R137 strict-interior rule applies to the $P_+$-page double pair against each tower double page: the union cannot be collinear because its hyperbolic target already includes two sites from the geodesic tower and the off-axis mark $P_+$. An arrow means extension of the first double line meets the opposite open double segment in their unfolded plane. If the new pair were horizontal, it could not point to either tower. Both tower lines would therefore have to meet its horizontal segment at $x=-k\eta$ and $x=k\eta$, impossible when one endpoint $X$ lies strictly between them.

Otherwise write the $P_+,Q$ line $x=d+bh$. If both tower lines point to it, then $Q$ must be outside both opposite reflected lines: $Y>kH$ and $Y<-kH$, impossible. If the new pair points to both tower lines, their positive contact heights require $d/(b-k)>0$ and $d/(b+k)>0$. Hence $|b|>k$ and $d,b$ have the same sign, giving $|X|=|d+b\eta|>k\eta$, impossible. Thus exactly one arrow enters the new pair and one departs.

For the branch $Y>kH$, the left tower points to the new pair, and the new pair points to the right tower. If its true right-tower contact has height $\lambda\in I_R$, then
$$
 b=\frac{X-k\lambda}{\eta+\lambda},\quad d=\frac{\lambda(X+k\eta)}{\eta+\lambda},
 \qquad Y=d+bH,\qquad 0<H<\frac{d}{k-b}.
$$
The last bound ensures that the left tower's reflected line $x=kh$ hits the **open** new pair, since $d/(k-b)<\eta$. It is equivalent to the strict incidence; all denominators are positive. The branch $Y<-kH$ is obtained by reflection, replacing $X$ by $-X$, substituting $I_L$ for $I_R$ and negating the resulting $Y$. For this literal fixture, the first bound gives $H<.124$, and the reflected bound gives $H<.355$: use $\sup I_R<.211$, $\sup I_L<.786$ from the directed tower root brackets, and monotonicity of
$$
 \frac{d}{k-b}=\frac{\lambda(X+k\eta)}{k\eta+2k\lambda-X}.
$$
This forbids a new near-copy of $P_+$ regardless of hyperbolic angle.

## Exact remaining seven-site test on this fixture

In either branch the parameters $(\lambda,H)$ determine the prospective book coordinates $Y,H$, including all six new book distances. Write the two mirror distances as $R_+$ and $R_-$, and the four tower distances as $D_i$. Put
$$
 U_0=\frac{\cosh R_++\cosh R_-}{2\cosh\eta},\qquad
 U_2=\frac{\cosh R_--\cosh R_+}{2\sinh\eta},\qquad
 U_{1i}=\frac{U_0\cosh t_i-\cosh D_i}{\sinh t_i}.
$$
The $t_i$'s are nonzero, so these are literal real functions. A hyperbolic $Q$ with **all six** distances prescribed exists exactly when the four $U_{1i}$ agree, giving one $U_1$, and
$$
 U_0^2-U_1^2-U_2^2=1.
$$
Indeed $U_0>0$, the displayed norm puts $U=(U_0,U_1,U_2)$ on the positive hyperboloid, and polarization then recovers all six distances. In particular these are four simultaneous scalar constraints, not separate per-mirror or per-tower choices; no signed Fermi branches are silently discarded. A feasible output would still be audited by the R137b exact common-spine check before any seven-site claim.

On this exact old fixture $Q$ cannot be on the perpendicular Fermi line $t=0$. Matching the two wires to $P_\pm$ would force $Q=(0,v)$ with $v>0$, $H=v$, $Y=X$, since their squared difference is $4\eta v=4\eta H$ and the same-page squared wire is $(Y-X)^2+(v-\eta)^2$. For any nonzero tower $t$, put $F_t(v)=\operatorname{acosh}(\cosh t\cosh v)^2-v^2$. This function is strictly convex:
$$
 F_t''(v)=2(\cosh^2t-1)\frac{R\cosh R-\sinh R}{\sinh^3R}>0,\quad R=\operatorname{acosh}(\cosh t\cosh v).
$$
If $v\ne\eta$, the secant between $v,\eta$ is strictly larger than the secant between $0,\eta$ by this convexity. The two tower wire equalities instead require the former to be $2w|t-s|$ and the latter to be $2w|t-s|+s^2/(15\eta)$, a contradiction. The case $v=\eta$ duplicates $P_+$, not a new mark. What remains is exactly the genuinely off-perpendicular two-branch test above. This note asserts neither success nor impossibility of that last step.
