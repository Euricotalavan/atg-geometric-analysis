# The actual coherent non-left-orderable three-hit opposite leaves only cone 29 and homology order 7

Use the original simply connected least-genus-three connected planar rank-three chart, with selected actual \(N_A=L(5,2)\), actual infinite noncyclic opposite \(N_B\), and the genuine \((2,3)\) opposite disk with all three \(b\)-contacts coherent. Suppose \(\pi_1(N_B)\) is not left-orderable. Write \(p\) for its actual cone order and \(s=|H_1(N_B)|\). Then the only remaining numerical case is
\[
                                (p,s)=(29,7).
\]
This is a necessary condition on the actual marked chart, not an existence or recognition statement.

## 1. The marked pure torsion difference for the larger coherent coefficient

The [actual combined sign obstruction](poincare-r03-infinite-order-five-opposite-cone-orders-divisible-three-excluded.md) gives \(3\nmid p\). In the non-left-orderable branch the genuine instanton L-space slope is \(n=5s=2g-1\), so \(p,s\) are odd and the true Seifert determinant gives \(\gcd(s,6p)=1\). The selected lens linking gives \(s\equiv\pm2\bmod5\), hence \(s\ge7\). The [smaller-coefficient torsion obstruction](poincare-r03-nonorderable-infinite-order-five-opposite-small-sector-sign-torsion-obstruction.md), §§1–2, excludes \(|f_B|=1\); thus \(|f_B|=5\) in the [actual coherent linking chart](poincare-r03-infinite-order-five-coherent-three-hit-excludes-cone-multiple-of-three.md), §3.

Use \(t\) for the genuine old meridional generator of \(C_s\). In the true \(b\)-first free chart the regular fibre has coordinate \(3P\), the actual \(a\)-sector core has coordinate \(G\), \(2G\equiv\pm3P\), and the old projection is \(\pm5G/3\). Thus the regular fibre exponent in \(t\) is \(\pm6/5\bmod s\). The real linking congruence \(125P\equiv\pm6\bmod s\), with \(|P|=p\), makes the cone-\(p\) core exponent \(\pm25\) in \(t\). Put \(t=T^5\), legitimate because \(5\) is a unit modulo \(s\); the exponents of the regular fibre and the three genuine solid-torus cores are, up to sign, \(6\) and \(3,2,125\) in \(T\). The genuine pure-\(B\) torsion multiplicativity, the trivial \(A\)-summand scalar five, and the true common marking from the cited smaller-coefficient proof apply unchanged. With \(B(t)\) the binary word of the genuine folded Alexander polynomial, and \(B_*(T)=B(T^5)\), they give in the nontrivial \(s\)-character ring
\[
 (1-T^2)(1-T^{125})B_*(T)=\pm T^j(1-T^5)^2(1+T^3).
\]
Cancelling \(1+T\) and \(1-T\), both units there, and reverting to \(t\), this is
\[
                    (1-t^{25})B(t)=\pm t^k(1-t)C(t^{1/5}),
                    \qquad C(T)=1+T^2+T^3+T^4+T^6 .
\]
This extends to the full ring modulo \(t^s-1\), since both sides vanish at the trivial character. The roots \(t^{1/5}\) mean the fixed integral inverse exponent of five modulo \(s\), not independent choices at each character. As in the smaller-coefficient proof, the folded Alexander word has the true centered, alternating coefficients \(D_j=A_{j\bmod5}+B_{j\bmod s}-1\), sum one, on \([-L,L]\) with \(L=(5s-1)/2\).

## 2. Rigorous finite arithmetic: \(s=7\) or \(13\)

Define \(S(j)=\sum_{i=-L}^{j-1}D_i\) on \([-L,L+1]\), and extend by \(S(j+5s)=S(j)+1\). Alternation gives \(S(j)\in\{0,1\}\) on the stated interval, and symmetry gives \(S(j)+S(1-j)=1\). Set \(J(j)=S(j+25)-S(j)\). This is \(s\)-periodic, because the \(A\)-part of its length-25 interval sum goes five full periods. Its sum over one period is five: summing over \(5s\) positions counts each \(D_i\) exactly 25 times, and repeats five periods of \(J\). Its first difference is \(B_{j+25}-B_j\). By the last torsion equality this makes \(J\) a shifted signed copy of the five-entry support \(C(t^{1/5})\) plus an integral constant. The negative sign would require constant \(10/s\), impossible for \(s\ge7\) coprime to ten. Thus the sign is positive and the constant zero.

The symmetry \(J(j)=J(-24-j)\) centers its support at \(-12\). More explicitly \(C(t^{1/5})\) is symmetric about \(3/5\) modulo \(s\); its five-element support has no nonzero translation period since \(\gcd(5,s)=1\), and \(s\) is odd. Comparing its intrinsic reflection with \(j\mapsto-24-j\) therefore gives the exact support
\[
                  J(j)=1\quad\Longleftrightarrow\quad
                     5(j+12)\equiv-3,-1,0,1,3\pmod s.
\]
Two jumps \(j\) congruent modulo 25 within \([-L,L-24]\) are impossible: along the 25-step progression through them, the binary cumulative function increases by two while both endpoints are still within \([-L,L+1]\). With \(y=j+12\), this tests the support in \(|y|\le (5s-25)/2\).

For \(s\ge132\) all 25 integers \(y=(c+ks)/5\), \(-12\le k\le12\) and \(c\) the unique member of \(\{-3,-1,0,1,3\}\) making the numerator divisible by five, are within this range. They give support points, and their residues modulo 25 depend only on \(s\bmod125\). The following finite tests contain all needed arithmetic, including the small \(s\) check. They leave \(s=7,13,113\) before the last centered coefficient test.
\[
\begin{array}{l}
\text{Large: for }0\le r<125,\ r\bmod5\in\{2,3\},\ 
   \left|\left\{(c+kr)/5\bmod25:\ -12\le k\le12,\ c+kr\equiv0\bmod5\right\}\right|<25.\\
\text{Small: for odd }7\le s<132,\ \gcd(s,30)=1,\ s\bmod5\in\{2,3\},\\
\quad \#\{\,y:\ |y|\le(5s-25)/2,\ 5y\bmod s\in\{0,1,s-1,3,s-3\}\,\}\\
\quad =\#\{\,y\bmod25:\ y\text{ is in that same set}\,\}
       \quad\Longleftrightarrow\quad s\in\{7,13,113\}.
\end{array}
\]
For reproducibility, here and below all modular calculations use the least nonnegative residue. Both tests can be performed by the following integer loop:
~~~python
from math import gcd
C = [-3, -1, 0, 1, 3]
for r in range(125):
    if r % 5 in (2, 3):
        vals = [(c+k*r)//5 % 25 for k in range(-12,13)
                for c in C if (c+k*r)%5 == 0]
        assert len(vals) == 25 and len(set(vals)) < 25
small = []
for s in range(7,132,2):
    if gcd(s,30)!=1 or s%5 not in (2,3): continue
    rad = (5*s-25)//2
    vals = [y%25 for y in range(-rad,rad+1)
            if 5*y%s in {c%s for c in C}]
    if len(vals)==len(set(vals)): small.append(s)
assert small == [7,13,113]
~~~

To exclude \(s=113\), the true first pure lens calculation gives \((1-t^2)A=\pm t^m(1-t)\) in its order-five ring. In fact the genuine first lens exponent is \(\pm1\) or \(\pm2\), and its companion is \(\pm2\) times that exponent; thus up to independent signed monomials the exponent pair is \(1,2\) in both cases. The exact count \(s\sum A+5\sum B=5s+1\) at \(s=113\) therefore gives \(\sum A=2,\sum B=68\). The two ones of \(A\) must be nonadjacent (otherwise the difference with their translate by two has four nonzero coefficients). The genuine symmetry of \(D\) gives symmetry of each word (differences under reflection depend separately on the two CRT coordinates, hence are constant and sum to zero). Consequently \(A\) is precisely the indicator of residues \(1,4\). The second difference equation in \(T\) is uniquely reconstructible up to complement and shift: step \(125\) generates \(C_{113}\), so normalized cumulative differences along that step give the unique binary solution up to those signs and the displayed rotation. Its required count \(68\) fixes the complement, and symmetry fixes the rotation. The following exact loop verifies the failing cumulative coefficient:
~~~python
s = 113
r = [0]*s
for j in (0,2,3,4,6):
    r[j] += 1
    r[j+5] -= 1
b = [0]*s
for k in range(1,s):
    i = 125*k % s
    b[i] = b[(i-125)%s] + r[i]
b = [x-min(b) for x in b]
assert set(b)=={0,1} and sum(b)==68
phase = [k for k in range(s)
         if all(b[(k+j)%s]==b[(k-j)%s] for j in range(s))]
assert phase==[56]
assert sum(int(j%5 in (1,4))+b[(56+5*j)%s]-1
           for j in range(-282,-266)) == -1
~~~
This contradicts the true binary \(S\), leaving only \(s=7,13\).

## 3. The true normalized stars and remaining order 29

If \(p>5s\), the true normalized fractions would already be left-orderable. Indeed the actual Euler relation gives \(|6b+3+2\beta_3+6\beta_p/p|<1/5\). With \(0<\beta_p/p<1\), either \(\beta_3=1,b=-1\), or \(\beta_3=2,b=-2\), which becomes the first after complementing the three fractions and reversing the Seifert description. In the first description this inequality forces \(\beta_p/p<1/5\), the genuine [Boyer–Rolfsen–Wiest horizontal window](poincare-r03-order-five-infinite-even-cone-opposite-euler-and-instanton-bound.md), §3. For an infinite base-oriented Seifert manifold the horizontal foliation implies left-orderability by [Boyer–Rolfsen–Wiest Proposition 5.7, printed p. 21](https://arxiv.org/pdf/math/0211110#page=21). Thus \(p\le5s\).

The actual coherent congruence is \(125p\equiv\pm6\bmod s\), with \(p\) odd and \(\gcd(p,3s)=1\). For \(7\le p\le5s\), solve the true determinant of the normalized negative star, \(s=6p e-(3+2\beta_3)p-6\beta_p>0\), with \(0<\beta_p<p,\gcd(p,\beta_p)=1,\ \beta_3=1,2\). The exact list is
\[
 \begin{array}{r|r|rrr|l}
 s&p&e&\beta_3&\beta_p&\text{test}\\\hline
 7&13&1&1&1&\text{horizontal}\\
 7&29&2&2&23&\text{not excluded here}\\
 13&17&2&2&12&\text{negative star of rank }8\\
 13&35&2&2&27&\text{negative star of rank }9\\
 13&43&1&1&5&\text{horizontal}\\
 13&61&1&1&8&\text{horizontal}
 \end{array}
\]
The list is obtained by looping over these bounded \(s,p,\beta_3,\beta_p\) and retaining the positive integers \(e=(s+(3+2\beta_3)p+6\beta_p)/(6p)\). The indicated horizontal cases satisfy the same strict normalized window. For \(p=17,35\) the last normalized leg has continued fraction respectively \([2,2,4,2]^-\) or \([2,2,2,4,3]^-\); the other legs have lengths one and two, and there is one central vertex. In the genuine non-left-orderable orientation the actual \(N_B\) is the reverse of this negative star by the [portable Elkies comparison](poincare-r03-elkies-obstruction-to-definitely-fillable-reducing-l-spaces.md). The [actual spin-labelled lens inequality](poincare-r03-order-five-finite-three-hit-opposite-excluded-in-both-orientations.md), §1, gives an actual correction value of \(B_-\) strictly larger than \(5/2\) since \(n=65>15\); the genuine rank-eight or rank-nine negative star bounds all \(d(B_-)\) by rank divided by four. Thus these two cases are impossible. The surviving necessary numerical case is \(p=29,s=7\), with the displayed genuine star data.
