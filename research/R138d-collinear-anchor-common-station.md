# R138d: exact common-spine test for a collinear unfolded anchor quadruple

This is a complete recognition criterion for a specified $2+2+2+1$ arrangement in a four-page book when the first two double pages unfold to a collinear quadruple. The centered symmetric corollary excludes one class of continuations. It does not exclude all collinear-anchor arrangements or certify a seven-point positive example.

## General coefficient test

Let four distinct hyperbolic anchors lie on a line $X(t)$, with arclength parameters $t_1<t_2<t_3<t_4$. Place $t_1,t_2$ strictly inside page $A$, and $t_3,t_4$ strictly inside page $B$. They are collinear in the actual unfolded $A\cup B$ plane by equality in the ordered triangle distances. Their straight line hits the spine at some station $\tau$ strictly between $t_2,t_3$. The remaining three labels are in the two other open pages, with two in one page and one in the other.

For an external label $C$, put $g_C(t)=d_{\mathbb H^2}(C,X(t))^2-t^2$. The line through its values at $t_1,t_2$ and the line through its values at $t_3,t_4$ must meet at $\tau$. If $C$ is noncollinear with the anchors, $g_C''>0$; hence these two lines meet uniquely between $t_2,t_3$. Indeed their slopes are strictly increasing, and each extrapolated chord lies strictly below the other chord's inside endpoint. The station computed from every external label must be the same. If an external $C$ itself lies on the hyperbolic base line, $g_C$ is affine, so no genuine third-page height is possible in this architecture.

Refit the chord lines using $u=t-\tau$ and subtracting $u^2$, giving common intercept $D_C$ and left/right slopes $\ell_-,\ell_+$. Write
$$
 P_C=-\tfrac14(\ell_++\ell_-),\qquad Q_C=\tfrac14(\ell_+-\ell_-)>0.
$$
Take axial (horizontal) velocity $a$, transverse speed $b>0$, $a^2+b^2=1$, of the unfolded anchor line. Let $x_C$ denote $C$'s horizontal displacement from the actual spine crossing, and $\eta_C>0$ its page height. The true book identity is
$$
 d(C,X(t))^2-u^2=x_C^2+\eta_C^2-2a x_C u+2b\eta_C|u|.
$$
Thus $a x_C=P_C$, $b\eta_C=Q_C$, $x_C^2+\eta_C^2=D_C$. For $a\ne0$ the exact tests are
$$
 D_C=P_C^2/a^2+Q_C^2/b^2,\qquad
 d(C_i,C_j)^2=(P_i-P_j)^2/a^2+(Q_i\pm Q_j)^2/b^2
$$
with minus for the same outside page and plus for different outside pages. To make the search over the inclination finite, let $w=a^2\in(0,1)$. For any external label its radius condition is $D_Cw(1-w)=P_C^2(1-w)+Q_C^2w$, a nonzero quadratic since $D_C>0$ and $Q_C>0$. Check its roots against the other labels and all three mutual distances. For $a=0$, require every $P_C=0$, put $\eta_C=Q_C$, and choose signs for $x_C=\pm\sqrt{D_C-Q_C^2}$ before checking the same genuine page distances. Require a nonnegative radicand for each sign choice. These tests are sufficient as well: place the four anchors on the specified actual line and the three others at the computed genuine coordinates. No merely pairwise spectral gluing enters, since one genuine priced four-page book already exists.

## Centered symmetric anchors force the perpendicular line

Now let $t_1,t_2,t_3,t_4=-B,-A,A,B$ for $0<A<B$, and require $\tau=0$. If an external hyperbolic point has foot coordinate $t_0$ and perpendicular distance $s>0$, write
$$
 G_s(t)=\operatorname{arcosh}(\cosh s\cosh t)^2-t^2.
$$
The two extrapolated chord intercepts of $g_C$ differ by
$$
 \frac{AB}{B-A}\,[F_{t_0}(A)-F_{t_0}(B)],\qquad
 F_{t_0}(x)=\frac{G_s(t_0+x)-G_s(t_0-x)}{x}.
$$
The extra affine terms from translating the square cancel. For $t_0>0$, $F_{t_0}$ is strictly decreasing in $x>0$. To verify, express it as the average on $[0,x]$ of $G_s'(t_0+v)+G_s'(t_0-v)$. That integrand is strictly decreasing for $v>0$ because $G_s''$ is even and strictly decreases with $|t|$. Indeed with $H=\operatorname{arcosh}(\cosh s\cosh t)$,
$$
 G_s''(t)=2\sinh^2 s\,\frac{H\cosh H-\sinh H}{\sinh^3 H}.
$$
The bracket is strictly decreasing in $H>0$: after clearing the positive denominator its derivative is $-[H(3+2\sinh^2 H)-3\sinh H\cosh H]$, and the quantity in brackets increases from zero with derivative $4\sinh H(H\cosh H-\sinh H)>0$. Since $H$ strictly increases with $|t|$, the claimed decrease follows. For $t_0<0$, the intercept difference reverses sign. It vanishes exactly at $t_0=0$.

Thus the external hyperbolic labels must lie on the perpendicular line at the hyperbolic center. Their book squared radius from the spine crossing is
$$
 D(s)=\frac{B G_s(A)-A G_s(B)}{B-A}<G_s(0)=s^2 .
$$
The strict inequality is the extrapolated-secant inequality for the strictly convex $G_s$. So two external labels on opposite perpendicular half-rays, on the two sides of the anchor line cannot both be included: their required mutual distance is $s+t$, but the book path through the spine crossing has length $\sqrt{D(s)}+\sqrt{D(t)}<s+t$. In particular one cannot append two symmetric collinear base anchors to the exact concave quartet consisting of a symmetric first base pair and two opposite perpendicular labels, while putting the latter in outside pages at this centered crossing. This does not question the validity of the concave quartet itself.

## Same-sided, vertical subcase: only two scalar tests after heights

If the unfolded book anchor line is vertical, take all three remaining hyperbolic labels on the same positive perpendicular half-ray, with levels $s_3<s_1<s_2$. Define
$$
 h(s)=\frac{G_s(B)-G_s(A)}{2(B-A)},\qquad X(s)=\sqrt{D(s)-h(s)^2}.
$$
For two same-page levels $s_1,s_2$, let $v=[h(s_2)-h(s_1)]/(s_2-s_1)$ and $s_0=s_1-h(s_1)/v$. The proposed crossed third level must solve
$$
 h(s_3)+h(s_1)=v(s_1-s_3)
$$
and lie strictly in $(0,s_0)$. When $v\in(0,1)$, $s_0>0$, and the relevant square-roots are real, this height equation has a unique solution (the hyperbolic mixed derivative of $H^2/2$ at right angle is positive, hence $h'(s)>0$). The remaining exact conditions are:
* the two same-page horizontal coordinates with chosen signs satisfy $(x_2-x_1)^2=(1-v^2)(s_2-s_1)^2$;
* $D(s_i)-s_i^2$ is affine over the three levels.

These suffice: the squared horizontal coordinate of the third point is the square of the extrapolated horizontal line, using the height equation and the affine second condition. Choose its actual sign accordingly. The three points in the unfolded outside pair plane then lie on one unit-speed straight line. A few floating-point bracket tests found nonzero affine residual; no exact 7-point result or general no-go is asserted.

