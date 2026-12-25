# No actual nonflat lens port can have between four and five times the other order

Supply a genuine preferred integer surgery \(Y_{\pm pq}(K)=L\#N\) on an actual knot in an oriented integral homology sphere of framed instanton rank one. Assume \(q>1\), \((p,q)=1\), \(4q<p<5q\), an actual lens \(L\) of order \(p\), and an actual rational homology sphere \(N\) of **supplied** framed rank \(q=|H_1(N;\mathbb Z)|\). Then the genuine larger lens port is flat: its true centered Alexander quotient has modulus one at every pure \(p\)-character. Equivalently there is no actual nonflat larger lens in this order interval. This does not exclude a genuinely flat surgery, recognize \(N\), or force any occurrence.

## 1. A fifth ambiguous slot adds no reciprocal register

Assume the actual larger port is nonflat. By the [genuine padded-difference proof](poincare-r03-a-genuine-nonflat-port-below-three-times-the-other-order-always-has-the-centered-trefoil-register.md#1-the-genuine-bracket-is-a-padded-first-difference-including-the-wrap) its true cyclic bracket in the \(x=\zeta^q\) coordinate is the padded first-difference list of a binary subword, with one zero on the left and one one on the right. The only wider bound here is that the exact half-open ambiguous sublist has at most five positions, since \(p/q<5\); the \(J=1\) wrap and constant-\(S\) endpoint identities are unchanged. Its nonzero coefficients alternate and have sum one. Thus they number either three or five, supported in cyclic order on an interval of span at most five. Because \(p>4q\ge8\) there is no residue collision; the actual \(t\)-indices differ from these \(x\)-indices by the genuine unit \(q\) and a cyclic shift.

In the three-term case the negative index is unique, and so is at zero in the actual centered \(t\)-register: reciprocity fixes it and parity excludes a coefficient \(-1\) at a nonzero even-order half-turn. The plus indices must be exchanged by that reflection. Their respective positive arm lengths in the \(x\)-index sum to at most five and must agree modulo \(p\), hence agree as integers and are one or two. This gives \(x+x^{-1}-1\) or \(x^2+x^{-2}-1\).

In the five-term case the largest internal gap between neighboring nonzero coefficients in the displayed support segment has length at most two (there are four gaps of total length at most five). The outside cyclic gap has length at least \(p-5\ge4\) and is therefore the **unique** largest gap. Work in the \(x\)-index before multiplication by the true unit; the reflected action there is still a cyclic reflection, so it preserves that unique largest gap and reverses the other linear support interval, exchanging its endpoints. Because there are five supported indices, one of them must be fixed by this reversal. The support interval thus has even span, necessarily four, and the five coefficients are consecutive \(+,-,+,-,+\). Their middle index in the actual centered \(t\)-register is zero by the same half-turn parity for its odd coefficient \(+1\). This gives exactly \(x^2-x+1-x^{-1}+x^{-2}\). Hence the possible **pure bracket shapes** are precisely among the same three candidates as in the [genuine four-slot proof](poincare-r03-a-genuine-nonflat-lens-port-between-three-and-four-times-the-other-order-has-the-marked-five-fold-register.md#1-all-possible-reciprocal-registers-in-the-real-four-slot-window).

## 2. Genuine lens torsion excludes all three candidates

Use the exact actual pure lens torsion identity in §§2–3 of the four-slot proof, with \(s=q^{-1}\), \(a=k^{-1}q^{-1}\), and \(b=(kr)^{-1}q^{-1}\) modulo \(p\), where \(k,r\) are the actual projected dual and signed reference denominator. These pure-character algebraic steps involve no earlier order interval.

For \(x+x^{-1}-1\), the small proper-root tests and all-roots Franz recovery give \(6q=c p+\delta\), \(\delta=\pm1\). But \(p<6q-\delta<2p\) for \(4q<p<5q\) and \(p\ge9\): use \(6q>6p/5\) and \(6q<3p/2\), with the integer correction of magnitude at most one. That leaves no integer \(c\).

For \(x^2-x+1-x^{-1}+x^{-2}\), the order-two and order-five tests and all-roots Franz recovery give \(p\) odd and \(10q=c p+\delta\), \(\delta=\pm1\). The interval gives \(2p\le10q-\delta<3p\), since \(10q\) is an integer strictly above \(2p\) and below \(5p/2\). Thus \(c=2\), contradicting parity of \(10q-\delta\) and \(p\).

For \(x^2+x^{-2}-1\), the order-three and order-four tests give \(3\nmid p\) and \(4\nmid p\). On the largest odd divisor \(d\) of \(p\), the same all-roots argument as in the genuine four-slot proof gives \(d=11,13\), \([s]=[2]\), and \(\{[a],[b]\}=\{[4],[6]\}\) modulo \(d\). If \(p=d\), then \(q=(p\pm1)/2\), outside the present interval. If \(p=2d\), the only coprime candidate is \(p=22,q=5\): \(p=26\) would give \(q=6\) from \(p/5<q<p/4\), not coprime. At \(p=22,q=5\) the actual unit lifts have signed representatives \(s=9\), \(\{[a],[b]\}=\{[7],[5]\}\) modulo 22. Test the genuine primitive \(x=e^{2\pi i/22}\). Its absolute torsion ratio satisfies
\[
   \frac{\sin(9\pi/22)\sin(\pi/22)}
        {\sin(7\pi/22)\sin(5\pi/22)}
            <\frac{\pi/22}{\sqrt2/4}
            <\frac12
\]
because \(7\pi/22>\pi/4\), \(5\pi/22>\pi/6\), all lie below \(\pi/2\), and \(\pi<7/2\) in the final inequality. But the candidate value \(2\cos(2\pi/11)-1\) is greater than \(2\cos(\pi/5)-1=(\sqrt5-1)/2>1/2\). Thus this last actual pure register is impossible too.

All possible nonflat registers in the supplied interval are excluded. No extrapolation from a finite lens list is used.