# A fixed Euclidean portal fits exactly three hyperbolic radii

Fix an off-axis radius \(r>0\) and put
\[
H(t)=\operatorname{arcosh}(\cosh r\cosh t),\qquad t>0.
\]
A single fixed portal and a straight unfolded unit-speed ray give distance profiles of the form
\[
P(t)=c+\sqrt{(t-d)^2+v^2}.
\]
Here \(c\) is the length before the portal and \(v\) is its transverse displacement. For any three distinct positive radii there is exactly one such profile, up to the sign of \(v\), matching \(H\) on those radii. It has \(c>0\) and \(v^2>0\). No such profile matches four positive radii.

## The three-point fit

Take \(0<t_0<t_1<t_2\) and write \(H_i=H(t_i)\), \(a=t_1-t_0\), \(b=t_2-t_1\) and
\[
s=\frac{H_1-H_0}{a},\qquad w=\frac{H_2-H_1}{b}.
\]
Since \(0<H'<1\) and \(H''>0\), we have \(0<s<w<1\). A matching profile has \(R=H_1-c\ge0\), and its centered coordinate is \(u=t_1-d\). The squared distance changes at the left and right nodes give
\[
 u=Rs+\frac a2(1-s^2)=Rw-\frac b2(1-w^2).
\]
Thus
\[
 R=\frac{a(1-s^2)+b(1-w^2)}{2(w-s)},\qquad
 v^2=R^2-u^2.
\]
These formulas also prove existence on the unsquared branch. Indeed,
\[
 R-\frac{a(1+s)}2
 =\frac{(1-w)[a(1+s)+b(1+w)]}{2(w-s)}>0.
\]
Consequently \(0<u<R,\ R-as>0,\ R+bw>0\), and direct substitution gives all three equalities with positive square roots.

## Why there is no fourth match

For any \(c\), put \(G_c=(H-c)^2-t^2\). Direct differentiation gives
\[
 H''=\frac{\sinh^2 r\,\cosh H}{\sinh^3 H},
 \qquad 1-(H')^2=H''\tanh H.
\]
Hence \(G_c''=2H''(H-\tanh H-c)\). As \(H-\tanh H\) is positive and strictly increasing on \(t>0\), this second derivative vanishes at most once, and any change of sign is from negative to positive. A match at any \(t\) implies that \(G_c(t)\) lies on the affine line \(-2dt+d^2+v^2\). Four matches would force at least two zeros of \(G_c''\) by Rolle's theorem.

For the three-point fit, Rolle's theorem gives one zero between \(t_0\) and \(t_2\), so \(c=H(\xi)-\tanh H(\xi)>0\). It also gives two zeros of the derivative of the difference between \(G_c\) and the fitting line, one on either side of that second-derivative zero. To the right of the latter derivative zero the difference is strictly increasing. Therefore \(H(t)>P(t)\) for every \(t>t_2\); at \(t_2\) the two slopes satisfy \(P'(t_2)<H'(t_2)<1\).

## What this rules out

If the straight continuation stays open as a route in a later attachment, it gives a distance strictly shorter than the fourth hyperbolic target. This rules out reusing one fixed unfolded portal and one straight ray indefinitely. It does not rule out moving the portal, bending the continuation, or finding a different common spectral point. The three-point fit is a statement about one wire profile; it does not prove compatibility of several such fits in the same price selection.
