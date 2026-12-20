# R56: Eight-point obstruction at variable inner-to-outer ratios, two analytic regions

Take signed inner marks at radius \(a\) and outer marks at radius \(T\) on two perpendicular hyperbolic axes, \(0<a<T\), omitting the center. The structural argument of [R52](R52-center-deletion-hilbert-point-gluing-obstruction.md) applies to this table with the unit increments replaced by \(T-a\). We prove the resulting strict no-go for finite trees of point-glued Hilbert blocks in two regions: either \(a\le(2/5)\tanh T\), or \(h(a,a)\ge(3+2\sqrt2)/4\). The separate [R54 theorem](R54-all-radius-center-deletion-obstruction.md) covers every radius on the line \(T=2a\). General intermediate ratios remain open in this note.

Write \(x=h(a,a), y=h(T,T), J=h(a,T)\), \(z^2=x^2-2a^2\), \(K=2T-y\). Here \(h(u,v)=\operatorname{arcosh}(\cosh u\cosh v)\). Strict triangle inequalities give \(x<2a\) and \(J<x+T-a\), and strict convexity of \(\log\cosh\) gives \(x+y<2J\) because \(\cosh^2J=\cosh x\cosh y\). These give the respective contradictions to the mixed 2–2 split, the 1–3 branch, and the axial 2–2 split in R52. Hence all four inner marks are in one Hilbert block. Sign equalities force perpendicular inner axis directions and orthogonal midpoint offset of length \(z\); the symmetric mixed distances force a common exit cap \(t\). The remaining equations are exactly
\[
 K=2t-\sqrt{2t^2+z^2},\qquad
 J_*=T-t+\sqrt{a^2+t^2+z^2}.
\]
A successful realization would require \(J=J_*\). We always have \(a<t<T\): \(2s-h(s,s)\) increases strictly in \(s>0\), and \(h(s,s)^2-2s^2\) does as well, since \(h(s,s)>\sqrt2s\) and its derivative is \(2\cosh s/\sqrt{\cosh^2s+1}>\sqrt2\). The increasing function \(2t-\sqrt{2t^2+z^2}\) is thus smaller than \(K\) at \(a\) and greater than \(K\) at \(T\).

## Small inner radius relative to the outer radius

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

Both conclusions are analytic and exclude a named finite point-gluing class only. There is no claim about arbitrary spectral points or that the two regions cover all variable ratios.
