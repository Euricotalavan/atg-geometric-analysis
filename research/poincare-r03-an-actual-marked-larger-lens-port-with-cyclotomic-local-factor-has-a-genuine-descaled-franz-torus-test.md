# An actual marked larger lens port with cyclotomic local factor has a genuine descaled Franz torus test

Supply the [actual marked larger lens surgery](poincare-r03-one-actual-marked-larger-lens-port-fixes-the-entire-signed-local-alexander-register.md) with \(p>q>1\), \((p,q)=1\), genuine actual projected inverse dual and genuine rank-minimal complementary rational homology sphere. Suppose its true nonconstant normalized local polynomial \(P(x)\) has ordinary monic form \(x^dP(x)=\prod_i\Phi_{n_i}(x)\), with multiplicities, \(d=\deg P\). Write the ordinary binomial quotient, with the usual cyclotomic Möbius exponents,
\[
        x^dP(x)=\prod_{j\mid L}(1-x^j)^{e_j},\qquad
        L=\operatorname{lcm}_i n_i .
\]
Set \(g=\gcd(p,L)\), \(M=p/g\), and \(J_g=\max_{e_j\ne0} j/\gcd(j,g)\). If \(M>2J_g\), then \(g=1\) and the actual \(P\) is a single ordinary normalized torus polynomial \(T_{A,B,\mathrm{sym}}\) with \(A,B>1\) coprime. Hence its true marks and orders obey the [actual all-ratio torus-form classification](poincare-r03-an-actual-larger-lens-port-with-torus-shaped-local-factor-has-one-universal-ray-and-three-poincare-rays.md). In particular \(p>2L\) suffices whenever cyclotomicity is supplied. There is no inference about knot type or about cases without this quantitative hypothesis.

## 1. Actual fibre product of every nonidentity quotient character

Use the genuine coordinate \(x=t^q\) at the larger pure marks and put \(a=k,\ b=(qk)^{-1},\ c=ab=q^{-1}\bmod p\), as in the actual single-port theorem. The genuine character identity is
\[
                    |P(x)|=\left|
                      \frac{(1-x)(1-x^c)}{(1-x^a)(1-x^b)}
                      \right|\qquad(x^p=1,\ x\ne1).
\tag{1}
\]
Since \(a,b,c\) are units, taking the product over all nonidentity \(p\)-roots gives absolute resultant one, including \(P(1)=1\). Thus for each actual cyclotomic divisor \(\Phi_n\) its individual absolute resultant with \(x^p-1\) is one, because each is an integer and their product has magnitude one. For \(n' = n/\gcd(n,p)\), the powers \(\alpha^p\) of primitive \(n\)-roots \(\alpha\) give all primitive \(n'\)-roots with equal multiplicity \(\varphi(n)/\varphi(n')\), by the surjective reduction on the integer unit groups. The absolute resultant is accordingly zero for \(n'=1\) and otherwise is \(|\Phi_{n'}(1)|^{\varphi(n)/\varphi(n')}\). The ordinary prime-power evaluation of a cyclotomic polynomial at one shows that \(n'\) has at least two distinct prime divisors. Since \(n\mid L\), \(\gcd(n,p)=\gcd(n,g)\).

For each \(y\in\mu_M\) with \(y\ne1\), multiply (1) over the **whole actual finite character fibre** \(x\in\mu_p,\ x^g=y\). It has exactly \(g\) elements, all nonidentity. For a packet exponent \(j\mid L\), set \(d_j=\gcd(j,g)\) and \(u_j=j/d_j\). Then
\[
              \prod_{x^g=y}|1-x^j|
                       = |1-y^{u_j}|^{d_j}.
\tag{2}
\]
Indeed write the fibre as one \(x\) multiplied by all \(g\)-th roots; raising to \(j\) gives all \((g/d_j)\)-th phase roots, each repeated \(d_j\) times. Every \(u_j\) is a unit modulo \(M\): a prime \(\ell\mid M\) has \(v_\ell(p)>v_\ell(g)=v_\ell(L)\), and hence \(d_j\) removed the entire \(\ell\)-adic part of \(j\). Thus no term in (2) vanishes when \(y\ne1\), and the original ordinary quotient substitution is also valid on the full chosen fibre. Every \(a,b,c,1\) is coprime to \(g\), so the true right side of (1) becomes the same displayed absolute quotient in \(y\).

The ordinary monic norm polynomial on that fibre is
\[
                Q_+(y)=\prod_i \Phi_{n_i/\gcd(n_i,g)}(y)^{
                       \varphi(n_i)/\varphi(n_i/\gcd(n_i,g))}.
\tag{3}
\]
This follows by taking the \(g\)-th powers of the actual primitive roots of \(x^dP(x)\); the same surjective reduction shows the indicated multiplicities. In particular \(Q_+\) is nonconstant, of the same ordinary degree \(2d\), reciprocal, and \(Q_+(1)=1\), because the resulting indices all have at least two prime divisors. Put \(Q(y)=y^{-d}Q_+(y)\). Regroup the finite binomial histogram as \(E(u)=\sum_{j:u_j=u} e_jd_j\), so \(Q_+(y)=\prod_u(1-y^u)^{E(u)}\): the polynomial norm of each binomial gives (2) also as an ordinary polynomial identity up to a global sign, and both normalized ordinary products have constant one. The limit at one implies \(\sum_u E(u)=0\). At all nonidentity \(M\)-roots the true absolute torsion now reads
\[
                  \prod_u|1-y^u|^{E(u)}
                         =\left|\frac{(1-y)(1-y^c)}
                                        {(1-y^a)(1-y^b)}\right|.
\tag{4}
\]

## 2. The exact signed histogram forces the actual integral torus polynomial

Square (4) and apply the [full-root Franz lemma, Lück Lemma 2.39](https://www.math.uni-bonn.de/people/lueck/data/ictp.pdf#page=53). Every exponent is a unit modulo \(M\), the coefficient difference is symmetric and zero-sum, and (4) holds at every nonidentity \(M\)-th root, including proper-order ones. With \([r]\) denoting its signed residue class this gives
\[
                         \sum_u E(u)[u]=[1]+[c]-[a]-[b].
\tag{5}
\]
The hypothesis \(M>2J_g\) makes the signed classes of the packet indices \(1\le u\le J_g\) pairwise distinct. The histogram on the left is not zero, since \(Q_+\) is nonconstant. On the right, any cancellation between a positive and a negative term makes the **entire** histogram zero, because \(c=ab\): for example \([a]=[1]\) implies \([b]=[c]\), and \([a]=[c]\) implies \([b]=[1]\). Hence (5) has positive and negative mass two with no cancellation. The actual positive packet indices must be \(1,C\), including the possible repeated \(C=1\), and the negatives are \(A,B\ge2\). This gives
\[
                             Q_+(y)=\frac{(1-y)(1-y^C)}
                                            {(1-y^A)(1-y^B)} .
\]
Because this is a polynomial, each of \(A,B\) divides \(C\) (take a primitive root of that respective order). A common prime divisor of \(A,B\) would give a double root of the denominator at a nonidentity root and at most a simple numerator root; thus \((A,B)=1\). Finally \(Q_+(1)=C/(AB)=1\), so \(C=AB\), and \(Q=T_{A,B,\mathrm{sym}}\).

The same equality (5) makes the **original** \(a,b\) signed congruent to \(A,B\), up to interchange, modulo \(M\). Restrict the actual original equality (1) to the subgroup \(\mu_M\subset\mu_p\). It says \(|P(y)|=|Q(y)|\) there, including the normalization at one. Both Laurent factors are real at unit roots by reciprocity. The squares therefore agree on all \(M\) roots. Their difference after multiplication by \(y^{2d}\) is an ordinary polynomial of degree at most \(4d\). But \(2d=(A-1)(B-1)<C\le J_g\) and \(M>2J_g\), so it vanishes identically. Thus \(P=Q\) by augmentation one.

An ordinary torus polynomial with coprime \(A,B\) has simple roots; this also follows directly from its binomial formula (all nonidentity numerator roots are simple). Thus in (3) every multiplicity \(\varphi(n_i)/\varphi(n_i/\gcd(n_i,g))\) is one. Since \(P=Q\), the multiset of original cyclotomic orders equals that of the new orders. Each new order is at most its corresponding original order, so none decreased. Therefore \(\gcd(n_i,g)=1\) for all \(i\); as \(g\mid L\), this means \(g=1\). Finally \(g u_j=\operatorname{lcm}(g,j)\le L\) for every actual packet, so \(p>2L\) implies \(M>2J_g\). Only the actual marked surgery and the stated quantitative test have been used.