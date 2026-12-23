# The actual second Klein–fibre genus gap has only the winding-nine row

Use the supplied actual simply connected genus-two primitive hyperbolic cuff branch, original distance at least three, with its marked winding \(q\), determinant \(p\) and genuine fibre genus \(G\). If \(G=q+3\), the only possible arithmetic row is
\[
 q=9,\qquad G=12,\qquad p=5,\qquad\{m,n\}=\{7,11\}
\]
with the normalized Alexander polynomial having central coefficient \(-1\) and positive exponents \(2,4,5,7,8,11,12\), the signs alternating upward and ending in \(+1\). This is a restriction for every winding in this band, not realization or recognition of its last row.

## 1. A finite coefficient test with an exact tail argument

In this band the actual balance theorem gives \(v=2,u=1\), and the [one-binding block theorem](poincare-r03-the-actual-one-binding-klein-ribbon-has-an-even-resolvent-and-a-small-signed-cross-coefficient.md) gives \(\kappa=1\), \(E(1)=1\), with its true \(4\)-dimensional symplectic \(C\). Writing \(\tau=\operatorname{tr}C\), the exact reciprocal characteristic polynomial of \(C\) is \(s^4-\tau s^3+(2\tau-1)s^2-\tau s+1\). Indeed the leading and constant coefficients are one, symmetry determines the linear coefficient, and \(E(1)=\det(I-C)=1\) determines the middle coefficient. For \(h=\omega(CR,R)\) and some integer \(j_1\), the marked polynomial \(H\) is
\[
 H(t)=h(t^6+t^2)+j_1t^4,\qquad
 E(t)=t^8-\tau t^6+(2\tau-1)t^4-\tau t^2+1,\qquad
 P=E-(t+t^{-1})H .
\]
To check the symmetric coefficients of \(H\), expand the adjugate of \(t^2I-C\) in \(s=t^2\). The leading \(s^3\) term pairs to zero; the \(s^2\) term gives \(\omega(CR,R)=h\). Its constant matrix equals \(-C^{-1}\) by Cayley–Hamilton. Since \(\omega(C^{-1}R,R)=-\omega(CR,R)\), the constant scalar after pairing is \(h\), and the external factor \(t^2\) gives the formula. The actual first two coefficients already give \(b:=-h\in\{1,2\}\), with \(\tau\in\{0,1\}\) for \(b=1\) and \(\tau\in\{-1,0\}\) for \(b=2\).

Write \(N=-H(1)=2b-j_1>0\), by the same theorem. Let \(f(t)=\det(tI-F)\) be the true capped fibre characteristic polynomial, with
\[
 f=S_mS_nP+(L_mS_n+S_mL_n)H,\qquad
 |f(-1)|=p=|mn-4qN|<3q .
\]
Both odd family sizes are at least three, and they are coprime. Put \(j=\#\{m,n\text{ equal to }3\}\). The exact third nonleading coefficient of \(f\) is \(N+2\tau-4+j\). To verify it, the top four of \(S_mS_n\) are \(1,-2,3,-4+j\); the top term of \(L_mS_n+S_mL_n\) is \(2\) one degree below the \(S_mS_n\) leading term. The top four of \(P\) are \(1,b,-\tau,b-j_1\), and the top coefficient of \(H\) is \(-b\) two degrees below \(P\)'s leading term. Multiplying gives \((-4+j)+3b+2\tau+(b-j_1)-2b=N+2\tau-4+j\). As every actual coherent coefficient lies in \(\{-1,0,1\}\), this gives \(N\le7\). Choose \(m\le n\). Since \(n\ge q\), the inequality \(mn<4qN+3q\) gives \(m<4N+3\le31\); we allow the harmless inclusive bound \(m\le31\).

For each fixed \((m,b,\tau,N)\) the exact identity
\[
\begin{split}
 (1+t)f_n(t)&=F_0(t)+t^{n-1}F_1(t),\\
 F_0&=S_mP+(tS_m+L_m)H,\\
 F_1&=tS_mP+(S_m+tL_m)H
\end{split}
\]
follows from \(S_n=(1+t^n)/(1+t)\), \(L_n=t(1+t^{n-2})/(1+t)\) for odd \(n\ge3\). Here \(\deg F_0\le m+7\), and both \(F_0,F_1\) are fixed throughout that tuple. At \(n_0=m+12\) there are already at least three consecutive zero coefficients of the numerator between these two supports. In this intervening range the denominator recursion is exactly \(f_i=-f_{i-1}\). Increasing \(n\) by two inserts two terms of this plateau, either both zero or an opposite signed pair continued from the preceding alternating tail. The shifted second numerator window begins with the same entering coefficient as before. Thus all nonzero terms being alternating signs of magnitude one is equivalent for every odd \(n\ge n_0\) to that one test at \(n_0\). This remains true if the plateau is zero, because the next nonzero sign after it and the last sign before it are then unchanged. The finite test of \(n<n_0\) and this saturated test at \(n_0\) suffice for every winding; no extrapolation from a finite prefix is used.

The [exact integer replay](poincare-r03-the-actual-second-klein-fibre-genus-gap-has-only-the-winding-nine-row-check.js) finds the unique coherent stable tuple \(m=3,b=1,\tau=1,N=1\). Applying the actual \(q\ge9\) (the prior adjacent/winding-six exclusions, the [actual winding-seven closure](poincare-r03-a-true-time-reversing-involution-excludes-the-actual-winding-seven-branch.md), and the [actual winding-eight exclusion](poincare-r03-the-actual-winding-eight-primitive-cuff-is-excluded-by-prism-torsion.md)), odd-family coprimality, \(0<p<3q\), \(\gcd(p,q)=1\), and the adjacent exclusions \(p\ne2q\pm1\), its nonstable table leaves only \((m,n,b,\tau,N)=(7,11,1,1,2),(7,13,1,1,2)\), with \((q,p)=(9,5),(10,11)\). The script tests the stable prefix independently of those order constraints, so a later admissible order cannot be mistakenly dropped by imposing coprimality at the chosen cutoff \(n_0\).

## 2. The actual signed Casson identity removes the stable family and the other finite row

Let \(A=\Delta_b''(1)/2\) with \(\Delta_b=t^{-G}f\), the actual Seifert-genus normalization. Center the two \(S\)'s at their middle degrees and center \(E,H\) at degree four. The centered \(S_m,S_n\) have value one and half-second derivatives \((m^2-1)/8,(n^2-1)/8\), respectively, by direct alternating sums; the centered \(E\) has this derivative \(16-4\tau\). For the centered multiplier of \(H\), use \(L_m=1+t^{m-1}-S_m\) and likewise for \(n\). That multiplier is centered \(L_m\) times centered \(S_n\), plus centered \(S_m\) times centered \(L_n\), minus \((t+t^{-1})\) times both centered \(S\)'s. Its value and first derivative vanish at one and its half-second derivative is
\[
 \left(\frac{(m-1)^2}{4}-2\frac{m^2-1}{8}\right)
 +\left(\frac{(n-1)^2}{4}-2\frac{n^2-1}{8}\right)-1=-q .
\]
The centered \(H\) has value \(-N\) there. Hence the marked differentiated identity gives
\[
                  A=16-4\tau+\frac{m^2+n^2-2}{8}+qN.
\]

On the stable tuple \(m=3,b=\tau=N=1\) and \(q\ge9\), this gives \(p=2q-9\) and \(A=14+q(q-1)/2\). Coprimality implies \(\gcd(q,9)=1\). In the chosen orientation the [actual signed Casson identity](poincare-r03-the-actual-primitive-klein-cap-determines-the-casson-alexander-coefficient-and-excludes-odd-large-winding-at-breadth-two.md) is
\[
 A=\frac{(4q-1)(2q-1)}{12}+\epsilon\big(p/4-2q\,s(p,q)\big),\qquad \epsilon=\pm1.
\]
Here \(s(p,q)=-s(9,q)\). Dedekind reciprocity gives the equivalent stable equation
\[
 1503-18q^2=\epsilon\big(2q^2-216q\,s(q,9)-79\big).
\]
By Cauchy–Schwarz on the eight actual sawtooth values and their permutation, \(|s(q,9)|\le s(1,9)=14/27\). The equation would imply \(16q^2-112q-1582\le0\), whence \(q\le14\) (the left side is increasing and positive for \(q\ge15\)). The exact signed Casson replay on \(q=10,11,13,14\) rejects all four, with \(q=9,12\) already unavailable by coprimality. For the two finite rows, the exact same signed test rejects \((q,p,A)=(10,11,59)\) and retains only \((9,5,51)\), with \(\epsilon=-1\). The formula for \(f\) gives the claimed normalized exponent list on this sole row. Thus this remaining first-possible one-binding band has a single marked arithmetic row across all windings; it is not excluded by the present argument.