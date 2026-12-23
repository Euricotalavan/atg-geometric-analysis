# The final trefoil six-hit branch is excluded at winding two

Assume the actual marked setting of the [physical trefoil alternate](poincare-r03-six-hit-low-rank-native-alternate-is-trefoil-filling.md): \(Y=E(\lambda)\) is the genuine positive \(1/8\) filling of the right trefoil exterior, its actual reciprocal core \(J\) represents \([x^2,t]\) in a geometric page basis, and the actual \(\mu\)-filling relation becomes the square of \(J\), up to inversion, after killing \(\lambda\). Then \(\pi_1(E(\mu))\ne1\). The proof excludes every primitive unoriented page slope \(x\), not only slopes below an assumed search budget. This is a local final-layer theorem and does not assert that an arbitrary Heegaard splitting has this chart.

## 1. The ordinary unit equation and a raw logarithmic bound

Use the [integral trace test](poincare-r03-final-six-hit-cyclotomic-unit-equations-bound-all-native-slopes.md), with \(D=47\), \(s=e^{\pi i/47}\), \(\zeta=s^2\), \(F=\mathbb Q(\zeta+\zeta^{-1})\). If the reverse fill is simply connected, then \(a=\operatorname{tr}X\) and \(d=P_1(d)=2-va^2\) are ordinary algebraic units; any failure yields an actual nontrivial residual representation that extends to the reverse fill. Here \(v=(s^3+s^{-3})^2\), whose square root \(s^3+s^{-3}\) is a real cyclotomic unit. Thus \(\xi=(s^3+s^{-3})a\) and \(\delta=2-\xi^2\) are ordinary units of \(F\). Put \(Z=\max_\sigma|\sigma(\xi)|\). If \(Z\le2\) the upper bound below is immediate. Otherwise, because \(F/\mathbb Q\) is Galois, conjugate this pair so that the displayed real embedding attains \(Z>2\); this changes no assertion about \(Z\).

The field \(F\) has ordinary class number one by [Masley, *Class numbers of real cyclic number fields with small conductor*, p. 299 and §2](https://www.numdam.org/item/CM_1978__37_3_297_0.pdf#page=3), which proves this for every real abelian field of prime-power conductor less than 71. For prime conductor the real circular unit index is the real class number (the prime-power Kummer–Hasse formula; see [Sharifi, Chapter 4, Theorem 4.3.3](https://math.ucla.edu/~sharifi/notes/iwasawa-ch04.html)). Accordingly a fundamental real unit system, together with \(-1\), is
\[
    \epsilon_j=\frac{\sin(\pi j/47)}{\sin(\pi/47)}>0,\qquad 2\le j\le23 ,
\]
with the displayed positive sign; the usual root-of-unity normalization of \((1-\zeta^j)/(1-\zeta)\) gives this up to sign. The absolute embedding values are \(\big|\sin(\pi i j/47)/\sin(\pi i/47)\big|\) for \(1\le i\le23\), so each logarithmic height is less than \(3\) (all absolute values are \(<16\) and \(\log 16<3\)). Let \(L\) be the 22-by-22 log matrix using embeddings \(i=1,\ldots,22\) and units \(j=2,\ldots,23\). The exact interval computation in the [rational verifier](poincare-r03-final-six-hit-winding-two-excluded-by-certified-unit-bound-verify.py) gives \(\|L^{-1}\|_\infty<6\). It checks the inverse norm of \(L\) rounded entrywise to the nearest multiple of \(10^{-6}\) is less than \(5\); the row error at most \(22/(2\cdot10^6)\) gives the claimed true inverse bound by the Neumann series.

Write the two units as signed products with exponent vectors \(e,f\). Since each has absolute norm \(1\) and all their conjugates in absolute value are at most \(Z,Z^2\) respectively, their logarithm vectors are bounded in absolute value by \(22\log Z,44\log Z\). Thus \(b=2e-f\) has coordinates bounded by \(528\log Z\). At the selected embedding put \(\Lambda=\sum_{j=2}^{23}b_j\log\epsilon_j\). Then
\[
 0<\Lambda<e^\Lambda-1=\frac{2}{Z^2-2}<\frac{4}{Z^2}.
\]
The real multiplicative [Matveev bound](https://www.mathnet.ru/php/archive.phtml?jrnid=im&option_lang=eng&paperid=314&wshow=paper), in the usual [Bugeaud–Mignotte–Siksek Theorem 9.4 form](https://annals.math.princeton.edu/2006/163-3/p05), applies with \(D=23\), the number of nonzero coefficients at most \(22\), \(A_j=69\) and \(B=528\log Z\). Its coefficient multiplying \(1+\log B\) is at most \(1.4\cdot30^{25}\cdot22^{4.5}\cdot23^2(1+\log23)\cdot69^{22}<10^{90}\). It follows that
\[
             2\log Z-\log4<10^{90}(1+\log(528\log Z)).
\]
At \(X=\log Z=10^{94}\) the left side exceeds the right, and the difference \(2X-\log4-10^{90}(1+\log(528X))\) is increasing for \(X\ge10^{94}\). Consequently \(\log Z<10^{94}\) and \(|b_j|<10^{98}\). All these bounds are deliberately coarse.

## 2. Three exact homogeneous logarithmic lattice certificates

Given \(G=10^k\), let \(n_j=\lfloor G\log\epsilon_j\rfloor\). Let \(\mathcal L_G\) be the integer row lattice whose first 21 columns are the first 21 identity columns and whose last column consists of the \(22\) integers \(n_j\). A nonzero exponent vector \(b\) gives the lattice vector
\[
       (b_2,\ldots,b_{22},\ \textstyle\sum_{j=2}^{23} b_j n_j).
\]
For \(|b_j|\le B\) and \(|\Lambda|\le G^{-1}\), the first 21 coordinates have norm at most \(\sqrt{21}B\); the last coordinate has absolute value at most \(1+22B\). Thus this nonzero vector has norm less than \(28B\). The lattice is nonsingular since its final logarithm is positive and the exact final \(n_{23}\) is nonzero.

For the three following pairs \((k,B)\), the supplied [integer basis-change certificate](poincare-r03-final-six-hit-winding-two-excluded-by-certified-unit-bound-lattice.b64) and rational verifier prove that the shortest nonzero vector has norm **greater** than \(50 B\):
\[
                     (2288,10^{98}),\quad (240,2\cdot10^6),\quad(176,2\cdot10^5).
\]
Specifically, the verifier recomputes the floors \(n_j\) by Machin's arctangent identity, alternating Taylor sine, and the positive atanh log series after dyadic range reduction, all with outward-rounded fixed-point rational intervals. The same top floors give the smaller scales by exact integer division. It applies the supplied integer matrix, checks determinant \(\pm1\) using exact integers, then verifies **all** 22 squared Gram–Schmidt lengths exceed \((50B)^2\) by exact rational arithmetic. For a nonzero integer coefficient vector in the transformed basis, its last nonzero coefficient gives the usual lower bound by that Gram–Schmidt length. LLL was used only to *find* the three basis changes; no floating-point LLL output is taken as an inequality or required by the verifier.

It follows at each step that \(G^{-1}<|\Lambda|<4/Z^2\), hence \(\log Z<\log2+\tfrac{k}{2}\log10\). The first bound gives \(\log Z<2700\) and \(|b_j|<2\cdot10^6\); the second gives \(\log Z<278\) and \(|b_j|<2\cdot10^5\); the third gives \(\log Z<204\). The exact simple inequalities \(\log2<7/10,\ \log10<231/100\), and all three conversions are also checked by the verifier using rational exponential partial sums. The verifier requires only Python and SymPy and reads the adjacent base64/gzip certificate containing three integer matrices; its optional flag \(\texttt{--stdin}\) reads the same certificate from standard input.

## 3. Multiplicative trace growth makes the finite replay exhaustive

Under true meridional conjugation the page basis transforms on homology by \(\begin{pmatrix}0&-1\\1&1\end{pmatrix}\), rotating all six successive lattice cones. This is conjugation in the actual trefoil group, and it preserves the traces and the commutator-order test. Thus take the native slope in the nonnegative cone with coordinates \(r,s\) (the variable \(s\) in this coordinate pair is not the cyclotomic root). Let \(h=1+2\cos(2\pi/47)\) and \(\gamma=1-1/h\). The positive Nielsen trace triple starts \((h,h,h(h-1))\), and its entries always satisfy \(c\ge\max(a,b)\) for a tuple \((a,b,c)\). Therefore at either child
\[
   \gamma(bc-a)\ge(\gamma b)(\gamma c),\qquad
   \gamma(ac-b)\ge(\gamma a)(\gamma c).
\]
Indeed in the first inequality \(a\le c\) and \(b\ge h\), and the other is symmetric. The scaled initials \(\gamma h=h-1\) and \(\gamma h(h-1)=(h-1)^2\), together with literal addition of the primitive slope columns along the Stern–Brocot algorithm, give \(\gamma a\ge(h-1)^{r+s}\) for every nonnegative primitive slope, including the axes. This is a growth bound in the coordinate sum, not merely in the number of Nielsen steps.

At the original real embedding, \(s^3+s^{-3}>1\), so the positive native trace \(a\le Z/(s^3+s^{-3})<Z\). Also \(h-1>2-64/47^2>59/30\), since \(2\pi/47<8/47\) and \(\cos t\ge1-t^2/2\). The positive atanh log expansion gives \(\log(59/30)>2(29/89+(29/89)^3/3)>2/3\). Hence \((r+s)(2/3)<204\); the only possible marked slopes in the nonnegative cone have \(r+s\le305\).

The [finite norm replay](poincare-r03-final-six-hit-winding-two-excluded-by-certified-unit-bound-check.js), using the split prime \(500363\equiv1\pmod{47}\), checks **all 28,385** nonnegative primitive slopes with \(r+s\le305\), including the two axes. It multiplies the exact residues of the 23 real cyclotomic conjugates. Only the five slopes below have trace norm congruent to \(\pm1\), and their actual second norm residues are:
\[
\begin{array}{c|r|r}
 (r,s)& \operatorname{Norm}(a)\bmod500363
             &\operatorname{Norm}(2-va^2)\bmod500363\\
 (1,0),(0,1)&1&349210\\
 (1,1)&1&30904\\
 (1,2),(2,1)&500362&192712.
\end{array}
\]
None of the second residues is \(\pm1\). The replay's additional numerical norm check \(r^2+rs+s^2\le305^2\) is automatic for the stated cone, and its Stern–Brocot pruning is only by the increasing coordinate sum. Thus for every possible slope one of the required unit norms fails, giving a prime ideal and a forbidden nontrivial quotient with the genuine \(\mu\) marking. This closes the winding-two case in this final low-rank chart.