# R155b. Global negative cap sign for the two-mirror 26-wire slate

For every \(0<r_1<r_2\), the scalar \(J(\sigma)\) in the [R154k mirror-cap criterion](R154k-mirror-single-inflection-cap-criterion.md) is strictly negative. Consequently the [R152e two-mirror 26-wire slate](R152e-two-mirror-tower-26-criterion.md) is impossible for **all** mirror radii, all station positions, and all book slopes. This is the specified slate with all mutual mirror wires exact and three stations shared between the two mirror orbits. It does not exclude a different missing-wire schedule or an asymmetric 26/28 realization. The proof is analytic; no interval search or unresolved boundary is used.

## At the cap, two equal values of a radial profile

Fix \(s>0\), let
\[
 d(r)=\operatorname{acosh}(\cosh r\cosh s),\qquad
 q(r)=s+\log\cosh r,\qquad
 m(r)=d(r)+q(r)-2r,\quad n(r)=d(r)-q(r).
\]
Write \(B(r)=d(r)^2+q(r)^2-2r^2=2r\,m(r)+(m(r)^2+n(r)^2)/2\). At \(s=\sigma\) the exact cap equation is \(B(r_2)=B(r_1)\): indeed the difference \(B(r_2)-B(r_1)\) equals \((r_2-r_1)[K(s)+m_\infty s+C_\infty]\) in the notation of the cap criterion.

We need \(m(r_i)>0\) at this cap. Put \(L=\log2\) and \(\mu=(\log3)/2\), so \(\mu+\log\cosh\mu=L\). To check that \(\sigma>\mu\), use \(x=\log\cosh r>0,\ f=\log\cosh s,\ H(x)=\operatorname{acosh}(e^x)^2\), and
\[
 Z(x)=\operatorname{acosh}(e^x)\coth(\operatorname{acosh}(e^x))-x-L.
\]
For \(v=\operatorname{acosh}(e^x)>0\), differentiation gives \(Z'(x)=-(v\coth v-1)\operatorname{csch}^2v<0\), and \(Z(x)\to0\) as \(x\to\infty\). Thus \(Z>0\). In this coordinate
\[
 B=H(x+f)+(s+x)^2-2H(x),\qquad
 \partial_x B=2[f+s-L+Z(x+f)-2Z(x)].
\]
The derivative is strictly negative at \(s=\mu\). Since \(x\) increases with \(r\), \(B(r_2)-B(r_1)<0\) at \(s=\mu\), while that difference strictly increases in \(s\) through its cap zero. Consequently \(\sigma>\mu\). At \(s=\sigma\), use \(d>r+\log\cosh s\) and \(q>r+s-L\) (or the exact quadratic expansion) to get
\[
 m=d+q-2r>s+\log\cosh s-L>0 .
\]

## A differential comparison at fixed positive \(s\)

From now on fix \(s=\sigma\) and write \(t=\tanh r\) and
\[
 a=\frac{e^{2r}-1}{e^{2d}-1}\in(0,1),\qquad \lambda=\frac{a}{2-a}.
\]
Here and below derivatives are in \(r\) with \(s\) fixed. Since \(d'=t\coth d\) and \(q'=t\),
\[
 n'=(1-t)a,\qquad -m'=(1-t)(2-a),\qquad \frac{n'}{-m'}=\lambda.
\]
One computes
\[
 \frac{a'}a=\frac{(1-t)(1-a)}{t}\,[1+a+t(2-a)]>0.
\]
For a direct derivation, logarithmically differentiate the two exponentials, substitute \(d'=t\coth d\), and use \(1/(e^{2d}-1)=a(1-t)/(2t)\). Thus \(\lambda\) increases strictly with \(r\).

We also have the stronger inequality \(n(r)<r\lambda(r)\) for every \(r>0\). To see it, differentiate \(r\lambda-n\), use \(r\ge t\), and multiply the resulting lower bound for the derivative by \((2-a)^2/a>0\). It is at least
\[
 t(2-a)^2-(1-a)(2-a)+2(1-t)(1-a)[1+a+t(2-a)].
\]
As a polynomial in \(t\in[0,1]\) with \(a\) fixed, this is concave; its endpoint values are \(3a(1-a)>0\) and \(2-a>0\). Therefore the derivative is strictly positive. The expression \(r\lambda-n\) tends to zero as \(r\downarrow0\), because then \(d,q\to s>0\) and \(a\to0\). This proves the inequality.

## Equal \(B\) implies the required strict cap sign

Let \(m_i=m(r_i)\), \(n_i=n(r_i)\), \(\Delta=r_2-r_1\), \(D_m=m_1-m_2>0\), and \(D_n=n_2-n_1>0\). We have \(D_m<2\Delta\) because \(-m'<2\). Also monotonicity of \(\lambda=n'/(-m')\) and the bound just proved give
\[
 D_n\ge \lambda(r_1)D_m>\frac{n_1}{r_1}D_m.
\]
At the cap the equality of \(B\)'s gives
\[
 \Delta m_2
 =\left(r_1+\frac{m_1+m_2}{4}\right)D_m
  -\frac{n_1+n_2}{4}D_n .
\]
Let \(X_i=(d_i^2-q_i^2)/r_i=n_i(2+m_i/r_i)\). Substituting the preceding identity,
\[
 r_1r_2(X_2-X_1)=
 \left[r_1(2r_2+m_2)+\frac{n_1(n_1+n_2)}4\right]D_n
 -n_1\left[r_1+r_2+\frac{m_1+m_2}4\right]D_m.
\]
The first bracket is positive, since \(m_2>0\). Replace \(D_n\) by its strict lower bound \(n_1D_m/r_1\) and divide out \(n_1D_m>0\). The remaining lower bound is
\[
 \Delta-\frac{D_m}{4}+\frac{m_2}{2}
 +\frac{n_1(n_1+n_2)}{4r_1}>0.
\]
Thus \(X_2>X_1\). By the definition of the affine-asymptote residual,
\[
 J(\sigma)=\frac{r_1r_2}{r_2-r_1}(X_1-X_2)<0.
\]
If \(u(r_2)\ge u(r_1)\), the strictly concave branch of the cap criterion already excludes the slate. Otherwise the now universally verified negative cap sign applies. Neither case permits three shared stations, completing the global obstruction in this specified geometry.
