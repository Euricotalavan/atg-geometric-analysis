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

## 3. Localized and linear cuts with no longitude-span ceiling

For the higher mark write \(d=|x_H-t|=h_{\min}|x_P-x_Q|/(H+h_{\min})\), and take
\(0<r\le\min(t,L-t)\). Globally \(S_i-Y_i\ge0\) by the same differential comparison. On the shorter interval \([t-r,t+r]\), the higher mark's \(R_i\) lies between \(R_{\min}=\sqrt{(d-r)_+^2+k_i^2}\) and \(\sqrt{(d+r)^2+k_i^2}\); the difference \(S_i-Y_i\) has nonnegative boundary values there. Repeating the maximum-principle comparison now at this interval's midpoint gives the stronger local gate
\[
 \boxed{\quad
 m\ \ge\ \frac{H^2 e^{-\min(d,r)}}{6(1+\sqrt{(d+r)^2+H^2})^2}
                   (1-\operatorname{sech}r).\quad} \tag{2}
\]
Here the same tangent conversion uses \(\cosh R_{\min}/\sinh R_i(t)\ge e^{R_{\min}-R_i(t)}\ge e^{-\min(d,r)}\), and the same increasing height fraction permits replacement of \(k_i\) by \(H\). Thus if \(t\) is at least 1 from both anchors, \(d\le1\), and \(H\ge1\), then \(m>1/594\): the height fraction exceeds \(1/11\), \(e^{-d}>1/3\), and \(1-\operatorname{sech}1>1/3\). There is no upper longitude span, and \(|x_P-x_Q|\) can diverge as \(h_{\min}/H\to0\) while \(d\le1\). More generally, if \(d\le C H\), \(H\ge1\), and the crossing has depth at least 1, (2) with \(r=1\) gives the ratio-free bound \[m\ge\frac{e^{-1}(1-\operatorname{sech}1)}{6(1+\sqrt{(C+1)^2+1})^2}.\] For fixed \(r\), the lateral-distance dependence in (2) is only polynomial.

There is a stronger linear gate when this free local interval is long. Write \(k=H+m\),
\(R_{\max}=\sqrt{(d+r)^2+k^2}\), \(R_t=\sqrt{d^2+k^2}\). On the symmetric subinterval the differential equation \(Y''=Y\) gives
\[
 Y(t)=\frac{Y(t-r)+Y(t+r)}{2\cosh r}
      \le\frac{\cosh R_{\max}}{\cosh r}.
\]
By \(\operatorname{arcosh} y\le\log(2y)\) for \(y\ge1\), the higher mark's actual leg is at most
\(R_{\max}-\log\cosh r+\log(1+e^{-2R_{\max}})\).
Using \(R_{\max}-R_t\le (2dr+r^2)/(2H)\), \(R_t\le r_H+m\), and the unchanged upper bound \(r_{\min}+m\) for the other leg, gives
\[
 \boxed{\quad
 2m\ \ge\ \log\cosh r - \frac{2dr+r^2}{2H}
                    - \log(1+e^{-2H}).\quad} \tag{3}
\]
In particular \(m\ge (r/2)(1-(d+r/2)/H)-\log2\). If \(d\le H/4\) and the crossing is at least \(H/2\) from each anchor, taking \(r=H/2\) forces \(m\ge H/8-\log2\). If \(d+r/2\le H/2\) then \(m\ge r/4-\log2\). These are linear-in-height or linear-in-local-depth exact obstructions, not an approximation by large finite radii. Writing \(a=\min(t,L-t)\) and choosing \(r=\min(a,H-d)\) when \(d<H\) also gives
\[
 m+\log2\ \ge\ \frac{\min(a,H-d)(H-d)}{4H}.
\]
Hence along \(H\to\infty\), \(m=o(H)\), one cannot simultaneously have \(a/H\) bounded below by a positive number and \(d/H\le1-\epsilon\) for some fixed \(\epsilon>0\). In particular if \(L=O(H)\) and \(h_{\min}=o(H)\) then \(d/H\to0\), so the crossing must have depth \(a=o(H)\). This concerns the typed low-bracket geometry, not every noncompact four-double configuration.

## 4. Height-order cut and a countercontrol to a ratio-only conclusion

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
The localized comparison, linear bound, and common-longitude control were independently checked. This is a purely metric result with no compatible-price assumption.
