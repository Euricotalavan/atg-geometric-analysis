# Two-adic norms exclude every vertical order-five marked triangle residue

Let \(P(X)=X^4+8X^3-2X^2+8X+1\) be the exact polynomial of the [actual marked vertical triangle, §3](poincare-r03-a-fibre-preserving-seifert-auxiliary-leaves-only-an-effective-marked-triangle-residue-at-order-five.md#3-the-exact-finite-field-veto-and-the-effective-cutoff). For every odd \(m>1\),
\[
  R_m=\operatorname{Res}(P,X^m-1)>16,\qquad
  v_2(R_m/16-1)=v_2(m^2-1).
\]
Thus the genuine marked triangle never satisfies its remaining necessary resultant condition \(R_m=\pm16\). This gives an elementary all-orders alternative to the [independent exact rational-enclosure proof](poincare-r03-a-vertical-seifert-opposite-auxiliary-always-forces-infinite-original-group-at-order-five.md), not an additional scope assertion about the original chart.

## 1. Turn the reciprocal resultant into a quadratic norm

Write \(S=X+X^{-1}\). Then \(P=X^2(S^2+8S-4)\), whose two \(S\)-values are \(-4\pm2\sqrt5\). Put \(\phi=(1+\sqrt5)/2\), \(u=2\phi-3=-2+\sqrt5\), and work in \(\mathcal O=\mathbb Z[\phi]\). Use \(S=2u\) for one of the two conjugate values. For \(m=2j+1\), \(j\ge0\), set
\[
          D_j(S)=\sum_{h=-j}^j X^h
\]
as a polynomial in \(S\). Its recurrence, including \(D_{-1}=-1\), is
\[
 D_0=1,\quad D_1=S+1,\quad D_{j+1}=S D_j-D_{j-1}.
\]
For all integer indices, extend using the same recurrence; equivalently \(D_j=(X^{j+1}-X^{-j})/(X-1)\), so \(D_{-j-1}=-D_j\). For the reciprocal two roots \(X,X^{-1}\) over each of the two \(S\)-values, the product of their two values of \((X^m-1)/(X-1)\) is \(D_j(S)^2\). The remaining factor \(\operatorname{Res}(P,X-1)\) is \(P(1)=16\). Consequently
\[
                     R_m/16=N_{\mathbb Q(\sqrt5)/\mathbb Q}(D_j(2u))^2 .
\]
The symmetry \(D_{-j-1}=-D_j\) preserves this norm and lets us replace \(j\) by the even member of \(j,-j-1\). Call that member \(h\). When \(m>1\), it is nonzero and satisfies \(v_2(m^2-1)=2+v_2(h)\).

## 2. The exact valuation rules out every unit norm

In this section all \(D_i\) are evaluated at \(2u\). With \(e=(1,-1)^t\) and \(T=\left(\begin{smallmatrix}2u&-1\\1&0\end{smallmatrix}\right)\), the recurrence has \(v_i=(D_i,D_{i-1})^t=T^i e\) for all integers \(i\). Since \(u\equiv 1\bmod 2\mathcal O\), every \(v_i\equiv(1,1)^t\bmod 2\mathcal O\). The exact matrix equation \(T^2=2uT-I\) gives
\[
                 T^4=I+4U,\qquad U=u^2 T^2-uT.
\]
Modulo \(2\mathcal O\), \(U\equiv I+T\); thus \(Uv_i\in 2\mathcal O^2\) for every \(i\). Directly on the first coordinate,
\[
       (Ue)_1=4u^4+2u^3-3u^2-u,\qquad
       (Ue)_1/2=2u^4+u^3-u^2-u(u+1)/2\equiv\phi+1\pmod {2\mathcal O}.
\]
The last equality uses \((u+1)/2=\phi-1\). The trace of \(\phi+1\) is \(3\), odd.

Write \(h=2^n w\), where \(n\ge1\) and \(w\) is odd. If \(n=1\), then \(h\equiv2\bmod4\), and \(v_{i+4}-v_i=4Uv_i\in8\mathcal O^2\) for all \(i\). Thus \(D_h\equiv D_2\bmod8\mathcal O\). Since \(D_2=4u^2+2u-1\), its difference from \(1\) divided by \(4\) is \(u^2+(u-1)/2\equiv\phi+1\bmod2\mathcal O\). The quadratic norm therefore satisfies \(N(D_h)\equiv 1+4\bmod8\).

If \(n\ge2\), first take \(w>0\) and expand \((I+4U)^{2^{n-2}w}e\). For every \(k\ge2\) the \(k\)-th term is divisible by \(2^{n+2}\): \(U^ke\) is even, and
\[
          v_2\left(\binom{2^{n-2}w}{k}\right)
           \ \ge\ n-2-v_2(k)
\]
whenever the binomial coefficient is nonzero, by \(k\binom{l}{k}=l\binom{l-1}{k-1}\). Thus its total divisibility exponent is at least \(2k+n-2-v_2(k)+1\ge n+2\). For negative \(w\) the same finite argument uses \(T^{-4}=I+4U'\), with \(U'=-UT^{-4}\equiv-U\bmod4\mathcal O\), and exponent \(2^{n-2}|w|\). In either event the first-order term and the preceding half-coordinate congruence give
\[
                      D_h\equiv 1+2^{n+1}(\phi+1)
                              \pmod {2^{n+2}\mathcal O}.
\]
The same congruence was established for \(n=1\). In a quadratic field, the norm of \(1+2^{n+1}a\) is \(1+2^{n+1}\operatorname{Tr}(a)+2^{2n+2}N(a)\). Since the trace is odd here, \(N(D_h)\equiv1+2^{n+1}\pmod {2^{n+2}}\). In particular this norm is neither \(1\) nor \(-1\); the valuations of \(N(D_h)-1\) and \(N(D_h)+1\) are respectively \(n+1\) and \(1\). Squaring proves the stated exact resultant valuation and \(R_m>16\).

For the marked theorem only the fact \(R_m\ne16\) is needed. The [actual finite-field witness in the marked triangle](poincare-r03-a-fibre-preserving-seifert-auxiliary-leaves-only-an-effective-marked-triangle-residue-at-order-five.md#3-the-exact-finite-field-veto-and-the-effective-cutoff) already proves that any such value supplies an appropriate residue prime different from two and five and rules out a finite original. Thus this arithmetic proof needs neither the effective upper bound nor any finite numerical replay.
