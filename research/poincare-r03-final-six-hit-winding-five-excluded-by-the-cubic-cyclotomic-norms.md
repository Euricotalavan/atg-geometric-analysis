# The final trefoil six-hit branch has no simply connected reverse fill at winding five

Use the real marked setting of the [physical trefoil alternate](poincare-r03-six-hit-low-rank-native-alternate-is-trefoil-filling.md) and [cyclotomic unit test](poincare-r03-final-six-hit-cyclotomic-unit-equations-bound-all-native-slopes.md): \(Y=E(\lambda)\) is the actual \(1/(4q)\) filling of the right trefoil, \(J=[x^2,t]\) is the true reciprocal core in a geometric basis of the actual page, and the original filling relation becomes \(J^{\pm q}=1\) after killing \(\lambda\). At \(q=5\), every native primitive slope is excluded by a nontrivial finite quotient of \(\pi_1(M)\). The proof uses two indicated cyclotomic matrix models and an elementary cubic norm calculation, not an uncomputed general unit equation.

## 1. A lower actual cone-order divisor works in the same matrix formula

In the integral model of the cyclotomic unit test, one may replace \(D=24q-1\) by a divisor \(D'\ge7\) to define \(s=\exp(\pi i/D')\) and \(\zeta=s^2\). The actual \(Y\) filling word still dies projectively: \(m^{D'}=-I\), hence \(m^D\) is scalar, and \(z=-I\). The matrix \(A\) remains nonscalar at all finite residue primes, even in characteristic two. The true trace and unit formulae are unchanged, and \(a_{\rm init}=1+2\cos(2\pi/D')>2\); hence every signed Markov growth comparison persists. Here \(D'\) is necessarily odd and coprime to \(6\). Thus also the ordinary-unit converse and the effective unit-equation method continue to hold, with the real trace field built from \(D'\) rather than \(D\). For \(q=4\), \(D'=19\) gives a degree-nine real field for the localized equation; for \(q=5\), \(D'=7\) gives a real cubic field and suffices for the following sharper argument.

## 2. The cubic norms determine four possibilities for the trace polynomial

Take \(q=5\), \(D'=7\), and \(F=\mathbb Q(w)\), \(w=\zeta+\zeta^{-1}\) in the displayed embedding. The matrix trace \(a=\operatorname{tr}X\) belongs to this real cubic field by the exact marked slope trace recursion. Let \(v=2-\kappa=(s^3+s^{-3})^2\) as before and \(y=va^2\), so \(d=2-y\). If \(\pi_1(M)\) is trivial, the all-characteristic test forces \(a\) and \(P_4(d)\) to be ordinary units. In particular \(y\) is a totally positive unit of norm \(1\); if \(y\) is rational then \(y=1\). Otherwise its monic minimal polynomial is \(f(U)=U^3-SU^2+TU-1\) with \(S,T\) positive integers. All three conjugates of \(y\) are real and positive.

The exact factorization \(P_4(2-y)=(y^2-3y+1)(y^2-5y+5)\) forces both factors to be units. Their integer norms are
\[
 \begin{split}
 \mathcal A &=S^2-3ST+4S+T^2+4T-16,\\
 \mathcal B &=25S^2-25ST-110S+5T^2+70T+76 .
 \end{split}
\]
For verification, for \(g(U)=U^2-lU+r\), the remainder of \(f\) modulo \(g\) is \(\alpha U+\beta\) with \(\alpha=l^2-r-lS+T,\ \beta=rS-lr-1\). The product at the two roots of \(g\) is \(r\alpha^2+l\alpha\beta+\beta^2\), the displayed norm since the resultant interchange sign is \((-1)^6=1\).

Necessarily \(\mathcal A,\mathcal B\in\{\pm1\}\). Since \(\mathcal B\equiv1\pmod5\), in fact \(\mathcal B=1\), and subtracting \(5\mathcal A\) gives
\[
 (S-5)T=2S^2-13S+(155+5\mathcal A)/10 .
\]
For \(\mathcal A=1\), this forces \((S-5)(T-2S+3)=1\), yielding \((S,T)=(4,4),(6,10)\); these give \(\mathcal A=0,4\) respectively, impossible. For \(\mathcal A=-1\), it forces \((S-5)(T-2S+3)=0\). If \(S\ne5\), substitute \(T=2S-3\) into \(\mathcal A=-1\), giving \((S-3)(S-6)=0\). If \(S=5\), it gives \((T-5)(T-6)=0\). The resulting overlist including the rational possibility is \((S,T)=(3,3),(5,5),(5,6),(6,9)\); the first two need not be genuine cubic minimal polynomials. Even retaining all four, every root we need is less than \(4\): the first two polynomials are \((U-1)^3\) and \((U-1)(U^2-4U+1)\); the last two are positive and increasing for \(U\ge4\), by their exact values and derivatives there.

## 3. The marked slopes left by that bound all fail in the full order model

Our \(w\) is the largest root of \(w^3+w^2-2w-1\) and \(31/25<w<5/4\), by sign evaluation and monotonicity on \(w\ge1\). Thus \(v=3-w^2-w>3/16\) and \(a^2=y/v<64/3\), so the positive signed Nielsen trace \(a\) is less than \(5\).

For clarity the short signed Stern–Brocot cutoff is exact even without floating points. Put \(h=1+w\), \(b=h(h-1)\), \(c=hb-h\). The positive root triple is \((h,h,b)\); the negative root is \((h,h,h)\), whose two children both have the first triple \((h,h,b)\). The two children of \((h,h,b)\) have third coordinate \(c\), and their children have third coordinates \(hc-b\) or \(bc-h\). Both latter numbers exceed \(5\): \(56/25<h<9/4\), \(b>h\), \(b<45/16\) and \(c>(56/25)^2(31/25)-9/4>39/10\). The monotone third-trace property ensures all deeper third entries also exceed \(5\). A slope's trace is the third coordinate at its mediant exposure (or the initial \(h\) on an axis); trailing second-column steps are immaterial. The only possible coordinates up to simultaneous reversal are exactly contained in the following displayed norms:
\[
\begin{array}{c|l}
 1 &(1,0),(0,1),(1,-1)\\
 3 &(1,1),(1,-2),(2,-1)\\
 7 &(1,2),(2,1),(1,-3),(2,-3),(3,-2),(3,-1).
\end{array}
\]
Finally use \(D=119\) in the original integral matrix model. Reducing the integer real-field norm of \(P_4(d)\) modulo \(501229\) gives \(36822,336062,27460\), respectively, for **every** slope in the three displayed rows (computed using the split-prime norm product and exact trace recurrence of the [bounded runner](poincare-r03-final-six-hit-cyclotomic-unit-equations-bound-all-native-slopes-bounded-check.js), or the attached short range-seven replay). These residues are not \(\pm1\), so every remaining slope has a nonunit Chebyshev trace value and hence an actual forbidden quotient of the original group. Thus winding five is fully excluded under the stated marked hypotheses, without any assumption that an arbitrary surgery exterior is realized by this six-hit chart.
