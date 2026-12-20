# R56: The center-deleted point-gluing obstruction at every inner-to-outer ratio

Take signed inner marks at radius \(a\) and outer marks at radius \(T\) on two perpendicular hyperbolic axes, \(0<a<T\), omitting the center. The structural argument of [R52](R52-center-deletion-hilbert-point-gluing-obstruction.md) applies to this table with the unit increments replaced by \(T-a\). We prove the resulting strict no-go for finite trees of point-glued Hilbert blocks for **every \(0<a<T\)**. On the ratio \(T=2a\) there is also the separate certified argument of [R54](R54-all-radius-center-deletion-obstruction.md).

Write \(x=h(a,a), y=h(T,T), J=h(a,T)\), \(z^2=x^2-2a^2\), \(K=2T-y\). Here \(h(u,v)=\operatorname{arcosh}(\cosh u\cosh v)\). Strict triangle inequalities give \(x<2a\) and \(J<x+T-a\), and strict convexity of \(\log\cosh\) gives \(x+y<2J\) because \(\cosh^2J=\cosh x\cosh y\). These give the respective contradictions to the mixed 2–2 split, the 1–3 branch, and the axial 2–2 split in R52. Hence all four inner marks are in one Hilbert block. Sign equalities force perpendicular inner axis directions and orthogonal midpoint offset of length \(z\); the symmetric mixed distances force a common exit cap \(t\). The remaining equations are exactly
\[
 K=2t-\sqrt{2t^2+z^2},\qquad
 J_*=T-t+\sqrt{a^2+t^2+z^2}.
\]
A successful realization would require \(J=J_*\). We always have \(a<t<T\): \(2s-h(s,s)\) increases strictly in \(s>0\), and \(h(s,s)^2-2s^2\) does as well, since \(h(s,s)>\sqrt2s\) and its derivative is \(2\cosh s/\sqrt{\cosh^2s+1}>\sqrt2\). The increasing function \(2t-\sqrt{2t^2+z^2}\) is thus smaller than \(K\) at \(a\) and greater than \(K\) at \(T\).

## All ratios: comparison of the actual and required caps

Fix \(a>0\), vary \(T\ge a\), and put \(W=x^2-a^2\) with \(x=h(a,a)\) fixed. Set
\[
 E=h(a,T)-T,\quad k=\tanh T,\quad b=\sqrt{2-k^2},\quad
 Q=\frac{W-E^2}{2E}.
\]
The mixed distance would match at cap \(Q\), i.e. \(J=T-Q+\sqrt{Q^2+W}\). The actual outer-pair cap \(t(K)=K+\sqrt{(K^2+z^2)/2}\) is strictly convex in \(K\). We show \(Q\) is strictly concave in the same variable, and has the same value and tangent at \(T=a\).

The defining hyperbolic equation is \(\cosh a=\cosh E+k\sinh E\). It gives \(E_k=-1/(1+k c)\) for \(c=\coth E\), while \(K_k=2/[b(b+1)]\) by diagonal differentiation. In particular \(K\) increases. One has
\[
 Q_K=\frac{(1+W/E^2)b(b+1)}{4(1+kc)}>0,\quad
 \frac{d}{dk}\log Q_K
 =\frac{\Lambda-c}{1+kc}
 -\frac{k(c^2-1)}{(1+kc)^2}
 -\frac{k(2b+1)}{b^2(b+1)},
 \qquad
 \Lambda=\frac{2W}{E(E^2+W)}.
\]
We bound the first two terms from above. The function \(h(a,T)^2-T^2\) increases with \(T\): its derivative is positive because \(h_T=\tanh T/\tanh h\) and the function \(u/\tanh u\) increases strictly for \(u>0\). Evaluating at \(T=a\) yields \(W\le E(E+2T)\), hence \(\Lambda\le 2/E-1/(E+T)\). For fixed \(\Lambda\), the sum of the first two terms decreases with \(c\): its derivative is
\[
-\frac{1+k\Lambda}{(1+kc)^2}
-\frac{2k(c+k)}{(1+kc)^3}<0.
\]
Using \(c=\coth E\ge1/E\), the resulting upper bound for those terms is
\[
\frac{E}{(E+k)^2}\left(\frac{T-k}{E+T}+kE\right)
\le \frac{T-k}{4kT}+k\left(\frac{T}{T+k}\right)^2.
\]
Here \(E/(E+k)^2\le1/(4k)\), and \(0<E<a\le T\) by the triangle inequality. Now \(T/k=\operatorname{artanh}(k)/k\le 1/(1-k^2)\), by bounding the increasing integrand of \(\operatorname{artanh}\). It follows that the preceding upper bound, divided by \(k\), is at most
\[
\frac14+\frac1{b^4}
  <\frac{3}{2b^2}
  \le\frac{2b+1}{b^2(b+1)}.
\]
The strict inequality is immediate from \(6u-u^2-4>0\) for \(1\le u=b^2\le2\). This proves the logarithmic derivative negative. Since \(K_k>0\), the function \(Q\) is strictly concave in \(K\).

At \(T=a\), \(J=x\), \(E=x-a\) and \(Q=t=a\). The identity \(K=2t-\sqrt{2t^2+z^2}\) gives \(t_T(1-a/x)=K_T/2\) there. Also \(K_T=2-2\,\partial_2 h(a,a)\) by diagonal symmetry. Thus the derivative at \(T=a\) of \(T-t+\sqrt{t^2+W}\) is \(1-K_T/2=\partial_2 h(a,a)\), the same as the derivative of \(J\). The derivative of \(-t+\sqrt{t^2+W}\) in \(t\) is nonzero, so the cap derivatives \(Q_T,t_T\), and hence their derivatives in \(K\), agree at that endpoint. Strict convexity and strict concavity give \(t(K)>Q(K)\) for every \(T>a\). The mixed expression strictly decreases with the cap, so \(J_*(t)<J\) for every \(0<a<T\).

This is a uniform analytic proof, with no interval sweep or restriction on the ratio. It is an obstruction only for the center-deleted table in the finite point-gluing architecture already specified. The two shorter local estimates below are independent checks in their stated ranges.

## An independent bound when the inner radius is small

Let \(b=\tanh T,\ c_0=2-\sqrt2\) and \(t_0=K/c_0\le t\). Under the substitution \(w=\tanh s\), \(K\) is the integral from 0 to \(b\) of \(F(w^2)=2/[R(R+1)]\), \(R=\sqrt{2-w^2}\). This follows by differentiating \(2s-h(s,s)\). For \(0\le v<1\), \(F'(v)=(2R+1)/(R^3(R+1)^2)>1/5\): the expression decreases as \(R\) increases up to \(\sqrt2\), and its value there exceeds \(1/5\). Since \(F(0)=c_0<3/5\), integration gives
\[
t_0>b+\frac{b^3}{15c_0}>b+b^3/9 .
\]
For \(a\le1\) the bound \((h(s,s)')^2\le2+\sinh^2s\) and Cauchy–Schwarz give \(z^2\le16a^4/27\), using \(\sinh s\le4s/3\) on \([0,1]\). The true mixed increment \(W=h(a,T)-T\) satisfies \(W\ge\sqrt{a^2+b^2}-b\), by integrating the derivative in \(a\) and replacing \(\sinh s\) by \(s\). The cap that would match the desired mixed distance would therefore obey
\[
 t_{\rm req}=\frac{a^2+z^2-W^2}{2W}
 \le b+\frac8{27}a^2(\sqrt{a^2+b^2}+b).
\]
When \(a\le2b/5\), the term after \(b\) is less than \(b^3/9\) (use \(\sqrt{29}/5<11/10\)). Hence \(t>t_{\rm req}\), so the strictly decreasing mixed-distance formula gives \(J_*(t)<J\).

## Large inner hyperbolic diameter

Set \(m=(x+y)/2,\ n=(y-x)/2,\ s=\sqrt{2t^2+z^2}\), and
\[
\theta=\arctan(\sinh n/\cosh m)=\tfrac12\int_x^y\operatorname{sech} u\,du.
\]
The integral identity follows by the difference and half-angle tangent formulas for \(\arctan(\sinh u)\). The hyperbolic identity gives \(\log\cosh J-\log\cosh m=-\log\cos\theta\ge\theta^2/2\). Since the derivative of \(\log\cosh\) is at most 1, \(J-m\ge\theta^2/2\).

Viewed as a function of \(y=h(T,T)\), the deficit \(K(y)\) has derivative \(\sqrt{1+\operatorname{sech}y}-1\le\operatorname{sech}y/2\). On the Euclidean side \(K=\sqrt{2(s^2-z^2)}-s\), whose derivative in \(s\) is at least \(\sqrt2-1\); at \(T=a\) the value of \(s\) is \(x\). Hence \(s-x\le\theta/(\sqrt2-1)\). Write \(\operatorname{RMS}(x,s)=\sqrt{(x^2+s^2)/2}\) and \(\operatorname{AM}(x,s)=(x+s)/2\). Direct substitution gives
\[
J_*-m=\operatorname{RMS}(x,s)-\operatorname{AM}(x,s)
\le\frac{(3+2\sqrt2)\theta^2}{4(x+s)}.
\]
Because \(s>x\), this is strictly below \(\theta^2/2\) whenever \(x\ge(3+2\sqrt2)/4\). It follows that \(J>J_*\) in this second region too.

All conclusions exclude the specified point-gluing class only, not arbitrary spectral points. No Lean formalization of the geometric or differential argument is claimed.
