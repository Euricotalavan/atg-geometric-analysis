# Two actual coherent banks have a sharply restricted signed cap-order roster

Keep a residual genuine genus-three reciprocal chart with \(\pi_1(E(\mu))=1\), \(E(\mu)\not\cong S^3\), and assume that each of its two actual banks has both centers primitive and an actual coherent repeat three-contact disk, as in [the genuine three-core marking](poincare-r03-global-two-actual-coherent-primitive-banks-have-a-marked-three-core-linking-matrix.md). Its genuine auxiliary caps have coprime odd orders \(p,q\ge5\). Tag each order by the sign of its squared actual span in the alternating meridian relation. Then the only remaining necessary signed orders, with the two true banks interchangeable for the display, are
\[
\begin{array}{c|l}
\text{signs}&\text{orders}\\\hline
(-,-)&(h+2,h),\quad h\ge5\text{ odd}\\
(+,+)&(43,5),\ (47,5),\ (13,7)\\
(-,+)&(7,5),\ (5,43),\ (5,47),\ (7,61),\ (7,65).
\end{array}
\]
These are restrictions on the originally marked caps. The table is not a sufficient condition for a real chart, and no listed original is recognized.

## 1. Solve the two actual signed linking equations

The actual \(c\)-first double drill has a genuine solid-torus summand on each bank. In an oriented generator of its group, the singleton old span is \(2\) and the repeated old span is \(\sigma_i\in\{1,-1\}\), by the true disk/sector calculation of the three-core theorem, §1. The subsequent actual returning meridian reduces this group modulo the appropriate odd lens order. Thus, using the actual repeated span as generator of the returned lens factor, its singleton is its \(2\sigma_i\)-th power. In particular the minus and plus tags mean respectively \(d_i=2+\sigma_i=1,3\), the true positive old-meridian exponent on that summand. The residual width-two recognition excludes order three on either coherent bank; the marked lens orders are odd and at least five. Their coprimality follows from the actual \(H_1(E(c))\), cyclic of order \(pq\) and split as the direct sum of the two cap homologies. Neither named order is being chosen independently of the physical relations.

Order the two banks so \(p\ge q\); in fact \(p>q\) by their coprimality and lower bound. Put \(D=d_A^2,\ B=d_B^2\), each equal to \(1\) or \(9\). The two true linking equations of the three-core theorem, §2, give signed integers \(r,t\) and \(s_A,s_B\in\{1,-1\}\) with
\[
             rp=2+s_A Dq,\qquad tq=2+s_B Bp.
\]
The orientation signs \(s_A,s_B\) here are exactly those inherited from the actual two new longitude markings; they are not the two span tags. We allow both signs independently only to obtain a necessary containing list. Both \(r,t\) are odd. Set \(\Delta=rt-s_A s_B DB\), an even integer. Substitution gives
\[
        \Delta p=2(t+s_A D),\qquad
        \Delta q=2(r+s_B B).
\]
Since \(|r|\le Dq/p+2/p<D+1\), one has \(|r|\le D\). If \(\Delta\ne0\), its absolute value is at least two; hence \(q\le D+B\) and \(p\le Dq+2\) (the latter follows from \(|r|\ge1\)). In particular \(q\le17\) for these positive odd orders. Exact finite substitution gives
\[
\begin{array}{rr|rr|rr|rr|r}
p&q&D&B&s_A&s_B&r&t&\Delta\\\hline
7&5&1&9&1&1&1&13&4\\
43&5&9&9&-1&-1&-1&-77&-4\\
47&5&9&9&1&1&1&85&4\\
13&7&9&9&1&1&5&17&4
\end{array}
\]
One replay using only bounded exact integers is:
~~~js
const gcd = (a,b) => b ? gcd(b,a%b) : a;
const rows=[];
for (const D of [1,9]) for (const B of [1,9])
  for (let q=5; q<=D+B; q+=2)
    for (let p=q+2; p<=D*q+2; p+=2) if (gcd(p,q)===1)
      for (const s of [-1,1]) for (const u of [-1,1]) {
        const a=2+s*D*q, b=2+u*B*p;
        if (a%p || b%q) continue;
        const r=a/p, t=b/q, delta=r*t-s*u*D*B;
        if (delta) rows.push([p,q,D,B,s,u,r,t,delta]);
      }
console.log(JSON.stringify(rows));
~~~

If \(\Delta=0\), the two substitutions give \(t=-s_A D\), \(r=-s_B B\), and the whole system is equivalent to \(s_B Bp+s_A Dq=-2\). For \(D=B=1\) and \(p>q\ge5\) this forces \(p=q+2\), \(s_A=1,s_B=-1\). If \(D=1,B=9\), the magnitude gap between \(9p\) and \(q\) is more than two, so this is impossible. If \(D=9,B=1\) it gives \(p=9q+2\) or \(p=9q-2\), with respectively \((s_A,s_B)=(1,-1)\) or \((-1,1)\). If \(D=B=9\) the left side would be divisible by nine, impossible. All this respects the precise bank labeling; the final table reorders the mixed rows to display their minus order first.

## 2. The mixed large families really violate a primary length-four theorem

After choosing the actual repeated spans as \(a,b\), the old \(\mu\)-word may be read as \(a b a^{\pm2}b^{\pm2}\). Indeed start at the actual first-bank repeated span. If the opposite repeated span comes second rather than first among the interposed opposite slots, reverse the whole word, rotate to the inverse of that same first-bank span, and invert the names of the two chosen generators. This gives the written syllable order with the same two squared signs. The true two-slope simultaneous normal quotient of the two actual cap factors by that one word is trivial, as in the marked cap theorem. This is a group quotient statement about the **same** original marking.

For a mixed sign row let \(m\) be the actual minus order and \(n\) the actual plus order. Starting with \(a\) on the minus bank, invert only its name and cyclically rotate the relator. The result presents the same quotient as
\[
                \langle a,b\mid a^m=b^n=1,\ a^2 b^2 a^{-1}b=1\rangle .
\]
In the remaining \(\Delta=0\) mixed families §1 gives \(m=q\), \(n=p=9m\pm2\). Apply [Edjvet–Juhász, *Equations of length 4 and one-relator products*, Theorem 1(ii)(b),(d), printed pp. 217–218](https://www.academia.edu/128957332/Equations_of_length_4_and_one_relator_products) ([published DOI](https://doi.org/10.1017/S0305004100004539)): in that very two-generator presentation both factor orders survive if \(m=9\) and odd \(n>75\), or if \(m\ge11\) and odd \(n>37\). These are met by \(9m\pm2\) in every odd \(m\ge9\). Thus they contradict the true trivial quotient. For \(m=5,7\) the order pairs are the four listed \(m=5,7\) rows; together with the one mixed nonzero-determinant row of §1 they give the displayed mixed roster.

For contrast the actual both-minus adjacent-offset abstract words already give trivial groups by [the ordered double-minus calculation](poincare-r03-global-a-cyclic-opposite-cap-forces-marked-residue-classes-in-large-quotients.md), §2. The both-plus abstract word also gives the trivial group on the three listed rows. Rotate it to \(a^2b^2ab\), and put \(x=ab\); its relation becomes \(a x a^{-1}=x^{-2}\). Iterating \(p\) times with \(a^p=1\) shows \(x^{(-2)^p-1}=1\), so \(x\) has finite odd order and conjugation by \(a\) preserves its cyclic group. Since \(b=a^{-1}x\), that cyclic group is normal. Modulo it, the quotient is generated by \(a\) with order dividing both \(p\) and \(q\), hence is trivial. The original abstract group is therefore cyclic, and the three listed \(p,q\) are also coprime to three; the abelianized relation \(a^3 b^3=1\) with their coprime individual orders kills both. This checks that these abstract quotients alone do not exclude those three rows. No converse about the marked original manifold follows from any of these calculations.
