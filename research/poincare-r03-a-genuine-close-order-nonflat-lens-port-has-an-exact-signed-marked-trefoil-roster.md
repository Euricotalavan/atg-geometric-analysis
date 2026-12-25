# A genuine close-order nonflat lens port has an exact signed marked trefoil roster

Supply a genuine knot \(K\) in an oriented integral homology sphere \(Y\) of framed instanton rank one, with a true preferred integer filling
\[
                      Y_{\epsilon pq}(K)=L\#N,\qquad \epsilon=\pm1.
\]
Require \(1<q<p<2q\), \((p,q)=1\), a real lens \(L\) of homology order \(p\), and a real rational homology sphere \(N\) of **supplied** framed rank \(q=|H_1(N;\mathbb Z)|\). The real larger lens port is assumed nonflat for the genuine centered Alexander quotient. Mark \(L\) by an actual oriented unknot \(p/r\) description, where \(r\) is a signed unit modulo \(p\). The projected actual inverse surgery dual is \(\pm k\) times its named meridian.

Then, for an integer \(n\ge1\) and a sign \(\delta=\pm1\), the necessary orders and marks are
\[
                          p=6n+\delta,\qquad q=5n+\delta,
                         \qquad \{[k],[kr]\}=\{[2],[3]\}.
\]
Here \([a]\) means the class of a unit modulo \(p\) up to sign, with the braces interpreted as a multiset. In particular the **oriented** reference denominator satisfies
\[
              r\equiv
              \begin{cases}
                 \epsilon\delta\,3/2\pmod p,& k\equiv\pm2,\\
                 \epsilon\delta\,2/3\pmod p,& k\equiv\pm3 .
              \end{cases}
\]
Quotients in these congruences mean inverses of units. The two rows agree where \([2]=[3]\), namely at \(p=5\). Nothing is asserted about occurrence, an actual companion in \(Y\), or the topology of the other summand \(N\).

## 1. Actual torsion identities at every nontrivial root

By the [genuine close-order polynomial and centering](poincare-r03-an-actual-nonflat-rank-one-port-is-larger-and-nearby-orders-fix-its-centered-alexander-quotient.md), \(B(\zeta)=\zeta^q+\zeta^{-q}-1\) at each \(p\)-th root. By the [actual lens-port torsion formula with an arbitrary rank-minimal complement, §1](poincare-r03-the-actual-marked-lens-sum-torsion-bound-only-needs-a-rank-minimal-rational-homology-sphere-on-the-other-side.md#1-a-true-rational-homology-sphere-summand-with-trivial-character-contributes-its-exact-order), the same modulus at every \(\zeta\ne1\) is
\[
 \frac{|1-\zeta|\,|1-\zeta^q|}
      {|1-\zeta^\alpha|\,|1-\zeta^\beta|},
                  \qquad \alpha=k^{-1},\quad \beta=(kr)^{-1}.
\]
All these formulas are on the actual pure character of the old meridian, including proper-order characters. The [order-two and order-three test](poincare-r03-a-genuine-close-order-nonflat-lens-port-has-order-coprime-to-six.md) gives \((p,6)=1\), so \(p\ge5\).

Let \(x=\zeta^q,\ a=\alpha q^{-1},\ b=\beta q^{-1}\) and \(s=q^{-1}\), all exponent congruences being modulo \(p\). The map \(\zeta\mapsto x\) permutes the nontrivial \(p\)-th roots. Since \(p\) is coprime to \(6\), none of \(1-x^2,1-x^3,1-x^6\) vanishes, and
\[
  |x+x^{-1}-1|
    =\left|\frac{(1-x^6)(1-x)}{(1-x^2)(1-x^3)}\right|.
\]
Equate this magnitude with the actual torsion ratio and cancel \(|1-x|\), which is nonzero. Hence
\[
        |1-x^s|\,|1-x^2|\,|1-x^3|
              =|1-x^a|\,|1-x^b|\,|1-x^6|
\]
for every nontrivial \(p\)-th root \(x\).

## 2. Exact signed factor recovery and the order interval

Use the all-nontrivial-roots form of [Franz independence, Lück, Lemma 2.39, printed p. 46](https://www.math.uni-bonn.de/people/lueck/data/ictp.pdf#page=53). For its hypotheses here, take the difference of the multiplicities of all signed exponents \((s,-s,2,-2,3,-3)\) and \((a,-a,b,-b,6,-6)\) in the unit residues modulo \(p\). The coefficients are integers, symmetric under negation, and have total zero. Squaring the preceding absolute-value identity gives the product-one identity in the lemma because \((x^j-1)(x^{-j}-1)=|1-x^j|^2\). No negative-power factor is zero. This is the full-root paired-factor use also seen in [Kadokami's lens-surgery torsion calculation, §3.3, printed p. 830](https://ir.library.osaka-u.ac.jp/repo/ouka/all/11351/1794ojm.pdf#page=9); we need only the stated conservative all-roots independence lemma. It follows that
\[
                              \{[s],[2],[3]\}=\{[a],[b],[6]\}.
\]
With \(p\ge5\) and \((p,6)=1\), \([6]\) is different from \([2]\) and \([3]\): otherwise \(p\) divides one of \(4,8,3,9\). Thus \(q^{-1}\equiv\pm6\pmod p\). Cancel \([s]=[6]\) from the two multisets, obtaining \(\{[a],[b]\}=\{[2],[3]\}\). Because \(q^{-1}=\pm6\), inverting \(\alpha=aq,\beta=bq\) gives precisely \(\{[k],[kr]\}=\{[3],[2]\}\).

The order relation \(6q\equiv\pm1\pmod p\) can be written \(6q=c p+\delta\) with \(\delta=\pm1\). From \(p/2<q<p\), \(p\ge5\) we get \(c\in\{3,4,5,6\}\). The equation makes \(c\) odd because \(p\) and \(\delta\) are odd, and reduction modulo \(3\) makes \(c=3\) impossible. Thus \(c=5\). Reducing modulo \(6\) gives \(p\equiv\delta\pmod6\), so \(p=6n+\delta\) and \(q=5n+\delta\), with \(n\ge1\). In particular \(q^{-1}\equiv6\delta\pmod p\).

Finally the [signed actual linking identity, equation (1)](poincare-r03-the-actual-marked-lens-sum-torsion-bound-only-needs-a-rank-minimal-rational-homology-sphere-on-the-other-side.md#2-the-same-actual-coefficient-bound-and-the-signed-order-twelve-consequence) reads \(q k^2 r=\epsilon\bmod p\). Substituting \(q^{-1}=6\delta\) and \(k^2=4\) or \(9\) gives the two asserted oriented denominators. Their reciprocity just corresponds to interchanging the two reference core roles; there is no independent sign assignment for the oriented \(r\).