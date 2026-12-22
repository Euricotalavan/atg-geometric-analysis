# R165. A single assisted-tensor test for a capped positive cross row

**Scope.** Fix one ground field and three actual registered anchors \(O,F,G\) with physical lengths \(OF=A>0\), \(OG=B>0\) and (for the hyperbolic target) \(FG=h(A,B)\). Fix the **full** physical anchor price \(H\), not just these wire lengths. Let \(\delta=H(\Delta_{\{O,F,G\}}(2))>0\); the star bound gives \(\delta\le A+B\). For \(0\le a\le A,\ 0\le t\le B\), write \(x_*,y_*\) for the true affine fractions of the two actual anchor segments at those arclengths and \(d_*=d(x_*,y_*)\). The test below gives a finite-tensor interval for \(d_*\), with a uniform explicit error independent of the choice of anchor character. It supplies neither an anchor character realizing the full cross nor an effective general routine for evaluating assisted prices.

Use [Zhou v3 Definition 3.13 and Theorem 3.14, pp. 54–55](https://arxiv.org/pdf/2611.38525v3#page=54). Write \(\phi\) for the normalized anchor spectral point, so \(H=\delta p_\phi\), and set \(\beta_H=\delta\beta_\phi\). By Theorem 3.14 this is the minimum physical price over same-scale extensions of \(\phi\) to the chosen auxiliary legs, with all padded old prices fixed. Such an extension still has binary diagonal price \(\delta\) on the entire label set (Definition 3.12). The actual prescribed points of the anchor hull give one such extension by [Thm. 3.15 and Lemma 3.18](https://arxiv.org/pdf/2611.38525v3#page=55). Other extensions may move the new points outside the hull; the proof below allows that. Proposition 4.5 gives a related saturation evaluation on one segment by many mixed products. The construction here uses one finite direct-sum penalty at each chosen accuracy, with an explicit error on two rays in a common hull.

## 1. A direct sum encodes the four axial caps jointly

Adjoin two formal auxiliary slots \(x,y\) to \(O,F,G\). Let \(E_i\) be the binary wires on \(Ox,Fx,Oy,Gy\), respectively, and let the required caps be
\[
 r=(a,\ A-a,\ t,\ B-t).
\]
In any extension write \(d_i\) for these physical wire prices and \(g=\max_i(d_i-r_i)\). Triangle inequality for each anchor pair gives \(g\ge0\). If \(g=0\), both respective upper bounds saturate because their sums are at least \(A\) and \(B\), so the auxiliary labels are exactly the prescribed fractions \(x_*,y_*\) in the canonically identified priced hull. Using just the total of the radial wire prices would not pin these particular fractions.

Put \(C=\max(A,B)\). Let \(L=E_{OF}\), a binary anchor wire of known price \(A\). For an integer \(N\ge1\), define the five-slot tensor
\[
 P_N=\bigoplus_{i=1}^4
       \left(E_i^{\otimes N}\otimes
             L^{\otimes m_i}\right),\qquad
 m_i=\left\lceil \frac{N(C-r_i)}A\right\rceil .
\]
Every displayed tensor is padded to the same five slots by trivial factors before the direct sum; zero repetitions mean the unit. The operation is the normalized spectral direct sum on the full label set, not an ordinary sum of arrays in the same small local spaces. The exponents are nonnegative integers; \(\lceil \cdot\rceil\) is a prescription in terms of the given geometric quantities and need not assume the caps rational.

Since \(Am_i-N(C-r_i)\in[0,A)\), log-sum-exp on the complete five-slot support gives
\[
 Ng\ \le\ H(P_N)-NC\ \le\ Ng+A+2\delta .
\]
Here \(H\) on the left means the physical extension on those slots. The lower bound uses the single largest summand, the upper uses four summands and \(\delta\log_2 4=2\delta\).

## 2. Quantitative exact-row test

Let \(W=E_{xy}\) be the output binary wire, and for each integer \(n>2\) use the **one** nonzero tensor
\[
 U_n=W^{\otimes n}\otimes P_{n^2},\qquad
 R_n=\frac{\beta_H(U_n)}{n}-nC .
\]
Then
\[
 \boxed{\quad
 d_*-\frac{(\sqrt A+\sqrt B)^2}{4(n-2)}
 \ \le\ R_n\ \le\
 d_*+\frac{A+2\delta}{n}.
 \quad}
\]
To prove the upper bound, use the extension with \(x=x_*,y=y_*\), where \(g=0\). For the lower bound take any same-scale extension in a complete CAT(0) priced realization; its anchor hull is that of \(H\). The CAT(0) squared-distance bound gives
\[
 d(x,x_*)^2\le 4(a/A)(1-a/A)Ag+g^2\le Ag+g^2 ,
 \qquad d(y,y_*)^2\le Bg+g^2.
\]
Indeed both endpoint lengths are at most their target caps plus \(g\), and the exact anchor length is \(A\) or \(B\) in the corresponding inequality. Thus
\[
 d(x,y)+ng\ge
 d_*-(\sqrt A+\sqrt B)\sqrt g+(n-2)g
 \ge d_*-\frac{(\sqrt A+\sqrt B)^2}{4(n-2)} .
\]
The direct-sum lower bound and minimization over the same-scale extensions give the result. All constants are uniform over the whole fixed-wire anchor fiber since \(\delta\le A+B\).

For the target \(h=\operatorname{acosh}(\cosh a\cosh t)\), any finite \(n\) obstructs that older anchor character if its \(R_n\) lies outside the displayed interval with \(d_*\) replaced by \(h\). Conversely if all \(n>2\) pass, \(R_n\to d_*\) with the explicit rate, so \(d_*=h\). A high excursion can, in principle, be certified by one actual finite boundary tensor: if
\[
 \beta_H(U_n)>nh+n^2 C+A+2\delta ,
\]
its defining supremum supplies some finite power \(q\ge1\) and one tuple of local auxiliary-leg functionals whose **nonzero** contracted three-anchor tensor has price exceeding \(q(nh+n^2 C+A+2\delta)\). A low excursion instead needs a valid upper bound for \(\beta_H(U_n)\), e.g. a demonstrated extension with sufficiently low price. An arbitrary sample of contractions cannot certify the latter.

The row tests characterize a positive finite menu by applying one such family at each of its requested \(x,y\) fractions in the **same full anchor character**; each exact row is on the same canonical pair of rails. If a compact fixed-wire anchor fiber has no realization of a prescribed finite menu, continuity of its canonical mixed rows gives a positive minimum of the maximum row discrepancy. For a sufficiently large common \(n\), the explicit uniform bounds above then guarantee a rejection by at least one of this finite menu's tensors in every anchor character. This does not prove such a discrepancy exists for any particular hyperbolic menu, or give an algorithm to optimize across all characters. Center and tail witnesses on unrelated anchors or unbounded moving caps do not meet the hypotheses.

## 3. Two explicit rejected anchor characters with the same H² wires

Take \(A=B=1,\ a=t=1/2,\ J=h(1,1)\), and \(\eta=h(1/2,1/2)\). The Euclidean comparison triangle with sides \(1,1,J\) is a genuine price anchor and gives \(d_*=J/2\). Put \(L(r)=h(r,r)=2\operatorname{arsinh}(\sinh r/\sqrt2)\). Direct differentiation gives
\[
 L''(r)=\frac{\sinh r/\sqrt2}{(1+\sinh^2r/2)^{3/2}}>\frac1{12}
 \qquad(1/4\le r\le3/4),
\]
using \(\sinh r\ge1/4,\ \sinh(3/4)<1,\ (3/2)^{3/2}<2\). In the standard integral formula for \(\tfrac12(L(0)+L(1))-L(1/2)\), the kernel is at least \(1/8\) on \([1/4,3/4]\), so \(J/2-\eta>1/192\).

A genuine priced tripod, from three distinct pages of the common-longitude R135 book, has the same boundary lengths if its arms from the branch to \(O,F,G\) have lengths \((2-J)/2,J/2,J/2\), respectively. Here \(1<J<2\) by the hyperbolic cosine law, and the two half-fractions lie beyond the common branch; their mutual distance is \(d_*=J-1\). In fact \(J<1.6\) and \(\eta>.7\). These follow directly from the positive series: \(\cosh1<1.55\) and \(\cosh1.6>2.55\), whereas \(\cosh .7<1.256\) and \(\cosh^2(.5)\ge1.125^2=1.265625\). The tripod's \(d_*\) is therefore more than \(.1\) below the target.

For both **full anchor characters** (over the same admitted field), \(\delta\le2\), so at \(n=1200\) the two error bars sum to at most \(1/1198+5/1200<1/192\). Thus the same explicit tensor \(U_{1200}\) rejects the Euclidean anchor character by a high excursion and the tripod anchor character by a low excursion, despite their identical hyperbolic boundary wire table. Nothing here excludes other full anchor characters in that fiber.