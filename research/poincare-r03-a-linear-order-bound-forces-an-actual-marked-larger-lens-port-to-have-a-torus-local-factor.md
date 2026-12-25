# A linear order bound forces an actual marked larger lens port to have a torus local factor

Supply the genuine rank-one marked larger lens surgery with \(p>q>1\), \((p,q)=1\), true projected inverse-surgery dual, and actual rank-minimal complementary rational homology sphere as in the [actual signed single-port theorem](poincare-r03-one-actual-marked-larger-lens-port-fixes-the-entire-signed-local-alexander-register.md). Let \(P\) be its true normalized local Laurent polynomial of radius \(d\). Suppose the larger actual port is nonflat, so \(d\ge1\). If
\[
                              p>128d ,
\]
then \(P\) is a single normalized torus polynomial \(T_{A_0,B_0,\mathrm{sym}}\) with coprime \(A_0,B_0>1\). Thus the actual orders and signed lens marks obey the [four genuine torus-form rays](poincare-r03-an-actual-larger-lens-port-with-torus-shaped-local-factor-has-one-universal-ray-and-three-poincare-rays.md). No cyclotomic hypothesis or finite enumeration is needed. This gives a sufficient order guard on actual factors, not arbitrary knot recognition.

## 1. Lift the actual finite cyclic identity to a torsion-free exponent lattice

Use \(U_v=2-X^v-X^{-v}\) for a Laurent monomial exponent \(v\). In the actual cyclic \(\mathbb Z/p\)-coordinate, the genuine torsion identity and signed linking give
\[
                       P(x)^2 U_a U_b=U_1 U_c,\qquad
           a=k,\quad b=(qk)^{-1},\quad c=ab=q^{-1}\bmod p.
\tag{1}
\]
Here \(P\) is real on unit roots by actual reciprocity; at the trivial root both sides vanish. This is the genuine squared all-root identity, as in [the actual quantitative cyclotomic proof, §1](poincare-r03-an-actual-marked-larger-lens-port-forces-cyclotomic-local-alexander-factors-when-its-order-is-large-enough.md#1-unwrap-a-genuine-cyclic-coefficient-gap).

Take the rank-four free exponent lattice with ordered basis \(t,\alpha,\beta,\gamma\) mapping to \(1,a,b,c\) respectively in the actual cyclic ring. Expand the ordinary formal difference
\[
                 P(X^t)^2 U_\alpha U_\beta-U_t U_\gamma
\]
and retain its finite support with its actual integer coefficients. Any difference of two retained support vectors with equal image modulo \(p\) has coordinate bounds \((4d,2,2,2)\), since the \(t\)-coordinates of the support lie in \([-2d,2d]\) and the other coordinates are each in \([-1,1]\). Let \(R\) be the rational span of all those actual coincident-exponent differences. Use the torsion-free quotient lattice
\[
              \mathcal L=\mathbb Z^4/(R\cap\mathbb Z^4).
\]
The formal difference vanishes in \(\mathbb C[\mathcal L]\): each genuine cyclic equal-exponent class has coefficient sum zero by (1), and all its members already map to one exponent of \(\mathcal L\). Quotienting may combine several of these zero sums, which remains valid without assuming that this saturated quotient maps back to the cyclic group.

None of \(t,\alpha,\beta,\gamma\) vanishes in \(\mathcal L\). Indeed if one coordinate vector lies in \(R\), take \(r=\dim R\) independent actual difference vectors and some nonzero \(r\times r\) minor \(D_0\). Cramer's rule on those columns shows that \(D_0\) times that coordinate vector is an integral combination of the same actual difference vectors (the equality on the chosen columns is the equality in their rational span). But all actual differences vanish modulo \(p\), and the four actual mark images are units. Thus \(p\mid D_0\), whereas \(0<|D_0|\le128d\), as follows.

For \(r\le3\), normalize each selected column by its bound from \((4d,2,2,2)\). Hadamard gives a determinant bound of \(r^{r/2}\) times the product of these column bounds, at most \(3^{3/2}\,16d<128d\). For \(r=4\), keep the physical distinction between the two formal Laurent supports:
\[
 L=\{(i,u,v,0):|i|\le2d,\ |u|,|v|\le1\},\qquad
 H=\{(i,0,0,w):|i|,|w|\le1\}.
\]
Each collision row is the difference of two vectors from \(L\cup H\); choose either designation for a vector in their intersection. If exactly one row is not an \(L-L\) difference, expand in the last column. Its entry has absolute value at most two. The remaining three columns have bounds \((4d,2,2)\), and the normalized cube determinant is at most four: multilinearity takes its maximum absolute value at a sign matrix, where row subtraction shows divisibility by four and Hadamard gives magnitude less than eight. Thus \(|D_0|\le 2\cdot16d\cdot4=128d\). If all four rows are \(L-L\), the minor is zero.

In the remaining case at least two rows are not \(L-L\). Normalize the coordinates by replacing \((i,u,v,w)\) by \((i/(2d),u,v,\omega w)\), with \(\omega^2=13/12\). An \(L-L\) row has squared norm at most \(12\). An \(H-H\) row has squared norm at most \(1+4\omega^2=16/3\). An \(L-H\) or \(H-L\) row has squared norm at most \((3/2)^2+2+\omega^2=16/3\), using \(d\ge1\). The normalized determinant is at most \(12\cdot16/3=64\) by Hadamard, so the unnormalized determinant is at most \(128d/\omega<128d\). The strict order guard therefore excludes every such nonzero minor. We henceforth use the same symbols for the four nonzero images in \(\mathcal L\).

## 2. The exact Laurent identity has only one exponent direction

The ring \(\mathbb C[\mathcal L]\) is an ordinary Laurent polynomial ring and a unique factorization domain. For a nonzero exponent \(v\), write \(v=m v_0\) with \(v_0\) primitive after allowing a sign. Its binomial \(1-X^v\) has factors \(1-\zeta X^{v_0}\) for the relevant roots of unity, up to a monomial unit; these are irreducible by completing \(v_0\) to a lattice basis. Such factors in different rational directions are not associates, since their two-point supports have nonparallel differences. Thus each \(U_v=-X^{-v}(1-X^v)^2\) contributes only its own direction. Every nonunit factor of \(P(X^t)\) has the \(t\)-direction, and \(1-X^{t_0}\) for a primitive \(t_0\) in that direction does not divide \(P(X^t)\), because \(P(1)=1\).

If \(\gamma\) is not parallel to \(t\), the irreducible factors on the right require one of \(\alpha,\beta\) parallel to \(\gamma\) and one parallel to \(t\): the factor \(1-X^{t_0}\) cannot come from \(P(X^t)\). Say \(\beta\) is the first and \(\alpha\) the second. Take a real linear functional on \(\mathcal L\) vanishing on \(t\) but not on \(\gamma\). The width of a finite Laurent support in that functional is additive under products, since its two face polynomials multiply without zero divisors. The exact identity in \(\mathbb C[\mathcal L]\) therefore gives \(|L(\beta)|=|L(\gamma)|\). As these exponents were parallel, \(\beta=\pm\gamma\). Cancel their equal \(U\) factors. The remaining equality \(P(X^t)^2 U_\alpha=U_t\) is impossible: their exponents lie on the same rational line, in whose positive \(t\)-coordinate the left extreme is \(2d\,t+|\alpha|>t\), while the right extreme is \(t\). This contradicts \(d\ge1\). Accordingly \(\gamma\) is parallel to \(t\). No factor direction other than \(t\) can then occur on the left, so \(\alpha,\beta\) are also parallel to \(t\). The four images generate \(\mathcal L\), which has rank one. In particular \(\dim R=3\).

## 3. Augmentation and the least Taylor coefficient remove fractional directions

Select three independent actual coincident-exponent rows. Their three columns in the \((\alpha,\beta,\gamma)\) coordinates form a nonsingular matrix: otherwise a nonzero rational combination of these independent rows would be supported in the \(t\)-column alone, placing \(t\) in \(R\). Let \(D>0\) be the absolute determinant of that matrix. Cramer's rule yields signed integers \(A,B,C\), all nonzero, for which
\[
                 \alpha=(A/D)t,\quad\beta=(B/D)t,\quad\gamma=(C/D)t.
\]
Thus there is an injective one-variable realization of the rank-one lattice exponents with \(t\mapsto D\), \(\alpha\mapsto A\), \(\beta\mapsto B\), and \(\gamma\mapsto C\). No claim that these four integers generate all of \(\mathbb Z\) is needed.

Write \(a_0=|A|,\ b_0=|B|,\ c_0=|C|\). The extreme exponents of the exact one-variable Laurent identity give \(2dD+a_0+b_0=D+c_0\). Replacing each \(U_j\) by \(-z^{-j}(1-z^j)^2\) and using this exponent equality shows that two ordinary polynomials have equal squares. Both constant coefficients are \(+1\), since the actual normalized \(P\) has coefficient \(+1\) at exponent \(-d\). The signs therefore agree and
\[
      z^{dD}P(z^D)
       =\frac{(1-z^D)(1-z^{c_0})}{(1-z^{a_0})(1-z^{b_0})}.
\tag{2}
\]
Taking \(z\to1\) in (2), each binomial vanishes simply with its positive exponent as linear coefficient in \(1-z\). Since \(P(1)=1\), this gives the exact ordinary integer identity \(Dc_0=a_0b_0\), with no lifting of the quadratic congruence and no larger order bound.

If one numerator exponent equals one denominator exponent, the equality \(Dc_0=a_0b_0\) matches the other exponents too, giving \(P=1\), contrary to nonflatness. Otherwise no such cross-cancellation occurs. The left side of (2) belongs to \(\mathbb Z[z^D]\), with constant one. Remove from the right all binomial factors whose exponents are multiples of \(D\), by multiplying or dividing in the unit group of \(\mathbb Z[[z^D]]\). The resulting series must stay in \(\mathbb Z[[z^D]]\). If any exponent remains, the smallest one \(j\) is not a multiple of \(D\); the coefficient of \(z^j\) is its nonzero signed packet multiplicity, since the other remaining factors start at larger exponents and no cross-cancellation occurs. This is a contradiction. Consequently \(D\) divides each of \(a_0,b_0,c_0\).

Put \(A_0=a_0/D,\ B_0=b_0/D,\ C_0=c_0/D=A_0B_0\). These are positive integers. If one of \(A_0,B_0\) is one then (2) gives \(P=1\), impossible. If they have a common prime divisor, put \(u=z^D\) and choose a primitive root of that prime order in the \(u\)-variable. It yields a double denominator zero and only a simple numerator zero, since \(1-u\ne0\). This contradicts polynomiality. Thus they are coprime, and (2) is exactly the ordinary torus polynomial with symmetric normalization \(P=T_{A_0,B_0,\mathrm{sym}}\). This proof uses the actual squared mark identity and the actual nonconstant normalized factor throughout; it does not deduce any topology of the complementary prime.