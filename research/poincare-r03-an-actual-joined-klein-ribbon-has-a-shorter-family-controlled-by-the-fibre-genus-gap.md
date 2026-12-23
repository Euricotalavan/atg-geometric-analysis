# An actual joined Klein ribbon has a shorter family controlled by the fibre genus gap

Use a supplied actual simply connected primitive hyperbolic Klein–fibre chart with two genuine positive odd family sizes \(m,n\), \(m+n=2q\), separate mixed region, and the two pure rims joined in one actual region. Let \(G\) be the old cuff's actual fibre genus. Then
\[
                        \min(m,n)\le 2(G-q)+3 .
\]
The bound uses the exact integral pencil and alternating Alexander coefficients, **not** either of the two balanced-bank symplectic sign calculations. Thus for a fixed fibre genus gap the actual shorter family is bounded independently of winding. This is a bound on the physical arc family, not a bound on original disk-set distance or a proof of genus reduction.

## 1. Separate the four marked polynomial contributions

Let \(r=2(G-q+1)\) be the even degree of \(P\) in the [actual joined-ribbon symplectic pencil](poincare-r03-the-actual-joined-klein-ribbon-gives-a-marked-symplectic-polynomial-pencil.md), whose other polynomial satisfies \(\deg H\le r-1\) and \(H(0)=0\). Use its literal family polynomials:
\[
 \chi_F=S_mS_n P+(L_mS_n+L_nS_m)H,\qquad
 S_j(t)=\frac{1+t^j}{1+t},\quad
 L_j(t)=t-t^2+\cdots+t^{j-2}\ (j\ge3\text{ odd}).
\]
If either family is a singleton the bound is immediate, so use \(m,n\ge3\) in the formulas. Put \(x=1/t\) and reverse with the stated degrees:
\[
 C_0(x)=x^{2G}\chi_F(x^{-1}),\qquad
 P^*(x)=x^rP(x^{-1}),\qquad H^*(x)=x^{r-1}H(x^{-1}).
\]
Then \(H^*\) is a polynomial of degree at most \(r-2\) by \(H(0)=0\). The normalized reverses of \(S_j,L_j\) are respectively \((1+x^j)/(1+x)\) and \((1+x^{j-2})/(1+x)\): the second is the reversal of a polynomial of degree \(j-2\) with initial term \(t\). In the pencil the \(H\) contribution starts two degrees below the leading degree, since the \(L\) has one less degree than the corresponding \(S\) and \(H\) one less than \(P\). Hence literal expansion gives
\[
 \begin{aligned}
 (1+x)^2 C_0(x)
    &=\big(1+x^m\big)\big(1+x^n\big)P^*(x)\\
 &\quad+x^2\big[(1+x^{m-2})(1+x^n)
                  +(1+x^{n-2})(1+x^m)\big]H^*(x)\\
    &=R_0(x)+(x^m+x^n)R_1(x)+x^{m+n}R_2(x),
 \end{aligned}
\]
where \(R_0=P^*+2x^2H^*\), \(R_1=P^*+(1+x^2)H^*\), \(R_2=P^*+2H^*\). Each has degree at most \(r\). Crucially
\[
                  R_0(1)=P(1)+2H(1)=\chi_F(1)=1,
\]
since both genuine nonsingleton \(S_j,L_j\) have value one there, and the actual normalized coherent Alexander polynomial has value one.

## 2. The actual coherent prefixes cannot sustain an isolated tail

The [actual coherent Alexander theorem](poincare-r03-coherent-instanton-polynomials-exclude-the-actual-four-framed-cuff-and-rigidify-eight.md) gives \(\chi_F=t^G\Delta_b\), whose nonzero coefficients alternate in sign with leading coefficient plus one. Thus the coefficient prefix sums \(p_i=\sum_{v=0}^i[x^v]C_0(x)\) of its reversed polynomial are all in \(\{0,1\}\); put \(p_i=0\) for negative indices. The prefix through index \(i\) of \((1+x)^2 C_0(x)\) is therefore
\[
                           p_i+2p_{i-1}+p_{i-2}.
\]
Let \(m\le n\) by renaming the two genuine families. If \(m\le r\) there is nothing to prove. Otherwise the first term \(R_0\) of the displayed expansion is isolated throughout degrees below \(m\). For each \(r\le i<m\) its full coefficient sum contributes exactly one, with none from any other term. The expression above cannot be one at three consecutive indices \(i,i+1,i+2\): the respective middle entries force \(p_{i-1}=p_i=p_{i+1}=0\), contradicting the equation at \(i+1\). Consequently \(m-r\le2\); since \(m\) is odd and \(r\) even, \(m\le r+1=2(G-q)+3\), as asserted.

As a separate actual numerical consequence once the two balanced signed block formulas apply, put \(j=-H(1)>0\). In the [two-binding lane](poincare-r03-the-actual-two-binding-klein-book-linking-is-its-capped-return-determinant.md) this is \(|\operatorname{lk}(K_A,K_B)|\); in the [one-binding lane](poincare-r03-the-actual-one-binding-klein-ribbon-has-an-even-resolvent-and-a-small-signed-cross-coefficient.md) it is the negative of the actual even resolvent evaluation. Both formulas give \(p=|4qj-mn|<3q\) in the actual simply connected chart. As \(mn=m(2q-m)<2qm\), we get \(j<(2m+3)/4\le G-q+9/4\), hence \(j\le G-q+2\). Neither of these refinements is needed for the short-family bound.