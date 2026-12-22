# R166: two assisted tensors per tolerance for a capped cross menu

Use one fixed field and one full physical anchor price \(H\) on \(O,F,G\), with \(OF=A>0\), \(OG=B>0\) and \(FG=h(A,B)\) for the target cross. Fix the **same** cap \(G\) throughout. Let \(\delta=H(\Delta_{\{O,F,G\}}(2))\le A+B\) and let \(\beta_H\) be the physical assisted price: [Zhou's same-scale extension theorem, pp. 54–55](https://arxiv.org/pdf/2611.38525v3#page=54) multiplied by \(\delta\). Each such auxiliary extension has full binary diagonal \(\delta\). Actual fractions in the anchor hull give one allowed extension by Zhou Lemma 3.18. This compresses R165 to two expressions per tolerance; it does not ensure computational savings.

## 1. Common penalty and output tests

Register \(q\ge1\) auxiliary rail slots in one layout; for each register its two endpoint wires \(E_i\) and prescribed caps \(r_i\) summing to the appropriate rail length. Put \(C_r=\max(A,B)\), \(L=E_{OF}\) (anchor price \(A\)), and, with all factors on the same padded full support, use the direct sum
\[
 P_N=\bigoplus_{i=1}^{2q} E_i^{\otimes N}\otimes
 L^{\otimes\lceil N(C_r-r_i)/A\rceil}.
\]
In any same-scale extension, put \(g=\max_i(d_i-r_i)\) for the axial cap excess. Triangle inequality gives \(g\ge0\) and \(g=0\) pins all desired fractions. Normalized additivity gives
\[
 Ng\le H(P_N)-NC_r\le Ng+D_r,\quad D_r=A+\delta\log_2(2q).
\]
For the \(m\ge1\) mixed rows, let \(W_e\) be the binary wire, \(h_e\) the target, \(C_m=\max h_e\), and \(\bar h=m^{-1}\sum h_e\). Use
\[
 K_n=\bigoplus_e W_e^{\otimes n}\otimes
 L^{\otimes\lceil n(C_m-h_e)/A\rceil},\qquad
 V=\bigotimes_e W_e .
\]
On any candidate placement \(H(K_n)/n-C_m\) is between its maximum mixed residual and that value plus \(D_m/n\), where \(D_m=A+\delta\log_2 m\). The value \(H(V)/m-\bar h\) is its exact mean mixed residual. For each integer \(n>2\), define
\[
 M_n=\frac{\beta_H(K_n\otimes P_{n^2})}{n}-C_m-nC_r,\qquad
 S_n=\frac{\beta_H(V^{\otimes n}\otimes P_{mn^2})}{mn}-\bar h-nC_r .
\]
The \(mn^2\) axial exponent in the mean test produces the same penalty coefficient \(n\) after normalizing.

## 2. Uniform comparison and compact limit

Let \(M_*,S_*\) be the maximum and mean residuals at the actual canonical fractions, for one fixed anchor character. Put
\[
 \ell_n=\frac{(\sqrt A+\sqrt B)^2}{4(n-2)},\qquad
 u^M_n=(D_r+D_m)/n,\qquad u^S_n=D_r/(mn).
\]
Then \(M_*-\ell_n\le M_n\le M_*+u^M_n\) and \(S_*-\ell_n\le S_n\le S_*+u^S_n\). In any competing same-scale extension, the CAT(0) squared-distance bound moves an X-slot to its correct fraction by at most \(\sqrt{Ag+g^2}\), and a Y-slot by at most \(\sqrt{Bg+g^2}\). The resulting lower bound on each residual, and hence on its maximum and mean, loses at most \((\sqrt A+\sqrt B)\sqrt g+2g\). Add \(ng\) and complete the square. The true fraction extension has \(g=0\) and gives both upper bounds. This argument is uniform in the anchor price since \(\delta\le A+B\).

All mixed rows are exact precisely when \(M_*\le0\) and \(S_*\ge0\); equivalently \(M_n\le u^M_n,\ S_n\ge-\ell_n\) for all integers \(n>2\). A finite violation rejects this full character. For quantitative bounds, \(M_n\le\alpha-\ell_n\) and \(S_n\ge-\gamma+u^S_n\) with \(\alpha,\gamma\ge0\) give every row residual in \([-m\gamma-(m-1)\alpha,\alpha]\). The factor \(m\) in extracting an individual deficit from a mean cannot in general be discarded.

If no character in the compact fixed-wire anchor fiber realizes a specified finite menu, continuity of the canonical rows from R164 gives a positive minimum of \(\max(M_*,-S_*)\). For sufficiently large **one common \(n\)**, the uniform errors make one of these two tests reject every character. This is conditional on the compact gap. It supplies neither a gap for a given hyperbolic menu nor an algorithm for evaluating \(\beta_H\) or optimizing across anchor characters. Sampling finitely many contractions alone never supplies a valid upper bound for an assisted-price supremum. Approximate upward rounding of the offset exponents is allowed with twice the indicated additive rounding constants.

## 3. A nonflat rejected anchor despite an orthogonal initial germ

Take \(A=B=1,\ J=h(1,1)\) and a genuine priced three-page Euclidean book from R135. Use separate pages for \(O=(0,b)\), \(F=(1/\sqrt2,c)\), and \(G=(-1/\sqrt2,c)\), where
\[
 c=\tfrac12\sqrt{J^2-2},\qquad b=1/\sqrt2-c.
\]
These are positive: \(J>\sqrt2\) by strict convexity of \(r\mapsto h(r,r)\) with derivative \(\sqrt2\) at zero; \(J<1.55<\sqrt{5/2}\) follows from the elementary series \(\cosh1<1.55\), \(\cosh(1.55)>2.44>1.55^2\). The true folded chords give \(OF=OG=1,\ FG=\sqrt{2+4c^2}=J\). The two initial directions at O are perpendicular and give the correct projection, and both remain in the first page until arclength \(\sqrt2 b>1/2\). Thus the actual half-fractions are at distance \(1/\sqrt2\).

For \(D(r)=h(r,r)=2\operatorname{arsinh}(\sinh r/\sqrt2)\), one has \(D'(0)=\sqrt2\) and
\[
 D''(s)=\frac{\sinh s}{\sqrt2(1+\sinh^2s/2)^{3/2}}>s/2
 \quad(0<s\le1/2)
\]
by \(\sinh(1/2)<.6\) and \(1.18^3<2\). Hence the target half-row gap is greater than \(1/96\) by two integrations. The single R165 \(U_{1200}\) rejects this character by a low excursion, since the row error bars sum to at most \(1/1198+5/1200<1/96\). This is a genuine **nonflat** anchor control with exact H² boundary wires and correct right-angle germ, not a no-go for other characters in its fiber.