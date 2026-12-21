# R152d. Three- and four-page caps for narrow spine-longitude strips

Use literal Euclidean books: marks on different open pages, with spine coordinates \(x_i,x_j\) and heights \(H_i,H_j>0\), have distance \(\sqrt{(x_i-x_j)^2+(H_i+H_j)^2}\). Suppose a marked metric is also realized by labeled sites in curvature \(-1\) hyperbolic plane. Fix a height floor \(h>0\), set \(c=\coth h\), and abbreviate
\[
q=\delta^2/(4h),\qquad B_c(q)=(c^2+1)(\cosh q-1)+2c\,\sinh q .
\]
The bounds below concern distinct open pages represented by marks of height at least \(h\) in a spine-longitude interval of width \(\delta\). There is no upper diameter or upper height assumption.

* **All heights:** if \(4B_c(q)<2\), there are at most **four** represented pages. In particular \(\delta\le\frac12\sqrt{h\tanh h}\) suffices.
* **Tall heights:** if \(h>\operatorname{arccoth}7\), put \(\gamma=(4-\max\{-8,c^2-6c-3\})/(4c^2+2)>0\). If \(3B_c(q)<\gamma\), there are at most **three** represented pages. The more elementary gate \(3q e^q(c^2+1)<\gamma\) is sufficient. A non-strict width specification implying it is \(\delta\le\sqrt{2h\gamma/[3e(c^2+1)]}\). For example, \(h=\log 2\) permits the non-strict width \(\delta\le2/5\).

This is a uniform stability consequence of the [exact common-longitude classification R152a](R152a-common-longitude-hyperbolic-fiber-classification.md), not a claim about unrestricted \(N(m)\).

## Common normalized Gram perturbation

Choose one mark from each of the candidate distinct pages. Its cosh Gram has diagonal 1 and off-diagonal entries \(\cosh d_{ij}\), where \(d_{ij}=\sqrt{(x_i-x_j)^2+(H_i+H_j)^2}\). After congruence by the diagonal with entries \(1/\sinh H_i\), the comparison with all \(x_i\) equal is
\[
G_0=aa^{\mathsf T}+\mathbf1\mathbf1^{\mathsf T}-2I,\qquad a_i=\coth H_i\in(1,c].
\]
Write \(E\) for the perturbation. It has zero diagonal. With \(L=H_i+H_j\ge2h\), the exact identity \(d_{ij}-L=(x_i-x_j)^2/(d_{ij}+L)\le q\) and cosh addition give
\[
0\le E_{ij}=\frac{\cosh d_{ij}-\cosh L}{\sinh H_i\sinh H_j}
\le (a_i a_j+1)(\cosh q-1)+(a_i+a_j)\sinh q
\le B_c(q).
\]
Here normalization removes any upper height constraint: \(\cosh L/(\sinh H_i\sinh H_j)=a_i a_j+1\), and the analogous sinh expression is \(a_i+a_j\). Also
\[
B_c(q)\le(c^2+1)(e^q-1)\le q e^q(c^2+1)
\]
since \(2c\le c^2+1\). A symmetric \(k\)-row perturbation therefore has operator norm at most \((k-1)B_c(q)\).

## Five pages are excluded by three fixed negative directions

For \(k=5\) the comparison matrix is \(-2I\) on the complement of \(\operatorname{span}\{a,\mathbf1\}\), of dimension at least three. If \(4B_c(q)<2\), the true normalized Gram is still strictly negative on that subspace, impossible for an H² cosh Gram, which is a pullback of the Lorentz form with only two negative directions. Under \(\delta\le\tfrac12\sqrt{h\tanh h}\), we have \(q\le1/(16c)\le1\). Taylor series give \(\cosh q-1\le q^2\), \(\sinh q\le2q\) there, hence
\[
B_c(q)\le \frac{1+c^{-2}}{256}+\frac14\le\frac1{128}+\frac14<\frac12 .
\]

## Four tall pages are excluded by a uniform negative spectral gap

For \(k=4\), the two update eigenvalues \(\lambda_+\ge\lambda_-\) are those of the \(2\times2\) Gram
\[
\begin{pmatrix}\sum a_i^2&\sum a_i\\[1pt]\sum a_i&4\end{pmatrix},
\qquad\lambda_+\ge4 .
\]
The separately convex polynomial \(F=2\sum a_i^2-(\sum a_i)^2\) is maximized on \([1,c]^4\) at a corner, by maximizing each coordinate in turn. At the five types with \(0,1,2,3,4\) entries equal to \(c\), its values are
\[
-8,\quad c^2-6c-3,\quad -8c,\quad -3c^2-6c+1,\quad -8c^2 .
\]
Thus \(F\le m(c)=\max\{-8,c^2-6c-3\}<4\) if \(1<c<7\), which is equivalent to \(h>\operatorname{arccoth}7\). The determinant identity \((\lambda_+-2)(\lambda_--2)=F-4\) yields
\[
2-\lambda_-=\frac{4-F}{\lambda_+-2}\ge
\frac{4-m(c)}{4c^2+2}=\gamma
\]
because \(\lambda_+-2\le\mathrm{tr}(G)-2\le4c^2+2\). The other two negative eigenvalues of \(G_0\) are \(-2\), also bounded away from zero by \(\gamma\le2\). This includes the rank-one update case \(\lambda_-=0\). If \(3B_c(q)<\gamma\), the perturbation leaves three negative directions; this again contradicts H² inertia.

For the non-strict width specification above, \(q\le\gamma/[6e(c^2+1)]<1\), so \(3qe^q(c^2+1)\le\gamma/2\). For \(h=\log2\), we have \(c=5/3\), \(\gamma=54/59\), and \(\delta\le2/5\) gives \(q<3/50\), since \(\log2>2/3\) by the atanh series. The bound \(e^q\le(1-q)^{-1}\) gives \(3qe^q(c^2+1)\le34/47<54/59\).

## Packing along a bounded longitude band

For a fixed height floor, choose any positive width \(\delta_0\) guaranteed by the appropriate cap. Divide a bounded spine-longitude interval of length \(W\) into \(n=\max\{1,\lceil W/\delta_0\rceil\}\) subintervals of width at most \(\delta_0\). At heights at least \(h\), the number of distinct represented open pages is then at most \(4n\), or \(3n\) under the tall-height gate. Page sets can overlap between subintervals, so this is a union upper bound only. In particular, infinitely many represented pages in a bounded longitude band would force heights towards zero. No unrestricted capacity bound follows when that height floor is removed, or when the longitude interval is unbounded.
