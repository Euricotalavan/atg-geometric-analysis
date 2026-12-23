# Exactly eight positive odd offsets escape the winding-two semisimple norm test

Use the [verified actual semisimple dihedral model](poincare-r03-native-figure-eight-winding-two-semisimple-dihedral-detects-all-but-finitely-many-offsets.md), including its characteristic-two and characteristic-seventeen reductions. For the physical winding-two \(k=2\epsilon\) in its Casson-aligned chart, \(N=|b_0-48\epsilon|\) is a positive odd integer. This note proves that the **global** exception list for that model's resultant criterion is exactly
\[
                        N\in\{1,3,5,7,9,11,13,23\}.
\]
Every other admissible \(b_0\) is excluded by the model's already verified nontrivial representation of the **actual original** group. These eight are only the offsets of magnitude \(N\) not detected by this one model; they are not examples, not the surviving phases of a combined finite-target test, and not an upper bound on page slope norms. Each such normalized \(N\) allows at most the two signed offset values \(48\epsilon\pm N\).

## 1. Exact root roster and a practical initial bound

Write \(Q(w)=w^8+w^7+2w^6+3w^5+3w^4+3w^3+2w^2+w+1\), and \(F(y)=y^4+y^3-2y^2+1\). Direct expansion gives the exact identity \(Q(w)=w^4 F(w+w^{-1})\). The companion replay verifies irreducibility over \(\mathbb F_3\) by the degree-eight Rabin criterion, so \(Q\) is irreducible over \(\mathbb Q\). The quartic has real roots \(a\in(-191/100,-190/100)\), \(b\in(-68/100,-67/100)\) by strict opposite endpoint signs. Its remaining roots \(c,c'\) have sum \(-1-a-b\) and product \(1/(ab)\). On these bands the latter exceeds \(((-1-a-b)/2)^2+(11/30)^2\) by rational endpoint estimates, so \(c,c'\) are a nonreal conjugate pair with \(|\operatorname{Im}c|>11/30\). Thus each of \(a,b\) produces a conjugate pair on the unit circle, and \(c,c'\) produce one conjugate expanding pair of common modulus \(r>1\) and their reciprocals. If \(w=r e^{i\varphi}\) is expanding, \(|\operatorname{Im}(w+w^{-1})|\le r-r^{-1}\), so \(r>6/5\) since \(6/5-5/6=11/30\). No root of the irreducible \(Q\) is a root of unity, as some conjugates are off the unit circle.

For any unit-circle root \(w\), apply the **complex** first estimate of [Bugeaud–Mignotte–Siksek, Theorem 9.4, physical p. 16](https://arxiv.org/pdf/math/0403046#page=16), the multiplicative formulation deduced from Matveev Corollary 2.3. Its number field is \(\mathbb Q(w)\) of degree eight, with one nonzero algebraic input \(w\), one rational integer exponent \(N\), and nonzero \(\Lambda=w^N-1\). Cauchy's root bound gives \(|w'|\le4\) for every conjugate of the monic \(Q\), so the absolute logarithmic height is at most \(\log 4\) and \(8h(w)<12\). The principal complex logarithm has absolute value at most \(\pi\), also below \(12\). The modified-height parameter \(12\) is valid, and for \(N\ge2\) we may take exponent bound \(N\) in the stated inequality. The constant \(3\cdot30^5\cdot2^{5.5}\cdot8^2(1+\log 8)\cdot12\) is below \(10^{14}\) (use \(2^{5.5}<46\), \(1+\log 8<4\)). Hence
\[
             \log|w^N-1|>-10^{14}(1+\log N).
\]
For \(N\ge5\), the nonunit-circle contribution to the absolute resultant is at least \(r^{2N}(1-r^{-N})^4>r^{2N}/16\). Including the four unit-circle terms yields a logarithmic lower bound
\[
 \log|\operatorname{Res}(Q,w^N-1)|
   >N/3-\log 16-4\cdot10^{14}(1+\log N),
\]
using \(\log(6/5)>1/6\). At \(B=10^{18}\) the right side exceeds \(\log17\) by elementary rational inequalities (\(\log B<54\)); it is increasing for \(N\ge B\), by differentiating. Thus a missed \(N\) satisfies \(N<B\).

## 2. Two explicit angle certificates reduce the **entire** interval to \(N<500\)

The two unit-circle arguments divided by \(2\pi\) are \(\theta=\arccos(y/2)/(2\pi)\), for \(y=a,b\), and their negatives. In this order, the exact rational records \((P,D)\) are
\[
 (1132329664303425703,\ 2511865526308371312),\qquad
 (1585302749813467237,\ 5206995870933030514).
\]
For each, \(2B<D<10^{19}\), \(\gcd(P,D)=1\), and
\[
                           |\theta-P/D|<1/(4DB).
\]
The [unchanged exact checker](poincare-r03-winding-two-exact-global-eight-semisimple-offset-exceptions-check.py) proves the last strict comparison, not an approximate angle assertion. It bisects the appropriate rational sign bracket on \(F\) 170 times, bounds \(\pi\) using Machin's identity with the alternating arctangent series, then checks that the rational cosine intervals at the two proposed angle endpoints strictly bracket the isolated \(y/2\). The cosine interval comes from adjacent Taylor partial sums on \(0<x<3\), and monotonicity on \((0,\pi)\) determines both inequalities. All interval computations are exact rational arithmetic. No claim about continued-fraction software is needed for the two supplied rational witnesses.

For every \(1\le N\le B\), the distance from \(NP/D\) to an integer is at least \(1/D\), because \(N<D\) and the fraction is reduced. Therefore \(\|N\theta\|_{\mathbb R/\mathbb Z}>3/(4D)\). The chord bound \(2|\sin(\pi t)|\ge4t\) for \(0\le t\le1/2\) gives \(|w^N-1|>3/D>10^{-19}\) for all four unit-circle roots. Consequently for \(500\le N\le B\) the resultant exceeds \((6/5)^{2N}10^{-76}/16>17\), where the strict last endpoint is the integer check \(6^{1000}>272\cdot10^{76}5^{1000}\). Together with §1 this exhausts all larger \(N\), rather than reporting an enlarged sample.

For the remaining odd \(N<500\), the attached exact integral companion-matrix determinant computes \(|\operatorname{Res}(Q,w^N-1)|=|\det(C_Q^N-I)|\) independently of the earlier resultant runner. It gives precisely the eight stated values with resultant \(17\). The value is always a positive multiple of \(17=|Q(1)|\), since \(w-1\) divides \(w^N-1\) and there is no torsion root. The direct geometric interpretation remains the actual fixed signed \(q=2\) chart and this one semisimple dihedral coefficient test.