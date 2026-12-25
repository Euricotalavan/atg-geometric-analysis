# A genuine nonflat lens port between three and four times the other order has the marked five-fold register

Supply a genuine preferred surgery \(Y_{\epsilon pq}(K)=L\#N\) of an actual knot in an oriented framed-rank-one integral homology sphere. Require \(\epsilon=\pm1\), \((p,q)=1\), \(q>1\), \(3q<p<4q\), an actual lens \(L\) of order \(p\), and an actual rational homology sphere \(N\) of **supplied** framed rank \(q=|H_1(N;\mathbb Z)|\). Assume the larger actual lens port is nonflat. Write \(S^3_{p/r}(U)\) for its genuine oriented reference unknot description and \(\pm k\) for its projected actual inverse dual in the named meridian. Then the necessary orders and marks are
\[
    p=10n+3\delta,\qquad q=3n+\delta,\qquad
    \{[k],[kr]\}=\{[2],[5]\}, \qquad n\ge1,\quad\delta=\pm1,
\]
where brackets denote unit residues modulo \(p\) up to sign. In these true coordinates \(r=\epsilon\delta\,(5/2)\) if \(k=\pm2\), and \(r=\epsilon\delta\,(2/5)\) if \(k=\pm5\), modulo \(p\). Where the two core classes coincide they give the same denominator.

In fact the actual centered quotient \(B\) of the normalized Alexander polynomial by the centered mixed-root divisor has the same pure \(p,q\) values as
\[
              B_0(t)=t^{2q}-t^q+1-t^{-q}+t^{-2q}.
\]
When one order is even \(B=B_0\); when both are odd the only possible correction is \(\eta t^{-(p+q)/2}(t^p-1)(t^q-1)\), \(\eta\in\{0,1\}\). These are restrictions on actual marked surgery. They neither assert occurrence nor identify \(N\) topologically.

## 1. All possible reciprocal registers in the real four-slot window

Write \(x=\zeta^q\) for \(\zeta^p=1\). The [actual binary theorem with padding and genuine wrap](poincare-r03-a-genuine-nonflat-port-below-three-times-the-other-order-always-has-the-centered-trefoil-register.md#1-the-genuine-bracket-is-a-padded-first-difference-including-the-wrap) applies here using the wider \(p/q<4\), with no change to its exact interval or its proof of the \(J=1\) and constant-step endpoint rules. The ambiguous sublist has at most four consecutive positions, and its genuine bracket is its first differences padded by zero on the left and one on the right. The nonflat list has a decrease. Because the total of the differences is one, their nonzero entries consist of either two plus and one minus or three plus and two minus. They occupy a single genuine cyclic interval of at most five positions; \(p\ge7\), so there is no collision before or after the true unit reindexing by \(q\).

If there is one minus, its actual \(t\)-index is zero, by reciprocity and the even half-turn parity as in the same lemma. The two plus indices must be exchanged by reflection. In the \(x\)-index their two positive distances from the negative entry are equal as integers: they are at most three and the sum of the two arm lengths is at most four, strictly less than \(p\). The common distance is one or two. The resulting pure quotient is therefore \(x+x^{-1}-1\) or \(x^2+x^{-2}-1\).

If there are two minuses, the padded list makes five consecutive nonzero differences \(+,-,+,-,+\). After undoing the actual unit scaling, reflection preserves this one contiguous cyclic block, whose complement is nonempty. A reflected endpoint cannot stay fixed: it would exchange its neighbor inside that block with its neighbor outside. So reflection swaps the endpoints, fixing the unique middle index of the five-term block; the corresponding actual centered coefficient \(+1\) must lie at index zero by the same half-turn parity. This gives \(x^2-x+1-x^{-1}+x^{-2}\). The actual opposite pure \(q\)-register is the step monomial, fixed at index zero by the same parity, hence equals one at every root.

## 2. The two smaller registers are impossible for the genuine lens marking

Set \(s=q^{-1},\, a=k^{-1}q^{-1},\, b=(kr)^{-1}q^{-1}\) in the unit residues modulo \(p\). For every nontrivial \(p\)-th root \(x\) the [actual pure lens-port comparison](poincare-r03-the-actual-marked-lens-sum-torsion-bound-only-needs-a-rank-minimal-rational-homology-sphere-on-the-other-side.md#1-a-true-rational-homology-sphere-summand-with-trivial-character-contributes-its-exact-order) gives the absolute quotient
\[
                            \frac{|1-x^s|\,|1-x|}
                                 {|1-x^a|\,|1-x^b|}.
\]
In particular its value is one at a primitive root of order \(2,3\) or \(4\) whenever that order divides \(p\), since units at each of these three orders have equal \(|1-x^e|\).

For \(x+x^{-1}-1\), the order-two and order-three tests followed by all-roots Franz recovery in the [actual signed trefoil-register argument](poincare-r03-a-genuine-close-order-nonflat-lens-port-has-an-exact-signed-marked-trefoil-roster.md#1-actual-torsion-identities-at-every-nontrivial-root) give \(p\) coprime to six and \(6q\equiv\pm1\bmod p\). But \(3q<p<4q\) makes the coefficient in \(6q=c p\pm1\) equal to two, contradicting parity for odd \(p\).

For \(x^2+x^{-2}-1\), a primitive cubic root gives modulus two and a primitive fourth root gives modulus three. Both contradict the ratio one, so \(3\nmid p\) and \(4\nmid p\). Let \(d\) be the largest odd divisor of \(p\), which is at least five and coprime to six. On every nontrivial \(d\)-th root the displayed quotient is
\[
                    \frac{|1-x^{12}|\,|1-x^2|}
                         {|1-x^6|\,|1-x^4|}.
\]
This follows from the elementary trefoil factor identity after replacing \(x\) by \(x^2\), with no zero denominators because \(d\) is coprime to six. After cross multiplying and squaring, all signed exponents are units modulo \(d\). The [full-root Franz lemma, Lück Lemma 2.39](https://www.math.uni-bonn.de/people/lueck/data/ictp.pdf#page=53) gives equality of the signed-class multisets \(\{[s],[1],[6],[4]\}=\{[a],[b],[12],[2]\}\) modulo \(d\), by the same symmetric zero-sum exponent-difference argument as in the trefoil roster. The class \([2]\) is distinct from \([1],[6],[4]\) since \(d\ge5\) is coprime to six. Hence \([s]=[2]\), and after canceling this class, \([12]\) must equal one of \([1],[6],[4]\). This leaves only \(d=11,13\); in each case \(\{[a],[b]\}=\{[4],[6]\}\).

If \(p=d\), the congruence \(2q\equiv\pm1\bmod p\) forces \(q=(p\pm1)/2\) outside \(p/4<q<p/3\). If \(p=2d\), the only congruent candidates with \(d/2<q<2d/3\) are \(p=22,q=6\) and \(p=26,q=7\). The first is not coprime. In the second the unit classes modulo 26 have signed representatives \(\{[a],[b]\}=\{[9],[7]\}\), because the other lifts of \(\pm4,\pm6\) from modulo 13 are even, and \([s]=[11]\) since \(7^{-1}=15\). At the genuine primitive \(x=e^{2\pi i/26}\) this yields
\[
           \frac{\sin(11\pi/26)\sin(\pi/26)}
                {\sin(9\pi/26)\sin(7\pi/26)}<\frac12:
\]
both denominator factors exceed \(\sin(\pi/4)\), while the numerator is less than \(\pi/26<1/4\). But the actual candidate modulus \(2\cos(2\pi/13)-1\) exceeds \(1/2\), because \(2\pi/13<\pi/6\). This contradiction excludes the whole second register, not just its odd-order portion.

## 3. The exact remaining orders, signed marks and polynomial

The only remaining candidate is \(x^{-2}\Phi_{10}(x)=x^2-x+1-x^{-1}+x^{-2}\). Order two would give modulus five, so \(p\) is odd. If \(5\mid p\), take the product over the four nontrivial fifth roots. The actual torsion ratio product is one, since each unit exponent permutes those roots. But the candidate is \(\big|(1+x^5)/(1+x)\big|\), whose product is \(2^4\) since \(\prod_{\xi\ne1,\xi^5=1}(1+\xi)=\Phi_5(-1)=1\). Hence \((p,10)=1\).

Now the elementary factor identity
\[
                  \Phi_{10}(x)
                     =\frac{(1-x^{10})(1-x)}
                            {(1-x^2)(1-x^5)}
\]
has all relevant factors nonzero at every nontrivial \(p\)-th root. Cross-multiply with the genuine ratio, cancel \(|1-x|\), square, and apply the same all-roots Franz lemma. This gives
\[
                      \{[s],[2],[5]\}=\{[a],[b],[10]\}.
\]
Because \(p\ge7\) and \((p,10)=1\), the class \([10]\) is neither \([2]\) nor \([5]\): \(p\) would otherwise divide \(8,12,5\), or \(15\). Hence \(q^{-1}\equiv10\delta\bmod p\), \(\delta=\pm1\), and \(\{[a],[b]\}=\{[2],[5]\}\). Inverting \(aq,bq\) gives the asserted actual pair \(\{[k],[kr]\}=\{[5],[2]\}\). The order interval forces \(10q=3p+\delta\): \(10q-\delta\) lies strictly between \(2p\) and \(4p\). The equation modulo ten gives \(p=10n+3\delta,\ q=3n+\delta\), with \(n\ge1\). The [true signed linking identity](poincare-r03-the-actual-marked-lens-sum-torsion-bound-only-needs-a-rank-minimal-rational-homology-sphere-on-the-other-side.md#2-the-same-actual-coefficient-bound-and-the-signed-order-twelve-consequence) \(qk^2r=\epsilon\bmod p\) now gives the exact denominators stated above.

Finally the actual pure residues agree with \(B_0\), so the same integral least-common-multiple and reciprocity proof in the [genuine close-order theorem, §2](poincare-r03-an-actual-nonflat-rank-one-port-is-larger-and-nearby-orders-fix-its-centered-alexander-quotient.md#2-the-actual-centering-removes-both-phases-at-once) gives precisely the two parity alternatives. The bound there is a consequence of the same actual rank-one degree bound and not of the earlier order ratio. Here \(\deg B_0=2q<(p+q)/2\), so in the odd-odd case a nonzero correction contributes the top coefficient and must have \(\eta=1\) by actual normalized alternation. This completes the necessary marked analysis with no finite-range extrapolation.