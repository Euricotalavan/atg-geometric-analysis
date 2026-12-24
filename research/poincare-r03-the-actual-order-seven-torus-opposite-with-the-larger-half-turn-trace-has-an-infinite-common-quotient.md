# The actual order-seven torus opposite with the larger half-turn trace has an infinite common quotient

Keep the genuine exceptional \(P(3,2)\) unit-charge presentation with actual opposite \(T(3,7)\) up to mirror and the same actual passages \(t,E,F,L\). Suppose the actual half-turn trace is \(\kappa=|\operatorname{tr}(tL)|/2=\cos(2\pi/7)\). Then its true common two-slope quotient, and hence the original group, is infinite. The other marked trace \(\cos(3\pi/7)\) is **not** covered.

## 1. An exact small trace gap in the true triangle projection

Use the actual hyperbolic projection \(\Delta(2,3,7)\) of this very opposite group. Take standard lifts \(A,B\) of the order-two and order-three rotations in those geometric coordinates, with traces \(0,1\) and \(\operatorname{tr}(AB)=\alpha=2\cos(\pi/7)>0\) (changing the sign of the lift of \(A\) if needed). These generate the whole projective triangle group, since the genuine order-seven vertex rotation is the inverse product and the geometric triangle is fundamental. Any lift-trace, in particular its absolute value, is of the form \(U+V\alpha+W\alpha^2\) with \(U,V,W\in\mathbb Z\). Indeed Cayley–Hamilton gives \(A^2=-I,\ B^2=B-I\) and the polarized relation \(BA=-AB+A+\alpha I\); these reduce every word in \(A^{\pm1},B^{\pm1}\) to the integral span over \(\mathbb Z[\alpha]\) of \(I,A,B,AB\). The monic minimal polynomial is \(x^3-x^2-2x+1\), with the other two roots \(\beta=2\cos(3\pi/7)\) and \(\gamma=2\cos(5\pi/7)\). This follows, for example, by factoring \(2\cos(7\theta)+2\) at \(x=2\cos\theta\) as \((x+2)(x^3-x^2-2x+1)^2\) and checking the rational root test.

Both other conjugates of the trace have absolute value at most two. This can be seen directly instead of assuming an arithmetic trace classification: for \(q=\beta\) or \(\gamma\), take the unit quaternion \(A_q=\mathbf i\) and
\[
 B_q=\tfrac12+\tfrac{\sqrt3}{2}
              (c_q\mathbf i+\sqrt{1-c_q^2}\,\mathbf j),
 \qquad c_q=-q/\sqrt3 .
\]
Here \(|q|<\sqrt3\), and the two matrices in the standard unit-quaternion \(SU(2)\) representation have traces \(0,1\) and product trace \(q\). The exact reduction of the same word above at \(q\) therefore gives its Galois-conjugate trace, and in \(SU(2)\) that lies in \([-2,2]\). Taking a negative to make the original trace positive preserves these two bounds.

Let \(P(x)=U+Vx+Wx^2\). If \(2<P(\alpha)\le5/2\) and \(P(\beta),P(\gamma)\in[-2,2]\), the only possibility is \(P(\alpha)=\alpha^2-1\). Here is a short integral check. One can use the rational isolations
\[
 1.80193<\alpha<1.80194,\qquad
 .44504<\beta<.44505,\qquad
 -1.24698<\gamma<-1.24697 ,
\]
obtained by substituting the endpoints in the cubic and using the order of the three roots. The respective divided differences between \(\alpha,\beta\) and between \(\beta,\gamma\) are in \([0,4.5/1.355]\) and \([-4/1.691,4/1.691]\). Their difference equals \(W(\alpha-\gamma)\), so \(W=0,1\). The first difference is \(V+W(\alpha+\beta)\), giving \(V=0,1,2,3\) for \(W=0\) and \(V=-2,-1,0,1\) for \(W=1\). With the displayed \(\alpha\) isolation, the interval \(2<U+V\alpha+W\alpha^2\le5/2\) gives this complete list:
\[
\begin{array}{c|c|c|l}
 W&V& U\text{ allowed by }\alpha &\text{further check}\\ \hline
 0&0,1,2&\text{none}&\\
 0&3&-3&P(\gamma)<-2\\
 1&-2&\text{none}&\\
 1&-1&1&P(\gamma)>2\\
 1&0&-1&\text{retained}\\
 1&1&-3&P(\beta)<-2 .
\end{array}
\]
All these are exact rational interval checks. In particular, for \(X=\lambda^2\) in the actual angle normalization, \(\sqrt X+1/\sqrt X=|\operatorname{tr}L|>2\), so either \(X\ge4\) or
\[
                         267/100<X<268/100.                       \tag{1}
\]
Indeed a trace \(\ge5/2\) gives \(X\ge4\), and for the retained value the displayed root isolation gives \(X+1/X+2=(\alpha^2-1)^2\) strictly between the values at \(267/100\) and \(268/100\).

## 2. Exact signs and off-diagonal products in both trace ranges

Keep \(K=4\kappa^2,a,s,\tau\) from the [actual order-eleven calculation](poincare-r03-the-actual-order-eleven-torus-opposite-has-an-infinite-common-quotient.md). Here \(K=\gamma^2\), so \(155/100<K<156/100\). The previous [five-passage narrowing](poincare-r03-actual-five-passage-torus-relations-have-only-two-marked-residual-patterns.md) leaves only the four-translation, one-reflection pattern, since our \(\kappa>1/2\); the same inequality already rules out four or fewer. We have \(K>1,\ X>2\). The middle-exponent proof of §1 of the order-eleven calculation uses only \(K>1,\ X>2\) for its three exact threshold comparisons. It therefore gives identical sign control here: all four translation exponents have one sign, and the two middle magnitudes are one. Invert and cyclically restart if needed to put \(j=k=1,\ i,\ell>0\).

Use exactly (2) of that calculation, with \(v=\lambda^i\). For \(i=1\) the off-diagonal signs are opposite because \(K<2\). For \(i\ge2\) the necessary product is still \(M_{12}M_{21}=a^2\); using the negatives of the two normalized entries, it is equivalent to \(fg=1/s^2\), where
\[
 f=(K-1)v-(X-2+K)/v,\qquad g=(2-K-1/X)v+(K-1)/v ,
 \qquad s^2=1+KX/(X-1)^2 .
\]
The inequality \(v\ge X\) follows from \(i\ge2\).

If \(X\ge4\), \(f>(55/100)X-1\ge6/5\). The derivative of \(g\) in \(v\ge X\) is positive, bounded below by \(44/100-1/4-(56/100)/16>0\). Hence \(g>(44/100)X-1+(55/100)/X\ge359/400\), with the last function increasing on \(X\ge4\). Thus \(fg>1>1/s^2\).

In (1), \(2/5<1/s^2<1/2\): the function \(X/(X-1)^2\) is decreasing for \(X>1\), and substitution of the rational endpoints with \(1.55<K<1.56\) gives \(1<KX/(X-1)^2<3/2\). For \(i=2\), \(v=X\); then
\[
 f=(K-1)X-1+(2-K)/X,\qquad
 g=(2-K)X-1+(K-1)/X .
\]
The same bounds give \(0<f<7/10,\ 0<g<9/20\), whose product is \(<2/5\). For \(i\ge3\), \(v\ge X^{3/2}>43/10\), \(X-2+K<224/100\), so \(f>(55/100)(43/10)-(224/100)/(43/10)>9/5\). The derivative of \(g\) is bounded below by \(44/100-100/267-(56/100)/(43/10)^2>0\), and at \(v=43/10\) it is the value of \(g\) that is bounded by
\[
 g>\big(44/100-100/267\big)(43/10)+(55/100)/(43/10)>2/5 .
\]
Thus \(fg>1/2\). These signed checks exhaust (1) and exclude the exact product equality in every exponent range.

No actual relation with at most five passages remains. The old marked triangle-of-groups theorem therefore gives the claimed infinite \(Q\) in the stated larger-trace order-seven case only.
