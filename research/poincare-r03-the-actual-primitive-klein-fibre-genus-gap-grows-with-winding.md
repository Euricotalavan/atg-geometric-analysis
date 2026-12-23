# The actual primitive Klein–fibre genus gap grows with winding

In the supplied simply connected genus-two primitive hyperbolic cuff chart with original distance at least three, let \(G\) be the actual fibre genus, \(q\) the old Klein winding, and put \(r=2(G-q+1)\). Then
\[
                          q<4r^2=16(G-q+1)^2 .
\]
In particular a bounded fibre genus gap bounds the actual winding, without scanning the possible windings or assuming periodicity of the page return. This is scoped to the physically supplied primitive Klein chart, not a universal original genus-reduction inequality.

## 1. Coherent tails give a uniformly bounded Casson constant

Use the [actual short-family bound](poincare-r03-an-actual-joined-klein-ribbon-has-a-shorter-family-controlled-by-the-fibre-genus-gap.md) and the actual signed evaluations of both [two-binding](poincare-r03-the-actual-two-binding-klein-book-linking-is-its-capped-return-determinant.md) and [one-binding](poincare-r03-the-actual-one-binding-klein-ribbon-has-an-even-resolvent-and-a-small-signed-cross-coefficient.md) lanes. The [actual balance theorem](poincare-r03-the-actual-joined-klein-fibre-banks-are-balanced-and-give-a-marked-tunnel-book.md) makes these exhaustive within the supplied joined Klein chart. Denote the actual odd sizes by \(3\le m\le n\), \(m+n=2q\), and set \(j=-H(1)\). Thus
\[
 m\le r+1,\quad 1\le j\le r/2+1,\quad
 p=|mn-4qj|<3q,quad \gcd(p,q)=1.
\]
These are the necessary relations in the actual simply connected chart, and \(G\ge q+2\) gives \(r\ge6\). All polynomials below are actual marked polynomials of the old cuff and its two shorter pencil factors.

Assume for contradiction \(q\ge4r^2\). For \(f(t)=\chi_F(t)=t^G\Delta_b(t)\), the real pencil can be written
\[
 (1+t)f(t)=A_0(t)+t^{n-1}A_1(t),\qquad
 A_0=S_mP+(tS_m+L_m)H,quad A_1=tS_mP+(S_m+tL_m)H .
\]
Indeed \((1+t)S_n=1+t^n\), \((1+t)L_n=t+t^{n-1}\); multiplying the pencil gives this identity term by term. Here \(\deg A_0\le m+r-1\), and \(n-1=2q-m-1>m+r-1\) under the assumed bound since \(m\le r+1\). The low band is therefore isolated. By coherence the coefficient prefix sums of the monic normalized \(f(t)\) are 0 or 1, starting at its constant term \(+1\) by reciprocity and the top sign. Thus each isolated band prefix \(s_i=\sum_{v\le i}[t^v]A_0\) is 0, 1, or 2 by convolution with \(1+t\). Its total is \(A_0(1)=P(1)+2H(1)=1\).

Put \(L=(m+r-1)/2\le r\), and \(a_2=[x^2]e^{-Lx}A_0(e^x)\). For \(w_i=(i-L)^2\), exact discrete summation by parts, with \(w_0=w_{2L}=L^2\), gives
\[
 2a_2= L^2-\sum_{i=0}^{2L-1}(s_i-1)(w_{i+1}-w_i).
\]
Because \(s_i-1\in[-1,1]\) and the total variation of this sequence of squared weights is \(2L^2\), it follows that \(|a_2|\le3r^2/2\). This estimates the actual coefficients without treating the unknown monodromy matrix entries as bounded.

To extract the old Alexander coefficient, center \(P,H\) at degree \(r/2\) and \(S_i,L_i\) at degree \((i-1)/2\), and put \(t=e^x\). All centered functions are even. For \(P\) this is symplectic reciprocity, and for \(H\) it follows directly by reversing the pencil: \(f-S_mS_nP=(L_mS_n+S_mL_n)H\) is reciprocal at the indicated total center, and its nonzero known multiplier is reciprocal at its own center, so their Laurent polynomial cancellation gives \(H(t)=t^rH(t^{-1})\). For each centered \(S_i\) the value at zero is one and the quadratic coefficient \(s_{2,i}\) is \((i^2-1)/8\), from its hyperbolic-cosine quotient. For centered \(L_i\), its value is one and \(l_{2,i}=s_{2,i}-(i-1)/2\), from \(L_i=1+t^{i-1}-S_i\).

Let \(c_0\) be the quadratic coefficient of centered \(P+2H\). In the centered \(A_0\) band the \(H\) multiplier is \(e^x\widetilde S_m+\widetilde L_m\) (tildes denote these centers), so
\[
        a_2=c_0+(m^2-1)/8+(m-2)j/2 .
\]
Indeed the centered \(P,H\) linear coefficients vanish, \(P(1)+2H(1)=1\), and \(1/2+l_{2,m}-s_{2,m}=(2-m)/2\). In the full centered pencil the \(P\) multiplier has quadratic coefficient \((m^2+n^2-2)/8\), and the \(H\) multiplier has quadratic coefficient twice that minus \(q-1\). Thus the true \(A=\Delta_b''(1)/2=[x^2]\Delta_b(e^x)\) is
\[
                  A=\frac12 q^2-\frac{s}{2}q+c,\quad
  s=m-2j,\qquad c=a_2+(m^2-1)/8-mj/2.
\]
Here the equality of the two derivatives uses \(\Delta_b'(1)=0\). The integer \(s\) is odd, hence nonzero, and \(|s|\le r+2\). In particular
\[
                       |c|\le 15r^2/8+r+1/2 .
\]

## 2. The actual signed Casson comparison contradicts large winding

The signed determinant relation gives \(p=|2qs-m^2|\). Under \(q\ge4r^2\), we have \(2q|s|>m^2\) since \(m\le r+1\) and \(|s|\ge1\). With \(\sigma=\operatorname{sgn}s\) this makes
\[
        p=2q|s|-\sigma m^2>0,\qquad \gcd(m^2,q)=1 .
\]
The gcd assertion follows from the true \(\gcd(p,q)=1\). In particular the residue \(-\sigma m^2\) for \(p\) is a unit modulo \(q\), and \(s(p,q)=-\sigma s(m^2,q)\), now writing \(s(a,b)\) for the ordinary Dedekind sum. This sign does not assume a choice of actual prism orientation.

Use the [actual signed Casson identity](poincare-r03-the-actual-primitive-klein-cap-determines-the-casson-alexander-coefficient-and-excludes-odd-large-winding-at-breadth-two.md), including its determinant-one case, with its true \(\epsilon=\pm1\). Dedekind reciprocity for the positive coprime pair \((m^2,q)\) rewrites its bracket as
\[
 \begin{aligned}
 p/4-2q\,s(p,q)
   &= \frac{\sigma}{6m^2}q^2
      +\left(\frac{|s|}{2}-\frac{\sigma}{2}
                      -2\sigma s(q,m^2)\right)q
      +\sigma\left(-\frac{m^2}{12}+\frac1{6m^2}\right).
 \end{aligned}
\]
This follows by substituting
\(s(m^2,q)=-1/4+(m^2/q+q/m^2+1/(m^2q))/12-s(q,m^2)\).
The remaining base Casson term is \((8q^2-6q+1)/12\). Hence the two quadratic coefficients for the same \(A\) differ in absolute value by at least \(1/6-1/(6m^2)\ge4/27\).

The linear coefficients differ in absolute value by at most \(|s|+1+2|s(q,m^2)|\). The sawtooth Cauchy–Schwarz bound gives \(|s(q,M)|\le (M-1)(M-2)/(12M)<M/12\), so this linear difference is at most \(r+3+(r+1)^2/6\le r^2/2\) for \(r\ge6\). The constant difference is at most \(|c|+1/12+m^2/12+1/(6m^2)<3r^2\) by the bound for \(c\), \(3\le m\le r+1\) and \(r\ge6\). Equality of the actual two expressions for \(A\) would therefore give
\[
                  \frac4{27}q^2\le \frac{r^2}{2}q+3r^2 .
\]
For \(q\ge4r^2\), the left minus the linear term is at least \(\frac5{54}r^2 q>3r^2\), since \(r\ge6\). This contradiction proves \(q<4r^2\). No magnitude estimate for an unmarked capped monodromy or an external unknown closed manifold entered this growth bound.
