# Every remaining actual order-five infinite planar opposite is left-orderable

Use the original simply connected least-Heegaard-genus-three connected four-cuff planar rank-three chart with selected genuine \(N_A=L(5,2)\) up to orientation and actual infinite noncyclic opposite \(N_B\). The [actual order-five three-hit theorem](poincare-r03-infinite-opposite-order-five-planar-cap-has-marked-two-three-seifert-filling.md) supplies a real opposite disk of type \((2,3)\) and the actual Seifert fibration over \(S^2(2,3,p)\), \(p\ge6\). Then \(\pi_1(N_B)\) is left-orderable for **all parities of \(p\)**. Consequently the genuine closed Seifert cap admits a normalized description, up to orientation, of the form
\[
 N_B=M\bigl(0;-1,1/2,1/3,\beta/p\bigr),\qquad
 0<5\beta<p,\quad \gcd(\beta,p)=1,\quad 6\beta\ne p,
 \qquad 0<s=|6\beta-p|\le p-6 ,
\]
where \(s=|H_1(N_B)|\). This is a necessary window, not a construction or original recognition theorem.

## 1. All actual three-hit signs and both parities

The three hits on the thrice-hit bank are either all coherent or mixed; these are exactly the sign classes of the supplied actual disk. If coherent, the [coherent non-left-orderable torsion roster](poincare-r03-coherent-nonorderable-order-five-opposite-leaves-cone-twenty-nine.md), §§1–3, reduces a non-left-orderable cap to \((p,s)=(29,7)\), and the [two pure APS characters](poincare-r03-coherent-order-five-nonorderable-cone-twenty-nine-excluded-by-spectral-signatures.md), §§1–2, rule it out. If mixed, [the genuine marked APS obstruction](poincare-r03-mixed-nonorderable-order-five-opposite-excluded-by-marked-aps-signatures.md), §§1–3, rules out non-left-orderability: the small signed sector is excluded by its marked pure torsion, and the large-sector two affine families and exceptional pair fail the actual signature comparison. Neither argument identifies the old ambient with the auxiliary trefoil's \(S^3\). These two genuine cases exhaust the signs and give the asserted left-orderability.

Use [Boyer–Rolfsen–Wiest, Theorem 1.3 and its proof in §6](https://arxiv.org/pdf/math/0211110#page=2): the actual orientable closed Seifert rational homology sphere with infinite group has a horizontal foliation, and the fibration here is the unique one up to isotopy. Their [Theorem 5.4, printed p. 21](https://arxiv.org/pdf/math/0211110#page=21) applies for \(n=3\) exceptional fibres. Its middle \(b\)-range is empty and its other two cases are exchanged by simultaneous orientation reversal \(b\mapsto-3-b\), complementing all three fractions. Thus choose the normalized description with \(b=-1\). As in the [previous even-case normalized window](poincare-r03-order-five-infinite-even-cone-opposite-euler-and-instanton-bound.md), §3, one must strictly place the three fractions under some permutation of \(a/m,(m-a)/m,1/m\) for \(0<a<m\) coprime. The \(1/2\) cannot lie under \(1/m\); if the three-cone fraction were \(2/3\), it and \(1/2\) would both need the complementary thresholds whose sum is only one. Thus the three-cone fraction is \(1/3\). It cannot take \(1/m\) unless \(m=2\), which would leave both other thresholds \(1/2\); that fails the strict half condition. The complementary thresholds for \(1/2,1/3\) require \(m\ge5\): for \(m=2,3,4\) they include a threshold at most \(1/3\) or are both \(1/2\). Hence \(\beta/p<1/m\le1/5\); conversely the strict matches for the foliation condition itself follow from \(m=5,\ a=3\) whenever \(\beta/p<1/5\).

The genuine Seifert abelianization determinant is
\[
 s=6p\,|-1+1/2+1/3+\beta/p|=|6\beta-p|,
\]
with \(s>0\) since the true cap's homology is finite. The bound \(s\le p-6\) also follows directly from this exact window: if \(6\beta<p\), use \(\beta\ge1\); if \(6\beta>p\), use \(6\beta-p<p/5\le p-6\) for \(p\ge8\). At \(p=6\), the only possible \(\beta=1\) gives \(s=0\), and at \(p=7\), the only \(\beta=1\) gives \(s=1\le p-6\), already inconsistent with the marked lens order below.

## 2. The first odd orders in this actual chart

The [actual selected lens phase](poincare-r03-marked-third-primitive-planar-rim-gives-annular-or-mobius-filling.md), §§4–5, gives \(s\equiv\pm2\bmod5\). The actual [coherent signed linking](poincare-r03-infinite-order-five-coherent-three-hit-excludes-cone-multiple-of-three.md), §3, requires that \(s\) divide one of \(5p\pm6\) or \(125p\pm6\). The actual [mixed signed linking](poincare-r03-infinite-order-five-mixed-three-hit-ribbon-and-marked-sector-linking.md), §3, requires that \(s\) divide one of \(5p\pm6\) or \(45p\pm6\), with the respective alternatives corresponding to the actual absolute circuit coefficients \(1\) and \(3\). The [actual three-divisor exclusion](poincare-r03-infinite-order-five-opposite-cone-orders-divisible-three-excluded.md) and the [cone-eleven obstruction](poincare-r03-infinite-order-five-opposite-cone-eleven-excluded-by-plumbing-residue.md) are independent of the argument in §1.

For the odd orders \(7\le p\le23\) not divisible by 3 and other than 11, the first two columns below give all pairs \((\beta,s)\) from \(\beta/p<1/5,\ \gcd(\beta,p)=1,\ s=|6\beta-p|\equiv\pm2\bmod5\); the last column applies the signed divisibilities:
\[
\begin{array}{c|c|l}
p & (\beta,s) & \text{remaining possibilities}\\\hline
7 & \varnothing & \varnothing\\
13 &(1,7)&\text{only coherent, absolute circuit coefficient }5\\
17 &\varnothing&\varnothing\\
19 &(1,13),(2,7)&\text{only mixed, absolute circuit coefficient }3\\
23 &(1,17)&\varnothing .
\end{array}
\]
For instance \(125\cdot13=1\bmod7\) but \(5\cdot13,45\cdot13\not\equiv\pm6\bmod7\), and \(45\cdot19=1\bmod7\) while \(5\cdot19,125\cdot19\not\equiv\pm6\bmod7\); also none of \(5\cdot19,45\cdot19,125\cdot19\) is \(\pm6\bmod13\). None of \(5\cdot23,45\cdot23,125\cdot23\) is \(\pm6\bmod17\). Thus in this specified chart cone orders \(17\) and \(23\) are excluded, while \(13\) and \(19\) get their stated physical signed distinction. No occurrence at \(13,19\) or any higher order is asserted, and no claim about a different carrier or original manifold standardness is made.
