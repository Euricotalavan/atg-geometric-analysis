# Balanced actual N2 reciprocal returns recognize the original trivial-group filling

Retain a genuine strict high-contact \(N2\) reciprocal two-splitter chart and the exact hypotheses of the [signed original winding-two gate](poincare-r03-native-N2-common-pillowcase-orientation-gives-a-signed-casson-fox-gate.md). Write \(P,Q\) for its two signed raw return linkings, \(L=P+Q-1\) for its raw full dual linking, and \(D=P-Q\) for its marked return imbalance. In this actual chart:
- If \(D=0\), or if \(|L|\le1\), then a trivial group for the actual original filling forces that filling to be the standard \(S^3\). In particular this recognizes the entire zero-recovery-product case.
- Any row with actual original trivial group which does not have the matching reflection \(u=m+5\) satisfies \(|L|\le6|D|+15\). In particular, fixing the return imbalance leaves only a finite nonmatching necessary roster.

Neither statement bounds the actual determinant in a general chart, requires an arbitrary return to be balanced, or asserts that a row is realized.

## 1. Small true linking and all zero recovery products

Use the [exact signed two-twist equations](poincare-r03-native-N2-strict-two-twist-closures-have-an-exact-signed-conway-polynomial-gate.md), §§1–3. Let \(p_0=m_0/2,\ q_0=(u_0-5)/2\), so \(p_0,q_0\in\{-1,1\}\), and put \(S_0=p_0+q_0\). The real reciprocal integer recoveries have \(ab=L^2+\epsilon\), \(\epsilon=\pm1\), and the signed original criterion is
\[
       C=\frac{L^3-L}{12}+3L+1-S_0-6PQ,\qquad
       24C=3\epsilon\,\operatorname{signat}(B_0)+(a+b)(L^2-\epsilon-2).
\]
Actual \(L=0\) has already been excluded. If \(|L|=1\), the two products are \(0,2\). Product zero has \(\epsilon=-1\), the signature is zero and the remaining framing multiplier vanishes, so \(C=0\) irrespective of an arbitrary unknown recovery coefficient. Product two has \(\epsilon=1\) and its common sign \(\operatorname{sgn}(a+b)\) gives signature of twice that sign; the possibilities are \((1,2),(-1,-2)\) up to order, and again \(C=0\).

For \(L=-1\) we have \(P+Q=0\) and \(6PQ=-2-S_0\). The only integral possibility from \(S_0=-2,0,2\) is \(S_0=-2,\ P=Q=0\). Thus \(p_0=q_0=-1\), \(r=P-p_0=1,\ s=Q-q_0=1\), \((m,u)=(8,13)\) and \(d=-546\). For \(L=1\), \(P+Q=2\) and \(6PQ=4-S_0\); only \(S_0=-2,\ PQ=1,\ P=Q=1\) works. This gives \(r=s=2,\ (m,u)=(18,23)\) and \(d=-1886\). In both cases the actual \(u=m+5\), so the [genuine matching reflection](poincare-r03-native-N2-matching-reciprocal-reflection-recognizes-the-actual-determinant-five-forty-six-fill.md), §§1–3, gives the stated original \(S^3\) recognition, with no hypothesis on a spare zero coefficient. Zero recovery product necessarily has \(|L|=1\); hence it is completely included.

## 2. All genuinely balanced returns

For \(|L|>1\), set \(X=a+b\) and \(K=L^2-\epsilon-2\), which is a positive integer for either \(\epsilon\). The exact numerator identity of §1 and \(4PQ=(L+1)^2-D^2\) give
\[
 \bigl(X-2L+36\bigr)K
   =36D^2+2(\epsilon+1)L-12-36(\epsilon+2)
          -24S_0-3\epsilon\,\operatorname{signat}(B_0).
\]
This is literal integer division in the two actual marked framing coefficients, no bound on \(d\) assumed. If \(D=0\) and \(S_0=\pm2\), then \(p_0=q_0\), \(m_0+5=u_0\), and \(r=P-p_0=s=Q-q_0\). Thus again the genuine \(u=m+5\) reflection identifies the actual original fill. It remains to rule out \(D=S_0=0\). Here \(P=Q\) implies \(L\) odd.

If \(\epsilon=-1\), the signature is zero, so \(L^2-1\) divides \(48\). The only odd absolute values greater than one are \(3,5,7\). At \(L=3,-3,5,-5,7,-7\) the required sums \(X\) are respectively \(-36,-48,-28,-48,-23,-51\). No signed divisor pair of the corresponding product \(8,24,48\) has that sum; equivalently their discriminants \(X^2-4ab\) are nonsquares.

If \(\epsilon=1\), the signature is \(2\,\operatorname{sgn} X\) because \(ab>0\); the remainder is \(4L-120-6\operatorname{sgn}X\), never zero modulo four. For \(|L|\ge17\) its magnitude is at most \(4|L|+126< L^2-3\), so it cannot be divisible by the positive divisor \(K\). The remaining odd \(3\le|L|\le15\) have the following six integer candidates even allowing either signature sign before checking actual \(X\):
\[
\begin{array}{r|r|r|r}
 L&\text{trial }\operatorname{sgn}X&X&X^2-4(L^2+1)\\\hline
 -13&-1&-63&3289\\
 -3&-1&-63&3929\\
 -3&1&-65&4185\\
 3&-1&-47&2169\\
 3&1&-49&2361\\
 9&-1&-19&33
\end{array}
\]
Every discriminant is a nonsquare, so none is an actual integer coefficient pair. The [exact small-division replay](poincare-r03-native-N2-balanced-marked-returns-and-small-linking-recognize-the-actual-original-fill-check.js) verifies both tests. Thus the \(D=S_0=0\) branch does not remain, and all actual balanced returns under triviality have the actual matching recognition.

## 3. Finite necessary roster for each fixed nonmatching imbalance

Assume now \(u\ne m+5\) and an actual trivial original group. Section 1 gives \(|L|>1\). If \(\epsilon=-1\), the remainder in §2 is \(36D^2-24(S_0+2)\). It vanishes only for \(D=0,S_0=-2\), because \(3D^2=2(S_0+2)\in\{0,4,8\}\). That is a matching row, already removed. Hence the divisor satisfies
\[
             L^2-1\le |36D^2-24(S_0+2)|\le36D^2+96 .
\]
If \(\epsilon=1\), the remainder is never zero modulo four, as the terms \(36D^2,4L,-120,-24S_0\) are divisible by four and the signature term is \(\pm6\). Thus
\[
             L^2-3\le36D^2+4|L|+174,\qquad
             (|L|-2)^2\le36D^2+181 .
\]
In the first case \(|L|\ge6|D|+10\) is impossible since its squared value minus one is at least \(36D^2+99\). In the second \(|L|\ge6|D|+16\) is impossible since \((|L|-2)^2\) is at least \(36D^2+196\). This proves the stated uniform bound on \(|L|\) for a fixed actual imbalance, not a uniform bound on \(D\).

For each such integer \(L\) of the same parity as \(D-1\), the signed return values are \(P=(L+1+D)/2,\ Q=(L+1-D)/2\). There are at most four actual reference class choices before feasibility; \(r=P-p_0,\ s=Q-q_0\) fix \(m,u\) there. Finally \(|L|>1\) fixes a nonzero integer product \(L^2+\epsilon\), so its signed divisor pairs form a finite exhaustive framing list, with the actual signed criterion as a further filter. This is a finite marked necessary roster at every specified imbalance, deduced without imposing any original determinant cutoff.
