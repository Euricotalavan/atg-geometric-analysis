# The actual order-eleven torus opposite has an infinite common quotient

Keep the genuine exceptional \(P(3,2)\) unit-charge common orbifold presentation, now with actual opposite \(T(3,11)\) up to mirror and the original marked \(t,E,F\). Then the real common two-slope quotient is infinite, and so is the original group. This uses neither a prior hypothesis \(Q\ne1\) nor an unmarked half-turn triple. The smaller order-seven torus branch is separate.

## 1. Exact orientation-free geometric bounds and the two middle exponents

The trace proof in §1 of the [large-order angle exclusion](poincare-r03-every-actual-torus-opposite-of-order-at-least-thirteen-has-an-infinite-common-quotient.md) identifies \(\kappa=|\operatorname{tr}(tL)|/2=\cos(3\pi/r)\) on this same actual triangle signature for \(r=11\) as well: none of the other half-turn cases there has the \((2,3,11)\) signature. Put \(K=4\kappa^2,\ X=\lambda^2\), with positive \(\lambda,a,s\) and \(\tau=a/s\in(0,1)\) as before, and \(a^2=KX/(X-1)^2\). We use the exact bounds
\[
                         \frac{171}{100}<K<\frac{172}{100},
                         \qquad X>\frac{49}{10}.                         \tag{1}
\]
Here are rational certificates. Put \(l(x)=1-x^2/2+x^4/24-x^6/720\) and \(u(x)=1-x^2/2+x^4/24\), the alternating cosine bounds for \(0<x<1\). Since \(223/71<\pi<22/7\), we have \(669/781<3\pi/11<6/7\) and \(2\pi/11<4/7\). The following exact positive differences verify the necessary comparisons:
\[
\begin{array}{ll}
4l(6/7)^2-171/100=1098293633/276825744020, &
172/100-4u(669/781)^2=54453485906903256535383/55369201743855945581376400,\\
l(4/7)-21/25=29884/26471025,&
(67/25)^2-(49/10+10/49+2)=4797/61250 .
\end{array}
\]
For the \(X\) bound use [Philippe, Corollary 5.2 case \(p=3\), physical PDF p. 29](https://www.numdam.org/article/AIF_2008__58_7_2659_0.pdf#page=29): the smallest positive hyperbolic trace in \(\Delta(2,3,11)\) is \(1+2\cos(2\pi/11)>67/25\). Our \(L\) is genuinely hyperbolic, so \(\sqrt X+1/\sqrt X>67/25\); monotonicity on \(X>1\) and the last comparison establish (1).

The [actual five-passage narrowing](poincare-r03-actual-five-passage-torus-relations-have-only-two-marked-residual-patterns.md) leaves only \(C(\lambda^i)C(\lambda^j)C(\lambda^k)C(\lambda^\ell)P(w)\) with \(ijk\ell\ne0\). In the notation of §2 of the large-order proof, \(A(1)>0\) because \(K>1\), and the same sign test puts \(X^j\) strictly between \(D_k/A(i)\) and \(D_i/A(k)\). The mixed-sign \(i,k\) case is impossible: its endpoints and their reciprocals are bounded by \(\tau/A(1)\) and \(\tau D_1\), and both are strictly below \(X\). Indeed
\[
 \frac{\tau}{A(1)}=\frac {KX}{(K-1)X+1}<X,\qquad
 \tau D_1=\frac{X-\tau^2}{X-1}<X
\]
using \(K>1,\ X>2\). For \(i,k>0\) both endpoints are \(>1\) and at most
\[
             D_1/A(1)=X\,\frac{X-1+K}{(K-1)X+1}<X^2
\]
(the strict inequality is equivalent to \(K-1<(K-1)X^2\)). Therefore \(j=1\). For negative \(i,k\) the reciprocal interval forces \(j=-1\). Applying this same test to the cyclically restarted inverse word puts \(-\ell,-k,-j\) in those positions. Consequently all four exponents have the same sign and \(|j|=|k|=1\). Replace the word by its actual inverse and restart if needed, to take \(j=k=1\) and \(i,\ell>0\).

## 2. The remaining same-sign words cannot meet the exact product equation

For this case use the unscaled actual matrices \(G(x)=T D(x)T\) of the large-order proof. Set \(v=\lambda^i\) and \(M=G(v)D(\lambda)G(\lambda)\). The purported relation requires \(MD(\lambda^\ell)=\pm P(w)^{-1}\). In particular it requires \(M_{12}M_{21}=a^2\), since the positive diagonal does not change the product of the two off-diagonal entries, and the right-hand pair is \(-aw,-a/w\) up to an overall sign. Direct multiplication and \(a^2(X-1)^2=KX\) give
\[
 \frac{M_{12}}{as}=(1-K)v+(X-2+K)/v,\qquad
 \frac{M_{21}}{as}=(K-2+1/X)v+(1-K)/v.                         \tag{2}
\]
If \(i=1\), the two quantities are the nonzero opposites \(\pm(2-K)(X-1)/\lambda\), so their product is negative.

If \(i\ge2\), then \(v\ge X>49/10\). The negatives of the two quantities in (2) are now
\[
 f=(K-1)v-(X-2+K)/v,\qquad
 g=(2-K-1/X)v+(K-1)/v.
\]
By (1), \(f>(71/100)(49/10)-1>12/5\). Holding \(X,K\) fixed, \(g\) is increasing for \(v\ge X\): its derivative is bounded below by
\[
             28/100-10/49-(72/100)(10/49)^2=2757/60025>0.
\]
At \(v=X\), \(g>(28/100)X-1+(71/100)/X\), which is increasing for \(X>49/10\). At \(X=49/10\) the last lower bound exceeds \(1/2\) by \(207/12250\). Thus \(fg>6/5\), and \(M_{12}M_{21}=a^2s^2 fg>a^2\). This also contradicts the actual required equality. It covers every signed exponent pattern, not a finite sample of exponents.

There is consequently no relation through five passages at this actual opposite vertex. The same genuine Gersten–Stallings angle test as for the larger orders embeds its infinite opposite group and gives an infinite common two-slope quotient.
