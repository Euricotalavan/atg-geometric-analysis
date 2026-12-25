# The entire half-integer tetrahedral correction-vector screen has eight exact marked rows

## 1. Exact arithmetic and finite bound (R561)

Keep the elementary correction conditions of [the full-bound icosahedral screen](poincare-r03-the-entire-actual-half-integer-icosahedral-correction-vector-screen-has-ten-exact-marked-rows.md#1-exact-arithmetic-hypotheses-and-all-order-primary-bound-r561), but now \(p>1\) is odd, \(p=6r+3z\) with \(r>0,\ z=\pm1,\ (p,r)=1\). There may be **two** different admissible \(r\)'s for the same \(p\), and both are retained, as are both reference orientations \(\epsilon\). Require the same conjugation-preserving unit comparison \(0<a<p/2,\ (a,p)=1\), nonnegative integer torsion sequence with adjacent drops 0 or 1 and true central \(t_{\lfloor(p+1)/4\rfloor}=0\), and the same exact equation
\[
 d(L(p,2),i)-\epsilon[d(L(p,r),[a(i-c)+c_0]_p)
           -2{\bf1}_{[a(i-c)+c_0]_p<r}]
       =2t_{\min(\lfloor i/2\rfloor,\lfloor(p+1-i)/2\rfloor)}. \tag{1}
\]
Here \(c=c(p,2)\) and \(c_0=c(p,r)\) are the actual correction label conjugation centers. In the true knot application central zero again follows from \(p/2>2g-1\).

The general arithmetic proof of [Li–Ni Proposition 4.1, physical pp.11–17](https://www.numdam.org/item/AFST_2015_6_24_5_1157_0.pdf#page=11) applies with its distance parameter \(3\). The proof uses exactly the conditions (1) and their adjacent torsion inequalities; after Lemmas 4.2–4.3, its [physical pp.15–17](https://www.numdam.org/item/AFST_2015_6_24_5_1157_0.pdf#page=15) handles even the vanishing affine-slope case explicitly by integer residue and correction-term differences at indices 6,7 (the case \(3\), not \(5\)). Thus the exact published bound is
\[
                   p<192\cdot3(36\cdot3+2)^2=6\,969\,600.      \tag{2}
\]
No ambient or knot recognition step of their known-sphere theorem is needed to use this algebraic proof. As before, we independently exhaust the full bound (2), not the smaller estimate reported in their separate supplement.

## 2. The genuine three-cone-distance square register, including vanishing leading coefficient

Let \(h=3\). For \(r>2h\), divide \(j=mr+u\), \(0\le u<r\). If \(z=-1\), further divide \(u=e(r-h)+v\), \(e=0,1\), replace \(m\) by \(m+e\) and \(u\) by \(v\). Retain the first division if \(z=1\). Set
\[
 R=6j+3-3r-mp,\quad W=D(h,[r]_h,[u]_h),\quad
 K=4h(3-m)^2-6h(1-z)+6zW-48h{\bf1}_{j<r}.
\]
For \(D(P,Q,i)=4P\,d(L(P,Q),i)\) and its integer recurrence (3) in the earlier screen, the exact closed Euclidean identity is
\[
 6h\big[D(p,r,j)-8p{\bf1}_{j<r}\big]=-4zR^2+pK.       \tag{3}
\]
This is the same genuine Euclidean expansion with \(h\) in place of 5: explicitly for \(z=1\) set \(x=2j+1-p-r\), \(y=2u+1-r-h=x+(6-2m)r\). Two substitutions give \(hD(p,r,j)=(h x^2-p y^2)/r+pW\); completing the square with \(p=6r+h\) gives \(6hD=-4R^2+4hp(3-m)^2+6pW\). For \(z=-1\), prior to replacing \(m,u\), use \(y=2u+h+1-2r\), \(\ell=1-2e\). The next numerator is \(y+\ell(r-h)\); two substitutions give \(hD(r,r-h,u)=-(y+\ell r)^2+hr+rW\). Now \(y+\ell r=x+(6-2(m+e))r\); completing the square gives \(6hD=4R^2+4hp(3-m)^2-12hp-6pW\) with replaced \(m\). Subtract the true trefoil indicator to obtain (3). The lifted third denominator really is \(h\), since \(r>2h\).

At \(j=c_0\), \(R=0\), again with \(m_0=0\) for odd \(r\) or \(3\) for even \(r\) and no extra division. For the large range \(p>100\) all \(r\) exceed \(2h\), so this holds for the actual central \(j\). The actual central \(K_0\) and parity sign \(s=+1\) if \(c\) even, \(-1\) otherwise, depend only on \(r\bmod6,z\). Just as in the five-distance proof, the central condition is
\[
 -12h\,{\bf1}_{c\ {\rm even}}=\epsilon K_0,
\]
and its adjacent coefficient \(\tau\) is 0 if \(c\) odd and 0 or 1 otherwise. Comparing (1) at the true two central indices using (3) gives
\[
 \boxed{4R^2=A p-12h\epsilon z,\quad
 A=z\{K-K_0-6h\epsilon(2s-8\tau)\}.}                 \tag{4}
\]
Enumerate the same finite marked division possibilities \(m=0,\ldots,6\) in the positive sign or \(0,\ldots,5\) in the negative sign, all actual \(W\)'s at the three indices, the indicated \(\tau\)'s and possible indicator. At \(m=0\) the indicator is 1; at \(m=1,z=-1\) both values are retained; all other \(m\)'s force 0. In the negative branch \(m=6\) would put the original \(j\ge6r-h=p\), so is absent.

If \(A<0\) and \(p>100\), (4) is negative on its right and impossible. If \(A>0\), enumerate the same exact finite integer square-root register, now with the bound (2) and off-set \(12h\epsilon z\); obtain \(p=(4R^2+12h\epsilon z)/A\), check \(r=(p-3z)/6\) and its genuine residue, all integrality and range conditions. **Unlike the distance-five case, a vanishing coefficient is possible:** \(A=0\) forces \(\epsilon z=-1\) and \(R=\pm3\). In this branch the certificate explicitly examines every \(r\) in its indicated residue modulo six up to (2). It does not divide by zero or drop an infinite arithmetic family. Recover the actual \(j=(R-3+3r+mp)/6\) with both signs of \(R\), verify its true divisions and indicator, and reduce \(a=j-c_0\) to its least positive absolute residue with the gcd condition. The full vector (1) is then tested exactly. In the small range \(p\le100\) all actual \(a,r,z,\epsilon\) are enumerated directly instead. For the endpoint \(p=3\), the adjacent index \(c+1=p\) represents zero; the explicit lens formula \(D(p,2,i)=(2i-p-1)^2/2-2p{\bf1}_{i\ {\rm even}}\) gives the same value there as at zero, and the torsion index does as well. No small endpoint is omitted.

## 3. Independent exact replay

The immutable [BigInt tetrahedral replay](poincare-r03-actual-half-integral-tetrahedral-lspace-correction-vector-full-bound-replay.js) implements (1)–(4), with 38,760 direct index checks of (3)/(4)'s lens formula against the elementary recursive lens expression below \(r=100\). It gives:
- 730 small comparisons; 43 positive-\(A\) square groups and **four** zero-\(A\) groups;
- 513,258 square magnitudes, 774,388 zero-register \(r\)'s, 780,851 numerator/branch candidates, 1,562,036 marked candidates and 781,018 distinct large affine comparisons;
- no passing row at \(100<p\le6\,969\,599\);
- eight passing marked rows, listed with full nonzero torsion register and reciprocal degree.

| \(p\) | \(r\) | \(\epsilon\) | \(a\) | \(d\) | \(t\)-register |
|---:|---:|---:|---:|---:|:---|
|9|1|−|2|1|1|
|9|2|+|1|1|1|
|15|2|+|1|1|1|
|15|2|+|4|1|1|
|45|7|−|17|7|3,2,2,1,1,1,1|
|45|8|+|2|7|3,2,2,1,1,1,1|
|51|8|+|2|8|3,3,2,2,1,1,1,1|
|51|8|+|19|8|3,3,2,2,1,1,1,1|

Every row passes the full necessary arithmetic test at all actual indices, after a central prefix rejection test. The four positive-degree-one rows encode the trefoil polynomial only. The two degree-seven traces encode \(\Delta_{T(11,2)}(x)\Delta_{T(3,2)}(x^2)\), and the two degree-eight traces encode \(\Delta_{T(13,2)}(x)\Delta_{T(3,2)}(x^2)\), just as the corresponding degree rows of the five-distance screen. There may be genuine equivalent affine or oriented recipients among these entries; we do not identify them or assert arbitrary knots realize them. This exhausts the **actual integer arithmetic** independently of the supplementary numerical bound. ∎
