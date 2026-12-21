# R157c: bracketing low anchors exclude two different interior pages at uncontrolled height ratios

Consider a finite marked metric with a literal Euclidean-book realization and a curvature −1 hyperbolic realization. Let two old anchor marks have spine longitudes \(0,L\), \(L>0\), and heights at most \(m\). They may belong to any pages or lie on the spine. Let two further marks \(P,Q\) be in different open pages, with longitudes \(x_P,x_Q\in(0,L)\) and positive heights \(h_P,h_Q\). Set
\[
 H=\max(h_P,h_Q),\quad
 t=\frac{h_Q x_P+h_P x_Q}{h_P+h_Q},\quad
 G=1-\frac{\cosh(t-L/2)}{\cosh(L/2)} .
\]
The exact table must satisfy
\[
 \boxed{\;\;m\ \ge\ \frac{H^2 e^{-L}}{6(1+\sqrt{L^2+H^2})^2}\,G.\;\;} \tag{1}
\]
There is no upper bound on \(H\), no lower bound on the smaller inner height, and no bound on the height ratio. This is a bracketing restriction, not an absolute page count.

## 1. The correct common fraction and an upper comparison for true hyperbolic distances

Unfold the two pages of \(P,Q\) into a plane with respective signed heights \(h_P,-h_Q\). Their straight segment meets the unfolded spine at \(t\). The sum of the two planar legs to that intersection is the exact book distance \(d(P,Q)\). Set \(r_i=\sqrt{(t-x_i)^2+h_i^2}\), so \(r_P+r_Q=d(P,Q)\).

The true hyperbolic anchor length \(D\) is at least \(L\) by the book formula. On their actual hyperbolic segment let \(Z\) be the point at normalized fraction \(\lambda=t/L\). Hyperboloid geodesic interpolation gives
\[
 \cosh d_H(Z,i)=
 \frac{\sinh((1-\lambda)D)}{\sinh D}\cosh d_H(A,i)
 +\frac{\sinh(\lambda D)}{\sinh D}\cosh d_H(B,i).
\]
For \(0<c<1\), \(D\mapsto\sinh(cD)/\sinh D\) is decreasing because \(u\coth u\) is strictly increasing for \(u>0\). Put \(k_i=h_i+m\). Whether or not an anchor and the mark \(i\) share a page, their exact distances satisfy
\[
 d(A,i)\le\sqrt{x_i^2+k_i^2},\qquad
 d(B,i)\le\sqrt{(L-x_i)^2+k_i^2}.
\]
Replacing the anchor length in the coefficients by \(L\) and the distances by these upper bounds proves \(\cosh d_H(Z,i)\le Y_i(t)\). Here \(Y_i''=Y_i\) on \([0,L]\) and its endpoint values equal those of
\[
 S_i(u)=\cosh R_i(u),\qquad R_i(u)=\sqrt{(u-x_i)^2+k_i^2}.
\]
No unknown reference spine points are introduced into the actual hyperbolic realization; \(Y_i,S_i\) are scalar comparison functions.

## 2. A curvature saving independent of the small inner height

For \(k=k_i\) and \(R=R_i(u)\), differentiation gives
\[
 S_i-S_i'' =\frac{k^2}{R^2}\cosh R\,\bigl(1-\tanh R/R\bigr).
\]
For \(R>0\), \(\tanh v\ge v/(1+v)\) follows from \(e^{2v}\ge1+2v\), and
\[
 1-\tanh R/R=\frac1R\int_0^R\tanh^2 v\,dv
 \ \ge\ \frac{R^2}{3(1+R)^2}.
\]
Since \(R\le\sqrt{L^2+k^2}\) and \(\cosh R\ge\cosh k\) on the reference interval,
\[
 S_i-S_i''\ \ge\ A_i,\qquad
 A_i=\frac{k^2\cosh k}{3(1+\sqrt{L^2+k^2})^2}.
\]
The function \(g(u)=1-\cosh(u-L/2)/\cosh(L/2)\) has zero endpoints and \(g-g''=1\). The one-dimensional maximum principle applied to \(S_i-Y_i-A_i g\) gives \(S_i(t)-Y_i(t)\ge A_iG\). Indeed a negative interior minimum would have \(f-f''<0\). By the supporting tangent inequality for convex cosh, with \(r_{i,m}=R_i(t)>0\),
\[
 d_H(Z,i)\le r_{i,m}-\frac{A_iG}{\sinh r_{i,m}}.
\]
Also \(r_{i,m}\le r_i+m\). For the larger-height mark only, use
\(\cosh k/\sinh r_{i,m}\ge e^{k-r_{i,m}}\ge e^{-L}\), and the increase of \(k/(1+\sqrt{L^2+k^2})\) in \(k>0\), to lower-bound the saving by
\(H^2 e^{-L}G/[3(1+\sqrt{L^2+H^2})^2]\).
Discard the nonnegative saving from the smaller-height mark. Summing the distances through the actual hyperbolic point \(Z\) and using \(r_P+r_Q=d(P,Q)\) yields (1). The proof still works when the smaller inner height tends to zero through arbitrary positive values; it does not label a zero-height point as inhabiting an open page.

## 3. Height-order cut and a countercontrol to a ratio-only conclusion

If \(1\le L\le2\) and both inner longitudes are in the middle half of the anchor interval, then \(G\ge 2\sinh(L/8)\sinh(3L/8)/\cosh(L/2)>3/64\). If \(H\ge1\), then
\[
 \frac{H^2}{(1+\sqrt{L^2+H^2})^2}>
 \frac{16}{169}>\frac1{11},\qquad e^{-L}>\frac18.
\]
Thus \(m>1/11264>1/12000\). In particular two anchors below height \(1/12000\) exclude the following arrangement: in the middle half one page has a mark of height at least 1 and some other open page has any mark at all there, no matter how small its height. For two actual spine anchors (\(m=0\)), (1) excludes any two distinct pages represented over their open longitude interval, with no span or height restrictions.

The longitude aperture is substantive. Fix \(a=5/4\) and take arbitrary \(M>1\). Put four marks on four different pages at the *same* longitude, with heights whose inverse values \(a_i=\coth h_i\) are
\[
 (M+2a+2\sqrt{1+2aM+a^2},\ M,\ a,\ a).
\]
These are exact four-mark hyperbolic book tables with two heights \(\log3>1\) and two heights tending to zero as \(M\to\infty\). Indeed their cosh matrix congruently normalizes, by dividing entry \(ij\) by \(\sinh h_i\sinh h_j\), to \(aa^\top+\boldsymbol1\boldsymbol1^\top-2I\), where the vector \(a\) has the four listed inverse values. The displayed first value gives \(2\sum a_i^2-(\sum a_i)^2=4\). The two nonzero eigenvalues of \(aa^\top+\boldsymbol1\boldsymbol1^\top\) are those of the \(2\times2\) Gram matrix of \(a,\boldsymbol1\), one of which equals 2 by that identity; the other exceeds 2 by the trace. Thus the cosh table has one positive and two negative eigenvalues and one zero. It factors as unit timelike hyperboloid vectors, with all pair cosh entries \(>1\), so the vectors are on one sheet and give exactly the desired distances. There is no separated low-anchor pair in this countercontrol. Consequently a height ratio alone cannot imply the bracketing no-go.
The analytic estimates and the common-longitude control were independently checked. No compatible spectral price is assumed in this metric statement.
