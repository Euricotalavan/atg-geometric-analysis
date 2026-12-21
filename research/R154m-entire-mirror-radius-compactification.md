# R154m. The entire mirror-family radius search is compact after a divided difference

No R152 two-mirror 26-wire slate exists for \(0<r_1\le1/8\), with **any** \(r_2>r_1\) and arbitrary station positions. Combining this with the large-smaller-radius theorem and the asymmetric-large-second-radius theorem puts all candidate radii into a bounded positive rectangle. In particular the cap screen can be posed on a compact two-dimensional radius domain even after closing the radius-gap boundary.

## Explicit small-first-radius exclusion

Recall \(u(r)=\tanh^2 r/r\). If \(u(r_2)\ge u(r_1)\), the strict-concavity branch of the [universal criterion](R154k-mirror-single-inflection-cap-criterion.md) already excludes the model. Otherwise \(r_2>1\), since \(u\) strictly increases through 1. Also \(u(r_1)\le r_1\), while
\[
 u(r_2)\ge \tanh^2(1)/r_2>\frac{9}{16r_2}
\]
using \(e^2>7\) and \(\tanh1>3/4\). Thus \(r_1r_2>9/16\), so \(r_2>4.5\).

For every \(0\le s\le1\), let \(\delta_r(s)=d_r(s)^2-(s+\log\cosh r)^2\). The concave tangent of \(z\mapsto\operatorname{acosh}(z)^2\) at \(z=\cosh s\) gives
\[
 \frac{\delta_{r_1}(s)}{r_1}\le
 2s\coth s\,\frac{\cosh r_1-1}{r_1}
 <\frac83\frac{1.02}2\,r_1\le .17.
\]
Use \(s\coth s\le\coth1<4/3\) and \(\cosh r_1-1\le r_1^2\cosh(1/8)/2<1.02\,r_1^2/2\); the continuous tangent at \(s=0\) has the same bound. The elementary \(\cosh(1/8)<1.02\) follows immediately from its positive series, e.g. bounding the remainder by twice its first term.

For the larger radius put \(l=\log\cosh r_2=r_2-\log2+\eta\) with \(0<\eta\le e^{-2r_2}\), and \(\psi(s)=\log(1+e^{-2s})\). The exact quadratic formula yields \(d_{r_2}\ge r_2+\log\cosh s\). Thus \(d_{r_2}-(s+l)\ge\psi(s)-e^{-2r_2}\), and \(d_{r_2}+s+l>2r_2-\log2\). The first lower bound is positive; since \(7<e^2<8,\ \log2<.7,\ r_2>4.5\), we get
\[
 \frac{\delta_{r_2}(s)}{r_2}>
 (2-.7/4.5)(1/9-.001)>.20.
\]
Here \(\psi(s)\ge\log(1+e^{-2})>1/9\) and \(e^{-2r_2}<e^{-8}<.001\). Consequently \(J(s)=(r_2\delta_{r_1}(s)-r_1\delta_{r_2}(s))/(r_2-r_1)<0\) on the whole cap interval, in particular at the unique \(\sigma\in(0,1)\). The cap criterion rules out all station choices.

## Closing the remaining radius domain

The [gap-free large-\(r_1\) theorem](R154i-large-mirror-all-stations.md) excludes all \(r_2>r_1\) once \(r_1\ge R_*\). On the remaining compact smaller-radius interval \([1/8,R_*]\), the [asymmetric theorem](R154j-asymmetric-mirror-radius-compactness.md) excludes all sufficiently large \(r_2\), uniformly. Thus all candidates obey \(1/8<r_1<R_*\) and \(r_2\le M\) for a finite uniform \(M\).

For a compact cap screen, use the closure \(1/8\le r_1\le R_*,\ r_1\le r_2\le M\), treating each radius divided difference continuously on the diagonal. All profile functions are smooth in \(r>0\), so \(K,V,m_\infty,C_\infty\), the affine line of \(V\), and their needed station derivatives extend there by the corresponding radius derivatives. At equal positive radius \(r\), \(m_\infty=2\tanh r>0\) and \(C_\infty=2(\log\cosh r\tanh r-r)<0\); the open-interval root \(\sigma\) is still unique and continuous by strict monotonicity and the cap bound. Thus the two-radius scalar \(J(\sigma)\) is continuous through the diagonal, as is the radius divided difference of \(u\). The diagonal itself is not a candidate with distinct mirrors, and no estimate here claims the compact interior has been exhausted. The finite thresholds from the two large-radius arguments are existential unless their uniform bounds are made numerical.
